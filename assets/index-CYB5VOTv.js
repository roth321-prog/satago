var H1=Object.defineProperty;var V1=(o,e,i)=>e in o?H1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var k=(o,e,i)=>V1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Id={exports:{}},Rl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function G1(){if(F_)return Rl;F_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Rl.Fragment=e,Rl.jsx=i,Rl.jsxs=i,Rl}var H_;function X1(){return H_||(H_=1,Id.exports=G1()),Id.exports}var H=X1(),Bd={exports:{}},ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V_;function k1(){if(V_)return ue;V_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(G){return G===null||typeof G!="object"?null:(G=y&&G[y]||G["@@iterator"],typeof G=="function"?G:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function U(G,dt,nt){this.props=G,this.context=dt,this.refs=S,this.updater=nt||A}U.prototype.isReactComponent={},U.prototype.setState=function(G,dt){if(typeof G!="object"&&typeof G!="function"&&G!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,G,dt,"setState")},U.prototype.forceUpdate=function(G){this.updater.enqueueForceUpdate(this,G,"forceUpdate")};function N(){}N.prototype=U.prototype;function T(G,dt,nt){this.props=G,this.context=dt,this.refs=S,this.updater=nt||A}var z=T.prototype=new N;z.constructor=T,M(z,U.prototype),z.isPureReactComponent=!0;var L=Array.isArray;function O(){}var F={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function w(G,dt,nt){var ct=nt.ref;return{$$typeof:o,type:G,key:dt,ref:ct!==void 0?ct:null,props:nt}}function I(G,dt){return w(G.type,dt,G.props)}function Q(G){return typeof G=="object"&&G!==null&&G.$$typeof===o}function st(G){var dt={"=":"=0",":":"=2"};return"$"+G.replace(/[=:]/g,function(nt){return dt[nt]})}var ft=/\/+/g;function Y(G,dt){return typeof G=="object"&&G!==null&&G.key!=null?st(""+G.key):dt.toString(36)}function W(G){switch(G.status){case"fulfilled":return G.value;case"rejected":throw G.reason;default:switch(typeof G.status=="string"?G.then(O,O):(G.status="pending",G.then(function(dt){G.status==="pending"&&(G.status="fulfilled",G.value=dt)},function(dt){G.status==="pending"&&(G.status="rejected",G.reason=dt)})),G.status){case"fulfilled":return G.value;case"rejected":throw G.reason}}throw G}function rt(G,dt,nt,ct,Tt){var zt=typeof G;(zt==="undefined"||zt==="boolean")&&(G=null);var Ct=!1;if(G===null)Ct=!0;else switch(zt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(G.$$typeof){case o:case e:Ct=!0;break;case g:return Ct=G._init,rt(Ct(G._payload),dt,nt,ct,Tt)}}if(Ct)return Tt=Tt(G),Ct=ct===""?"."+Y(G,0):ct,L(Tt)?(nt="",Ct!=null&&(nt=Ct.replace(ft,"$&/")+"/"),rt(Tt,dt,nt,"",function(V){return V})):Tt!=null&&(Q(Tt)&&(Tt=I(Tt,nt+(Tt.key==null||G&&G.key===Tt.key?"":(""+Tt.key).replace(ft,"$&/")+"/")+Ct)),dt.push(Tt)),1;Ct=0;var bt=ct===""?".":ct+":";if(L(G))for(var jt=0;jt<G.length;jt++)ct=G[jt],zt=bt+Y(ct,jt),Ct+=rt(ct,dt,nt,zt,Tt);else if(jt=E(G),typeof jt=="function")for(G=jt.call(G),jt=0;!(ct=G.next()).done;)ct=ct.value,zt=bt+Y(ct,jt++),Ct+=rt(ct,dt,nt,zt,Tt);else if(zt==="object"){if(typeof G.then=="function")return rt(W(G),dt,nt,ct,Tt);throw dt=String(G),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(G).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Z(G,dt,nt){if(G==null)return G;var ct=[],Tt=0;return rt(G,ct,"","",function(zt){return dt.call(nt,zt,Tt++)}),ct}function xt(G){if(G._status===-1){var dt=G._result,nt=dt();nt.then(function(ct){(G._status===0||G._status===-1)&&(G._status=1,G._result=ct,nt.status===void 0&&(nt.status="fulfilled",nt.value=ct))},function(ct){(G._status===0||G._status===-1)&&(G._status=2,G._result=ct,nt.status===void 0&&(nt.status="rejected",nt.reason=ct))}),G._status===-1&&(G._status=0,G._result=nt)}if(G._status===1)return G._result.default;throw G._result}var St=typeof reportError=="function"?reportError:function(G){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof G=="object"&&G!==null&&typeof G.message=="string"?String(G.message):String(G),error:G});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",G);return}console.error(G)};function Nt(G){var dt=F.T,nt={};nt.types=dt!==null?dt.types:null,F.T=nt;try{var ct=G(),Tt=F.S;Tt!==null&&Tt(nt,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(O,St)}catch(zt){St(zt)}finally{dt!==null&&nt.types!==null&&(dt.types=nt.types),F.T=dt}}function ae(G){var dt=F.T;if(dt!==null){var nt=dt.types;nt===null?dt.types=[G]:nt.indexOf(G)===-1&&nt.push(G)}else Nt(ae.bind(null,G))}var Se={map:Z,forEach:function(G,dt,nt){Z(G,function(){dt.apply(this,arguments)},nt)},count:function(G){var dt=0;return Z(G,function(){dt++}),dt},toArray:function(G){return Z(G,function(dt){return dt})||[]},only:function(G){if(!Q(G))throw Error("React.Children.only expected to receive a single React element child.");return G}};return ue.Activity=m,ue.Children=Se,ue.Component=U,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=T,ue.StrictMode=s,ue.Suspense=v,ue.ViewTransition=_,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,ue.__COMPILER_RUNTIME={__proto__:null,c:function(G){return F.H.useMemoCache(G)}},ue.addTransitionType=ae,ue.cache=function(G){return function(){return G.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(G,dt,nt){if(G==null)throw Error("The argument must be a React element, but you passed "+G+".");var ct=M({},G.props),Tt=G.key;if(dt!=null)for(zt in dt.key!==void 0&&(Tt=""+dt.key),dt)!C.call(dt,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&dt.ref===void 0||(ct[zt]=dt[zt]);var zt=arguments.length-2;if(zt===1)ct.children=nt;else if(1<zt){for(var Ct=Array(zt),bt=0;bt<zt;bt++)Ct[bt]=arguments[bt+2];ct.children=Ct}return w(G.type,Tt,ct)},ue.createContext=function(G){return G={$$typeof:h,_currentValue:G,_currentValue2:G,_threadCount:0,Provider:null,Consumer:null},G.Provider=G,G.Consumer={$$typeof:c,_context:G},G},ue.createElement=function(G,dt,nt){var ct,Tt={},zt=null;if(dt!=null)for(ct in dt.key!==void 0&&(zt=""+dt.key),dt)C.call(dt,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(Tt[ct]=dt[ct]);var Ct=arguments.length-2;if(Ct===1)Tt.children=nt;else if(1<Ct){for(var bt=Array(Ct),jt=0;jt<Ct;jt++)bt[jt]=arguments[jt+2];Tt.children=bt}if(G&&G.defaultProps)for(ct in Ct=G.defaultProps,Ct)Tt[ct]===void 0&&(Tt[ct]=Ct[ct]);return w(G,zt,Tt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(G){return{$$typeof:d,render:G}},ue.isValidElement=Q,ue.lazy=function(G){return{$$typeof:g,_payload:{_status:-1,_result:G},_init:xt}},ue.memo=function(G,dt){return{$$typeof:p,type:G,compare:dt===void 0?null:dt}},ue.startTransition=Nt,ue.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},ue.use=function(G){return F.H.use(G)},ue.useActionState=function(G,dt,nt){return F.H.useActionState(G,dt,nt)},ue.useCallback=function(G,dt){return F.H.useCallback(G,dt)},ue.useContext=function(G){return F.H.useContext(G)},ue.useDebugValue=function(){},ue.useDeferredValue=function(G,dt){return F.H.useDeferredValue(G,dt)},ue.useEffect=function(G,dt){return F.H.useEffect(G,dt)},ue.useEffectEvent=function(G){return F.H.useEffectEvent(G)},ue.useId=function(){return F.H.useId()},ue.useImperativeHandle=function(G,dt,nt){return F.H.useImperativeHandle(G,dt,nt)},ue.useInsertionEffect=function(G,dt){return F.H.useInsertionEffect(G,dt)},ue.useLayoutEffect=function(G,dt){return F.H.useLayoutEffect(G,dt)},ue.useMemo=function(G,dt){return F.H.useMemo(G,dt)},ue.useOptimistic=function(G,dt){return F.H.useOptimistic(G,dt)},ue.useReducer=function(G,dt,nt){return F.H.useReducer(G,dt,nt)},ue.useRef=function(G){return F.H.useRef(G)},ue.useState=function(G){return F.H.useState(G)},ue.useSyncExternalStore=function(G,dt,nt){return F.H.useSyncExternalStore(G,dt,nt)},ue.useTransition=function(){return F.H.useTransition()},ue.version="19.3.1",ue}var G_;function pm(){return G_||(G_=1,Bd.exports=k1()),Bd.exports}var De=pm(),Fd={exports:{}},Cl={},Hd={exports:{}},Vd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X_;function q1(){return X_||(X_=1,(function(o){function e(W,rt){var Z=W.length;W.push(rt);t:for(;0<Z;){var xt=Z-1>>>1,St=W[xt];if(0<l(St,rt))W[xt]=rt,W[Z]=St,Z=xt;else break t}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var rt=W[0],Z=W.pop();if(Z!==rt){W[0]=Z;t:for(var xt=0,St=W.length,Nt=St>>>1;xt<Nt;){var ae=2*(xt+1)-1,Se=W[ae],G=ae+1,dt=W[G];if(0>l(Se,Z))G<St&&0>l(dt,Se)?(W[xt]=dt,W[G]=Z,xt=G):(W[xt]=Se,W[ae]=Z,xt=ae);else if(G<St&&0>l(dt,Z))W[xt]=dt,W[G]=Z,xt=G;else break t}}return rt}function l(W,rt){var Z=W.sortIndex-rt.sortIndex;return Z!==0?Z:W.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var v=[],p=[],g=1,m=null,_=3,y=!1,E=!1,A=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function T(W){for(var rt=i(p);rt!==null;){if(rt.callback===null)s(p);else if(rt.startTime<=W)s(p),rt.sortIndex=rt.expirationTime,e(v,rt);else break;rt=i(p)}}function z(W){if(A=!1,T(W),!E)if(i(v)!==null)E=!0,L||(L=!0,Q());else{var rt=i(p);rt!==null&&Y(z,rt.startTime-W)}}var L=!1,O=-1,F=5,C=-1;function w(){return M?!0:!(o.unstable_now()-C<F)}function I(){if(M=!1,L){var W=o.unstable_now();C=W;var rt=!0;try{t:{E=!1,A&&(A=!1,U(O),O=-1),y=!0;var Z=_;try{e:{for(T(W),m=i(v);m!==null&&!(m.expirationTime>W&&w());){var xt=m.callback;if(typeof xt=="function"){m.callback=null,_=m.priorityLevel;var St=xt(m.expirationTime<=W);if(W=o.unstable_now(),typeof St=="function"){m.callback=St,T(W),rt=!0;break e}m===i(v)&&s(v),T(W)}else s(v);m=i(v)}if(m!==null)rt=!0;else{var Nt=i(p);Nt!==null&&Y(z,Nt.startTime-W),rt=!1}}break t}finally{m=null,_=Z,y=!1}rt=void 0}}finally{rt?Q():L=!1}}}var Q;if(typeof N=="function")Q=function(){N(I)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ft=st.port2;st.port1.onmessage=I,Q=function(){ft.postMessage(null)}}else Q=function(){S(I,0)};function Y(W,rt){O=S(function(){W(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(W){switch(_){case 1:case 2:case 3:var rt=3;break;default:rt=_}var Z=_;_=rt;try{return W()}finally{_=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(W,rt){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Z=_;_=W;try{return rt()}finally{_=Z}},o.unstable_scheduleCallback=function(W,rt,Z){var xt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?xt+Z:xt):Z=xt,W){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Z+St,W={id:g++,callback:rt,priorityLevel:W,startTime:Z,expirationTime:St,sortIndex:-1},Z>xt?(W.sortIndex=Z,e(p,W),i(v)===null&&W===i(p)&&(A?(U(O),O=-1):A=!0,Y(z,Z-xt))):(W.sortIndex=St,e(v,W),E||y||(E=!0,L||(L=!0,Q()))),W},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(W){var rt=_;return function(){var Z=_;_=rt;try{return W.apply(this,arguments)}finally{_=Z}}}})(Vd)),Vd}var k_;function W1(){return k_||(k_=1,Hd.exports=q1()),Hd.exports}var Gd={exports:{}},In={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q_;function Y1(){if(q_)return In;q_=1;var o=pm();function e(g){var m="https://react.dev/errors/"+g;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+g+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(g,m,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:g,containerInfo:m,implementation:_}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(g,m){if(g==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,In.browser=function(g){return{$$typeof:c,_reason:g}},In.createPortal=function(g,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(g,m,null,_)},In.flushSync=function(g){var m=v.T,_=s.p;try{if(v.T=null,s.p=2,g)return g()}finally{v.T=m,s.p=_,s.d.f()}},In.preconnect=function(g,m){typeof g=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(g,m))},In.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},In.preinit=function(g,m){if(typeof g=="string"&&m&&typeof m.as=="string"){var _=m.as,y=p(_,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?s.d.S(g,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:A}):_==="script"&&s.d.X(g,{crossOrigin:y,integrity:E,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},In.preinitModule=function(g,m){if(typeof g=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=p(m.as,m.crossOrigin);s.d.M(g,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(g)},In.preload=function(g,m){if(typeof g=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,y=p(_,m.crossOrigin);s.d.L(g,_,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},In.preloadModule=function(g,m){if(typeof g=="string")if(m){var _=p(m.as,m.crossOrigin);s.d.m(g,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(g)},In.requestFormReset=function(g){s.d.r(g)},In.unstable_batchedUpdates=function(g,m){return g(m)},In.useFormState=function(g,m,_){return v.H.useFormState(g,m,_)},In.useFormStatus=function(){return v.H.useHostTransitionStatus()},In.version="19.3.1",In}var W_;function j1(){if(W_)return Gd.exports;W_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Gd.exports=Y1(),Gd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y_;function Z1(){if(Y_)return Cl;Y_=1;var o=W1(),e=pm(),i=j1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function v(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return v(u),t;if(f===r)return v(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var x=!1,b=u.child;b;){if(b===a){x=!0,a=u,r=f;break}if(b===r){x=!0,r=u,a=f;break}b=b.sibling}if(!x){for(b=f.child;b;){if(b===a){x=!0,a=f,r=u;break}if(b===r){x=!0,r=f,a=u;break}b=b.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,U=null;function N(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function T(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(S=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,F=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Nt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),Se=Symbol.for("react.memo_cache_sentinel"),G=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),nt=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=nt&&t[nt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case st:return"Profiler";case Q:return"StrictMode";case rt:return"Suspense";case Z:return"SuspenseList";case Nt:return"Activity";case G:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case Y:return t.displayName||"Context";case ft:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:zt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return zt(t(n))}catch{}}return null}var Ct=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,jt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V={pending:!1,data:null,method:null,action:null},Xe=[],le=-1;function $t(t){return{current:t}}function Pt(t){0>le||(t.current=Xe[le],Xe[le]=null,le--)}function re(t,n){le++,Xe[le]=t.current,t.current=n}var Gt=$t(null),ce=$t(null),je=$t(null),Je=$t(null);function P(t,n){switch(re(je,n),re(ce,t),re(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?jg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=jg(n),t=Zg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Pt(Gt),re(Gt,t)}function R(){Pt(Gt),Pt(ce),Pt(je)}function ot(t){var n=t.memoizedState;n!==null&&(no._currentValue=n.memoizedState,re(Je,t)),n=Gt.current;var a=Zg(n,t.type);n!==a&&(re(ce,t),re(Gt,a))}function vt(t){ce.current===t&&(Pt(Gt),Pt(ce)),Je.current===t&&(Pt(Je),no._currentValue=V)}var Mt,pt;function qt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+pt}var Dt=!1;function Kt(t,n){if(!t||Dt)return"";Dt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ot){var j=Ot}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ot){j=Ot}gt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){j=Ot}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ot){if(Ot&&j&&typeof Ot.stack=="string")return[Ot.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],b=f[1];if(x&&b){var B=x.split(`
`),J=b.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<J.length&&!J[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===J.length)for(r=B.length-1,u=J.length-1;1<=r&&0<=u&&B[r]!==J[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==J[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==J[u]){var lt=`
`+B[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=u);break}}}finally{Dt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?qt(a):""}function Jt(t,n){switch(t.tag){case 26:case 27:case 5:return qt(t.type);case 16:return qt("Lazy");case 13:return t.child!==n&&n!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function wt(t){try{var n="",a=null;do n+=Jt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var It=Object.prototype.hasOwnProperty,se=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,de=o.unstable_requestPaint,q=o.unstable_now,Rt=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Zt=o.unstable_IdlePriority,fe=o.log,ke=o.unstable_setDisableYieldValue,be=null,on=null;function Mn(t){if(typeof fe=="function"&&ke(t),on&&typeof on.setStrictMode=="function")try{on.setStrictMode(be,t)}catch{}}var Vn=Math.clz32?Math.clz32:$l,ma=Math.log,Bo=Math.LN2;function $l(t){return t>>>=0,t===0?32:31-(ma(t)/Bo|0)|0}var Us=256,va=262144,Ls=4194304;function Ti(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Os(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~f,r!==0?u=Ti(r):(x&=b,x!==0?u=Ti(x):a||(a=b&~t,a!==0&&(u=Ti(a))))):(b=r&~f,b!==0?u=Ti(b):x!==0?u=Ti(x):a||(a=r&~t,a!==0&&(u=Ti(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function tc(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Vn(a),u=1<<r;n|=t[r],a&=~u}return n}function ff(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ec(){var t=Ls;return Ls<<=1,(Ls&62914560)===0&&(Ls=4194304),t}function Fo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function zs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function hf(t,n,a,r,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,B=t.expirationTimes,J=t.hiddenUpdates;for(a=x&~a;0<a;){var lt=31-Vn(a),gt=1<<lt;b[lt]=0,B[lt]=-1;var j=J[lt];if(j!==null)for(J[lt]=null,lt=0;lt<j.length;lt++){var it=j[lt];it!==null&&(it.lane&=-536870913)}a&=~gt}r!==0&&D(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function D(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Vn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function $(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Vn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function ut(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function At(){var t=jt.p;return t!==0?t:(t=window.event,t===void 0?32:U_(t.type))}function Ft(t,n){var a=jt.p;try{return jt.p=t,n()}finally{jt.p=a}}var Vt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Vt,Wt="__reactProps$"+Vt,ie="__reactContainer$"+Vt,ee="__reactEvents$"+Vt,Me="__reactListeners$"+Vt,Be="__reactHandles$"+Vt,an="__reactResources$"+Vt,ze="__reactMarker$"+Vt,Ne="__reactLoad$"+Vt;function ne(t){delete t[Ut],delete t[Wt],delete t[Me],delete t[Be]}function Pe(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=h_(t);t!==null;){if(a=t[Ut])return a;t=h_(t)}return n}t=a,a=t.parentNode}return null}function xe(t){if(t=t[Ut]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function En(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function ci(t){var n=t[an];return n||(n=t[an]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ue(t){t[ze]=!0}function Ya(t){t[Ne]=void 0}var $e=new Set,jn={};function mn(t,n){cn(t,n),cn(t+"Capture",n)}function cn(t,n){for(jn[t]=n,t=0;t<n.length;t++)$e.add(n[t])}var Gn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),xr={},Ki={};function sS(t){return It.call(Ki,t)?!0:It.call(xr,t)?!1:Gn.test(t)?Ki[t]=!0:(xr[t]=!0,!1)}var Le=!1;function Om(){var t=Le;return Le=!1,t}function nc(t,n,a){if(sS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function ic(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ga(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ui(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function rS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function df(t){if(!t._valueTracker){var n=zm(t)?"checked":"value";t._valueTracker=rS(t,n,""+t[n])}}function Pm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=zm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var oS=/[\n"\\]/g;function bi(t){return t.replace(oS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function pf(t,n,a,r,u,f,x,b){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ui(n)):t.value!==""+ui(n)&&(t.value=""+ui(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?mf(t,ui(t.value)):mf(t,ui(n)):a!=null?mf(t,ui(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ui(b):t.removeAttribute("name")}function Im(t,n,a,r,u,f,x,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){df(t);return}a=a!=null?""+ui(a):"",n=n!=null?""+ui(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),df(t)}function mf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function yr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ui(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Bm(t,n,a){if(n!=null&&(n=""+ui(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ui(a):""}function Fm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ui(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),df(t)}function Sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var lS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||lS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Vm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Hm(t,u,r),Le=!0)}else for(var f in n)n.hasOwnProperty(f)&&Hm(t,f,n[f])}function vf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ac(t){return uS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var gf=null;function _f(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Mr=null,Er=null;function Gm(t){var n=xe(t);if(n&&(t=n.stateNode)){var a=t[Wt]||null;t:switch(t=n.stateNode,n.type){case"input":if(pf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Wt]||null;if(!u)throw Error(s(90));pf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Pm(r)}break t;case"textarea":Bm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&yr(t,!!a.multiple,n,!1)}}}var xf=!1;function Xm(t,n,a){if(xf)return t(n,a);xf=!0;try{var r=t(n);return r}finally{if(xf=!1,(Mr!==null||Er!==null)&&(au(),Mr&&(n=Mr,t=Er,Er=Mr=null,Gm(n),t)))for(n=0;n<t.length;n++)Gm(t[n])}}function Ho(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Wt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var _a=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yf=!1;if(_a)try{var Vo={};Object.defineProperty(Vo,"passive",{get:function(){yf=!0}}),window.addEventListener("test",Vo,Vo),window.removeEventListener("test",Vo,Vo)}catch{yf=!1}var ja=null,Sf=null,sc=null;function km(){if(sc)return sc;var t,n=Sf,a=n.length,r,u="value"in ja?ja.value:ja.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===u[f-r];r++);return sc=u.slice(t,1<r?1-r:void 0)}function rc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function oc(){return!0}function qm(){return!1}function Zn(t){function n(a,r,u,f,x){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?oc:qm,this.isPropagationStopped=qm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=oc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=oc)},persist:function(){},isPersistent:oc}),n}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lc=Zn(Za),Go=O({},Za,{view:0,detail:0}),fS=Zn(Go),Mf,Ef,Xo,cc=O({},Go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xo&&(Xo&&t.type==="mousemove"?(Mf=t.screenX-Xo.screenX,Ef=t.screenY-Xo.screenY):Ef=Mf=0,Xo=t),Mf)},movementY:function(t){return"movementY"in t?t.movementY:Ef}}),Wm=Zn(cc),hS=O({},cc,{dataTransfer:0}),dS=Zn(hS),pS=O({},Go,{relatedTarget:0}),Tf=Zn(pS),mS=O({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),vS=Zn(mS),gS=O({},Za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_S=Zn(gS),xS=O({},Za,{data:0}),Ym=Zn(xS),yS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},SS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},MS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ES(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=MS[t])?!!n[t]:!1}function bf(){return ES}var TS=O({},Go,{key:function(t){if(t.key){var n=yS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=rc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?SS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bf,charCode:function(t){return t.type==="keypress"?rc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?rc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),bS=Zn(TS),AS=O({},cc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jm=Zn(AS),wS=O({},Za,{submitter:0}),RS=Zn(wS),CS=O({},Go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bf}),DS=Zn(CS),NS=O({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),US=Zn(NS),LS=O({},cc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),OS=Zn(LS),zS=O({},Za,{newState:0,oldState:0,source:0}),PS=Zn(zS),IS=[9,13,27,32],Af=_a&&"CompositionEvent"in window,ko=null;_a&&"documentMode"in document&&(ko=document.documentMode);var BS=_a&&"TextEvent"in window&&!ko,Zm=_a&&(!Af||ko&&8<ko&&11>=ko),Km=" ",Qm=!1;function Jm(t,n){switch(t){case"keyup":return IS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $m(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Tr=!1;function FS(t,n){switch(t){case"compositionend":return $m(n);case"keypress":return n.which!==32?null:(Qm=!0,Km);case"textInput":return t=n.data,t===Km&&Qm?null:t;default:return null}}function HS(t,n){if(Tr)return t==="compositionend"||!Af&&Jm(t,n)?(t=km(),sc=Sf=ja=null,Tr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Zm&&n.locale!=="ko"?null:n.data;default:return null}}var VS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function t0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!VS[t.type]:n==="textarea"}function e0(t,n,a,r){Mr?Er?Er.push(r):Er=[r]:Mr=r,n=uu(n,"onChange"),0<n.length&&(a=new lc("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var qo=null,Wo=null;function GS(t){Gg(t,0)}function uc(t){var n=En(t);if(Pm(n))return t}function n0(t,n){if(t==="change")return n}var i0=!1;if(_a){var wf;if(_a){var Rf="oninput"in document;if(!Rf){var a0=document.createElement("div");a0.setAttribute("oninput","return;"),Rf=typeof a0.oninput=="function"}wf=Rf}else wf=!1;i0=wf&&(!document.documentMode||9<document.documentMode)}function s0(){qo&&(qo.detachEvent("onpropertychange",r0),Wo=qo=null)}function r0(t){if(t.propertyName==="value"&&uc(Wo)){var n=[];e0(n,Wo,t,_f(t)),Xm(GS,n)}}function XS(t,n,a){t==="focusin"?(s0(),qo=n,Wo=a,qo.attachEvent("onpropertychange",r0)):t==="focusout"&&s0()}function kS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return uc(Wo)}function qS(t,n){if(t==="click")return uc(n)}function WS(t,n){if(t==="input"||t==="change")return uc(n)}function YS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var fi=typeof Object.is=="function"?Object.is:YS;function Yo(t,n){if(fi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!It.call(n,u)||!fi(t[u],n[u]))return!1}return!0}function Cf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function o0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function l0(t,n){var a=o0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=o0(a)}}function c0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?c0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function u0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Cf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Cf(t.document)}return n}function Df(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var jS=_a&&"documentMode"in document&&11>=document.documentMode,br=null,Nf=null,jo=null,Uf=!1;function f0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Uf||br==null||br!==Cf(r)||(r=br,"selectionStart"in r&&Df(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),jo&&Yo(jo,r)||(jo=r,r=uu(Nf,"onSelect"),0<r.length&&(n=new lc("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=br)))}function Ps(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ar={animationend:Ps("Animation","AnimationEnd"),animationiteration:Ps("Animation","AnimationIteration"),animationstart:Ps("Animation","AnimationStart"),transitionrun:Ps("Transition","TransitionRun"),transitionstart:Ps("Transition","TransitionStart"),transitioncancel:Ps("Transition","TransitionCancel"),transitionend:Ps("Transition","TransitionEnd")},Lf={},h0={};_a&&(h0=document.createElement("div").style,"AnimationEvent"in window||(delete Ar.animationend.animation,delete Ar.animationiteration.animation,delete Ar.animationstart.animation),"TransitionEvent"in window||delete Ar.transitionend.transition);function Is(t){if(Lf[t])return Lf[t];if(!Ar[t])return t;var n=Ar[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in h0)return Lf[t]=n[a];return t}var d0=Is("animationend"),p0=Is("animationiteration"),m0=Is("animationstart"),ZS=Is("transitionrun"),KS=Is("transitionstart"),QS=Is("transitioncancel"),v0=Is("transitionend"),g0=new Map,Of="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Of.push("scrollEnd");function Fi(t,n){g0.set(t,n),mn(n,[t])}var JS=0;function xa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Xi.identifierPrefix;var a=JS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function _0(t){if(t==null||typeof t=="string")return t;var n=null,a=Wr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ya(t,n){return t=_0(t),n=_0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var fc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ai=[],wr=0,zf=0;function hc(){for(var t=wr,n=zf=wr=0;n<t;){var a=Ai[n];Ai[n++]=null;var r=Ai[n];Ai[n++]=null;var u=Ai[n];Ai[n++]=null;var f=Ai[n];if(Ai[n++]=null,r!==null&&u!==null){var x=r.pending;x===null?u.next=u:(u.next=x.next,x.next=u),r.pending=u}f!==0&&x0(a,u,f)}}function dc(t,n,a,r){Ai[wr++]=t,Ai[wr++]=n,Ai[wr++]=a,Ai[wr++]=r,zf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Pf(t,n,a,r){return dc(t,n,a,r),pc(t)}function Bs(t,n){return dc(t,null,null,n),pc(t)}function x0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Vn(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function pc(t){if(50<vl)throw vl=0,iu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Rr={};function $S(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(t,n,a,r){return new $S(t,n,a,r)}function If(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Sa(t,n){var a=t.alternate;return a===null?(a=ni(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function y0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function mc(t,n,a,r,u,f){var x=0;if(r=t,typeof r=="function")If(r)&&(x=1);else if(typeof r=="string")x=w1(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Nt:return t=ni(31,a,n,u),t.elementType=Nt,t.lanes=f,t;case I:return Fs(a.children,u,f,n);case Q:x=8,u|=24;break;case st:return t=ni(12,a,n,u|2),t.elementType=st,t.lanes=f,t;case rt:return t=ni(13,a,n,u),t.elementType=rt,t.lanes=f,t;case Z:return t=ni(19,a,n,u),t.elementType=Z,t.lanes=f,t;case ae:case G:return t=u|32,t=ni(30,a,n,t),t.elementType=G,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Y:x=10;break t;case ft:x=9;break t;case W:x=11;break t;case xt:x=14;break t;case St:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ni(x,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Fs(t,n,a,r){return t=ni(7,t,r,n),t.lanes=a,t}function Bf(t,n,a){return t=ni(6,t,null,n),t.lanes=a,t}function S0(t){var n=ni(18,null,null,0);return n.stateNode=t,n}function Ff(t,n,a){return n=ni(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var M0=new WeakMap;function wi(t,n){if(typeof t=="object"&&t!==null){var a=M0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:wt(n)},M0.set(t,n),n)}return{value:t,source:n,stack:wt(n)}}var Cr=[],Dr=0,vc=null,Zo=0,Ri=[],Ci=0,Ka=null,Ji=1,$i="";function Ma(t,n){Cr[Dr++]=Zo,Cr[Dr++]=vc,vc=t,Zo=n}function E0(t,n,a){Ri[Ci++]=Ji,Ri[Ci++]=$i,Ri[Ci++]=Ka,Ka=t;var r=Ji;t=$i;var u=32-Vn(r)-1;r&=~(1<<u),a+=1;var f=32-Vn(n)+u;if(30<f){var x=u-u%5;f=(r&(1<<x)-1).toString(32),r>>=x,u-=x,Ji=1<<32-Vn(n)+u|a<<u|r,$i=f+t}else Ji=1<<f|a<<u|r,$i=t}function gc(t){t.return!==null&&(Ma(t,1),E0(t,1,0))}function Hf(t){for(;t===vc;)vc=Cr[--Dr],Cr[Dr]=null,Zo=Cr[--Dr],Cr[Dr]=null;for(;t===Ka;)Ka=Ri[--Ci],Ri[Ci]=null,$i=Ri[--Ci],Ri[Ci]=null,Ji=Ri[--Ci],Ri[Ci]=null}function T0(t,n){Ri[Ci++]=Ji,Ri[Ci++]=$i,Ri[Ci++]=Ka,Ji=n.id,$i=n.overflow,Ka=t}var Rn=null,tn=null,ye=!1,Qa=null,Di=!1,Vf=Error(s(519));function Ja(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ko(wi(n,t)),Vf}function b0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[Wt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<_l.length;a++)Te(_l[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Im(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),Fm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Wg(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||Ja(t,!0)}function _c(t){for(Rn=t.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:Rn=Rn.return}}function Nr(t){if(t!==Rn)return!1;if(!ye)return _c(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||gd(t.type,t.memoizedProps)),a=!a),a&&tn&&Ja(t),_c(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=f_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=f_(t)}else n===27?(n=tn,ps(t.type)?(t=Ad,Ad=null,tn=t):tn=n):tn=Rn?Ui(t.stateNode.nextSibling):null;return!0}function Hs(){tn=Rn=null,ye=!1}function Gf(){var t=Qa;return t!==null&&(si===null?si=t:si.push.apply(si,t),Qa=null),t}function Ko(t){Qa===null?Qa=[t]:Qa.push(t)}var Xf=$t(null),Vs=null,Ea=null;function $a(t,n,a){re(Xf,n._currentValue),n._currentValue=a}function Ta(t){t._currentValue=Xf.current,Pt(Xf)}function xc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function kf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var B=0;B<n.length;B++)if(b.context===n[B]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),xc(f.return,a,t),r||(x=null);break t}f=b.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),xc(x,a,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),xc(u.return,a,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Gs(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var b=u.type;fi(u.pendingProps.value,x.value)||(t!==null?t.push(b):t=[b])}}else if(u===Je.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(no):t=[no])}u=u.return}return t!==null&&kf(n,t,a,r),n.flags|=262144,t!==null}function yc(t){for(t=t.firstContext;t!==null;){if(!fi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Xs(t){Vs=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return A0(Vs,t)}function Sc(t,n){return Vs===null&&Xs(t),A0(t,n)}function A0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(s(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var tM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},eM=o.unstable_scheduleCallback,nM=o.unstable_NormalPriority,vn={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qf(){return{controller:new tM,data:new Map,refCount:0}}function Qo(t){t.refCount--,t.refCount===0&&eM(nM,function(){t.controller.abort()})}function w0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Jo=null;function iM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var $o=null,Wf=0,ks=0,Ur=null;function aM(t,n){if($o===null){var a=$o=[];Wf=0,ks=ld(),Ur={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Wf++,n.then(R0,R0),n}function R0(){if(--Wf===0&&(Jo=null,$o!==null)){Ur!==null&&(Ur.status="fulfilled");var t=$o;$o=null,ks=0,Ur=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var C0=bt.S;bt.S=function(t,n){if(Sg=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&aM(t,n),Jo!==null)for(var a=Kr;a!==null;)w0(a,Jo),a=a.next;if(a=t.types,a!==null){for(var r=Kr;r!==null;)w0(r,a),r=r.next;if(ks!==0){r=Jo,r===null&&(r=Jo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}C0!==null&&C0(t,n)};var qs=$t(null);function Yf(){var t=qs.current;return t!==null?t:Ze.pooledCache}function Mc(t,n){n===null?re(qs,qs.current):re(qs,n.pool)}function D0(){var t=Yf();return t===null?null:{parent:vn._currentValue,pool:t}}var Lr=Error(s(460)),jf=Error(s(474)),Ec=Error(s(542)),Tc={then:function(){}};function N0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function U0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Qi,Qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,O0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,O0(t),t}throw Ys=n,Lr}}function Ws(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ys=a,Lr):a}}var Ys=null;function L0(){if(Ys===null)throw Error(s(459));var t=Ys;return Ys=null,t}function O0(t){if(t===Lr||t===Ec)throw Error(s(483))}var Or=null,tl=0;function bc(t){var n=tl;return tl+=1,Or===null&&(Or=[]),U0(Or,t,n)}function ts(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Ac(t,n){throw n.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function z0(t){function n(K,X){if(t){var et=K.deletions;et===null?(K.deletions=[X],K.flags|=16):et.push(X)}}function a(K,X){if(!t)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function r(K){for(var X=new Map;K!==null;)K.key===null?X.set(K.index,K):X.set(K.key,K),K=K.sibling;return X}function u(K,X){return K=Sa(K,X),K.index=0,K.sibling=null,K}function f(K,X,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<X?(K.flags|=2,X):et):(K.flags|=134217730,X)):(K.flags|=1048576,X)}function x(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,X,et,mt){return X===null||X.tag!==6?(X=Bf(et,K.mode,mt),X.return=K,X):(X=u(X,et),X.return=K,X)}function B(K,X,et,mt){var Xt=et.type;return Xt===I?(K=lt(K,X,et.props.children,mt,et.key),ts(K,et),K):X!==null&&(X.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===St&&Ws(Xt)===X.type)?(X=u(X,et.props),ts(X,et),X.return=K,X):(X=mc(et.type,et.key,et.props,null,K.mode,mt),ts(X,et),X.return=K,X)}function J(K,X,et,mt){return X===null||X.tag!==4||X.stateNode.containerInfo!==et.containerInfo||X.stateNode.implementation!==et.implementation?(X=Ff(et,K.mode,mt),X.return=K,X):(X=u(X,et.children||[]),X.return=K,X)}function lt(K,X,et,mt,Xt){return X===null||X.tag!==7?(X=Fs(et,K.mode,mt,Xt),X.return=K,X):(X=u(X,et),X.return=K,X)}function gt(K,X,et){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Bf(""+X,K.mode,et),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case C:return et=mc(X.type,X.key,X.props,null,K.mode,et),ts(et,X),et.return=K,et;case w:return X=Ff(X,K.mode,et),X.return=K,X;case St:return X=Ws(X),gt(K,X,et)}if(Ct(X)||ct(X))return X=Fs(X,K.mode,et,null),X.return=K,X;if(typeof X.then=="function")return gt(K,bc(X),et);if(X.$$typeof===Y)return gt(K,Sc(K,X),et);Ac(K,X)}return null}function j(K,X,et,mt){var Xt=X!==null?X.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Xt!==null?null:b(K,X,""+et,mt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case C:return et.key===Xt?B(K,X,et,mt):null;case w:return et.key===Xt?J(K,X,et,mt):null;case St:return et=Ws(et),j(K,X,et,mt)}if(Ct(et)||ct(et))return Xt!==null?null:lt(K,X,et,mt,null);if(typeof et.then=="function")return j(K,X,bc(et),mt);if(et.$$typeof===Y)return j(K,X,Sc(K,et),mt);Ac(K,et)}return null}function it(K,X,et,mt,Xt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return K=K.get(et)||null,b(X,K,""+mt,Xt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case C:return K=K.get(mt.key===null?et:mt.key)||null,B(X,K,mt,Xt);case w:return K=K.get(mt.key===null?et:mt.key)||null,J(X,K,mt,Xt);case St:return mt=Ws(mt),it(K,X,et,mt,Xt)}if(Ct(mt)||ct(mt))return K=K.get(et)||null,lt(X,K,mt,Xt,null);if(typeof mt.then=="function")return it(K,X,et,bc(mt),Xt);if(mt.$$typeof===Y)return it(K,X,et,Sc(X,mt),Xt);Ac(X,mt)}return null}function Ot(K,X,et,mt){for(var Xt=null,we=null,te=X,oe=X=0,xn=null;te!==null&&oe<et.length;oe++){te.index>oe?(xn=te,te=null):xn=te.sibling;var Ce=j(K,te,et[oe],mt);if(Ce===null){te===null&&(te=xn);break}t&&te&&Ce.alternate===null&&n(K,te),X=f(Ce,X,oe),we===null?Xt=Ce:we.sibling=Ce,we=Ce,te=xn}if(oe===et.length)return a(K,te),ye&&Ma(K,oe),Xt;if(te===null){for(;oe<et.length;oe++)te=gt(K,et[oe],mt),te!==null&&(X=f(te,X,oe),we===null?Xt=te:we.sibling=te,we=te);return ye&&Ma(K,oe),Xt}for(te=r(te);oe<et.length;oe++)xn=it(te,K,oe,et[oe],mt),xn!==null&&(t&&(Ce=xn.alternate,Ce!==null&&te.delete(Ce.key===null?oe:Ce.key)),X=f(xn,X,oe),we===null?Xt=xn:we.sibling=xn,we=xn);return t&&te.forEach(function(xs){return n(K,xs)}),ye&&Ma(K,oe),Xt}function Yt(K,X,et,mt){if(et==null)throw Error(s(151));for(var Xt=null,we=null,te=X,oe=X=0,xn=null,Ce=et.next();te!==null&&!Ce.done;oe++,Ce=et.next()){te.index>oe?(xn=te,te=null):xn=te.sibling;var xs=j(K,te,Ce.value,mt);if(xs===null){te===null&&(te=xn);break}t&&te&&xs.alternate===null&&n(K,te),X=f(xs,X,oe),we===null?Xt=xs:we.sibling=xs,we=xs,te=xn}if(Ce.done)return a(K,te),ye&&Ma(K,oe),Xt;if(te===null){for(;!Ce.done;oe++,Ce=et.next())Ce=gt(K,Ce.value,mt),Ce!==null&&(X=f(Ce,X,oe),we===null?Xt=Ce:we.sibling=Ce,we=Ce);return ye&&Ma(K,oe),Xt}for(te=r(te);!Ce.done;oe++,Ce=et.next())Ce=it(te,K,oe,Ce.value,mt),Ce!==null&&(t&&(xn=Ce.alternate,xn!==null&&te.delete(xn.key===null?oe:xn.key)),X=f(Ce,X,oe),we===null?Xt=Ce:we.sibling=Ce,we=Ce);return t&&te.forEach(function(F1){return n(K,F1)}),ye&&Ma(K,oe),Xt}function me(K,X,et,mt){if(typeof et=="object"&&et!==null&&et.type===I&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case C:t:{for(var Xt=et.key;X!==null;){if(X.key===Xt){if(Xt=et.type,Xt===I){if(X.tag===7){a(K,X.sibling),mt=u(X,et.props.children),ts(mt,et),mt.return=K,K=mt;break t}}else if(X.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===St&&Ws(Xt)===X.type){a(K,X.sibling),mt=u(X,et.props),ts(mt,et),mt.return=K,K=mt;break t}a(K,X);break}else n(K,X);X=X.sibling}et.type===I?(mt=Fs(et.props.children,K.mode,mt,et.key),ts(mt,et),mt.return=K,K=mt):(mt=mc(et.type,et.key,et.props,null,K.mode,mt),ts(mt,et),mt.return=K,K=mt)}return x(K);case w:t:{for(Xt=et.key;X!==null;){if(X.key===Xt)if(X.tag===4&&X.stateNode.containerInfo===et.containerInfo&&X.stateNode.implementation===et.implementation){a(K,X.sibling),mt=u(X,et.children||[]),mt.return=K,K=mt;break t}else{a(K,X);break}else n(K,X);X=X.sibling}mt=Ff(et,K.mode,mt),mt.return=K,K=mt}return x(K);case St:return et=Ws(et),me(K,X,et,mt)}if(Ct(et))return Ot(K,X,et,mt);if(ct(et)){if(Xt=ct(et),typeof Xt!="function")throw Error(s(150));return et=Xt.call(et),Yt(K,X,et,mt)}if(typeof et.then=="function")return me(K,X,bc(et),mt);if(et.$$typeof===Y)return me(K,X,Sc(K,et),mt);Ac(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,X!==null&&X.tag===6?(a(K,X.sibling),mt=u(X,et),mt.return=K,K=mt):(a(K,X),mt=Bf(et,K.mode,mt),mt.return=K,K=mt),x(K)):a(K,X)}return function(K,X,et,mt){try{tl=0;var Xt=me(K,X,et,mt);return Or=null,Xt}catch(te){if(te===Lr||te===Ec)throw te;var we=ni(29,te,null,K.mode);return we.lanes=mt,we.return=K,we}finally{}}}var js=z0(!0),P0=z0(!1),es=!1;function Zf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Kf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ns(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function is(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=pc(t),x0(t,null,a),n}return dc(t,r,n,a),pc(t)}function el(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}function Qf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Jf=!1;function nl(){if(Jf){var t=Ur;if(t!==null)throw t}}function il(t,n,a,r){Jf=!1;var u=t.updateQueue;es=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var B=b,J=B.next;B.next=null,x===null?f=J:x.next=J,x=B;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,b=lt.lastBaseUpdate,b!==x&&(b===null?lt.firstBaseUpdate=J:b.next=J,lt.lastBaseUpdate=B))}if(f!==null){var gt=u.baseState;x=0,lt=J=B=null,b=f;do{var j=b.lane&-536870913,it=j!==b.lane;if(it?(Ae&j)===j:(r&j)===j){j!==0&&j===ks&&(Jf=!0),lt!==null&&(lt=lt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ot=t,Yt=b;j=n;var me=a;switch(Yt.tag){case 1:if(Ot=Yt.payload,typeof Ot=="function"){gt=Ot.call(me,gt,j);break t}gt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Yt.payload,j=typeof Ot=="function"?Ot.call(me,gt,j):Ot,j==null)break t;gt=O({},gt,j);break t;case 2:es=!0}}j=b.callback,j!==null&&(t.flags|=64,it&&(t.flags|=8192),it=u.callbacks,it===null?u.callbacks=[j]:it.push(j))}else it={lane:j,tag:b.tag,payload:b.payload,callback:b.callback,next:null},lt===null?(J=lt=it,B=gt):lt=lt.next=it,x|=j;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;it=b,b=it.next,it.next=null,u.lastBaseUpdate=it,u.shared.pending=null}}while(!0);lt===null&&(B=gt),u.baseState=B,u.firstBaseUpdate=J,u.lastBaseUpdate=lt,f===null&&(u.shared.lanes=0),us|=x,t.lanes=x,t.memoizedState=gt}}function I0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function B0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)I0(a[t],n)}var as=$t(null),wc=$t(0);function F0(t,n){t=Ca,re(wc,t),re(as,n),Ca=t|n.baseLanes}function $f(){re(wc,Ca),re(as,as.current)}function th(){Ca=wc.current,Pt(as),Pt(wc)}var Ln=$t(null),Xn=null;function ss(t){var n=t.alternate;re(On,On.current&1),re(Ln,t),Xn===null&&(n===null||as.current!==null||n.memoizedState!==null)&&(Xn=t)}function eh(t){re(On,On.current),re(Ln,t),Xn===null&&(Xn=t)}function H0(t){t.tag===22?(re(On,On.current),re(Ln,t),Xn===null&&(Xn=t)):rs()}function rs(){re(On,On.current),re(Ln,Ln.current)}function hi(t){Pt(Ln),Xn===t&&(Xn=null),Pt(On)}var On=$t(0);function al(t,n){re(Ln,Ln.current),re(On,n)}function nh(t){Pt(On),Pt(Ln),Xn===t&&(Xn=null)}function Rc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Td(a)||bd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,pe=null,qe=null,gn=null,Cc=!1,zr=!1,Zs=!1,Dc=0,sl=0,Pr=null,rM=0;function un(){throw Error(s(321))}function ih(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!fi(t[a],n[a]))return!1;return!0}function ah(t,n,a,r,u,f){return ba=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?Ev:Tv,Zs=!1,f=a(r,u),Zs=!1,zr&&(f=G0(n,a,r,u)),V0(t),f}function V0(t){bt.H=Ic;var n=qe!==null&&qe.next!==null;if(ba=0,gn=qe=pe=null,Cc=!1,sl=0,Pr=null,n)throw Error(s(300));t===null||_n||(t=t.dependencies,t!==null&&yc(t)&&(_n=!0))}function G0(t,n,a,r){pe=t;var u=0;do{if(zr&&(Pr=null),sl=0,zr=!1,25<=u)throw Error(s(301));if(u+=1,gn=qe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}bt.H=pM,f=n(a,r)}while(zr);return f}function oM(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?rl(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(pe.flags|=1024),n}function sh(){var t=Dc!==0;return Dc=0,t}function rh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function oh(t){if(Cc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Cc=!1}ba=0,gn=qe=pe=null,zr=!1,sl=Dc=0,Pr=null}function Kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?pe.memoizedState=gn=t:gn=gn.next=t,gn}function pn(){if(qe===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=gn===null?pe.memoizedState:gn.next;if(n!==null)gn=n,qe=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},gn===null?pe.memoizedState=gn=t:gn=gn.next=t}return gn}function Nc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function rl(t){var n=sl;return sl+=1,Pr===null&&(Pr=[]),t=U0(Pr,t,n),n=pe,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?Ev:Tv),t}function Uc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return rl(t);if(t.$$typeof===dt)return;if(t.$$typeof===Y)return Un(t)}throw Error(s(438,String(t)))}function lh(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Nc(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Se;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function Lc(t){var n=pn();return ch(n,qe,t)}function ch(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=x=null,B=null,J=n,lt=!1;do{var gt=J.lane&-536870913;if(gt!==J.lane?(Ae&gt)===gt:(ba&gt)===gt){var j=J.revertLane;if(j===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),gt===ks&&(lt=!0);else if((ba&j)===j){J=J.next,j===ks&&(lt=!0);continue}else gt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(b=B=gt,x=f):B=B.next=gt,pe.lanes|=j,us|=j;gt=J.action,Zs&&a(f,gt),f=J.hasEagerState?J.eagerState:a(f,gt)}else j={lane:gt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(b=B=j,x=f):B=B.next=j,pe.lanes|=gt,us|=gt;J=J.next}while(J!==null&&J!==n);if(B===null?x=f:B.next=b,!fi(f,t.memoizedState)&&(_n=!0,lt&&(a=Ur,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=B,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function uh(t){var n=pn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);fi(f,n.memoizedState)||(_n=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function X0(t,n,a){var r=pe,u=pn(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!fi((qe||u).memoizedState,a);if(x&&(u.memoizedState=a,_n=!0),u=u.queue,dh(W0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||x||gn!==null&&(gn.memoizedState.tag&1)!==0,Ir(t?9:8,{destroy:void 0},q0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,Ze===null)throw Error(s(349));f||(ba&127)!==0||k0(r,n,a)}return a}function k0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=Nc(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function q0(t,n,a,r){n.value=a,n.getSnapshot=r,Y0(n)&&j0(t)}function W0(t,n,a){return a(function(){Y0(n)&&j0(t)})}function Y0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!fi(t,a)}catch{return!0}}function j0(t){var n=Bs(t,2);n!==null&&ri(n,t,2)}function fh(t){var n=Kn();if(typeof t=="function"){var a=t;if(t=a(),Zs){Mn(!0);try{a()}finally{Mn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function Z0(t,n,a,r){return t.baseState=a,ch(t,qe,typeof r=="function"?r:Aa)}function lM(t,n,a,r,u){if(Pc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};bt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,K0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function K0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=bt.T,x={};x.types=f!==null?f.types:null,bt.T=x;try{var b=a(u,r),B=bt.S;B!==null&&B(x,b),Q0(t,n,b)}catch(J){hh(t,n,J)}finally{f!==null&&x.types!==null&&(f.types=x.types),bt.T=f}}else try{f=a(u,r),Q0(t,n,f)}catch(J){hh(t,n,J)}}function Q0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){J0(t,n,r)},function(r){return hh(t,n,r)}):J0(t,n,a)}function J0(t,n,a){n.status="fulfilled",n.value=a,$0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,K0(t,a)))}function hh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,$0(n),n=n.next;while(n!==r)}t.action=null}function $0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function tv(t,n){return n}function ev(t,n){if(ye){var a=Ze.formState;if(a!==null){t:{var r=pe;if(ye){if(tn){e:{for(var u=tn,f=Di;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ui(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){tn=Ui(u.nextSibling),r=u.data==="F!";break t}}Ja(r)}r=!1}r&&(n=a[0])}}return a=Kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tv,lastRenderedState:n},a.queue=r,a=yv.bind(null,pe,r),r.dispatch=a,r=fh(!1),f=_h.bind(null,pe,!1,r.queue),r=Kn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=lM.bind(null,pe,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function nv(t){var n=pn();return iv(n,qe,t)}function iv(t,n,a){if(n=ch(t,n,tv)[0],t=Lc(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=rl(n)}catch(x){throw x===Lr?Ec:x}else r=n;n=pn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Ir(9,{destroy:void 0},cM.bind(null,u,a),null)),[r,f,t]}function cM(t,n){t.action=n}function av(t){var n=pn(),a=qe;if(a!==null)return iv(n,a,t);pn(),n=n.memoizedState,a=pn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Ir(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=Nc(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function sv(){return pn().memoizedState}function Oc(t,n,a,r){var u=Kn();pe.flags|=t,u.memoizedState=Ir(1|n,{destroy:void 0},a,r===void 0?null:r)}function zc(t,n,a,r){var u=pn();r=r===void 0?null:r;var f=u.memoizedState.inst;qe!==null&&r!==null&&ih(r,qe.memoizedState.deps)?u.memoizedState=Ir(n,f,a,r):(pe.flags|=t,u.memoizedState=Ir(1|n,f,a,r))}function rv(t,n){Oc(8390656,8,t,n)}function dh(t,n){zc(2048,8,t,n)}function uM(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=Nc(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function ov(t){var n=pn().memoizedState;return uM({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function lv(t,n){return zc(4,2,t,n)}function cv(t,n){return zc(4,4,t,n)}function uv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function fv(t,n,a){a=a!=null?a.concat([t]):null,zc(4,4,uv.bind(null,n,t),a)}function ph(){}function hv(t,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&ih(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function dv(t,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&ih(n,r[1]))return r[0];if(r=t(),Zs){Mn(!0);try{t()}finally{Mn(!1)}}return a.memoizedState=[r,n],r}function mh(t,n,a){return a===void 0||(ba&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Eg(),pe.lanes|=t,us|=t,a)}function pv(t,n,a,r){return fi(a,n)?a:as.current!==null?(t=mh(t,a,r),fi(t,n)||(_n=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(Ae&261930)===0?(_n=!0,t.memoizedState=a):(t=Eg(),pe.lanes|=t,us|=t,n)}function mv(t,n,a,r,u){var f=jt.p;jt.p=f!==0&&8>f?f:8;var x=bt.T,b={};b.types=x!==null?x.types:null,bt.T=b,_h(t,!1,n,a);try{var B=u(),J=bt.S;if(J!==null&&J(b,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var lt=sM(B,r);ol(t,n,lt,vi(t))}else ol(t,n,r,vi(t))}catch(gt){ol(t,n,{then:function(){},status:"rejected",reason:gt},vi())}finally{jt.p=f,x!==null&&b.types!==null&&(x.types=b.types),bt.T=x}}function fM(){}function vh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=vv(t).queue;mv(t,u,n,V,a===null?fM:function(){return gv(t),a(r)})}function vv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:V,baseState:V,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:V},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function gv(t){var n=vv(t);n.next===null&&(n=t.alternate.memoizedState),ol(t,n.next.queue,{},vi())}function gh(){return Un(no)}function _v(){return pn().memoizedState}function xv(){return pn().memoizedState}function hM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=vi();t=ns(a);var r=is(n,t,a);r!==null&&(ri(r,n,a),el(r,n,a)),n={cache:qf()},t.payload=n;return}n=n.return}}function dM(t,n,a){var r=vi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Pc(t)?Sv(n,a):(a=Pf(t,n,a,r),a!==null&&(ri(a,t,r),Mv(a,n,r)))}function yv(t,n,a){var r=vi();ol(t,n,a,r)}function ol(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Pc(t))Sv(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,b=f(x,a);if(u.hasEagerState=!0,u.eagerState=b,fi(b,x))return dc(t,n,u,0),Ze===null&&hc(),!1}catch{}finally{}if(a=Pf(t,n,u,r),a!==null)return ri(a,t,r),Mv(a,n,r),!0}return!1}function _h(t,n,a,r){if(r={lane:2,revertLane:ld(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Pc(t)){if(n)throw Error(s(479))}else n=Pf(t,a,r,2),n!==null&&ri(n,t,2)}function Pc(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function Sv(t,n){zr=Cc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Mv(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}var Ic={readContext:Un,use:Uc,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},Ev={readContext:Un,use:Uc,useCallback:function(t,n){return Kn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:rv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Oc(4194308,4,uv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Oc(4194308,4,t,n)},useInsertionEffect:function(t,n){Oc(4,2,t,n)},useMemo:function(t,n){var a=Kn();n=n===void 0?null:n;var r=t();if(Zs){Mn(!0);try{t()}finally{Mn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Kn();if(a!==void 0){var u=a(n);if(Zs){Mn(!0);try{a(n)}finally{Mn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=dM.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=Kn();return t={current:t},n.memoizedState=t},useState:function(t){t=fh(t);var n=t.queue,a=yv.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:ph,useDeferredValue:function(t,n){var a=Kn();return mh(a,t,n)},useTransition:function(){var t=fh(!1);return t=mv.bind(null,pe,t.queue,!0,!1),Kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=pe,u=Kn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(Ae&127)!==0||k0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,rv(W0.bind(null,r,f,t),[t]),r.flags|=2048,Ir(9,{destroy:void 0},q0.bind(null,r,f,a,n),null),a},useId:function(){var t=Kn(),n=Ze.identifierPrefix;if(ye){var a=$i,r=Ji;a=(r&~(1<<32-Vn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Dc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=rM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:gh,useFormState:ev,useActionState:ev,useOptimistic:function(t){var n=Kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=_h.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:lh,useCacheRefresh:function(){return Kn().memoizedState=hM.bind(null,pe)},useEffectEvent:function(t){var n=Kn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Tv={readContext:Un,use:Uc,useCallback:hv,useContext:Un,useEffect:dh,useImperativeHandle:fv,useInsertionEffect:lv,useLayoutEffect:cv,useMemo:dv,useReducer:Lc,useRef:sv,useState:function(){return Lc(Aa)},useDebugValue:ph,useDeferredValue:function(t,n){var a=pn();return pv(a,qe.memoizedState,t,n)},useTransition:function(){var t=Lc(Aa)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:rl(t),n]},useSyncExternalStore:X0,useId:_v,useHostTransitionStatus:gh,useFormState:nv,useActionState:nv,useOptimistic:function(t,n){var a=pn();return Z0(a,qe,t,n)},useMemoCache:lh,useCacheRefresh:xv,useEffectEvent:ov},pM={readContext:Un,use:Uc,useCallback:hv,useContext:Un,useEffect:dh,useImperativeHandle:fv,useInsertionEffect:lv,useLayoutEffect:cv,useMemo:dv,useReducer:uh,useRef:sv,useState:function(){return uh(Aa)},useDebugValue:ph,useDeferredValue:function(t,n){var a=pn();return qe===null?mh(a,t,n):pv(a,qe.memoizedState,t,n)},useTransition:function(){var t=uh(Aa)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:rl(t),n]},useSyncExternalStore:X0,useId:_v,useHostTransitionStatus:gh,useFormState:av,useActionState:av,useOptimistic:function(t,n){var a=pn();return qe!==null?Z0(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:lh,useCacheRefresh:xv,useEffectEvent:ov};function xh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var yh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=vi(),u=ns(r);u.payload=n,a!=null&&(u.callback=a),n=is(t,u,r),n!==null&&(ri(n,t,r),el(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=vi(),u=ns(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=is(t,u,r),n!==null&&(ri(n,t,r),el(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=vi(),r=ns(a);r.tag=2,n!=null&&(r.callback=n),n=is(t,r,a),n!==null&&(ri(n,t,a),el(n,t,a))}};function bv(t,n,a,r,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Yo(a,r)||!Yo(u,f):!0}function Av(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&yh.enqueueReplaceState(n,n.state,null)}function Ks(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function wv(t){fc(t)}function Rv(t){console.error(t)}function Cv(t){fc(t)}function Bc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Dv(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Sh(t,n,a){return a=ns(a),a.tag=3,a.payload={element:null},a.callback=function(){Bc(t,n)},a}function Nv(t){return t=ns(t),t.tag=3,t}function Uv(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){Dv(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Dv(n,a,r),typeof u!="function"&&(fs===null?fs=new Set([this]):fs.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function mM(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Gs(n,a,u,!0),a=Ln.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Xn===null?su():a.alternate===null&&fn===0&&(fn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Tc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),sd(t,r,u)),!1;case 22:return a.flags|=65536,r===Tc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),sd(t,r,u)),!1}throw Error(s(435,a.tag))}return sd(t,r,u),su(),!1}if(ye)return n=Ln.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Vf&&(t=Error(s(422),{cause:r}),Ko(wi(t,a)))):(r!==Vf&&(n=Error(s(423),{cause:r}),Ko(wi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=wi(r,a),u=Sh(t.stateNode,r,u),Qf(t,u),fn!==4&&(fn=2)),!1;var f=Error(s(520),{cause:r});if(f=wi(f,a),ml===null?ml=[f]:ml.push(f),fn!==4&&(fn=2),n===null)return!0;r=wi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Sh(a.stateNode,r,t),Qf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(fs===null||!fs.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Nv(u),Uv(u,t,a,r),Qf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Mh=Error(s(461)),_n=!1;function Tn(t,n,a,r){n.child=t===null?P0(n,null,a,r):js(n,t.child,a,r)}function Lv(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var b in r)b!=="ref"&&(x[b]=r[b])}else x=r;return Xs(n),r=ah(t,n,a,x,f,u),b=sh(),t!==null&&!_n?(rh(t,n,u),wa(t,n,u)):(ye&&b&&gc(n),n.flags|=1,Tn(t,n,r,u),n.child)}function Ov(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!If(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,zv(t,n,f,r,u)):(t=mc(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Dh(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Yo,a(x,r)&&t.ref===n.ref)return wa(t,n,u)}return n.flags|=1,t=Sa(f,r),t.ref=n.ref,t.return=n,n.child=t}function zv(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Yo(f,r)&&t.ref===n.ref)if(_n=!1,n.pendingProps=r=f,Dh(t,u))(t.flags&131072)!==0&&(_n=!0);else return n.lanes=t.lanes,wa(t,n,u)}return Eh(t,n,a,r,u)}function Pv(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Iv(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Mc(n,f!==null?f.cachePool:null),f!==null?F0(n,f):$f(),H0(n);else return r=n.lanes=536870912,Iv(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Mc(n,f.cachePool),F0(n,f),rs(),n.memoizedState=null):(t!==null&&Mc(n,null),$f(),rs());return Tn(t,n,u,a),n.child}function ll(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Iv(t,n,a,r,u){var f=Yf();return f=f===null?null:{parent:vn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Mc(n,null),$f(),H0(n),t!==null&&Gs(t,n,r,!0),n.childLanes=u,null}function Fc(t,n){return n=Hc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Bv(t,n,a){return js(n,t.child,null,a),t=Fc(n,n.pendingProps),t.flags|=2,hi(n),n.memoizedState=null,t}function vM(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(r.mode==="hidden")return t=Fc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ll(null,t);if(eh(n),(t=tn)?(t=u_(t,Di),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ka!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=S0(t),a.return=n,n.child=a,Rn=n,tn=null)):t=null,t===null)throw Ja(n);return n.lanes=536870912,null}return Fc(n,r)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(eh(n),u)if(n.flags&256)n.flags&=-257,n=Bv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(_n||Gs(t,n,a,!1),u=(a&t.childLanes)!==0,_n||u){if(as.current===null){if(r=Ze,r!==null&&(x=ut(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Bs(t,x),ri(r,t,x),Mh;su()}n=Bv(t,n,a)}else t=f.treeContext,tn=Ui(x.nextSibling),Rn=n,ye=!0,Qa=null,Di=!1,t!==null&&T0(n,t),n=Fc(n,r),n.flags|=134221824;return n}return t=Sa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Br(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Eh(t,n,a,r,u){return Xs(n),a=ah(t,n,a,r,void 0,u),r=sh(),t!==null&&!_n?(rh(t,n,u),wa(t,n,u)):(ye&&r&&gc(n),n.flags|=1,Tn(t,n,a,u),n.child)}function Fv(t,n,a,r,u,f){return Xs(n),n.updateQueue=null,a=G0(n,r,a,u),V0(t),r=sh(),t!==null&&!_n?(rh(t,n,f),wa(t,n,f)):(ye&&r&&gc(n),n.flags|=1,Tn(t,n,a,f),n.child)}function Hv(t,n,a,r,u){if(Xs(n),n.stateNode===null){var f=Rr,x=a.contextType;typeof x=="object"&&x!==null&&(f=Un(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=yh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Zf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Un(x):Rr,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(xh(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&yh.enqueueReplaceState(f,f.state,null),il(n,r,f,u),nl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,B=Ks(a,b);f.props=B;var J=f.context,lt=a.contextType;x=Rr,typeof lt=="object"&&lt!==null&&(x=Un(lt));var gt=a.getDerivedStateFromProps;lt=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||J!==x)&&Av(n,f,r,x),es=!1;var j=n.memoizedState;f.state=j,il(n,r,f,u),nl(),J=n.memoizedState,b||j!==J||es?(typeof gt=="function"&&(xh(n,a,gt,r),J=n.memoizedState),(B=es||bv(n,a,B,r,j,J,x))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=x,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Kf(t,n),x=n.memoizedProps,lt=Ks(a,x),f.props=lt,gt=n.pendingProps,j=f.context,J=a.contextType,B=Rr,typeof J=="object"&&J!==null&&(B=Un(J)),b=a.getDerivedStateFromProps,(J=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==gt||j!==B)&&Av(n,f,r,B),es=!1,j=n.memoizedState,f.state=j,il(n,r,f,u),nl();var it=n.memoizedState;x!==gt||j!==it||es||t!==null&&t.dependencies!==null&&yc(t.dependencies)?(typeof b=="function"&&(xh(n,a,b,r),it=n.memoizedState),(lt=es||bv(n,a,lt,r,j,it,B)||t!==null&&t.dependencies!==null&&yc(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,it,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,it,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),f.props=r,f.state=it,f.context=B,r=lt):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Br(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=js(n,t.child,null,u),n.child=js(n,null,a,u)):Tn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=wa(t,n,u),t}function Vv(t,n,a,r){return Hs(),n.flags|=256,Tn(t,n,a,r),n.child}var Th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bh(t){return{baseLanes:t,cachePool:D0()}}function Ah(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=mi),t}function Gv(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(On.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(u?ss(n):rs(),(t=tn)?(t=u_(t,Di),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ka!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=S0(t),a.return=n,n.child=a,Rn=n,tn=null)):t=null,t===null)throw Ja(n);return bd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(rs(),u=n.mode,f=Hc({mode:"hidden",children:f},u),r=Fs(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=bh(a),r.childLanes=Ah(t,x,a),n.memoizedState=Th,ll(null,r)):(ss(n),wh(n,f))}var b=t.memoizedState;if(b!==null){var B=b.dehydrated;if(B!==null)return gM(t,n,f,x,r,B,b,a)}return u?(rs(),u=r.fallback,f=n.mode,b=t.child,B=b.sibling,r=Sa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,B!==null?u=Sa(B,u):(u=Fs(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,ll(null,r),r=n.child,u=t.child.memoizedState,u===null?u=bh(a):(f=u.cachePool,f!==null?(b=vn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=D0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=Ah(t,x,a),n.memoizedState=Th,ll(t.child,r)):(ss(n),a=t.child,t=a.sibling,a=Sa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function wh(t,n){return n=Hc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Hc(t,n){return t=ni(22,t,null,n),t.lanes=0,t}function Vc(t,n,a){return js(n,t.child,null,a),t=wh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function gM(t,n,a,r,u,f,x,b){if(a)return n.flags&256?(ss(n),n.flags&=-257,Vc(t,n,b)):n.memoizedState!==null?(rs(),n.child=t.child,n.flags|=128,null):(rs(),f=u.fallback,x=n.mode,u=Hc({mode:"visible",children:u.children},x),f=Fs(f,x,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,js(n,t.child,null,b),u=n.child,u.memoizedState=bh(b),u.childLanes=Ah(t,r,b),n.memoizedState=Th,ll(null,u));if(ss(n),bd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Ko({value:u,source:null,stack:null})),Vc(t,n,b)}if(_n||Gs(t,n,b,!1),r=(b&t.childLanes)!==0,_n||r){if(as.current!==null)return Vc(t,n,b);if(r=Ze,r!==null&&(u=ut(r,b),u!==0&&u!==x.retryLane))throw x.retryLane=u,Bs(t,u),ri(r,t,u),Mh;return Td(f)||su(),Vc(t,n,b)}return Td(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,tn=Ui(f.nextSibling),Rn=n,ye=!0,Qa=null,Di=!1,t!==null&&T0(n,t),n=wh(n,u.children),n.flags|=134221824,n)}function Xv(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),xc(t.return,n,a)}function kv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Rc(a)===null&&(n=t),t=t.sibling}return n}function Gc(t,n,a,r,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function Rh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Ch(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var x=On.current;if(n.flags&128)return al(n,x),null;var b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,al(n,x),u==="backwards"&&t!==null?(Rh(t),Tn(t,n,r,a),Rh(t)):Tn(t,n,r,a),r=ye?Zo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Xv(t,a,n);else if(t.tag===19)Xv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=kv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Rh(n)),Gc(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Rc(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Gc(n,!0,a,null,f,r);break;case"together":Gc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=kv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Gc(n,!1,u,a,f,r)}return n.child}function qv(t,n,a){var r=n.pendingProps;return $a(n,n.type,r.value),Tn(t,n,r.children,a),n.child}function wa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),us|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Gs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Sa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Sa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Dh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&yc(t)))}function _M(t,n,a){switch(n.tag){case 3:P(n,n.stateNode.containerInfo),$a(n,vn,t.memoizedState.cache),Hs();break;case 27:case 5:ot(n);break;case 4:P(n,n.stateNode.containerInfo);break;case 10:$a(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,eh(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ss(n),n.flags|=128,null;r=Gs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?Gv(t,n,a):(ss(n),t=wa(t,n,a),t!==null?t.sibling:null)}ss(n);break;case 19:if(n.flags&128)return Ch(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Gs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Ch(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),al(n,On.current),r)break;return null;case 22:return n.lanes=0,Pv(t,n,a,n.pendingProps);case 24:$a(n,vn,t.memoizedState.cache)}return wa(t,n,a)}function Wv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)_n=!0;else{if(!Dh(t,a)&&(n.flags&128)===0)return _n=!1,_M(t,n,a);_n=(t.flags&131072)!==0}else _n=!1,ye&&(n.flags&1048576)!==0&&E0(n,Zo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ws(n.elementType),n.type=t,typeof t=="function")If(t)?(r=Ks(t,r),n.tag=1,n=Hv(null,n,t,r,a)):(n.tag=0,n=Eh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===W){n.tag=11,n=Lv(null,n,t,r,a);break t}else if(u===xt){n.tag=14,n=Ov(null,n,t,r,a);break t}else if(u===Y){n.tag=10,n.type=t,n=qv(null,n,a);break t}}throw n=zt(t)||t,Error(s(306,n,""))}}return n;case 0:return Eh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Ks(r,n.pendingProps),Hv(t,n,r,u,a);case 3:t:{if(P(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Kf(t,n),il(n,r,null,a);var x=n.memoizedState;if(r=x.cache,$a(n,vn,r),r!==f.cache&&kf(n,[vn],a,!0),nl(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Vv(t,n,r,a);break t}else if(r!==u){u=wi(Error(s(424)),n),Ko(u),n=Vv(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(tn=Ui(t.firstChild),Rn=n,ye=!0,Qa=null,Di=!0,a=P0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Hs(),r===u){n=wa(t,n,a);break t}Tn(t,n,r,a)}n=n.child}return n;case 26:return Br(t,n),t===null?(a=g_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Kg(n.type,n.pendingProps,je.current,n)):n.memoizedState=g_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ot(n),t===null&&ye&&(r=n.stateNode=d_(n.type,n.pendingProps,je.current),Rn=n,Di=!0,u=tn,ps(n.type)?(Ad=u,tn=Ui(r.firstChild)):tn=u),Tn(t,n,n.pendingProps.children,a),Br(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((u=r=tn)&&(r=h1(r,n.type,n.pendingProps,Di),r!==null?(n.stateNode=r,Rn=n,tn=Ui(r.firstChild),Di=!1,u=!0):u=!1),u||Ja(n)),ot(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,r=f.children,gd(u,f)?r=null:x!==null&&gd(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=ah(t,n,oM,null,null,a),no._currentValue=u),Br(t,n),Tn(t,n,r,a),n.child;case 6:return t===null&&ye&&((t=a=tn)&&(a=d1(a,n.pendingProps,Di),a!==null?(n.stateNode=a,Rn=n,tn=null,t=!0):t=!1),t||Ja(n)),null;case 13:return Gv(t,n,a);case 4:return P(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=js(n,null,r,a):Tn(t,n,r,a),n.child;case 11:return Lv(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Br(t,n),Tn(t,n,r,a),n.child;case 8:return Tn(t,n,n.pendingProps.children,a),n.child;case 12:return Tn(t,n,n.pendingProps.children,a),n.child;case 10:return qv(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Xs(n),u=Un(u),r=r(u),n.flags|=1,Tn(t,n,r,a),n.child;case 14:return Ov(t,n,n.type,n.pendingProps,a);case 15:return zv(t,n,n.type,n.pendingProps,a);case 19:return Ch(t,n,a);case 31:return vM(t,n,a);case 22:return Pv(t,n,a,n.pendingProps);case 24:return Xs(n),r=Un(vn),t===null?(u=Yf(),u===null&&(u=Ze,f=qf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Zf(n),$a(n,vn,u)):((t.lanes&a)!==0&&(Kf(t,n),il(n,null,null,a),nl()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),$a(n,vn,r)):(r=f.cache,$a(n,vn,r),r!==u.cache&&kf(n,[vn],a,!0))),Tn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&gc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Br(t,n),Tn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ra(t){t.flags|=4}function Nh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?S_(n,r):S_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(wg())t.flags|=8192;else throw Ys=Tc,jf}else t.flags&=-16777217}function Yv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!M_(n))if(wg())t.flags|=8192;else throw Ys=Tc,jf}function Xc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ec():536870912,t.lanes|=n,Xr|=n)}function cl(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function en(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function xM(t,n,a){var r=n.pendingProps;switch(Hf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ta(vn),R(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Nr(n)?Ra(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Gf())),en(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Ra(n),f!==null?(en(n),Yv(n,f)):(en(n),Nh(n,u,null,r,a))):f?f!==t.memoizedState?(Ra(n),en(n),Yv(n,f)):(en(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ra(n),en(n),Nh(n,u,t,r,a)),null;case 27:if(vt(n),a=je.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}t=Gt.current,Nr(n)?b0(n):(t=d_(u,r,a),n.stateNode=t,Ra(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(vt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,Nr(n))b0(n);else{var x=yl(je.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(u,{is:r.is}):x.createElement(u)}}f[Ut]=n,f[Wt]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Pn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ra(n)}}return en(n),n.subtreeFlags&=-33554433,Nh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=je.current,Nr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Rn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Wg(t.nodeValue,a)),t||Ja(n,!0)}else t=yl(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return en(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Nr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else Hs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),t=!1}else a=Gf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(hi(n),n):(hi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return en(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Nr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ut]=n}else Hs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),u=!1}else u=Gf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(hi(n),n):(hi(n),null)}return hi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Xc(n,n.updateQueue),en(n),null);case 4:return R(),t===null&&hd(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return Ta(n.type),en(n),null;case 19:if(nh(n),r=n.memoizedState,r===null)return en(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)cl(r,!1);else{if(fn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Rc(t),f!==null){for(n.flags|=128,cl(r,!1),t=f.updateQueue,n.updateQueue=t,Xc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)y0(a,t),a=a.sibling;return al(n,On.current&1|2),ye&&Ma(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&q()>eu&&(n.flags|=128,u=!0,cl(r,!1),n.lanes=4194304)}else{if(!u)if(t=Rc(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Xc(n,t),cl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ye)return en(n),null}else 2*q()-r.renderingStartTime>eu&&a!==536870912&&(n.flags|=128,u=!0,cl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,f=On.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?al(n,f):(a=f,re(Ln,n),re(On,a),Xn===null&&(Xn=n)),ye&&Ma(n,r.treeForkCount),t}return en(n),null;case 22:case 23:return hi(n),th(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&Xc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Pt(qs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(vn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(s(156,n.tag))}function yM(t,n){switch(Hf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(vn),R(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return vt(n),null;case 31:if(n.memoizedState!==null){if(hi(n),n.alternate===null)throw Error(s(340));Hs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(hi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Hs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return nh(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return R(),null;case 10:return Ta(n.type),null;case 22:case 23:return hi(n),th(),t!==null&&Pt(qs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(vn),null;case 25:return null;default:return null}}function jv(t,n){switch(Hf(n),n.tag){case 3:Ta(vn),R();break;case 26:case 27:case 5:vt(n);break;case 4:R();break;case 31:n.memoizedState!==null&&hi(n);break;case 13:hi(n);break;case 19:nh(n);break;case 10:Ta(n.type);break;case 22:case 23:hi(n),th(),t!==null&&Pt(qs);break;case 24:Ta(vn)}}function ul(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==u)}}catch(b){Ve(n,n.return,b)}}function os(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var x=r.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,u=n;var B=a,J=b;try{J()}catch(lt){Ve(u,B,lt)}}}r=r.next}while(r!==f)}}catch(lt){Ve(n,n.return,lt)}}function Zv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{B0(n,a)}catch(r){Ve(t,t.return,r)}}}function Kv(t,n,a){a.props=Ks(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(t,n,r)}}function ta(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=xa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=i_(f)),r=u.ref;break;case 7:if(t.stateNode===null){var x=new gi(t);m(t.child,!1,u1,x,void 0,void 0),t.stateNode=x}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ve(t,n,b)}}function zn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ve(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ve(t,n,u)}else a.current=null}function kc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)c_(t.stateNode,n[a])}function Qv(t){for(var n=t.return;n!==null&&(Lh(n)&&c_(t.stateNode,n.stateNode),!Uh(n));)n=n.return}function fl(t){for(var n=t.return;n!==null&&(Lh(n)&&f1(t.stateNode,n.stateNode),!Uh(n));)n=n.return}function Uh(t){return t.tag===5||t.tag===3||t.tag===27}function Lh(t){return t&&t.tag===7&&t.stateNode!==null}function Oh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ve(t,t.return,u)}}function zh(t,n,a){try{var r=t.stateNode;WM(r,t.type,a,n),r[Wt]=n}catch(u){Ve(t,t.return,u)}}function Jv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ps(t.type)||t.tag===4}function Ph(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Jv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ps(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ih(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Qi)),kc(t,r),Le=!0;else if(u!==4&&(u===27&&(kc(t,r),r=null,ps(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Ih(t,n,a,r),t=t.sibling;t!==null;)Ih(t,n,a,r),t=t.sibling}function qc(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),kc(t,r),Le=!0;else if(u!==4&&(u===27&&(kc(t,r),r=null,ps(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(qc(t,n,a,r),t=t.sibling;t!==null;)qc(t,n,a,r),t=t.sibling}function $v(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Pn(n,r,a),n[Ut]=t,n[Wt]=a}catch(f){Ve(t,t.return,f)}}var Wc=!1,di=null;function tg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Wc=!0)}var ea=null;function eg(){var t=ea;return ea=null,t}var ii=0;function Fr(t,n,a,r,u){return ii=0,ng(t.child,n,a,r,u)}function ng(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(r!==null){var b=yd(x);r.push(b),b.view&&(f=!0)}else f||yd(x).view&&(f=!0);Wc=!0,e_(x,ii===0?n:n+"_"+ii,a),ii++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||ng(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function na(t,n){for(;t!==null;)t.tag===5?n_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||na(t.child,n)),t=t.sibling}function Yc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Yc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ya(n.default,n.share),n!=="none"&&(Fr(t,a,n,null,!1)||na(t.child,!1))}t=t.sibling}}function Bh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=xa(r,a),f=ya(r.default,a.paired?r.share:r.enter);f!=="none"?Fr(t,u,f,null,!1)?(Yc(t),a.paired||n||Yr(t,r.onEnter)):na(t.child,!1):Yc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Bh(t,n),t=t.sibling;else Yc(t)}function Fh(t){if(di!==null&&di.size!==0){var n=di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=ya(a.default,a.share);if(f!=="none"&&(Fr(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Yr(t,a.onShare)):na(t.child,!1)),n.delete(r),n.size===0)break}}}Fh(t)}t=t.sibling}}}function Hh(t){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode),r=di!==null?di.get(a):void 0,u=ya(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Fr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,di.delete(a),Yr(t,n.onShare)):Yr(t,n.onExit):na(t.child,!1)),di!==null&&Fh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Hh(t),t=t.sibling;else di!==null&&Fh(t)}function ig(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode);n=ya(n.default,n.update),t.flags&=-5,n!=="none"&&Fr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&ig(t);t=t.sibling}}function Vh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,na(t.child,!1))}Vh(t)}t=t.sibling}}function jc(t){if(t.tag===30)t.stateNode.paired=null,na(t.child,!1),Vh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)jc(t),t=t.sibling;else Vh(t)}function ag(t){for(t=t.child;t!==null;)t.tag===30?na(t.child,!1):(t.subtreeFlags&33554432)!==0&&ag(t),t=t.sibling}function Gh(t,n,a,r,u,f,x){for(var b=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&ii<f.length){var J=f[ii],lt=yd(B);(J.view||lt.view)&&(b=!0);var gt;if(gt=(t.flags&4)===0)if(lt.clip)gt=!0;else{gt=J.rect;var j=lt.rect;gt=gt.y!==j.y||gt.x!==j.x||gt.height!==j.height||gt.width!==j.width}gt&&(t.flags|=4),lt.abs?lt=!J.abs:(J=J.rect,lt=lt.rect,lt=J.height!==lt.height||J.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&e_(B,ii===0?a:a+"_"+ii,u),b&&(t.flags&4)!==0||(ea===null&&(ea=[]),ea.push(B,ii===0?r:r+"_"+ii,n.memoizedProps)),ii++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Gh(t,n.child,a,r,u,f,x)&&(b=!0));n=n.sibling}return b}function sg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=xa(a,r),f=ya(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;ii=0,u=Gh(r,b,u,u,f,x,!1),(t.flags&4)!==0&&u&&Yr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&sg(t);t=t.sibling}}var Cn=!1,Fe=!1,ia=!1,Xh=!1,rg=typeof WeakSet=="function"?WeakSet:Set,Dn=null,aa=!1,hl=!1,Zc=!1,kh=!1;function SM(t,n,a){if(t=t.containerInfo,md=io,t=u0(t),Df(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var b=0,B=-1,J=-1,lt=0,gt=0,j=t,it=null;e:for(;;){for(var Ot;j!==r||f!==0&&j.nodeType!==3||(B=b+f),j!==x||u!==0&&j.nodeType!==3||(J=b+u),j.nodeType===3&&(b+=j.nodeValue.length),(Ot=j.firstChild)!==null;)it=j,j=Ot;for(;;){if(j===t)break e;if(it===r&&++lt===f&&(B=b),it===x&&++gt===u&&(J=b),(Ot=j.nextSibling)!==null)break;j=it,it=j.parentNode}j=Ot}r=B===-1||J===-1?null:{start:B,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(vd={focusedElem:t,selectionRange:r},io=!1,a=(a&335544064)===a,Dn=n,n=a?9270:1024;Dn!==null;){if(t=Dn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Hh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&tg(t),Kc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Hh(r),Kc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&tg(t),Kc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Dn=r):(a&&ig(t),Kc(a))}}di=null}function Kc(t){for(;Dn!==null;){var n=Dn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var x=Ks(n.type,u);a=f.getSnapshotBeforeUpdate(x,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ve(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Ed(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Ed(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=xa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ya(u.default,u.update),u!=="none"&&Fr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Dn=r;break}Dn=n.return}}function og(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:sa(t,a),r&4&&ul(5,a);break;case 1:if(sa(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Ve(a,a.return,x)}else{var u=Ks(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Ve(a,a.return,x)}}r&64&&Zv(a),r&512&&ta(a,a.return);break;case 3:if(sa(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{B0(t,n)}catch(x){Ve(a,a.return,x)}}break;case 27:n===null&&r&4&&$v(a);case 26:case 5:sa(t,a),n===null&&r&4&&Oh(a),r&512&&ta(a,a.return);break;case 12:sa(t,a);break;case 31:sa(t,a),r&4&&fg(t,a);break;case 13:sa(t,a),r&4&&hg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=LM.bind(null,a),p1(t,a))));break;case 22:if(r=a.memoizedState!==null||Cn,!r){var f=n!==null&&n.memoizedState!==null||Fe;n=Cn,u=Fe,Cn=r,(Fe=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Gi(t,a,r)):sa(t,a),Cn=n,Fe=u}break;case 30:sa(t,a),r&512&&ta(a,a.return);break;case 7:r&512&&ta(a,a.return);default:sa(t,a)}}function qh(t,n){for(t=t.child;t!==null;)lg(t,n),t=t.sibling}function lg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){Ve(t,t.return,B)}Wh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(B){Ve(t,t.return,B)}break;case 18:try{var b=t.stateNode;n?t_(b,!0):t_(t.stateNode,!1)}catch(B){Ve(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&qh(t,n);break;default:qh(t,n)}}function Wh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:lg(a,r);break t;case 22:a.memoizedState===null&&Wh(a,r);break t;default:Wh(a,r)}}t=t.sibling}}function cg(t){var n=t.alternate;n!==null&&(t.alternate=null,cg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ne(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var sn=null,ai=!1;function Hi(t,n,a){for(a=a.child;a!==null;)ug(t,n,a),a=a.sibling}function ug(t,n,a){if(on&&typeof on.onCommitFiberUnmount=="function")try{on.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Fe||zn(a,n),Hi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||zn(a,n),fl(a);var r=sn,u=ai;ps(a.type)&&(sn=a.stateNode,ai=!1),Hi(t,n,a),p_(a.stateNode,a.type,a.memoizedProps),sn=r,ai=u;break;case 5:Fe||zn(a,n),fl(a);case 6:if(a.tag===6&&fl(a),r=sn,u=ai,sn=null,Hi(t,n,a),sn=r,ai=u,sn!==null)if(ai)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(a.stateNode),Le=!0}catch(f){Ve(a,n,f)}else try{sn.removeChild(a.stateNode),Le=!0}catch(f){Ve(a,n,f)}break;case 18:sn!==null&&(ai?(t=sn,$g(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),ao(t)):$g(sn,a.stateNode));break;case 4:r=sn,u=ai,sn=a.stateNode.containerInfo,ai=!0,Hi(t,n,a),sn=r,ai=u;break;case 0:case 11:case 14:case 15:os(2,a,n),Fe||os(4,a,n),Hi(t,n,a);break;case 1:Fe||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Kv(a,n,r)),Hi(t,n,a);break;case 21:Hi(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Hi(t,n,a),Fe=r;break;case 30:zn(a,n),Hi(t,n,a);break;case 7:Fe||zn(a,n),Hi(t,n,a);break;default:Hi(t,n,a)}}function fg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ao(t)}catch(a){Ve(n,n.return,a)}}}function hg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ao(t)}catch(a){Ve(n,n.return,a)}}function MM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new rg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new rg),n;default:throw Error(s(435,t.tag))}}function Qc(t,n){var a=MM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=OM.bind(null,t,r);r.then(u,u)}})}function Qn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],x=t,b=n,B=b;t:for(;B!==null;){switch(B.tag){case 27:if(ps(B.type)){sn=B.stateNode,ai=!1;break t}break;case 5:sn=B.stateNode,ai=!1;break t;case 3:case 4:sn=B.stateNode.containerInfo,ai=!0;break t}B=B.return}if(sn===null)throw Error(s(160));ug(x,b,f),sn=null,ai=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)dg(n,t,a),n=n.sibling}var Vi=null;function dg(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var x=r[f];x.ref.impl=x.nextImpl}Qn(n,t,a),Jn(t),u&4&&(os(3,t,t.return),ul(3,t),os(5,t,t.return));break;case 1:Qn(n,t,a),Jn(t),u&512&&(Fe||r===null||zn(r,r.return)),u&64&&Cn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Vi,Qn(n,t,a),Jn(t),u&512&&(Fe||r===null||zn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Cn)t.stateNode=Kg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[ze]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Pn(r,n,a),r[Ut]=t,Ue(r),n=r;break t;case"link":if(f=y_("link","href",u).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}r=u.createElement(n),Pn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=y_("meta","content",u).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}r=u.createElement(n),Pn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,Ue(r),n=r}t.stateNode=n}else Cn||Dd(f,t.type,t.stateNode);else t.stateNode=x_(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):u.count--,a===null?Cn||Dd(f,t.type,t.stateNode):x_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&zh(t,t.memoizedProps,r.memoizedProps);break;case 27:Qn(n,t,a),Jn(t),u&512&&(Fe||r===null||zn(r,r.return)),r!==null&&u&4&&zh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ia,ia=!1,Qn(n,t,a),ia=f,Jn(t),u&512&&(Fe||r===null||zn(r,r.return)),t.flags&32){n=t.stateNode;try{Sr(n,""),Le=!0}catch(lt){Ve(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,zh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Xh=!0);break;case 6:if(Qn(n,t,a),Jn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(lt){Ve(t,t.return,lt)}}break;case 3:if(Le=!1,hu=null,f=Vi,Vi=Sl(n.containerInfo),Qn(n,t,a),Vi=f,Jn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{ao(n.containerInfo)}catch(lt){Ve(t,t.return,lt)}Xh&&(Xh=!1,pg(t)),Le=!1;break;case 4:u=ia,ia=Cn,r=Om(),f=Vi,Vi=Sl(t.stateNode.containerInfo),Qn(n,t,a),Jn(t),Vi=f,Le&&hl&&(Zc=!0),Le=r,ia=u;break;case 12:Qn(n,t,a),Jn(t);break;case 31:Qn(n,t,a),Jn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Qc(t,n)));break;case 13:Qn(n,t,a),Jn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(tu=q()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Qc(t,n)));break;case 22:f=t.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var b=Cn,B=Fe,J=ia;Cn=b||f,ia=J||f,Fe=B||x,Qn(n,t,a),Fe=B,ia=J,Cn=b,Jn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||x||Cn||Fe||(n=x||Fe,a=Cn,r=Fe,Cn=f||Cn,Fe=n,ls(t,2),Cn=a,Fe=r),!f&&ia||qh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Qc(t,a))));break;case 19:Qn(n,t,a),Jn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Qc(t,n)));break;case 30:u&512&&(Fe||r===null||zn(r,r.return)),u=Om(),f=hl,x=(a&335544064)===a,b=t.memoizedProps,hl=x&&ya(b.default,b.update)!=="none",Qn(n,t,a),Jn(t),x&&r!==null&&Le&&(t.flags|=4),hl=f,Le=u;break;case 21:break;case 7:u&512&&(Fe||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Qn(n,t,a),Jn(t)}}function Jn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Jv(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(Lh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(Uh(u))break;u=u.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,B=Ph(t);qc(t,B,b,x);break;case 5:var J=a.stateNode;a.flags&32&&(Sr(J,""),a.flags&=-33);var lt=Ph(t);qc(t,lt,J,x);break;case 3:case 4:var gt=a.stateNode.containerInfo,j=Ph(t);Ih(t,j,gt,x);break;default:throw Error(s(161))}}catch(it){Ve(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function pg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;pg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,io=!0,n.reset(),io=!1),t=t.sibling}}function Hr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)mg(n,t),n=n.sibling;else sg(n)}function mg(t,n){var a=t.alternate;if(a===null)Bh(t,!1);else switch(t.tag){case 3:if(kh=aa=!1,eg(),Hr(n,t),!aa&&!Zc){if(t=ea,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];n_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),kh=!0}ea=null;break;case 5:Hr(n,t);break;case 4:r=aa,aa=!1,Hr(n,t),aa&&(Zc=!0),aa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Bh(t,!1):Hr(n,t));break;case 30:r=aa,u=eg(),aa=!1,Hr(n,t),aa&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=xa(f,x),x=xa(a.memoizedProps,x);var b=ya(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ii=0,n=Gh(t,a,n,x,b,f,!0),ii!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Yr(t,t.memoizedProps.onUpdate),ea=u):u!==null&&(u.push.apply(u,ea),ea=u),aa=(t.flags&32)!==0?!0:r;break;default:Hr(n,t)}}function sa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)og(t,n.alternate,n),n=n.sibling}function ls(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:os(4,a,a.return),ls(a,r);break;case 1:zn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Kv(a,a.return,u),ls(a,r);break;case 27:(r&2)!==0&&p_(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||fl(a),ls(a,r);break;case 6:fl(a);break;case 26:zn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Fe||u.parentNode.removeChild(u),ls(a,r);break;case 22:a.memoizedState===null&&ls(a,r);break;case 30:zn(a,a.return),ls(a,r);break;case 7:zn(a,a.return);default:ls(a,r)}t=t.sibling}}function Gi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,x=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Gi(u,f,a),ul(4,f);break;case 1:if(Gi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){Ve(r,r.return,lt)}if(r=f,u=r.updateQueue,u!==null){var B=r.stateNode;try{var J=u.shared.hiddenCallbacks;if(J!==null)for(u.shared.hiddenCallbacks=null,u=0;u<J.length;u++)I0(J[u],B)}catch(lt){Ve(r,r.return,lt)}}b&&x&64&&Zv(f),ta(f,f.return);break;case 27:(a&2)!==0&&$v(f);case 5:f.tag!==5&&f.tag!==27||Qv(f),Gi(u,f,a),b&&r===null&&x&4&&Oh(f),ta(f,f.return);break;case 6:Qv(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Cn||Dd(Sl(B.ownerDocument),f.type,B),Gi(u,f,a),b&&r===null&&x&4&&Oh(f),ta(f,f.return);break;case 12:Gi(u,f,a);break;case 31:Gi(u,f,a),b&&x&4&&fg(u,f);break;case 13:Gi(u,f,a),b&&x&4&&hg(u,f);break;case 22:f.memoizedState===null&&Gi(u,f,a),ta(f,f.return);break;case 30:Gi(u,f,a),ta(f,f.return);break;case 7:ta(f,f.return);default:Gi(u,f,a)}n=n.sibling}}function Yh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Qo(a))}function jh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Qo(t))}function Ni(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)vg(t,n,a,r),n=n.sibling;else u&&ag(n)}function vg(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&jc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ni(t,n,a,r),f&2048&&ul(9,n);break;case 1:Ni(t,n,a,r);break;case 3:Ni(t,n,a,r),u&&kh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Qo(f)));break;case 12:if(f&2048){Ni(t,n,a,r),f=n.stateNode;try{var x=n.memoizedProps,b=x.id,B=x.onPostCommit;typeof B=="function"&&B(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){Ve(n,n.return,J)}}else Ni(t,n,a,r);break;case 31:Ni(t,n,a,r);break;case 13:Ni(t,n,a,r);break;case 23:break;case 22:x=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&jc(b),x._visibility&2?Ni(t,n,a,r):dl(t,n)):(u&&b!==null&&b.memoizedState!==null&&jc(n),x._visibility&2?Ni(t,n,a,r):(x._visibility|=2,Vr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Yh(b,n);break;case 24:Ni(t,n,a,r),f&2048&&jh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(na(f.child,!0),na(n.child,!0))),Ni(t,n,a,r);break;default:Ni(t,n,a,r)}}function Vr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,b=a,B=r,J=x.flags;switch(x.tag){case 0:case 11:case 15:Vr(f,x,b,B,u),ul(8,x);break;case 23:break;case 22:var lt=x.stateNode;x.memoizedState!==null?lt._visibility&2?Vr(f,x,b,B,u):dl(f,x):(lt._visibility|=2,Vr(f,x,b,B,u)),u&&J&2048&&Yh(x.alternate,x);break;case 24:Vr(f,x,b,B,u),u&&J&2048&&jh(x.alternate,x);break;default:Vr(f,x,b,B,u)}n=n.sibling}}function dl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:dl(a,r),u&2048&&Yh(r.alternate,r);break;case 24:dl(a,r),u&2048&&jh(r.alternate,r);break;default:dl(a,r)}n=n.sibling}}var Qs=8192;function Js(t,n,a){if(t.subtreeFlags&Qs)for(t=t.child;t!==null;)gg(t,n,a),t=t.sibling}function gg(t,n,a){switch(t.tag){case 26:Js(t,n,a),t.flags&Qs&&(t.memoizedState!==null?R1(a,Vi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&T_(a,t)));break;case 5:Js(t,n,a),t.flags&Qs&&(t=t.stateNode,(n&335544128)===n&&T_(a,t));break;case 3:case 4:var r=Vi;Vi=Sl(t.stateNode.containerInfo),Js(t,n,a),Vi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Qs,Qs=16777216,Js(t,n,a),Qs=r):Js(t,n,a));break;case 30:if((t.flags&Qs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,di===null&&(di=new Map),di.set(r,u)}Js(t,n,a);break;default:Js(t,n,a)}}function _g(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function pl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,yg(r,t)}_g(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)xg(t),t=t.sibling}function xg(t){switch(t.tag){case 0:case 11:case 15:pl(t),t.flags&2048&&os(9,t,t.return);break;case 3:pl(t);break;case 12:pl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Jc(t)):pl(t);break;default:pl(t)}}function Jc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,yg(r,t)}_g(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:os(8,n,n.return),Jc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Jc(n));break;default:Jc(n)}t=t.sibling}}function yg(t,n){for(;Dn!==null;){var a=Dn;switch(a.tag){case 0:case 11:case 15:os(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Qo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Dn=r;else t:for(a=t;Dn!==null;){r=Dn;var u=r.sibling,f=r.return;if(cg(r),r===a){Dn=null;break t}if(u!==null){u.return=f,Dn=u;break t}Dn=f}}}var EM={getCacheForType:function(t){var n=Un(vn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(vn).controller.signal}},TM=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Ze=null,Ee=null,Ae=0,He=0,pi=null,cs=!1,Gr=!1,Zh=!1,Ca=0,fn=0,us=0,$s=0,$c=0,mi=0,Xr=0,ml=null,si=null,Kh=!1,tu=0,Sg=0,eu=1/0,nu=null,fs=null,ln=0,Xi=null,tr=null,ra=0,Qh=0,Jh=null,Mg=null,kr=null,qr=null,Wr=null,vl=0,iu=null;function vi(){return(Ie&2)!==0&&Ae!==0?Ae&-Ae:bt.T!==null?ld():At()}function Eg(){if(mi===0)if((Ae&536870912)===0||ye){var t=va;va<<=1,(va&3932160)===0&&(va=262144),mi=t}else mi=536870912;return t=Ln.current,t!==null&&(t.flags|=32),mi}function Yr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=i_(xa(t.memoizedProps,a))),qr===null&&(qr=[]),qr.push(n.bind(null,r))}}function ri(t,n,a){(t===Ze&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(jr(t,0),hs(t,Ae,mi,!1)),zs(t,a),((Ie&2)===0||t!==Ze)&&(t===Ze&&((Ie&2)===0&&($s|=a),fn===4&&hs(t,Ae,mi,!1)),oa(t))}function Tg(t,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Wa(t,n),u=r?wM(t,n):td(t,n,!0),f=r;do{if(u===0){Gr&&!r&&hs(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!bM(a)){u=td(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=t;u=ml;var B=b.current.memoizedState.isDehydrated;if(B&&(jr(b,x).flags|=256),x=td(b,x,!1),x!==2&&x!==6){if(Zh&&!B){b.errorRecoveryDisabledLanes|=f,$s|=f,u=4;break t}f=si,si=u,f!==null&&(si===null?si=f:si.push.apply(si,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){jr(t,0),hs(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:hs(r,n,mi,!cs);break t;case 2:si=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=tu+300-q(),10<u)){if(hs(r,n,mi,!cs),Os(r,0,!0)!==0)break t;ra=n,r.timeoutHandle=xd(bg.bind(null,r,a,si,nu,Kh,n,mi,$s,Xr,cs,f,"Throttled",-0,0),u);break t}bg(r,a,si,nu,Kh,n,mi,$s,Xr,cs,f,null,-0,0)}}break}while(!0);oa(t)}function bg(t,n,a,r,u,f,x,b,B,J,lt,gt,j,it){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Yt=(f&335544064)===f;if(gt=null,(Yt||Ot&8192||(Ot&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},di=null,gg(n,f,gt),Yt&&(Ot=gt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=Tl.bind(Ot),Yt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?tu-q():(f&4194048)===f?Sg-q():0,Ot=C1(gt,Ot),Ot!==null)){ra=f,t.cancelPendingCommit=Ot(Lg.bind(null,t,n,f,a,r,u,x,b,B,J,lt,gt,null,j,it)),hs(t,f,x,!J);return}Lg(t,n,f,a,r,u,x,b,B,J,lt,gt)}function bM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!fi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function hs(t,n,a,r){n=tc(t,n),n&=~$c,n&=~$s,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Vn(u),x=1<<f;r[f]=-1,u&=~x}a!==0&&D(t,a,n)}function au(){return(Ie&6)===0?(gl(0),!1):!0}function $h(){if(Ee!==null){if(He===0)var t=Ee.return;else t=Ee,Ea=Vs=null,oh(t),Or=null,tl=0,t=Ee;for(;t!==null;)jv(t.alternate,t),t=t.return;Ee=null}}function jr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ZM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ra=0,$h(),Ze=t,Ee=a=Sa(t.current,null),Ae=n,He=0,pi=null,cs=!1,Gr=Wa(t,n),Zh=!1,Xr=mi=$c=$s=us=fn=0,si=ml=null,Kh=!1,Ca=tc(t,n),hc(),a}function Ag(t,n){pe=null,bt.H=Ic,n===Lr||n===Ec?(n=L0(),He=3):n===jf?(n=L0(),He=4):He=n===Mh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,pi=n,Ee===null&&(fn=1,Bc(t,wi(n,t.current)))}function wg(){var t=Ln.current;return t===null?!0:(Ae&4194048)===Ae?Xn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Xn:!1}function Rg(){var t=bt.H;return bt.H=Ic,t===null?Ic:t}function Cg(){var t=bt.A;return bt.A=EM,t}function su(){fn=4,cs||(Ae&4194048)!==Ae&&Ln.current!==null||(Gr=!0),(us&134217727)===0&&($s&134217727)===0||Ze===null||hs(Ze,Ae,mi,!1)}function td(t,n,a){var r=Ie;Ie|=2;var u=Rg(),f=Cg();(Ze!==t||Ae!==n)&&(nu=null,jr(t,n)),n=!1;var x=fn;t:do try{if(He!==0&&Ee!==null){var b=Ee,B=pi;switch(He){case 8:$h(),x=6;break t;case 3:case 2:case 9:case 6:Ln.current===null&&(n=!0);var J=He;if(He=0,pi=null,Zr(t,b,B,J),a&&Gr){x=0;break t}break;default:J=He,He=0,pi=null,Zr(t,b,B,J)}}AM(),x=fn;break}catch(lt){Ag(t,lt)}while(!0);return n&&t.shellSuspendCounter++,Ea=Vs=null,Ie=r,bt.H=u,bt.A=f,Ee===null&&(Ze=null,Ae=0,hc()),x}function AM(){for(;Ee!==null;)Dg(Ee)}function wM(t,n){var a=Ie;Ie|=2;var r=Rg(),u=Cg();Ze!==t||Ae!==n?(nu=null,eu=q()+500,jr(t,n)):Gr=Wa(t,n);t:do try{if(He!==0&&Ee!==null){n=Ee;var f=pi;e:switch(He){case 1:He=0,pi=null,Zr(t,n,f,1);break;case 2:case 9:if(N0(f)){He=0,pi=null,Ng(n);break}n=function(){He!==2&&He!==9||Ze!==t||(He=7),oa(t)},f.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:N0(f)?(He=0,pi=null,Ng(n)):(He=0,pi=null,Zr(t,n,f,7));break;case 5:var x=null;switch(Ee.tag){case 26:x=Ee.memoizedState;case 5:case 27:var b=Ee;if(x?M_(x):b.stateNode.complete){He=0,pi=null;var B=b.sibling;if(B!==null)Ee=B;else{var J=b.return;J!==null?(Ee=J,ru(J)):Ee=null}break e}}He=0,pi=null,Zr(t,n,f,5);break;case 6:He=0,pi=null,Zr(t,n,f,6);break;case 8:$h(),fn=6;break t;default:throw Error(s(462))}}RM();break}catch(lt){Ag(t,lt)}while(!0);return Ea=Vs=null,bt.H=r,bt.A=u,Ie=a,Ee!==null?0:(Ze=null,Ae=0,hc(),fn)}function RM(){for(;Ee!==null&&!Bt();)Dg(Ee)}function Dg(t){var n=Wv(t.alternate,t,Ca);t.memoizedProps=t.pendingProps,n===null?ru(t):Ee=n}function Ng(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Fv(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=Fv(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:oh(n);var r=n;r===Rn&&(ye?(_c(r),r.tag===5&&r.stateNode!=null&&(tn=r.stateNode)):(_c(r),ye=!0));default:jv(a,n),n=Ee=y0(n,Ca),n=Wv(a,n,Ca)}t.memoizedProps=t.pendingProps,n===null?ru(t):Ee=n}function Zr(t,n,a,r){Ea=Vs=null,oh(n),Or=null,tl=0;var u=n.return;try{if(mM(t,u,n,a,Ae)){fn=1,Bc(t,wi(a,t.current)),Ee=null;return}}catch(f){if(u!==null)throw Ee=u,f;fn=1,Bc(t,wi(a,t.current)),Ee=null;return}n.flags&32768?(ye||r===1?t=!0:Gr||(Ae&536870912)!==0?t=!1:(cs=t=!0,(r===2||r===9||r===3||r===6)&&(r=Ln.current,r!==null&&r.tag===13&&(r.flags|=16384))),Ug(n,t)):ru(n)}function ru(t){var n=t;do{if((n.flags&32768)!==0){Ug(n,cs);return}t=n.return;var a=xM(n.alternate,n,Ca);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);fn===0&&(fn=5)}function Ug(t,n){do{var a=yM(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);fn=6,Ee=null}function Lg(t,n,a,r,u,f,x,b,B,J,lt,gt){t.cancelPendingCommit=null;do ou();while(ln!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ze&&(Ee=Ze=null,Ae=0),tr=n,Xi=t,ra=a,Jh=u,Mg=r,CM(t,n,a,x,b,B,gt)}}function CM(t,n,a,r,u,f,x){var b=n.lanes|n.childLanes;if(Qh=b,b|=zf,hf(t,a,b,r,u,f),qr=null,(a&335544064)===a?(Wr=iM(t),r=10262):(Wr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,zM(Et,function(){return ad(),null})):(t.callbackNode=null,t.callbackPriority=0),Wc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,u=jt.p,jt.p=2,f=Ie,Ie|=4;try{SM(t,n,a)}finally{Ie=f,jt.p=u,bt.T=r}}ln=1,Wc?kr=e1(x,t.containerInfo,Wr,ed,nd,NM,id,ad,DM):(ed(),nd(),id())}function DM(t){if(ln!==0){var n=Xi.onRecoverableError;n(t,{componentStack:null})}}function NM(){ln===3&&(ln=0,mg(tr,Xi),ln=4)}function ed(){if(ln===1){ln=0;var t=Xi,n=tr,a=ra,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var u=jt.p;jt.p=2;var f=Ie;Ie|=4;try{hl=Zc=!1,dg(n,t,a),a=vd;var x=u0(t.containerInfo),b=a.focusedElem,B=a.selectionRange;if(x!==b&&b&&b.ownerDocument&&c0(b.ownerDocument.documentElement,b)){if(B!==null&&Df(b)){var J=B.start,lt=B.end;if(lt===void 0&&(lt=J),"selectionStart"in b)b.selectionStart=J,b.selectionEnd=Math.min(lt,b.value.length);else{var gt=b.ownerDocument||document,j=gt&&gt.defaultView||window;if(j.getSelection){var it=j.getSelection(),Ot=b.textContent.length,Yt=Math.min(B.start,Ot),me=B.end===void 0?Yt:Math.min(B.end,Ot);!it.extend&&Yt>me&&(x=me,me=Yt,Yt=x);var K=l0(b,Yt),X=l0(b,me);if(K&&X&&(it.rangeCount!==1||it.anchorNode!==K.node||it.anchorOffset!==K.offset||it.focusNode!==X.node||it.focusOffset!==X.offset)){var et=gt.createRange();et.setStart(K.node,K.offset),it.removeAllRanges(),Yt>me?(it.addRange(et),it.extend(X.node,X.offset)):(et.setEnd(X.node,X.offset),it.addRange(et))}}}}for(gt=[],it=b;it=it.parentNode;)it.nodeType===1&&gt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<gt.length;b++){var mt=gt[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}io=!!md,vd=md=null}finally{Ie=f,jt.p=u,bt.T=r}}t.current=n,ln=2}}function nd(){if(ln===2){ln=0;var t=Xi,n=tr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=jt.p;jt.p=2;var u=Ie;Ie|=4;try{og(t,n.alternate,n)}finally{Ie=u,jt.p=r,bt.T=a}}ln=3}}function id(){if(ln===4||ln===3){ln=0;var t=kr;kr=null,de();var n=Xi,a=tr,r=ra,u=Mg,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?ln=5:(ln=0,tr=Xi=null,Og(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(fs=null),tt(r),a=a.stateNode,on&&typeof on.onCommitFiberRoot=="function")try{on.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=bt.T,f=jt.p,jt.p=2,bt.T=null;try{for(var x=n.onRecoverableError,b=0;b<u.length;b++){var B=u[b];x(B.value,{componentStack:B.stack})}}finally{bt.T=a,jt.p=f}}if(u=qr,x=Wr,Wr=null,u!==null&&(qr=null,x===null&&(x=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(x),a!==void 0&&t.finished.finally(a);(ra&3)!==0&&ou(),oa(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===iu?vl++:(vl=0,iu=n):(vl=0,iu=null),gl(0)}}function Og(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Qo(n)))}function ou(){return kr!==null&&(kr.skipTransition(),kr=null),ed(),nd(),id(),ad()}function ad(){if(ln!==5)return!1;var t=Xi,n=Qh;Qh=0;var a=tt(ra),r=bt.T,u=jt.p;try{jt.p=32>a?32:a,bt.T=null,a=Jh,Jh=null;var f=Xi,x=ra;if(ln=0,tr=Xi=null,ra=0,(Ie&6)!==0)throw Error(s(331));var b=Ie;if(Ie|=4,xg(f.current),vg(f,f.current,x,a),Ie=b,gl(0,!1),on&&typeof on.onPostCommitFiberRoot=="function")try{on.onPostCommitFiberRoot(be,f)}catch{}return!0}finally{jt.p=u,bt.T=r,Og(t,n)}}function zg(t,n,a){n=wi(a,n),n=Sh(t.stateNode,n,2),t=is(t,n,2),t!==null&&(zs(t,2),oa(t))}function Ve(t,n,a){if(t.tag===3)zg(t,t,a);else for(;n!==null;){if(n.tag===3){zg(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(fs===null||!fs.has(r))){t=wi(a,t),a=Nv(2),r=is(n,a,2),r!==null&&(Uv(a,r,n,t),zs(r,2),oa(r));break}}n=n.return}}function sd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new TM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Zh=!0,u.add(a),t=UM.bind(null,t,n,a),n.then(t,t))}function UM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(Ae&a)===a&&((fn===4||fn===3&&(Ae&62914560)===Ae&&300>q()-tu)&&(Ie&2)===0?jr(t,0):$c|=a,Xr===Ae&&(Xr=0)),oa(t)}function Pg(t,n){n===0&&(n=ec()),t=Bs(t,n),t!==null&&(zs(t,n),oa(t))}function LM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Pg(t,a)}function OM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Pg(t,a)}function zM(t,n){return se(t,n)}var Kr=null,Qr=null,rd=!1,lu=!1,od=!1,ds=0;function oa(t){t!==Qr&&t.next===null&&(Qr===null?Kr=Qr=t:Qr=Qr.next=t),lu=!0,rd||(rd=!0,IM())}function gl(t,n){if(!od&&lu){od=!0;do for(var a=!1,r=Kr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var x=r.suspendedLanes,b=r.pingedLanes;f=(1<<31-Vn(42|t)+1)-1,f&=u&~(x&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Hg(r,f))}else f=Ae,f=Os(r,r===Ze?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Wa(r,f)||(a=!0,Hg(r,f));r=r.next}while(a);od=!1}}function PM(){Ig()}function Ig(){lu=rd=!1;var t=0;ds!==0&&jM()&&(t=ds);for(var n=q(),a=null,r=Kr;r!==null;){var u=r.next,f=Bg(r,n);f===0?(r.next=null,a===null?Kr=u:a.next=u,u===null&&(Qr=a)):(a=r,(t!==0||(f&3)!==0)&&(lu=!0)),r=u}ln!==0&&ln!==5||gl(t),ds!==0&&(ds=0)}function Bg(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Vn(f),b=1<<x,B=u[x];B===-1?((b&a)===0||(b&r)!==0)&&(u[x]=ff(b,n)):B<=n&&(t.expiredLanes|=b),f&=~b}if(n=Ze,a=Ae,a=Os(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Qt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Qt(r),tt(a)){case 2:case 8:a=kt;break;case 32:a=Et;break;case 268435456:a=Zt;break;default:a=Et}return r=Fg.bind(null,t),a=se(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Qt(r),t.callbackPriority=2,t.callbackNode=null,2}function Fg(t,n){if(ln!==0&&ln!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ou()&&t.callbackNode!==a)return null;var r=Ae;return r=Os(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Tg(t,r,n),Bg(t,q()),t.callbackNode!=null&&t.callbackNode===a?Fg.bind(null,t):null)}function Hg(t,n){if(ou())return null;Tg(t,n,!0)}function IM(){KM(function(){(Ie&6)!==0?se(Lt,PM):Ig()})}function ld(){if(ds===0){var t=ks;t===0&&(t=Us,Us<<=1,(Us&261888)===0&&(Us=256)),ds=t}return ds}function Vg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ac(t)}function BM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=Vg((u[Wt]||null).action),x=r.submitter;x&&(n=(n=x[Wt]||null)?Vg(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var b=new lc("action","action",null,r,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ds!==0){var B=new FormData(u,x);vh(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(b.preventDefault(),B=new FormData(u,x),vh(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var cd=0;cd<Of.length;cd++){var ud=Of[cd],FM=ud.toLowerCase(),HM=ud[0].toUpperCase()+ud.slice(1);Fi(FM,"on"+HM)}Fi(d0,"onAnimationEnd"),Fi(p0,"onAnimationIteration"),Fi(m0,"onAnimationStart"),Fi("dblclick","onDoubleClick"),Fi("focusin","onFocus"),Fi("focusout","onBlur"),Fi(ZS,"onTransitionRun"),Fi(KS,"onTransitionStart"),Fi(QS,"onTransitionCancel"),Fi(v0,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),mn("onBeforeInput",["compositionend","keypress","textInput","paste"]),mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),VM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_l));function Gg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var b=r[x],B=b.instance,J=b.currentTarget;if(b=b.listener,B!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=J;try{f(u)}catch(lt){fc(lt)}u.currentTarget=null,f=B}else for(x=0;x<r.length;x++){if(b=r[x],B=b.instance,J=b.currentTarget,b=b.listener,B!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=J;try{f(u)}catch(lt){fc(lt)}u.currentTarget=null,f=B}}}}function Te(t,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var r=t+"__bubble";a.has(r)||(Xg(n,t,2,!1),a.add(r))}function fd(t,n,a){var r=0;n&&(r|=4),Xg(a,t,r,n)}var cu="_reactListening"+Math.random().toString(36).slice(2);function hd(t){if(!t[cu]){t[cu]=!0,$e.forEach(function(a){a!=="selectionchange"&&(VM.has(a)||fd(a,!1,t),fd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[cu]||(n[cu]=!0,fd("selectionchange",!1,n))}}function Xg(t,n,a,r){switch(U_(n)){case 2:var u=L1;break;case 8:u=O1;break;default:u=Ud}a=u.bind(null,n,a,t),u=void 0,!yf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function dd(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var b=r.stateNode.containerInfo;if(b===u)break;if(x===4)for(x=r.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;b!==null;){if(x=Pe(b),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){r=f=x;continue t}b=b.parentNode}}r=r.return}Xm(function(){var J=f,lt=_f(a),gt=[];t:{var j=g0.get(t);if(j!==void 0){var it=lc,Ot=t;switch(t){case"keypress":if(rc(a)===0)break t;case"keydown":case"keyup":it=bS;break;case"focusin":Ot="focus",it=Tf;break;case"focusout":Ot="blur",it=Tf;break;case"beforeblur":case"afterblur":it=Tf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Wm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=dS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=DS;break;case d0:case p0:case m0:it=vS;break;case v0:it=US;break;case"scroll":case"scrollend":it=fS;break;case"wheel":it=OS;break;case"copy":case"cut":case"paste":it=_S;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=jm;break;case"submit":it=RS;break;case"toggle":case"beforetoggle":it=PS}var Yt=(n&4)!==0,me=!Yt&&(t==="scroll"||t==="scrollend"),K=Yt?j!==null?j+"Capture":null:j;Yt=[];for(var X=J,et;X!==null;){var mt=X;if(et=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||et===null||K===null||(mt=Ho(X,K),mt!=null&&Yt.push(xl(X,mt,et))),me)break;X=X.return}0<Yt.length&&(j=new it(j,Ot,null,a,lt),gt.push({event:j,listeners:Yt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",it&&a!==gf&&(Ot=a.relatedTarget||a.fromElement)&&(Pe(Ot)||Ot[ie]))break t;(j||it)&&(Ot=lt.window===lt?lt:(it=lt.ownerDocument)?it.defaultView||it.parentWindow:window,j?(it=a.relatedTarget||a.toElement,j=J,it=it?Pe(it):null,it!==null&&(me=c(it),Yt=it.tag,it!==me||Yt!==5&&Yt!==27&&Yt!==6)&&(it=null)):(j=null,it=J),j!==it&&(Yt=Wm,mt="onMouseLeave",K="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=jm,mt="onPointerLeave",K="onPointerEnter",X="pointer"),me=j==null?Ot:En(j),et=it==null?Ot:En(it),Ot=new Yt(mt,X+"leave",j,a,lt),Ot.target=me,Ot.relatedTarget=et,mt=null,Pe(lt)===J&&(Yt=new Yt(K,X+"enter",it,a,lt),Yt.target=et,Yt.relatedTarget=me,mt=Yt),me=mt,Yt=j&&it?L(j,it,GM):null,j!==null&&kg(gt,Ot,j,Yt,!1),it!==null&&me!==null&&kg(gt,me,it,Yt,!0)))}t:{if(j=J?En(J):window,it=j.nodeName&&j.nodeName.toLowerCase(),it==="select"||it==="input"&&j.type==="file")var Xt=n0;else if(t0(j))if(i0)Xt=WS;else{Xt=kS;var we=XS}else it=j.nodeName,!it||it.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?J&&vf(J.elementType)&&(Xt=n0):Xt=qS;if(Xt&&(Xt=Xt(t,J))){e0(gt,Xt,a,lt);break t}we&&we(t,j,J)}switch(we=J?En(J):window,t){case"focusin":(t0(we)||we.contentEditable==="true")&&(br=we,Nf=J,jo=null);break;case"focusout":jo=Nf=br=null;break;case"mousedown":Uf=!0;break;case"contextmenu":case"mouseup":case"dragend":Uf=!1,f0(gt,a,lt);break;case"selectionchange":if(jS)break;case"keydown":case"keyup":f0(gt,a,lt)}var te;if(Af)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else Tr?Jm(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(Zm&&a.locale!=="ko"&&(Tr||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&Tr&&(te=km()):(ja=lt,Sf="value"in ja?ja.value:ja.textContent,Tr=!0)),we=uu(J,oe),0<we.length&&(oe=new Ym(oe,t,null,a,lt),gt.push({event:oe,listeners:we}),te?oe.data=te:(te=$m(a),te!==null&&(oe.data=te)))),(te=BS?FS(t,a):HS(t,a))&&(oe=uu(J,"onBeforeInput"),0<oe.length&&(we=new Ym("onBeforeInput","beforeinput",null,a,lt),gt.push({event:we,listeners:oe}),we.data=te)),BM(gt,t,J,a,lt)}Gg(gt,n)})}function xl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function uu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Ho(t,a),u!=null&&r.unshift(xl(t,u,f)),u=Ho(t,n),u!=null&&r.push(xl(t,u,f))),t.tag===3)return r;t=t.return}return[]}function GM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function kg(t,n,a,r,u){for(var f=n._reactName,x=[];a!==null&&a!==r;){var b=a,B=b.alternate,J=b.stateNode;if(b=b.tag,B!==null&&B===r)break;b!==5&&b!==26&&b!==27||J===null||(B=J,u?(J=Ho(a,f),J!=null&&x.unshift(xl(a,J,B))):u||(J=Ho(a,f),J!=null&&x.push(xl(a,J,B)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var XM=/\r\n?/g,kM=/\u0000|\uFFFD/g;function qg(t){return(typeof t=="string"?t:""+t).replace(XM,`
`).replace(kM,"")}function Wg(t,n){return n=qg(n),qg(t)===n}function Ge(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Sr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Sr(t,""+r);else return;break;case"className":ic(t,"class",r);break;case"tabIndex":ic(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ic(t,a,r);break;case"style":Vm(t,r,f);return;case"data":if(n!=="object"){ic(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ac(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",u.name,u,null),Ge(t,n,"formEncType",u.formEncType,u,null),Ge(t,n,"formMethod",u.formMethod,u,null),Ge(t,n,"formTarget",u.formTarget,u,null)):(Ge(t,n,"encType",u.encType,u,null),Ge(t,n,"method",u.method,u,null),Ge(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ac(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Qi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=ac(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),nc(t,"popover",r);break;case"xlinkActuate":ga(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ga(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ga(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ga(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ga(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ga(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ga(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ga(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ga(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":nc(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cS.get(a)||a,nc(t,a,r);else return}Le=!0}function pd(t,n,a,r,u,f){switch(a){case"style":Vm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")Sr(t,r);else if(typeof r=="number"||typeof r=="bigint")Sr(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!jn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Wt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):nc(t,a,r)}return}Le=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,f,x,a,null)}}u&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var b=f=x=u=null,B=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":x=lt;break;case"checked":B=lt;break;case"defaultChecked":J=lt;break;case"value":f=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Ge(t,n,r,lt,a,null)}}Im(t,f,b,B,J,x,u,!1);return;case"select":Te("invalid",t),r=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":x=b;break;case"multiple":r=b;default:Ge(t,n,u,b,a,null)}n=f,a=x,t.multiple=!!r,n!=null?yr(t,!!r,n,!1):a!=null&&yr(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=u=r=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":r=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Ge(t,n,x,b,a,null)}Fm(t,r,u,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ge(t,n,B,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<_l.length;r++)Te(_l[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,J,r,a,null)}return;default:if(vf(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&pd(t,n,lt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Ge(t,n,b,r,a,null))}var qM={};function WM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,b=null,B=null,J=null,lt=null;for(it in a){var gt=a[it];if(a.hasOwnProperty(it)&&gt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":B=gt;default:r.hasOwnProperty(it)||Ge(t,n,it,null,r,gt)}}for(var j in r){var it=r[j];if(gt=a[j],r.hasOwnProperty(j)&&(it!=null||gt!=null))switch(j){case"type":it!==gt&&(Le=!0),f=it;break;case"name":it!==gt&&(Le=!0),u=it;break;case"checked":it!==gt&&(Le=!0),J=it;break;case"defaultChecked":it!==gt&&(Le=!0),lt=it;break;case"value":it!==gt&&(Le=!0),x=it;break;case"defaultValue":it!==gt&&(Le=!0),b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==gt&&Ge(t,n,j,it,r,gt)}}pf(t,x,b,B,J,lt,f,u);return;case"select":it=x=b=j=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":it=B;default:r.hasOwnProperty(f)||Ge(t,n,f,null,r,B)}for(u in r)if(f=r[u],B=a[u],r.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(Le=!0),j=f;break;case"defaultValue":f!==B&&(Le=!0),b=f;break;case"multiple":f!==B&&(Le=!0),x=f;default:f!==B&&Ge(t,n,u,f,r,B)}n=b,a=x,r=it,j!=null?yr(t,!!a,j,!1):!!r!=!!a&&(n!=null?yr(t,!!a,n,!0):yr(t,!!a,a?[]:"",!1));return;case"textarea":it=j=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ge(t,n,b,null,r,u)}for(x in r)if(u=r[x],f=a[x],r.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(Le=!0),j=u;break;case"defaultValue":u!==f&&(Le=!0),it=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ge(t,n,x,u,r,f)}Bm(t,j,it);return;case"option":for(var Ot in a)if(j=a[Ot],a.hasOwnProperty(Ot)&&j!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:Ge(t,n,Ot,null,r,j)}for(B in r)if(j=r[B],it=a[B],r.hasOwnProperty(B)&&j!==it&&(j!=null||it!=null))switch(B){case"selected":j!==it&&(Le=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Ge(t,n,B,j,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)j=a[Yt],a.hasOwnProperty(Yt)&&j!=null&&!r.hasOwnProperty(Yt)&&Ge(t,n,Yt,null,r,j);for(J in r)if(j=r[J],it=a[J],r.hasOwnProperty(J)&&j!==it&&(j!=null||it!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Ge(t,n,J,j,r,it)}return;default:if(vf(n)){for(var me in a)j=a[me],a.hasOwnProperty(me)&&j!==void 0&&!r.hasOwnProperty(me)&&pd(t,n,me,void 0,r,j);for(lt in r)j=r[lt],it=a[lt],!r.hasOwnProperty(lt)||j===it||j===void 0&&it===void 0||pd(t,n,lt,j,r,it);return}}for(var K in a)j=a[K],a.hasOwnProperty(K)&&j!=null&&!r.hasOwnProperty(K)&&Ge(t,n,K,null,r,j);for(gt in r)j=r[gt],it=a[gt],!r.hasOwnProperty(gt)||j===it||j==null&&it==null||Ge(t,n,gt,j,r,it)}function Yg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function YM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,x=u.initiatorType,b=u.duration;if(f&&b&&Yg(x)){for(x=0,b=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],J=B.startTime;if(J>b)break;var lt=B.transferSize,gt=B.initiatorType;lt&&Yg(gt)&&(B=B.responseEnd,x+=lt*(B<b?1:(b-J)/(B-J)))}if(--r,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var md=null,vd=null;function yl(t){return t.nodeType===9?t:t.ownerDocument}function jg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Zg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Kg(t,n,a,r){return a=yl(a).createElement(t),a[Ut]=r,a[Wt]=n,Pn(a,t,n),Ue(a),a}function gd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var _d=null;function jM(){var t=window.event;return t&&t.type==="popstate"?t===_d?!1:(_d=t,!0):(_d=null,!1)}var xd=typeof setTimeout=="function"?setTimeout:void 0,ZM=typeof clearTimeout=="function"?clearTimeout:void 0,Qg=typeof Promise=="function"?Promise:void 0,Jg=typeof requestAnimationFrame=="function"?requestAnimationFrame:xd,KM=typeof queueMicrotask=="function"?queueMicrotask:typeof Qg<"u"?function(t){return Qg.resolve(null).then(t).catch(QM)}:xd;function QM(t){setTimeout(function(){throw t})}function ps(t){return t==="head"}function $g(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),ao(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")wd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,wd(a);for(var f=a.firstChild;f;){var x=f.nextSibling,b=f.nodeName;f[ze]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&wd(t.ownerDocument.body);a=u}while(a);ao(n)}function t_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function e_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function n_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function JM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function yd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return JM(n,a,t)}function $M(t){return t.documentElement.clientHeight}function t1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function e1(t,n,a,r,u,f,x,b,B){var J=n.nodeType===9?n:n.ownerDocument;try{var lt=J.startViewTransition({update:function(){var j=J.defaultView,it=j.navigation&&j.navigation.transition,Ot=J.fonts.status;r();var Yt=[];if(Ot==="loaded"&&($M(J),J.fonts.status==="loading"&&Yt.push(J.fonts.ready)),Ot=Yt.length,t!==null)for(var me=t.suspenseyImages,K=0,X=0;X<me.length;X++){var et=me[X];if(!et.complete){var mt=et.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<j.innerHeight&&mt.left<j.innerWidth){if(K+=E_(et),K>du){Yt.length=Ot;break}et=new Promise(t1.bind(et)),Yt.push(et)}}}if(0<Yt.length)return j=Promise.race([Promise.all(Yt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(u,u),(it?Promise.allSettled([it.finished,j]):j).then(f,f);if(u(),it)return it.finished.then(f,f);f()},types:a});J.__reactViewTransition=lt;var gt=[];return lt.ready.then(function(){for(var j=J.documentElement.getAnimations({subtree:!0}),it=0;it<j.length;it++){var Ot=j[it],Yt=Ot.effect,me=Yt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){gt.push(Ot),Ot=Yt.getKeyframes();for(var K=me=void 0,X=!0,et=0;et<Ot.length;et++){var mt=Ot[et],Xt=mt.width;if(me===void 0)me=Xt;else if(me!==Xt){X=!1;break}if(Xt=mt.height,K===void 0)K=Xt;else if(K!==Xt){X=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}X&&me!==void 0&&K!==void 0&&(Yt.setKeyframes(Ot),X=getComputedStyle(Yt.target,Yt.pseudoElement),X.width!==me||X.height!==K)&&(X=Ot[0],X.width=me,X.height=K,X=Ot[Ot.length-1],X.width=me,X.height=K,Yt.setKeyframes(Ot))}}x()},function(j){J.__reactViewTransition===lt&&(J.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&B(j)}finally{r(),u(),x()}}),lt.finished.finally(function(){for(var j=0;j<gt.length;j++)gt[j].cancel();J.__reactViewTransition===lt&&(J.__reactViewTransition=null),b()}),lt}catch{return r(),u(),x(),null}}function er(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}er.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},er.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},er.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function i_(t){return{name:t,group:new er("group",t),imagePair:new er("image-pair",t),old:new er("old",t),new:new er("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(s_(f,t,n,a)===-1){var x=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(B){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(u=x.removeEventListener.bind(x,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Jr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),m(this._fragmentFiber.child,!1,n1,t,b,r)}this._eventListeners=f}};function n1(t,n,a,r){return M(t).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=s_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Jr(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,i1,t,a,u),r.splice(n,1),f!==null&&f()}};function i1(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Jr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function a_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function s_(t,n,a,r){if(t.length===0)return-1;r=a_(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&a_(f.optionsOrUseCapture)===r)return u}return-1}gi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Jr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Jr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},gi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,r_,t,void 0,void 0)};function r_(t,n){return t.tag===6?!1:(t=M(t),m1(t,n))}gi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Sd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!r_(n[a],t);a--);};function Sd(t,n){return n.push(t),!1}gi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=yl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,a1,t,void 0,void 0))};function a1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,s1,t,void 0,void 0)};function s1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,r1,t,void 0,void 0);for(var a=n=0;a<ki.length;a++){var r=ki[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ki[n++]=r}ki.length=n}};function r1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var ki=[],Md=!1;function o1(t,n,a){ki.push({fragmentInstance:t,observer:n,instance:a}),Md||(Md=!0,v1(function(){Md=!1;var r=ki;ki=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,l1,t,void 0,void 0),t};function l1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Sd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||B||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||c1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function c1(t,n,a,r,u){var f=Pe(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=L(a,f,z),n===null?n=!1:(m(n,!0,N,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=L(r,f,z),n===null?n=!1:(m(n,!0,T,f,r),f=S,U=S=null,n=f!==null)),n):!1}function o_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,Sd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),o_(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),o_(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function u1(t,n){return t=M(t),l_(t,n),!1}function l_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function c_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Jr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,b=0;b<ki.length;b++){var B=ki[b];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(ki[x++]=B)}ki.length=x,f.observe(t)}),l_(t,n))}function f1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Jr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?o1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Ed(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ed(a),ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function h1(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ui(t.nextSibling),t===null)break}return null}function d1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ui(t.nextSibling),t===null))return null;return t}function u_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ui(t.nextSibling),t===null))return null;return t}function Td(t){return t.data==="$?"||t.data==="$~"}function bd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function p1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ui(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Ad=null;function f_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ui(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function h_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function m1(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function v1(t){Jg(function(){Jg(function(n){return t(n)})})}function d_(t,n,a){switch(n=yl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function p_(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ge(t,n,r,null,qM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),ne(t)}function wd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ne(t)}var Li=new Map,m_=new Set;function Sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Da=jt.d;jt.d={f:g1,r:_1,D:x1,C:y1,L:S1,m:M1,X:T1,S:E1,M:b1};function g1(){var t=Da.f(),n=au();return t||n}function _1(t){var n=xe(t);n!==null&&n.tag===5&&n.type==="form"?gv(n):Da.r(t)}var $r=typeof document>"u"?null:document;function v_(t,n,a){var r=$r;if(r&&typeof n=="string"&&n){var u=bi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),m_.has(u)||(m_.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Pn(n,"link",t),Ue(n),r.head.appendChild(n)))}}function x1(t){Da.D(t),v_("dns-prefetch",t,null)}function y1(t,n){Da.C(t,n),v_("preconnect",t,n)}function S1(t,n,a){Da.L(t,n,a);var r=$r;if(r&&t&&n){var u='link[rel="preload"][as="'+bi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bi(a.imageSizes)+'"]')):u+='[href="'+bi(t)+'"]';var f=u;switch(n){case"style":f=to(t);break;case"script":f=eo(t)}if(!(Li.has(f)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Li.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(Ml(f))||n==="script"&&r.querySelector(El(f))))){var x=r.createElement("link");Pn(x,"link",t),n==="style"&&(x[Ne]=!0,x.onload=x.onerror=function(){Ya(x)}),Ue(x),r.head.appendChild(x)}}}function M1(t,n){Da.m(t,n);var a=$r;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bi(r)+'"][href="'+bi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=eo(t)}if(!Li.has(f)&&(t=O({rel:"modulepreload",href:t},n),Li.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(El(f)))return}r=a.createElement("link"),Pn(r,"link",t),Ue(r),a.head.appendChild(r)}}}function E1(t,n,a){Da.S(t,n,a);var r=$r;if(r&&t){var u=ci(r).hoistableStyles,f=to(t);n=n||"default";var x=u.get(f);if(!x){var b={loading:0,preload:null};if(x=r.querySelector(Ml(f)))b.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Li.get(f))&&Rd(t,a);var B=x=r.createElement("link");Ue(B),Pn(B,"link",t),B._p=new Promise(function(J,lt){B.onload=J,B.onerror=lt}),B.addEventListener("load",function(){b.loading|=1}),B.addEventListener("error",function(){b.loading|=2}),b.loading|=4,fu(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:b},u.set(f,x)}}}function T1(t,n){Da.X(t,n);var a=$r;if(a&&t){var r=ci(a).hoistableScripts,u=eo(t),f=r.get(u);f||(f=a.querySelector(El(u)),f||(t=O({src:t,async:!0},n),(n=Li.get(u))&&Cd(t,n),f=a.createElement("script"),Ue(f),Pn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function b1(t,n){Da.M(t,n);var a=$r;if(a&&t){var r=ci(a).hoistableScripts,u=eo(t),f=r.get(u);f||(f=a.querySelector(El(u)),f||(t=O({src:t,async:!0,type:"module"},n),(n=Li.get(u))&&Cd(t,n),f=a.createElement("script"),Ue(f),Pn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function g_(t,n,a,r){var u=(u=je.current)?Sl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=to(a.href),n=ci(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=to(a.href);var f=ci(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(Ml(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Li.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Li.set(t,f)),A1(u,t,f,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=eo(a),n=ci(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function to(t){return'href="'+bi(t)+'"'}function Ml(t){return'link[rel="stylesheet"]['+t+"]"}function __(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function A1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ne]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ne]=!0,n.onload=n.onerror=Ya.bind(null,n),Pn(n,"link",a),Ue(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function eo(t){return'[src="'+bi(t)+'"]'}function El(t){return"script[async]"+t}function x_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+bi(a.href)+'"]');if(r)return n.instance=r,Ue(r),r;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ue(r),Pn(r,"style",u),fu(r,a.precedence,t),n.instance=r;case"stylesheet":u=to(a.href);var f=t.querySelector(Ml(u));if(f)return n.state.loading|=4,n.instance=f,Ue(f),f;r=__(a),(u=Li.get(u))&&Rd(r,u),f=(t.ownerDocument||t).createElement("link"),Ue(f);var x=f;return x._p=new Promise(function(b,B){x.onload=b,x.onerror=B}),Pn(f,"link",r),n.state.loading|=4,fu(f,a.precedence,t),n.instance=f;case"script":return f=eo(a.src),(u=t.querySelector(El(f)))?(n.instance=u,Ue(u),u):(r=a,(u=Li.get(f))&&(r=O({},a),Cd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ue(u),Pn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,fu(r,a.precedence,t));return n.instance}function fu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,x=0;x<r.length;x++){var b=r[x];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Rd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Cd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var hu=null;function y_(t,n,a){if(hu===null){var r=new Map,u=hu=new Map;u.set(a,r)}else u=hu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[ze]||f[Ut]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var b=r.get(x);b?b.push(f):r.set(x,[f])}}return r}function Dd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function w1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function S_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function M_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function E_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function T_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=E_(n),t.suspenseyImages.push(n)),t=D1.bind(t),n.decode().then(t,t))}function R1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=to(r.href),f=n.querySelector(Ml(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ue(f);return}f=n.ownerDocument||n,r=__(r),(u=Li.get(u))&&Rd(r,u),f=f.createElement("link"),Ue(f);var x=f;x._p=new Promise(function(b,B){x.onload=b,x.onerror=B}),Pn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var du=0;function C1(t,n){return t.stylesheets&&t.count===0&&mu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&mu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&du===0&&(du=62500*YM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&mu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>du?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function b_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)mu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Tl(){this.count--,b_(this)}function D1(){this.imgCount--,b_(this)}var pu=null;function mu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,pu=new Map,n.forEach(N1,t),pu=null,Tl.call(t))}function N1(t,n){if(!(n.state.loading&4)){var a=pu.get(t);if(a)var r=a.get(null);else{a=new Map,pu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,u),a.set(x,u),this.count++,r=Tl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var no={$$typeof:Y,Provider:null,Consumer:null,_currentValue:V,_currentValue2:V,_threadCount:0};function U1(t,n,a,r,u,f,x,b,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fo(0),this.hiddenUpdates=Fo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function A_(t,n,a,r,u,f,x,b,B,J,lt,gt){return t=new U1(t,n,a,x,B,J,lt,gt,b),n=1,f===!0&&(n|=24),f=ni(3,null,null,n),t.current=f,f.stateNode=t,n=qf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Zf(f),t}function w_(t){return t?(t=Rr,t):Rr}function R_(t,n,a,r,u,f){u=w_(u),r.context===null?r.context=u:r.pendingContext=u,r=ns(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=is(t,r,n),a!==null&&(ri(a,t,n),el(a,t,n))}function C_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Nd(t,n){C_(t,n),(t=t.alternate)&&C_(t,n)}function D_(t){if(t.tag===13||t.tag===31){var n=Bs(t,67108864);n!==null&&ri(n,t,67108864),Nd(t,67108864)}}function N_(t){if(t.tag===13||t.tag===31){var n=vi();n=ht(n);var a=Bs(t,n);a!==null&&ri(a,t,n),Nd(t,n)}}var io=!0;function L1(t,n,a,r){var u=bt.T;bt.T=null;var f=jt.p;try{jt.p=2,Ud(t,n,a,r)}finally{jt.p=f,bt.T=u}}function O1(t,n,a,r){var u=bt.T;bt.T=null;var f=jt.p;try{jt.p=8,Ud(t,n,a,r)}finally{jt.p=f,bt.T=u}}function Ud(t,n,a,r){if(io){var u=Ld(r);if(u===null)dd(t,n,r,vu,a),L_(t,r);else if(P1(u,t,n,a,r))r.stopPropagation();else if(L_(t,r),n&4&&-1<z1.indexOf(t)){for(;u!==null;){var f=xe(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ti(f.pendingLanes);if(x!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var B=1<<31-Vn(x);b.entanglements[1]|=B,x&=~B}oa(f),(Ie&6)===0&&(eu=q()+500,gl(0))}}break;case 31:case 13:b=Bs(f,2),b!==null&&ri(b,f,2),au(),Nd(f,2)}if(f=Ld(r),f===null&&dd(t,n,r,vu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else dd(t,n,r,null,a)}}function Ld(t){return t=_f(t),Od(t)}var vu=null;function Od(t){if(vu=null,t=Pe(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return vu=t,null}function U_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rt()){case Lt:return 2;case kt:return 8;case Et:case yt:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var zd=!1,ms=null,vs=null,gs=null,bl=new Map,Al=new Map,_s=[],z1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function L_(t,n){switch(t){case"focusin":case"focusout":ms=null;break;case"dragenter":case"dragleave":vs=null;break;case"mouseover":case"mouseout":gs=null;break;case"pointerover":case"pointerout":bl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Al.delete(n.pointerId)}}function wl(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=xe(n),n!==null&&D_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function P1(t,n,a,r,u){switch(n){case"focusin":return ms=wl(ms,t,n,a,r,u),!0;case"dragenter":return vs=wl(vs,t,n,a,r,u),!0;case"mouseover":return gs=wl(gs,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return bl.set(f,wl(bl.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Al.set(f,wl(Al.get(f)||null,t,n,a,r,u)),!0}return!1}function O_(t){var n=Pe(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){N_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){N_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function gu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ld(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);gf=r,a.target.dispatchEvent(r),gf=null}else return n=xe(a),n!==null&&D_(n),t.blockedOn=a,!1;n.shift()}return!0}function z_(t,n,a){gu(t)&&a.delete(n)}function I1(){zd=!1,ms!==null&&gu(ms)&&(ms=null),vs!==null&&gu(vs)&&(vs=null),gs!==null&&gu(gs)&&(gs=null),bl.forEach(z_),Al.forEach(z_)}function _u(t,n){t.blockedOn===n&&(t.blockedOn=null,zd||(zd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,I1)))}var xu=null;function P_(t){xu!==t&&(xu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){xu===t&&(xu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Od(r||a)===null)continue;break}var f=xe(a);f!==null&&(t.splice(n,3),n-=3,vh(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function ao(t){function n(B){return _u(B,t)}ms!==null&&_u(ms,t),vs!==null&&_u(vs,t),gs!==null&&_u(gs,t),bl.forEach(n),Al.forEach(n);for(var a=0;a<_s.length;a++){var r=_s[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<_s.length&&(a=_s[0],a.blockedOn===null);)O_(a),a.blockedOn===null&&_s.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],x=u[Wt]||null;if(typeof f=="function")x||P_(a);else if(x){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[Wt]||null)b=x.formAction;else if(Od(u)!==null)continue}else b=x.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),P_(a)}}}function I_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Pd(t){this._internalRoot=t}yu.prototype.render=Pd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=vi();R_(a,r,t,n,null,null)},yu.prototype.unmount=Pd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;R_(t.current,2,null,t,null,null),au(),n[ie]=null}};function yu(t){this._internalRoot=t}yu.prototype.unstable_scheduleHydration=function(t){if(t){var n=At();t={blockedOn:null,target:t,priority:n};for(var a=0;a<_s.length&&n!==0&&n<_s[a].priority;a++);_s.splice(a,0,t),a===0&&O_(t)}};var B_=e.version;if(B_!=="19.3.1")throw Error(s(527,B_,"19.3.1"));jt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var B1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Su=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Su.isDisabled&&Su.supportsFiber)try{be=Su.inject(B1),on=Su}catch{}}return Cl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=wv,f=Rv,x=Cv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=A_(t,1,!1,null,null,a,r,null,u,f,x,I_),t[ie]=n.current,hd(t),new Pd(n)},Cl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=wv,x=Rv,b=Cv,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=A_(t,1,!0,n,a??null,r,u,B,f,x,b,I_),n.context=w_(null),a=n.current,r=vi(),r=ht(r),u=ns(r),u.callback=null,is(a,u,r),a=r,n.current.lanes=a,zs(n,a),oa(n),t[ie]=n.current,hd(t),new yu(n)},Cl.version="19.3.1",Cl}var j_;function K1(){if(j_)return Fd.exports;j_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Fd.exports=Z1(),Fd.exports}var Q1=K1();const J1="tel:+60123456789",Z_="https://www.google.com/maps/search/?api=1&query=Kampung+Raja+Besut+Terengganu",Ke={name:"SATAGO",full:"SATAGO",kicker:"Traditional Terengganu Sata Shop",line:"Authentic taste of Terengganu.",paper:"#16351a",ink:"#fbf3d6",nav:[{label:"Home",href:"#top"},{label:"About us",href:"#about"},{label:"Menu",href:"#carte"},{label:"Reviews",href:"#reviews"}],address:"22222 Kampung Raja, Besut, Terengganu",phone:"+012 345 6789",tel:"+60123456789"},Xd={crumb:"#e8c98a",rim:"#fff1c4",dark:!0,dust:0},Ye=[{id:"fish",word:"SATA",name:"Fish Sata",line:"our signature",body:"Our signature fish sata with coconut, ginger and chilli, grilled in banana leaf.",bg:"#2f6a2a",bg2:"#10301a",ink:"#fbf3d6",wordCol:"#3f7d35",flood:"#e0892c",flood2:"#9a4a0e",floodInk:"#2a1708",...Xd,motes:0,moteCol:"#ffd98a",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.3,.5,.3,.5,.3,.5,.3,.5,.3,.5,.8],menu:"Fish, coconut, ginger and chilli, grilled in banana leaf.",price:2,unit:"piece",photo:"media/photo/fish.webp"},{id:"fried",word:"FRIED",name:"Fried Sata",line:"a richer house recipe",body:"A richer house recipe, generously filled and grilled for extra aroma.",bg:"#4a5e1f",bg2:"#1c2a0c",ink:"#fbf3d6",wordCol:"#5b7128",flood:"#c9772e",flood2:"#7a3e12",floodInk:"#fff4dc",...Xd,motes:0,moteCol:"#ffe2a0",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.8,.5,.3,.5,.3,.5,.3,.5,.3,.5,.8],menu:"Generously filled, grilled for extra aroma.",price:4,unit:"piece",photo:"media/photo/fried.webp"},{id:"set",word:"SET",name:"Set Sata",line:"the complete set",body:"Sata served as a complete set with traditional accompaniments.",bg:"#1d4a2a",bg2:"#081a0e",ink:"#fbf3d6",wordCol:"#2a5e37",flood:"#3f8a35",flood2:"#123a18",floodInk:"#fbf3d6",...Xd,motes:2,moteCol:"#9ccf7a",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.3,.5,.3,.5,.3,.5,.3,.5,.3,.5,.3],menu:"A complete set with traditional accompaniments.",price:10,unit:"set",photo:"media/photo/set.webp"}],ws=Ye.length,K_={lines:["Fish.","Coconut.","Ginger.","And chilli."],note:"Wrapped in banana leaves and grilled to create its distinctive aroma and flavour."},Mu={kicker:"About us",title:"A tradition wrapped in banana leaf",body:"Sata is a traditional food from Terengganu, made with fish, grated coconut, onions, ginger and chilli. The mixture is wrapped in banana leaves and grilled to create its distinctive aroma and flavour.",note:"Prepared fresh and grilled the traditional way"},$1=["Online banking","DuitNow QR","Cash On Delivery"],tE=[{name:"Amir",text:"The Sata is so delicious! The fish filling is tasty, and the banana leaf gives it a wonderful aroma."},{name:"Putra",text:"I love the traditional taste. The Sata is fresh, soft and perfectly grilled. Definitely worth trying."},{name:"Ros",text:"A unique local food experience! The combination of fish, coconut and spices tastes amazing."}],Mo=o=>`RM ${o}`,eE={hours:[["Monday","11 AM – 9 PM"],["Tuesday","11 AM – 9 PM"],["Wednesday","11 AM – 9 PM"],["Thursday","11 AM – 9 PM"],["Friday","Closed"],["Saturday","11 AM – 9 PM"],["Sunday","11 AM – 9 PM"]]},dn=(o,e=0,i=1)=>Math.min(i,Math.max(e,o)),oi=(o,e,i)=>o+(e-o)*i,rn=(o,e,i)=>dn((o-e)/(i-e)),mm=o=>1-Math.pow(1-dn(o),3),nE=o=>1-Math.pow(1-dn(o),5),Eo=o=>Math.pow(dn(o),2.2),Bl=o=>{const e=dn(o);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},Q_=(o,e=1.6)=>{const i=dn(o)-1;return 1+(e+1)*i*i*i+e*i*i};function sf(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function cy(o){const e=o.getBoundingClientRect(),i=window.innerHeight,s=Math.max(1,e.height-i);return{p:dn(-e.top/s),rect:e,vh:i}}function iE(o,e,i,s=.9){const l=e-o;if(Math.abs(l)<1e-4)return e;const c=s*(Math.abs(l)>1.2?2.4:1),h=Math.sign(l)*Math.min(Math.abs(l),c*i);return o+h}const aE=o=>{const e=parseInt(o.slice(1),16);return[e>>16&255,e>>8&255,e&255]},J_=o=>{const[e,i,s]=aE(o);return .2126*e+.7152*i+.0722*s>150},qu=o=>String(o).padStart(2,"0");var $_="1.3.32";function uy(o,e,i){return Math.max(o,Math.min(e,i))}function sE(o,e,i){return(1-i)*o+i*e}function rE(o,e,i,s){return sE(o,e,1-Math.exp(-i*s))}function tx(o,e){return(o%e+e)%e}const oE=.05;var lE=class{constructor(){k(this,"isRunning",!1);k(this,"value",0);k(this,"from",0);k(this,"to",0);k(this,"currentTime",0);k(this,"lerp");k(this,"duration");k(this,"easing");k(this,"onUpdate")}advance(o){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=o;const i=uy(0,this.currentTime/this.duration,1);e=i>=1;const s=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=rE(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<oE&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(o,e,{lerp:i,duration:s,easing:l,onStart:c,onUpdate:h}){this.from=this.value=o,this.to=e,this.lerp=i,this.duration=s,this.easing=l,this.currentTime=0,this.isRunning=!0,c?.(),this.onUpdate=h}};function cE(o,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,o.apply(this,s)},e)}}var uE=class{constructor(o,e,{autoResize:i=!0,debounce:s=250}={}){k(this,"wrapper");k(this,"content");k(this,"width",0);k(this,"height",0);k(this,"scrollHeight",0);k(this,"scrollWidth",0);k(this,"debouncedResize");k(this,"wrapperResizeObserver");k(this,"contentResizeObserver");k(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});k(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});k(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=e,i&&(this.debouncedResize=cE(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},fy=class{constructor(){k(this,"events",{})}emit(o,...e){const i=this.events[o]||[];for(let s=0,l=i.length;s<l;s++)i[s]?.(...e)}on(o,e){return this.events[o]?this.events[o].push(e):this.events[o]=[e],()=>{this.events[o]=this.events[o]?.filter(i=>e!==i)}}off(o,e){this.events[o]=this.events[o]?.filter(i=>e!==i)}destroy(){this.events={}}};const ex=40,fE=.875,hE=new Set(["button","checkbox","image","reset","submit"]);function dE(o,e){return o instanceof HTMLElement?o.matches("button, summary")||o instanceof HTMLInputElement&&hE.has(o.type)?e===" ":o.isContentEditable||o.matches("input, textarea, select, video, audio, embed, object")||o.localName.includes("-")&&!o.shadowRoot:!1}function pE({key:o,shiftKey:e},i,s,l){if(e&&o!==" ")return;const c=i*fE;if(o==="ArrowUp")return{deltaX:0,deltaY:-40};if(o==="ArrowDown")return{deltaX:0,deltaY:ex};if(o==="ArrowLeft")return{deltaX:-40,deltaY:0};if(o==="ArrowRight")return{deltaX:ex,deltaY:0};if(o==="PageUp")return{deltaX:0,deltaY:-c};if(o==="PageDown")return{deltaX:0,deltaY:c};if(o===" ")return{deltaX:0,deltaY:e?-c:c};if(o==="Home")return{deltaX:0,deltaY:-s};if(o==="End")return{deltaX:0,deltaY:l-s}}const mE=100/6,ys={passive:!1};function nx(o,e){return o===1?mE:o===2?e:1}var vE=class{constructor(o,e={wheelMultiplier:1,touchMultiplier:1}){k(this,"element");k(this,"options");k(this,"touchStart",{x:0,y:0});k(this,"lastDelta",{x:0,y:0});k(this,"window",{width:0,height:0});k(this,"emitter",new fy);k(this,"onTouchStart",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});k(this,"onTouchMove",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o,s=-(e-this.touchStart.x)*this.options.touchMultiplier,l=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:l},this.emitter.emit("scroll",{deltaX:s,deltaY:l,event:o})});k(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});k(this,"onWheel",o=>{const{deltaMode:e}=o;let{deltaX:i,deltaY:s}=o;const l=nx(e,this.window.width),c=nx(e,this.window.height);i*=l,s*=c,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:o})});k(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ys),this.element.addEventListener("touchstart",this.onTouchStart,ys),this.element.addEventListener("touchmove",this.onTouchMove,ys),this.element.addEventListener("touchend",this.onTouchEnd,ys)}on(o,e){return this.emitter.on(o,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ys),this.element.removeEventListener("touchstart",this.onTouchStart,ys),this.element.removeEventListener("touchmove",this.onTouchMove,ys),this.element.removeEventListener("touchend",this.onTouchEnd,ys)}};const ix=o=>Math.min(1,1.001-2**(-10*o)),Dl=new WeakMap;var gE=class hy{constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:s=e,smoothWheel:l=!0,syncTouch:c=!1,syncTouchLerp:h=.075,touchInertiaExponent:d=1.7,duration:v,easing:p,lerp:g=.1,infinite:m=!1,orientation:_="vertical",gestureOrientation:y=_==="horizontal"?"both":"vertical",touchMultiplier:E=1,wheelMultiplier:A=1,autoResize:M=!0,prevent:S,virtualScroll:U,overscroll:N=!0,autoRaf:T=!1,anchors:z=!1,autoToggle:L=!1,allowNestedScroll:O=!1,__experimental__naiveDimensions:F=!1,naiveDimensions:C=F,stopInertiaOnNavigate:w=!1,respectReducedMotion:I=!0,smoothKeyboard:Q=!1}={}){k(this,"_isScrolling",!1);k(this,"_isStopped",!1);k(this,"_isLocked",!1);k(this,"_isManuallyLocked",!1);k(this,"_preventNextNativeScrollEvent",!1);k(this,"_resetVelocityTimeout",null);k(this,"_rafId",null);k(this,"_isDraggingSelection",!1);k(this,"_pressedNode",null);k(this,"nestedInstances",new Set);k(this,"_nestedSweepFrame",0);k(this,"_adopter",null);k(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));k(this,"isTouching");k(this,"isIos");k(this,"time",0);k(this,"userData",{});k(this,"lastVelocity",0);k(this,"velocity",0);k(this,"direction",0);k(this,"options");k(this,"targetScroll");k(this,"animatedScroll");k(this,"animate",new lE);k(this,"emitter",new fy);k(this,"dimensions");k(this,"virtualScroll");k(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});k(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});k(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});k(this,"onClick",e=>{const i=e.composedPath().flatMap(l=>{if(!(l instanceof HTMLAnchorElement&&l.href))return[];try{return[new URL(l.href)]}catch{return[]}}),s=new URL(window.location.href);if(this.options.anchors){const l=i.find(c=>s.host===c.host&&s.pathname===c.pathname&&c.hash);if(l){const c=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:h}=l,d=document.getElementById(h.slice(1))?h:h.replace(/(?:%[\da-f]{2})+/gi,v=>{try{return decodeURIComponent(v)}catch{return v}});this.scrollTo(d,c);return}}if(this.options.stopInertiaOnNavigate&&i.some(l=>s.host===l.host&&s.pathname!==l.pathname)){this.internalReset();return}});k(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});k(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});k(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});k(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let i=e.composedPath();if(dE(i[0],e.key))return;const s=this._pressedNode?.deref();if(i[0]===document.body&&s?.isConnected){i=[];for(let c=s;c;c=c.parentNode??c.host??null)i.push(c)}if(!i.includes(this.rootElement)||this.prefersReducedMotion)return;const l=pE(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?tx(this.targetScroll,this.limit):this.targetScroll,this.limit);l&&this.onVirtualScroll({...l,event:e},i)});k(this,"onVirtualScroll",(e,i=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:s,deltaY:l,event:c}=e;if(this.emitter.emit("virtual-scroll",{deltaX:s,deltaY:l,event:c}),c.ctrlKey||c.lenisStopPropagation)return;const h=c.type.includes("touch"),d=c.type.includes("wheel"),v=c.type==="keydown";if(h&&this.isIos&&(c.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(c)),this._isDraggingSelection)){c.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=c.type==="touchstart"||c.type==="touchmove";const p=s===0&&l===0;if(this.options.syncTouch&&h&&c.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const g=this.options.gestureOrientation==="vertical"&&l===0||this.options.gestureOrientation==="horizontal"&&s===0,m=this.options.allowNestedScroll==="smooth";if(p||g&&!m)return;const _=Math.abs(s)>=Math.abs(l)?"horizontal":"vertical";if(this._adopter&&_!==(this.isHorizontal?"horizontal":"vertical"))return;const y=i.slice(0,i.indexOf(this.rootElement)),E=this.options.prevent,A=L=>typeof E=="function"&&E?.(L)||L.hasAttribute?.("data-lenis-prevent")||_==="vertical"&&L.hasAttribute?.("data-lenis-prevent-vertical")||_==="horizontal"&&L.hasAttribute?.("data-lenis-prevent-horizontal")||h&&L.hasAttribute?.("data-lenis-prevent-touch")||d&&L.hasAttribute?.("data-lenis-prevent-wheel")||v&&L.hasAttribute?.("data-lenis-prevent-keyboard"),M=y.find(L=>L instanceof HTMLElement&&(A(L)||(this.options.allowNestedScroll||v)&&this.hasNestedScroll(L,{deltaX:s,deltaY:l})));if(M){m&&(d&&this.options.smoothWheel||h&&this.options.syncTouch)&&!y.slice(y.indexOf(M)).some(L=>L instanceof HTMLElement&&A(L))&&this.isNestedAdoptable(M)&&this.adoptNestedScroller(M,e);return}if(g)return;const S=this.options.syncTouch&&h||this.options.smoothWheel&&d||v,U=!S&&c.type==="touchmove"&&!c.cancelable;if(this.isStopped||this.isLocked&&!U){c.cancelable&&c.preventDefault();return}if(!S){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),c.lenisStopPropagation=!0;return}let N=l;this.options.gestureOrientation==="both"?N=Math.abs(l)>Math.abs(s)?l:s:this.options.gestureOrientation==="horizontal"&&(N=s),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?N:l)>0||this.animatedScroll===this.limit&&(this._adopter?N:l)<0))&&(c.lenisStopPropagation=!0),c.cancelable&&c.preventDefault();const T=h&&this.options.syncTouch,z=h&&c.type==="touchend";z&&(N=Math.sign(N)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+N,{programmatic:!1,...T?{lerp:z?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});k(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});k(this,"raf",e=>{const i=this.time||e;if(this.time=e,this.animate.advance((e-i)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=i,s.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=$_,window.lenis||(window.lenis={}),window.lenis.version=$_,_==="horizontal"&&(window.lenis.horizontal=!0),c===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof v=="number"&&typeof p!="function"?p=ix:typeof p=="function"&&typeof v!="number"&&(v=1),this.options={wrapper:e,content:i,eventsTarget:s,smoothWheel:l,syncTouch:c,syncTouchLerp:h,touchInertiaExponent:d,duration:v,easing:p,lerp:g,infinite:m,gestureOrientation:y,orientation:_,touchMultiplier:E,wheelMultiplier:A,autoResize:M,prevent:S,virtualScroll:U,overscroll:N,autoRaf:T,anchors:z,autoToggle:L,allowNestedScroll:O,naiveDimensions:C,stopInertiaOnNavigate:w,respectReducedMotion:I,smoothKeyboard:Q},this.dimensions=new uE(e,i,{autoResize:M}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new vE(s,{touchMultiplier:E,wheelMultiplier:A}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Dl.set(this.rootElement,this)}static get(e){return Dl.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Dl.get(this.rootElement)===this&&Dl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,i){return this.emitter.on(e,i)}off(e,i){return this.emitter.off(e,i)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const i=window.getSelection();if(!i||i.isCollapsed||i.rangeCount===0)return!1;const s=e.targetTouches[0]??e.changedTouches[0];if(!s)return!1;const l=i.getRangeAt(0).getClientRects();if(l.length===0)return!1;const c=l[0],h=l[l.length-1],d=40,v=Math.hypot(s.clientX-c.left,s.clientY-c.top)<=d,p=Math.hypot(s.clientX-h.right,s.clientY-h.bottom)<=d;return v||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:i=0,immediate:s=!1,lock:l=!1,programmatic:c=!0,lerp:h=c?this.options.lerp:void 0,duration:d=c?this.options.duration:void 0,easing:v=c?this.options.easing:void 0,onStart:p,onComplete:g,force:m=!1,userData:_}={}){if(this.prefersReducedMotion&&(c?s=!0:(h=1,d=void 0,v=void 0)),(this.isStopped||this._isLocked)&&!m)return;let y=e,E=i;if(typeof y=="string"&&["top","left","start","#"].includes(y))y=0;else if(typeof y=="string"&&["bottom","right","end"].includes(y))y=this.limit;else{let A=null;if(typeof y=="string"?(A=y.startsWith("#")?document.getElementById(y.slice(1)):document.querySelector(y),A||(y==="#top"?y=0:console.warn("Lenis: Target not found",y))):y instanceof Element&&(A=y),A){if(this.options.wrapper!==window){const z=this.rootElement.getBoundingClientRect();E-=this.isHorizontal?z.left:z.top}const M=A.getBoundingClientRect(),S=getComputedStyle(A),U=this.isHorizontal?Number.parseFloat(S.scrollMarginLeft):Number.parseFloat(S.scrollMarginTop),N=getComputedStyle(this.rootElement),T=this.isHorizontal?Number.parseFloat(N.scrollPaddingLeft):Number.parseFloat(N.scrollPaddingTop);y=(this.isHorizontal?M.left:M.top)+this.animatedScroll-(Number.isNaN(U)?0:U)-(Number.isNaN(T)?0:T)}}if(typeof y=="number"){if(y+=E,this.options.infinite){if(c){this.targetScroll=this.animatedScroll=this.scroll;const A=y-this.animatedScroll;A>this.limit/2?y-=this.limit:A<-this.limit/2&&(y+=this.limit)}}else y=uy(0,y,this.limit);if(y===this.targetScroll){p?.(this),g?.(this);return}if(this.userData=_??{},s){this.animatedScroll=this.targetScroll=y,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}c||(this.targetScroll=y),typeof d=="number"&&typeof v!="function"?v=ix:typeof v=="function"&&typeof d!="number"&&(d=1),this.animate.fromTo(this.animatedScroll,y,{duration:d,easing:v,lerp:h,onStart:()=>{l&&(this.isLocked=!0),this.isScrolling="smooth",p?.(this)},onUpdate:(A,M)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=A-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=A,this.setScroll(this.scroll),c&&(this.targetScroll=A),M||this.emit(),M&&(this.internalReset(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Dl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,i){const s=getComputedStyle(e),l=["auto","overlay","scroll"].includes(s.overflowX)&&e.scrollWidth>e.clientWidth,c=["auto","overlay","scroll"].includes(s.overflowY)&&e.scrollHeight>e.clientHeight,h=l&&!c?"horizontal":"vertical",d=window.lenis?.horizontal,v=new hy({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:h,gestureOrientation:h,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});v._adopter=this,window.lenis&&(window.lenis.horizontal=d),this.nestedInstances.add(v),i.event.type.includes("touch")&&(v.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,v.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,v.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,v.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),v.onVirtualScroll(i)}hasNestedScroll(e,{deltaX:i,deltaY:s}){const l=Date.now();e._lenis||(e._lenis={});const c=e._lenis;let h,d,v,p,g,m,_,y,E,A;if(l-(c.time??0)>2e3){c.time=Date.now();const O=window.getComputedStyle(e);if(c.computedStyle=O,h=["auto","overlay","scroll"].includes(O.overflowX),d=["auto","overlay","scroll"].includes(O.overflowY),g=["auto"].includes(O.overscrollBehaviorX),m=["auto"].includes(O.overscrollBehaviorY),c.hasOverflowX=h,c.hasOverflowY=d,!(h||d))return!1;_=e.scrollWidth,y=e.scrollHeight,E=e.clientWidth,A=e.clientHeight,v=_>E,p=y>A,c.isScrollableX=v,c.isScrollableY=p,c.scrollWidth=_,c.scrollHeight=y,c.clientWidth=E,c.clientHeight=A,c.hasOverscrollBehaviorX=g,c.hasOverscrollBehaviorY=m}else v=c.isScrollableX,p=c.isScrollableY,h=c.hasOverflowX,d=c.hasOverflowY,_=c.scrollWidth,y=c.scrollHeight,E=c.clientWidth,A=c.clientHeight,g=c.hasOverscrollBehaviorX,m=c.hasOverscrollBehaviorY;if(!(h&&v||d&&p))return!1;const M=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";let S,U,N,T,z,L;if(M==="horizontal")S=Math.round(e.scrollLeft),U=_-E,N=i,T=h,z=v,L=g;else if(M==="vertical")S=Math.round(e.scrollTop),U=y-A,N=s,T=d,z=p,L=m;else return!1;return!L&&(S>=U||S<=0)?!0:(N>0?S<U:S>0)&&T&&z}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?tx(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const Mp=new Set;let ca=null;function _E(o){o||(ca=new gE({lerp:.09,smoothWheel:!0,wheelMultiplier:.9}));let e=0;const i=s=>{ca?.raf(s),Mp.forEach(l=>l(s)),e=requestAnimationFrame(i)};return e=requestAnimationFrame(i),()=>{cancelAnimationFrame(e),ca?.destroy(),ca=null}}function Ns(o){return Mp.add(o),()=>{Mp.delete(o)}}function kd(o){o?ca?.stop():ca?.start(),document.documentElement.style.overflow=o?"hidden":""}function mr(o){const e=o==="#top"?0:document.querySelector(o);e!==null&&(ca?ca.scrollTo(e,{duration:1.6}):typeof e=="number"?window.scrollTo({top:e}):e.scrollIntoView(),history.replaceState(null,"",o==="#top"?" ":o))}function xE(o,e=!0){ca?ca.scrollTo(o,{immediate:e,duration:e?0:1.6}):window.scrollTo({top:o,behavior:e?"instant":"smooth"})}const _t={hero:{target:0,pos:0,pull:0,dragging:!1,hover:0,crunch:[]},intro:0,turns:{p:0},cut:{p:0},box:{slots:[],placedAt:[],flights:[],removals:[],lid:0,lidTarget:0,seal:0},cards:Array.from({length:ws},()=>({hover:0,target:0,px:0,py:0})),pointer:{x:0,y:0,tx:0,ty:0,cx:0,cy:0},labels:{turns:[],cut:[]},reduced:!1,ready:!1,glFailed:!1},rf=6;_t.box.slots=new Array(rf).fill(-1);_t.box.placedAt=new Array(rf).fill(-10);const yE=new Set;function SE(){_t.ready=!0,yE.forEach(o=>o())}const Ep=new Set;function dy(o){return Ep.add(o),()=>{Ep.delete(o)}}function wo(){Ep.forEach(o=>o())}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vm="180",ME=0,ax=1,EE=2,py=1,TE=2,Ia=3,Ds=0,li=1,Si=2,Rs=0,Ro=1,sx=2,rx=3,ox=4,my=5,fr=100,bE=101,AE=102,wE=103,RE=104,CE=200,vy=201,DE=202,NE=203,Qu=204,Gl=205,UE=206,LE=207,OE=208,zE=209,PE=210,IE=211,BE=212,FE=213,HE=214,Tp=0,bp=1,Ap=2,Do=3,wp=4,Rp=5,Cp=6,Dp=7,gy=0,VE=1,GE=2,Xa=0,XE=1,kE=2,qE=3,WE=4,YE=5,jE=6,ZE=7,_y=300,No=301,Uo=302,Np=303,Up=304,of=306,Lp=1e3,Va=1001,Ju=1002,Mi=1003,KE=1004,Eu=1005,zi=1006,qd=1007,ua=1008,da=1009,xy=1010,yy=1011,Xl=1012,gm=1013,gr=1014,Ga=1015,Zl=1016,_m=1017,xm=1018,kl=1020,Sy=35902,My=35899,Ey=1021,Ty=1022,Pi=1023,ql=1026,Wl=1027,by=1028,ym=1029,Ay=1030,Sm=1031,Mm=1033,Wu=33776,Yu=33777,ju=33778,Zu=33779,Op=35840,zp=35841,Pp=35842,Ip=35843,Bp=36196,Fp=37492,Hp=37496,Vp=37808,Gp=37809,Xp=37810,kp=37811,qp=37812,Wp=37813,Yp=37814,jp=37815,Zp=37816,Kp=37817,Qp=37818,Jp=37819,$p=37820,tm=37821,em=36492,nm=36494,im=36495,am=36283,sm=36284,rm=36285,om=36286,QE=3200,JE=3201,$E=0,tT=1,Ha="",Fn="srgb",Lo="srgb-linear",$u="linear",We="srgb",Ba=7680,lx=7681,eT=514,lm=519,nT=512,iT=513,aT=514,wy=515,sT=516,rT=517,oT=518,lT=519,cx=35044,Fl=35048,ux="300 es",fa=2e3,tf=2001;class zo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fx=1234567;const Hl=Math.PI/180,Yl=180/Math.PI;function Po(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function Em(o,e){return(o%e+e)%e}function cT(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function uT(o,e,i){return o!==e?(i-o)/(e-o):0}function Vl(o,e,i){return(1-i)*o+i*e}function fT(o,e,i,s){return Vl(o,e,1-Math.exp(-i*s))}function hT(o,e=1){return e-Math.abs(Em(o,e*2)-e)}function dT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function pT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function mT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function vT(o,e){return o+Math.random()*(e-o)}function gT(o){return o*(.5-Math.random())}function _T(o){o!==void 0&&(fx=o);let e=fx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xT(o){return o*Hl}function yT(o){return o*Yl}function ST(o){return(o&o-1)===0&&o!==0}function MT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function ET(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function TT(o,e,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),v=h(i/2),p=c((e+s)/2),g=h((e+s)/2),m=c((e-s)/2),_=h((e-s)/2),y=c((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*g,v*m,v*_,d*p);break;case"YZY":o.set(v*_,d*g,v*m,d*p);break;case"ZXZ":o.set(v*m,v*_,d*g,d*p);break;case"XZX":o.set(d*g,v*E,v*y,d*p);break;case"YXY":o.set(v*y,d*g,v*E,d*p);break;case"ZYZ":o.set(v*E,v*y,d*g,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function yo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function $n(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ef={DEG2RAD:Hl,RAD2DEG:Yl,generateUUID:Po,clamp:Re,euclideanModulo:Em,mapLinear:cT,inverseLerp:uT,lerp:Vl,damp:fT,pingpong:hT,smoothstep:dT,smootherstep:pT,randInt:mT,randFloat:vT,randFloatSpread:gT,seededRandom:_T,degToRad:xT,radToDeg:yT,isPowerOfTwo:ST,ceilPowerOfTwo:MT,floorPowerOfTwo:ET,setQuaternionFromProperEuler:TT,normalize:$n,denormalize:yo};class _e{constructor(e=0,i=0){_e.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let v=s[l+0],p=s[l+1],g=s[l+2],m=s[l+3];const _=c[h+0],y=c[h+1],E=c[h+2],A=c[h+3];if(d===0){e[i+0]=v,e[i+1]=p,e[i+2]=g,e[i+3]=m;return}if(d===1){e[i+0]=_,e[i+1]=y,e[i+2]=E,e[i+3]=A;return}if(m!==A||v!==_||p!==y||g!==E){let M=1-d;const S=v*_+p*y+g*E+m*A,U=S>=0?1:-1,N=1-S*S;if(N>Number.EPSILON){const z=Math.sqrt(N),L=Math.atan2(z,S*U);M=Math.sin(M*L)/z,d=Math.sin(d*L)/z}const T=d*U;if(v=v*M+_*T,p=p*M+y*T,g=g*M+E*T,m=m*M+A*T,M===1-d){const z=1/Math.sqrt(v*v+p*p+g*g+m*m);v*=z,p*=z,g*=z,m*=z}}e[i]=v,e[i+1]=p,e[i+2]=g,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],v=s[l+1],p=s[l+2],g=s[l+3],m=c[h],_=c[h+1],y=c[h+2],E=c[h+3];return e[i]=d*E+g*m+v*y-p*_,e[i+1]=v*E+g*_+p*m-d*y,e[i+2]=p*E+g*y+d*_-v*m,e[i+3]=g*E-d*m-v*_-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,v=Math.sin,p=d(s/2),g=d(l/2),m=d(c/2),_=v(s/2),y=v(l/2),E=v(c/2);switch(h){case"XYZ":this._x=_*g*m+p*y*E,this._y=p*y*m-_*g*E,this._z=p*g*E+_*y*m,this._w=p*g*m-_*y*E;break;case"YXZ":this._x=_*g*m+p*y*E,this._y=p*y*m-_*g*E,this._z=p*g*E-_*y*m,this._w=p*g*m+_*y*E;break;case"ZXY":this._x=_*g*m-p*y*E,this._y=p*y*m+_*g*E,this._z=p*g*E+_*y*m,this._w=p*g*m-_*y*E;break;case"ZYX":this._x=_*g*m-p*y*E,this._y=p*y*m+_*g*E,this._z=p*g*E-_*y*m,this._w=p*g*m+_*y*E;break;case"YZX":this._x=_*g*m+p*y*E,this._y=p*y*m+_*g*E,this._z=p*g*E-_*y*m,this._w=p*g*m-_*y*E;break;case"XZY":this._x=_*g*m-p*y*E,this._y=p*y*m-_*g*E,this._z=p*g*E+_*y*m,this._w=p*g*m+_*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],v=i[9],p=i[2],g=i[6],m=i[10],_=s+d+m;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(g-v)*y,this._y=(c-p)*y,this._z=(h-l)*y}else if(s>d&&s>m){const y=2*Math.sqrt(1+s-d-m);this._w=(g-v)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(c+p)/y}else if(d>m){const y=2*Math.sqrt(1+d-s-m);this._w=(c-p)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(v+g)/y}else{const y=2*Math.sqrt(1+m-s-d);this._w=(h-l)/y,this._x=(c+p)/y,this._y=(v+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,v=i._y,p=i._z,g=i._w;return this._x=s*g+h*d+l*p-c*v,this._y=l*g+h*v+c*d-s*p,this._z=c*g+h*p+s*v-l*d,this._w=h*g-s*d-l*v-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const v=1-d*d;if(v<=Number.EPSILON){const y=1-i;return this._w=y*h+i*this._w,this._x=y*s+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const p=Math.sqrt(v),g=Math.atan2(p,d),m=Math.sin((1-i)*g)/p,_=Math.sin(i*g)/p;return this._w=h*m+this._w*_,this._x=s*m+this._x*_,this._y=l*m+this._y*_,this._z=c*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,s=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(hx.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(hx.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,v=e.w,p=2*(h*l-d*s),g=2*(d*i-c*l),m=2*(c*s-h*i);return this.x=i+v*p+h*m-d*g,this.y=s+v*g+d*p-c*m,this.z=l+v*m+c*g-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,v=i.z;return this.x=l*v-c*d,this.y=c*h-s*v,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Wd.copy(this).projectOnVector(e),this.sub(Wd)}reflect(e){return this.sub(Wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wd=new at,hx=new Kl;class ve{constructor(e,i,s,l,c,h,d,v,p){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,v,p)}set(e,i,s,l,c,h,d,v,p){const g=this.elements;return g[0]=e,g[1]=l,g[2]=d,g[3]=i,g[4]=c,g[5]=v,g[6]=s,g[7]=h,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],v=s[6],p=s[1],g=s[4],m=s[7],_=s[2],y=s[5],E=s[8],A=l[0],M=l[3],S=l[6],U=l[1],N=l[4],T=l[7],z=l[2],L=l[5],O=l[8];return c[0]=h*A+d*U+v*z,c[3]=h*M+d*N+v*L,c[6]=h*S+d*T+v*O,c[1]=p*A+g*U+m*z,c[4]=p*M+g*N+m*L,c[7]=p*S+g*T+m*O,c[2]=_*A+y*U+E*z,c[5]=_*M+y*N+E*L,c[8]=_*S+y*T+E*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],v=e[6],p=e[7],g=e[8];return i*h*g-i*d*p-s*c*g+s*d*v+l*c*p-l*h*v}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],v=e[6],p=e[7],g=e[8],m=g*h-d*p,_=d*v-g*c,y=p*c-h*v,E=i*m+s*_+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=m*A,e[1]=(l*p-g*s)*A,e[2]=(d*s-l*h)*A,e[3]=_*A,e[4]=(g*i-l*v)*A,e[5]=(l*c-d*i)*A,e[6]=y*A,e[7]=(s*v-p*i)*A,e[8]=(h*i-s*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const v=Math.cos(c),p=Math.sin(c);return this.set(s*v,s*p,-s*(v*h+p*d)+h+e,-l*p,l*v,-l*(-p*h+v*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Yd.makeScale(e,i)),this}rotate(e){return this.premultiply(Yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yd=new ve;function Ry(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function nf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function bT(){const o=nf("canvas");return o.style.display="block",o}const dx={};function jl(o){o in dx||(dx[o]=!0,console.warn(o))}function AT(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const px=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mx=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wT(){const o={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===We&&(l.r=ka(l.r),l.g=ka(l.g),l.b=ka(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===We&&(l.r=Co(l.r),l.g=Co(l.g),l.b=Co(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ha?$u:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return jl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return jl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Lo]:{primaries:e,whitePoint:s,transfer:$u,toXYZ:px,fromXYZ:mx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:s,transfer:We,toXYZ:px,fromXYZ:mx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),o}const Oe=wT();function ka(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let so;class RT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{so===void 0&&(so=nf("canvas")),so.width=e.width,so.height=e.height;const l=so.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=so}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=nf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=ka(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ka(i[s]/255)*255):i[s]=ka(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let CT=0;class Tm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=Po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(jd(l[h].image)):c.push(jd(l[h]))}else c=jd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function jd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?RT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let DT=0;const Zd=new at;class Hn extends zo{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,s=Va,l=Va,c=zi,h=ua,d=Pi,v=da,p=Hn.DEFAULT_ANISOTROPY,g=Ha){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DT++}),this.uuid=Po(),this.name="",this.source=new Tm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=v,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zd).x}get height(){return this.source.getSize(Zd).y}get depth(){return this.source.getSize(Zd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_y)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lp:e.x=e.x-Math.floor(e.x);break;case Va:e.x=e.x<0?0:1;break;case Ju:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lp:e.y=e.y-Math.floor(e.y);break;case Va:e.y=e.y<0?0:1;break;case Ju:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=_y;Hn.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,i=0,s=0,l=1){Qe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const v=e.elements,p=v[0],g=v[4],m=v[8],_=v[1],y=v[5],E=v[9],A=v[2],M=v[6],S=v[10];if(Math.abs(g-_)<.01&&Math.abs(m-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+_)<.1&&Math.abs(m+A)<.1&&Math.abs(E+M)<.1&&Math.abs(p+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,T=(y+1)/2,z=(S+1)/2,L=(g+_)/4,O=(m+A)/4,F=(E+M)/4;return N>T&&N>z?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=L/s,c=O/s):T>z?T<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(T),s=L/l,c=F/l):z<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(z),s=O/c,l=F/c),this.set(s,l,c,i),this}let U=Math.sqrt((M-E)*(M-E)+(m-A)*(m-A)+(_-g)*(_-g));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(m-A)/U,this.z=(_-g)/U,this.w=Math.acos((p+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class NT extends zo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new Qe(0,0,e,i),this.scissorTest=!1,this.viewport=new Qe(0,0,e,i);const l={width:e,height:i,depth:s.depth},c=new Hn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Tm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _r extends NT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class bm extends Hn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=Va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class UT extends Hn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=Va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ql{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(qi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(qi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=qi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,qi):qi.fromBufferAttribute(c,h),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Tu.copy(s.boundingBox)),Tu.applyMatrix4(e.matrixWorld),this.union(Tu)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nl),bu.subVectors(this.max,Nl),ro.subVectors(e.a,Nl),oo.subVectors(e.b,Nl),lo.subVectors(e.c,Nl),Ss.subVectors(oo,ro),Ms.subVectors(lo,oo),nr.subVectors(ro,lo);let i=[0,-Ss.z,Ss.y,0,-Ms.z,Ms.y,0,-nr.z,nr.y,Ss.z,0,-Ss.x,Ms.z,0,-Ms.x,nr.z,0,-nr.x,-Ss.y,Ss.x,0,-Ms.y,Ms.x,0,-nr.y,nr.x,0];return!Kd(i,ro,oo,lo,bu)||(i=[1,0,0,0,1,0,0,0,1],!Kd(i,ro,oo,lo,bu))?!1:(Au.crossVectors(Ss,Ms),i=[Au.x,Au.y,Au.z],Kd(i,ro,oo,lo,bu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Na),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Na=[new at,new at,new at,new at,new at,new at,new at,new at],qi=new at,Tu=new Ql,ro=new at,oo=new at,lo=new at,Ss=new at,Ms=new at,nr=new at,Nl=new at,bu=new at,Au=new at,ir=new at;function Kd(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){ir.fromArray(o,c);const d=l.x*Math.abs(ir.x)+l.y*Math.abs(ir.y)+l.z*Math.abs(ir.z),v=e.dot(ir),p=i.dot(ir),g=s.dot(ir);if(Math.max(-Math.max(v,p,g),Math.min(v,p,g))>d)return!1}return!0}const LT=new Ql,Ul=new at,Qd=new at;class Am{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):LT.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ul.subVectors(e,this.center);const i=Ul.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ul,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ul.copy(e.center).add(Qd)),this.expandByPoint(Ul.copy(e.center).sub(Qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ua=new at,Jd=new at,wu=new at,Es=new at,$d=new at,Ru=new at,tp=new at;class Cy{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ua)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ua.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ua.copy(this.origin).addScaledVector(this.direction,i),Ua.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Jd.copy(e).add(i).multiplyScalar(.5),wu.copy(i).sub(e).normalize(),Es.copy(this.origin).sub(Jd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(wu),d=Es.dot(this.direction),v=-Es.dot(wu),p=Es.lengthSq(),g=Math.abs(1-h*h);let m,_,y,E;if(g>0)if(m=h*v-d,_=h*d-v,E=c*g,m>=0)if(_>=-E)if(_<=E){const A=1/g;m*=A,_*=A,y=m*(m+h*_+2*d)+_*(h*m+_+2*v)+p}else _=c,m=Math.max(0,-(h*_+d)),y=-m*m+_*(_+2*v)+p;else _=-c,m=Math.max(0,-(h*_+d)),y=-m*m+_*(_+2*v)+p;else _<=-E?(m=Math.max(0,-(-h*c+d)),_=m>0?-c:Math.min(Math.max(-c,-v),c),y=-m*m+_*(_+2*v)+p):_<=E?(m=0,_=Math.min(Math.max(-c,-v),c),y=_*(_+2*v)+p):(m=Math.max(0,-(h*c+d)),_=m>0?c:Math.min(Math.max(-c,-v),c),y=-m*m+_*(_+2*v)+p);else _=h>0?-c:c,m=Math.max(0,-(h*_+d)),y=-m*m+_*(_+2*v)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Jd).addScaledVector(wu,_),y}intersectSphere(e,i){Ua.subVectors(e.center,this.origin);const s=Ua.dot(this.direction),l=Ua.dot(Ua)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,v=s+h;return v<0?null:d<0?this.at(v,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,v;const p=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,_=this.origin;return p>=0?(s=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(s=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),g>=0?(c=(e.min.y-_.y)*g,h=(e.max.y-_.y)*g):(c=(e.max.y-_.y)*g,h=(e.min.y-_.y)*g),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-_.z)*m,v=(e.max.z-_.z)*m):(d=(e.max.z-_.z)*m,v=(e.min.z-_.z)*m),s>v||d>l)||((d>s||s!==s)&&(s=d),(v<l||l!==l)&&(l=v),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ua)!==null}intersectTriangle(e,i,s,l,c){$d.subVectors(i,e),Ru.subVectors(s,e),tp.crossVectors($d,Ru);let h=this.direction.dot(tp),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Es.subVectors(this.origin,e);const v=d*this.direction.dot(Ru.crossVectors(Es,Ru));if(v<0)return null;const p=d*this.direction.dot($d.cross(Es));if(p<0||v+p>h)return null;const g=-d*Es.dot(tp);return g<0?null:this.at(g/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn{constructor(e,i,s,l,c,h,d,v,p,g,m,_,y,E,A,M){Sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,v,p,g,m,_,y,E,A,M)}set(e,i,s,l,c,h,d,v,p,g,m,_,y,E,A,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=c,S[5]=h,S[9]=d,S[13]=v,S[2]=p,S[6]=g,S[10]=m,S[14]=_,S[3]=y,S[7]=E,S[11]=A,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/co.setFromMatrixColumn(e,0).length(),c=1/co.setFromMatrixColumn(e,1).length(),h=1/co.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),v=Math.cos(l),p=Math.sin(l),g=Math.cos(c),m=Math.sin(c);if(e.order==="XYZ"){const _=h*g,y=h*m,E=d*g,A=d*m;i[0]=v*g,i[4]=-v*m,i[8]=p,i[1]=y+E*p,i[5]=_-A*p,i[9]=-d*v,i[2]=A-_*p,i[6]=E+y*p,i[10]=h*v}else if(e.order==="YXZ"){const _=v*g,y=v*m,E=p*g,A=p*m;i[0]=_+A*d,i[4]=E*d-y,i[8]=h*p,i[1]=h*m,i[5]=h*g,i[9]=-d,i[2]=y*d-E,i[6]=A+_*d,i[10]=h*v}else if(e.order==="ZXY"){const _=v*g,y=v*m,E=p*g,A=p*m;i[0]=_-A*d,i[4]=-h*m,i[8]=E+y*d,i[1]=y+E*d,i[5]=h*g,i[9]=A-_*d,i[2]=-h*p,i[6]=d,i[10]=h*v}else if(e.order==="ZYX"){const _=h*g,y=h*m,E=d*g,A=d*m;i[0]=v*g,i[4]=E*p-y,i[8]=_*p+A,i[1]=v*m,i[5]=A*p+_,i[9]=y*p-E,i[2]=-p,i[6]=d*v,i[10]=h*v}else if(e.order==="YZX"){const _=h*v,y=h*p,E=d*v,A=d*p;i[0]=v*g,i[4]=A-_*m,i[8]=E*m+y,i[1]=m,i[5]=h*g,i[9]=-d*g,i[2]=-p*g,i[6]=y*m+E,i[10]=_-A*m}else if(e.order==="XZY"){const _=h*v,y=h*p,E=d*v,A=d*p;i[0]=v*g,i[4]=-m,i[8]=p*g,i[1]=_*m+A,i[5]=h*g,i[9]=y*m-E,i[2]=E*m-y,i[6]=d*g,i[10]=A*m+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OT,e,zT)}lookAt(e,i,s){const l=this.elements;return _i.subVectors(e,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Ts.crossVectors(s,_i),Ts.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Ts.crossVectors(s,_i)),Ts.normalize(),Cu.crossVectors(_i,Ts),l[0]=Ts.x,l[4]=Cu.x,l[8]=_i.x,l[1]=Ts.y,l[5]=Cu.y,l[9]=_i.y,l[2]=Ts.z,l[6]=Cu.z,l[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],v=s[8],p=s[12],g=s[1],m=s[5],_=s[9],y=s[13],E=s[2],A=s[6],M=s[10],S=s[14],U=s[3],N=s[7],T=s[11],z=s[15],L=l[0],O=l[4],F=l[8],C=l[12],w=l[1],I=l[5],Q=l[9],st=l[13],ft=l[2],Y=l[6],W=l[10],rt=l[14],Z=l[3],xt=l[7],St=l[11],Nt=l[15];return c[0]=h*L+d*w+v*ft+p*Z,c[4]=h*O+d*I+v*Y+p*xt,c[8]=h*F+d*Q+v*W+p*St,c[12]=h*C+d*st+v*rt+p*Nt,c[1]=g*L+m*w+_*ft+y*Z,c[5]=g*O+m*I+_*Y+y*xt,c[9]=g*F+m*Q+_*W+y*St,c[13]=g*C+m*st+_*rt+y*Nt,c[2]=E*L+A*w+M*ft+S*Z,c[6]=E*O+A*I+M*Y+S*xt,c[10]=E*F+A*Q+M*W+S*St,c[14]=E*C+A*st+M*rt+S*Nt,c[3]=U*L+N*w+T*ft+z*Z,c[7]=U*O+N*I+T*Y+z*xt,c[11]=U*F+N*Q+T*W+z*St,c[15]=U*C+N*st+T*rt+z*Nt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],v=e[9],p=e[13],g=e[2],m=e[6],_=e[10],y=e[14],E=e[3],A=e[7],M=e[11],S=e[15];return E*(+c*v*m-l*p*m-c*d*_+s*p*_+l*d*y-s*v*y)+A*(+i*v*y-i*p*_+c*h*_-l*h*y+l*p*g-c*v*g)+M*(+i*p*m-i*d*y-c*h*m+s*h*y+c*d*g-s*p*g)+S*(-l*d*g-i*v*m+i*d*_+l*h*m-s*h*_+s*v*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],v=e[6],p=e[7],g=e[8],m=e[9],_=e[10],y=e[11],E=e[12],A=e[13],M=e[14],S=e[15],U=m*M*p-A*_*p+A*v*y-d*M*y-m*v*S+d*_*S,N=E*_*p-g*M*p-E*v*y+h*M*y+g*v*S-h*_*S,T=g*A*p-E*m*p+E*d*y-h*A*y-g*d*S+h*m*S,z=E*m*v-g*A*v-E*d*_+h*A*_+g*d*M-h*m*M,L=i*U+s*N+l*T+c*z;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=U*O,e[1]=(A*_*c-m*M*c-A*l*y+s*M*y+m*l*S-s*_*S)*O,e[2]=(d*M*c-A*v*c+A*l*p-s*M*p-d*l*S+s*v*S)*O,e[3]=(m*v*c-d*_*c-m*l*p+s*_*p+d*l*y-s*v*y)*O,e[4]=N*O,e[5]=(g*M*c-E*_*c+E*l*y-i*M*y-g*l*S+i*_*S)*O,e[6]=(E*v*c-h*M*c-E*l*p+i*M*p+h*l*S-i*v*S)*O,e[7]=(h*_*c-g*v*c+g*l*p-i*_*p-h*l*y+i*v*y)*O,e[8]=T*O,e[9]=(E*m*c-g*A*c-E*s*y+i*A*y+g*s*S-i*m*S)*O,e[10]=(h*A*c-E*d*c+E*s*p-i*A*p-h*s*S+i*d*S)*O,e[11]=(g*d*c-h*m*c-g*s*p+i*m*p+h*s*y-i*d*y)*O,e[12]=z*O,e[13]=(g*A*l-E*m*l+E*s*_-i*A*_-g*s*M+i*m*M)*O,e[14]=(E*d*l-h*A*l-E*s*v+i*A*v+h*s*M-i*d*M)*O,e[15]=(h*m*l-g*d*l+g*s*v-i*m*v-h*s*_+i*d*_)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,v=e.z,p=c*h,g=c*d;return this.set(p*h+s,p*d-l*v,p*v+l*d,0,p*d+l*v,g*d+s,g*v-l*h,0,p*v-l*d,g*v+l*h,c*v*v+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,v=i._w,p=c+c,g=h+h,m=d+d,_=c*p,y=c*g,E=c*m,A=h*g,M=h*m,S=d*m,U=v*p,N=v*g,T=v*m,z=s.x,L=s.y,O=s.z;return l[0]=(1-(A+S))*z,l[1]=(y+T)*z,l[2]=(E-N)*z,l[3]=0,l[4]=(y-T)*L,l[5]=(1-(_+S))*L,l[6]=(M+U)*L,l[7]=0,l[8]=(E+N)*O,l[9]=(M-U)*O,l[10]=(1-(_+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=co.set(l[0],l[1],l[2]).length();const h=co.set(l[4],l[5],l[6]).length(),d=co.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Wi.copy(this);const p=1/c,g=1/h,m=1/d;return Wi.elements[0]*=p,Wi.elements[1]*=p,Wi.elements[2]*=p,Wi.elements[4]*=g,Wi.elements[5]*=g,Wi.elements[6]*=g,Wi.elements[8]*=m,Wi.elements[9]*=m,Wi.elements[10]*=m,i.setFromRotationMatrix(Wi),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=fa,v=!1){const p=this.elements,g=2*c/(i-e),m=2*c/(s-l),_=(i+e)/(i-e),y=(s+l)/(s-l);let E,A;if(v)E=c/(h-c),A=h*c/(h-c);else if(d===fa)E=-(h+c)/(h-c),A=-2*h*c/(h-c);else if(d===tf)E=-h/(h-c),A=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=m,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=fa,v=!1){const p=this.elements,g=2/(i-e),m=2/(s-l),_=-(i+e)/(i-e),y=-(s+l)/(s-l);let E,A;if(v)E=1/(h-c),A=h/(h-c);else if(d===fa)E=-2/(h-c),A=-(h+c)/(h-c);else if(d===tf)E=-1/(h-c),A=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=m,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const co=new at,Wi=new Sn,OT=new at(0,0,0),zT=new at(1,1,1),Ts=new at,Cu=new at,_i=new at,vx=new Sn,gx=new Kl;class qa{constructor(e=0,i=0,s=0,l=qa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],v=l[1],p=l[5],g=l[9],m=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(v,p)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(Re(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,y),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(v,c));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(v,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Re(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return vx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return gx.setFromEuler(this),this.setFromQuaternion(gx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qa.DEFAULT_ORDER="XYZ";class wm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let PT=0;const _x=new at,uo=new Kl,La=new Sn,Du=new at,Ll=new at,IT=new at,BT=new Kl,xx=new at(1,0,0),yx=new at(0,1,0),Sx=new at(0,0,1),Mx={type:"added"},FT={type:"removed"},fo={type:"childadded",child:null},ep={type:"childremoved",child:null};class Ei extends zo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ei.DEFAULT_UP.clone();const e=new at,i=new qa,s=new Kl,l=new at(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Sn},normalMatrix:{value:new ve}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=Ei.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return uo.setFromAxisAngle(e,i),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,i){return uo.setFromAxisAngle(e,i),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(xx,e)}rotateY(e){return this.rotateOnAxis(yx,e)}rotateZ(e){return this.rotateOnAxis(Sx,e)}translateOnAxis(e,i){return _x.copy(e).applyQuaternion(this.quaternion),this.position.add(_x.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(xx,e)}translateY(e){return this.translateOnAxis(yx,e)}translateZ(e){return this.translateOnAxis(Sx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(La.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Du.copy(e):Du.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?La.lookAt(Ll,Du,this.up):La.lookAt(Du,Ll,this.up),this.quaternion.setFromRotationMatrix(La),l&&(La.extractRotation(l.matrixWorld),uo.setFromRotationMatrix(La),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mx),fo.child=e,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(FT),ep.child=e,this.dispatchEvent(ep),ep.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),La.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),La.multiply(e.parent.matrixWorld)),e.applyMatrix4(La),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mx),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ll,e,IT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ll,BT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,v){return d[v.uuid]===void 0&&(d[v.uuid]=v.toJSON(e)),v.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const v=d.shapes;if(Array.isArray(v))for(let p=0,g=v.length;p<g;p++){const m=v[p];c(e.shapes,m)}else c(e.shapes,v)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let v=0,p=this.material.length;v<p;v++)d.push(c(e.materials,this.material[v]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const v=this.animations[d];l.animations.push(c(e.animations,v))}}if(i){const d=h(e.geometries),v=h(e.materials),p=h(e.textures),g=h(e.images),m=h(e.shapes),_=h(e.skeletons),y=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),v.length>0&&(s.materials=v),p.length>0&&(s.textures=p),g.length>0&&(s.images=g),m.length>0&&(s.shapes=m),_.length>0&&(s.skeletons=_),y.length>0&&(s.animations=y),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const v=[];for(const p in d){const g=d[p];delete g.metadata,v.push(g)}return v}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Ei.DEFAULT_UP=new at(0,1,0);Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yi=new at,Oa=new at,np=new at,za=new at,ho=new at,po=new at,Ex=new at,ip=new at,ap=new at,sp=new at,rp=new Qe,op=new Qe,lp=new Qe;class Zi{constructor(e=new at,i=new at,s=new at){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Yi.subVectors(e,i),l.cross(Yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Yi.subVectors(l,i),Oa.subVectors(s,i),np.subVectors(e,i);const h=Yi.dot(Yi),d=Yi.dot(Oa),v=Yi.dot(np),p=Oa.dot(Oa),g=Oa.dot(np),m=h*p-d*d;if(m===0)return c.set(0,0,0),null;const _=1/m,y=(p*v-d*g)*_,E=(h*g-d*v)*_;return c.set(1-y-E,E,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,i,s,l,c,h,d,v){return this.getBarycoord(e,i,s,l,za)===null?(v.x=0,v.y=0,"z"in v&&(v.z=0),"w"in v&&(v.w=0),null):(v.setScalar(0),v.addScaledVector(c,za.x),v.addScaledVector(h,za.y),v.addScaledVector(d,za.z),v)}static getInterpolatedAttribute(e,i,s,l,c,h){return rp.setScalar(0),op.setScalar(0),lp.setScalar(0),rp.fromBufferAttribute(e,i),op.fromBufferAttribute(e,s),lp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(rp,c.x),h.addScaledVector(op,c.y),h.addScaledVector(lp,c.z),h}static isFrontFacing(e,i,s,l){return Yi.subVectors(s,i),Oa.subVectors(e,i),Yi.cross(Oa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),Oa.subVectors(this.a,this.b),Yi.cross(Oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Zi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;ho.subVectors(l,s),po.subVectors(c,s),ip.subVectors(e,s);const v=ho.dot(ip),p=po.dot(ip);if(v<=0&&p<=0)return i.copy(s);ap.subVectors(e,l);const g=ho.dot(ap),m=po.dot(ap);if(g>=0&&m<=g)return i.copy(l);const _=v*m-g*p;if(_<=0&&v>=0&&g<=0)return h=v/(v-g),i.copy(s).addScaledVector(ho,h);sp.subVectors(e,c);const y=ho.dot(sp),E=po.dot(sp);if(E>=0&&y<=E)return i.copy(c);const A=y*p-v*E;if(A<=0&&p>=0&&E<=0)return d=p/(p-E),i.copy(s).addScaledVector(po,d);const M=g*E-y*m;if(M<=0&&m-g>=0&&y-E>=0)return Ex.subVectors(c,l),d=(m-g)/(m-g+(y-E)),i.copy(l).addScaledVector(Ex,d);const S=1/(M+A+_);return h=A*S,d=_*S,i.copy(s).addScaledVector(ho,h).addScaledVector(po,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Nu={h:0,s:0,l:0};function cp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class he{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=Em(e,1),i=Re(i,0,1),s=Re(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=cp(h,c,e+1/3),this.g=cp(h,c,e),this.b=cp(h,c,e-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(e,i=Fn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Fn){const s=Dy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}copyLinearToSRGB(e){return this.r=Co(e.r),this.g=Co(e.g),this.b=Co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return Oe.workingToColorSpace(qn.copy(this),e),Math.round(Re(qn.r*255,0,255))*65536+Math.round(Re(qn.g*255,0,255))*256+Math.round(Re(qn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(qn.copy(this),i);const s=qn.r,l=qn.g,c=qn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let v,p;const g=(d+h)/2;if(d===h)v=0,p=0;else{const m=h-d;switch(p=g<=.5?m/(h+d):m/(2-h-d),h){case s:v=(l-c)/m+(l<c?6:0);break;case l:v=(c-s)/m+2;break;case c:v=(s-l)/m+4;break}v/=6}return e.h=v,e.s=p,e.l=g,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(qn.copy(this),i),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Fn){Oe.workingToColorSpace(qn.copy(this),e);const i=qn.r,s=qn.g,l=qn.b;return e!==Fn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+i,bs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(bs),e.getHSL(Nu);const s=Vl(bs.h,Nu.h,i),l=Vl(bs.s,Nu.s,i),c=Vl(bs.l,Nu.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qn=new he;he.NAMES=Dy;let HT=0;class lf extends zo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HT++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=Ro,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=Gl,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ro&&(s.blending=this.blending),this.side!==Ds&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Qu&&(s.blendSrc=this.blendSrc),this.blendDst!==Gl&&(s.blendDst=this.blendDst),this.blendEquation!==fr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lm&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ba&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ba&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ba&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const v=c[d];delete v.metadata,h.push(v)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ny extends lf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qa,this.combine=gy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yn=new at,Uu=new _e;let VT=0;class ei{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=cx,this.updateRanges=[],this.gpuType=Ga,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Uu.fromBufferAttribute(this,i),Uu.applyMatrix3(e),this.setXY(i,Uu.x,Uu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=yo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=$n(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=yo(i,this.array)),i}setX(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=yo(i,this.array)),i}setY(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=yo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=yo(i,this.array)),i}setW(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array),c=$n(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cx&&(e.usage=this.usage),e}}class Uy extends ei{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Ly extends ei{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ha extends ei{constructor(e,i,s){super(new Float32Array(e),i,s)}}let GT=0;const Oi=new Sn,up=new Ei,mo=new at,xi=new Ql,Ol=new Ql,Nn=new at;class pa extends zo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GT++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ry(e)?Ly:Uy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ve().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,i,s){return Oi.makeTranslation(e,i,s),this.applyMatrix4(Oi),this}scale(e,i,s){return Oi.makeScale(e,i,s),this.applyMatrix4(Oi),this}lookAt(e){return up.lookAt(e),up.updateMatrix(),this.applyMatrix4(up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ha(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ql);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];xi.setFromBufferAttribute(c),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Am);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const s=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Ol.setFromBufferAttribute(d),this.morphTargetsRelative?(Nn.addVectors(xi.min,Ol.min),xi.expandByPoint(Nn),Nn.addVectors(xi.max,Ol.max),xi.expandByPoint(Nn)):(xi.expandByPoint(Ol.min),xi.expandByPoint(Ol.max))}xi.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)Nn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Nn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],v=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)Nn.fromBufferAttribute(d,p),v&&(mo.fromBufferAttribute(e,p),Nn.add(mo)),l=Math.max(l,s.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],v=[];for(let F=0;F<s.count;F++)d[F]=new at,v[F]=new at;const p=new at,g=new at,m=new at,_=new _e,y=new _e,E=new _e,A=new at,M=new at;function S(F,C,w){p.fromBufferAttribute(s,F),g.fromBufferAttribute(s,C),m.fromBufferAttribute(s,w),_.fromBufferAttribute(c,F),y.fromBufferAttribute(c,C),E.fromBufferAttribute(c,w),g.sub(p),m.sub(p),y.sub(_),E.sub(_);const I=1/(y.x*E.y-E.x*y.y);isFinite(I)&&(A.copy(g).multiplyScalar(E.y).addScaledVector(m,-y.y).multiplyScalar(I),M.copy(m).multiplyScalar(y.x).addScaledVector(g,-E.x).multiplyScalar(I),d[F].add(A),d[C].add(A),d[w].add(A),v[F].add(M),v[C].add(M),v[w].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let F=0,C=U.length;F<C;++F){const w=U[F],I=w.start,Q=w.count;for(let st=I,ft=I+Q;st<ft;st+=3)S(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const N=new at,T=new at,z=new at,L=new at;function O(F){z.fromBufferAttribute(l,F),L.copy(z);const C=d[F];N.copy(C),N.sub(z.multiplyScalar(z.dot(C))).normalize(),T.crossVectors(L,C);const I=T.dot(v[F])<0?-1:1;h.setXYZW(F,N.x,N.y,N.z,I)}for(let F=0,C=U.length;F<C;++F){const w=U[F],I=w.start,Q=w.count;for(let st=I,ft=I+Q;st<ft;st+=3)O(e.getX(st+0)),O(e.getX(st+1)),O(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ei(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,y=s.count;_<y;_++)s.setXYZ(_,0,0,0);const l=new at,c=new at,h=new at,d=new at,v=new at,p=new at,g=new at,m=new at;if(e)for(let _=0,y=e.count;_<y;_+=3){const E=e.getX(_+0),A=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),g.subVectors(h,c),m.subVectors(l,c),g.cross(m),d.fromBufferAttribute(s,E),v.fromBufferAttribute(s,A),p.fromBufferAttribute(s,M),d.add(g),v.add(g),p.add(g),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,v.x,v.y,v.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),g.subVectors(h,c),m.subVectors(l,c),g.cross(m),s.setXYZ(_+0,g.x,g.y,g.z),s.setXYZ(_+1,g.x,g.y,g.z),s.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Nn.fromBufferAttribute(e,i),Nn.normalize(),e.setXYZ(i,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(d,v){const p=d.array,g=d.itemSize,m=d.normalized,_=new p.constructor(v.length*g);let y=0,E=0;for(let A=0,M=v.length;A<M;A++){d.isInterleavedBufferAttribute?y=v[A]*d.data.stride+d.offset:y=v[A]*g;for(let S=0;S<g;S++)_[E++]=p[y++]}return new ei(_,g,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pa,s=this.index.array,l=this.attributes;for(const d in l){const v=l[d],p=e(v,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const v=[],p=c[d];for(let g=0,m=p.length;g<m;g++){const _=p[g],y=e(_,s);v.push(y)}i.morphAttributes[d]=v}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,v=h.length;d<v;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const v=this.parameters;for(const p in v)v[p]!==void 0&&(e[p]=v[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const v in s){const p=s[v];e.data.attributes[v]=p.toJSON(e.data)}const l={};let c=!1;for(const v in this.morphAttributes){const p=this.morphAttributes[v],g=[];for(let m=0,_=p.length;m<_;m++){const y=p[m];g.push(y.toJSON(e.data))}g.length>0&&(l[v]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const c=e.morphAttributes;for(const p in c){const g=[],m=c[p];for(let _=0,y=m.length;_<y;_++)g.push(m[_].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,g=h.length;p<g;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const v=e.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tx=new Sn,ar=new Cy,Lu=new Am,bx=new at,Ou=new at,zu=new at,Pu=new at,fp=new at,Iu=new at,Ax=new at,Bu=new at;class hn extends Ei{constructor(e=new pa,i=new Ny){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Iu.set(0,0,0);for(let v=0,p=c.length;v<p;v++){const g=d[v],m=c[v];g!==0&&(fp.fromBufferAttribute(m,e),h?Iu.addScaledVector(fp,g):Iu.addScaledVector(fp.sub(i),g))}i.add(Iu)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Lu.copy(s.boundingSphere),Lu.applyMatrix4(c),ar.copy(e.ray).recast(e.near),!(Lu.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Lu,bx)===null||ar.origin.distanceToSquared(bx)>(e.far-e.near)**2))&&(Tx.copy(c).invert(),ar.copy(e.ray).applyMatrix4(Tx),!(s.boundingBox!==null&&ar.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ar)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,v=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,m=c.attributes.normal,_=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=_.length;E<A;E++){const M=_[E],S=h[M.materialIndex],U=Math.max(M.start,y.start),N=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let T=U,z=N;T<z;T+=3){const L=d.getX(T),O=d.getX(T+1),F=d.getX(T+2);l=Fu(this,S,e,s,p,g,m,L,O,F),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),A=Math.min(d.count,y.start+y.count);for(let M=E,S=A;M<S;M+=3){const U=d.getX(M),N=d.getX(M+1),T=d.getX(M+2);l=Fu(this,h,e,s,p,g,m,U,N,T),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(v!==void 0)if(Array.isArray(h))for(let E=0,A=_.length;E<A;E++){const M=_[E],S=h[M.materialIndex],U=Math.max(M.start,y.start),N=Math.min(v.count,Math.min(M.start+M.count,y.start+y.count));for(let T=U,z=N;T<z;T+=3){const L=T,O=T+1,F=T+2;l=Fu(this,S,e,s,p,g,m,L,O,F),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),A=Math.min(v.count,y.start+y.count);for(let M=E,S=A;M<S;M+=3){const U=M,N=M+1,T=M+2;l=Fu(this,h,e,s,p,g,m,U,N,T),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function XT(o,e,i,s,l,c,h,d){let v;if(e.side===li?v=s.intersectTriangle(h,c,l,!0,d):v=s.intersectTriangle(l,c,h,e.side===Ds,d),v===null)return null;Bu.copy(d),Bu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Bu);return p<i.near||p>i.far?null:{distance:p,point:Bu.clone(),object:o}}function Fu(o,e,i,s,l,c,h,d,v,p){o.getVertexPosition(d,Ou),o.getVertexPosition(v,zu),o.getVertexPosition(p,Pu);const g=XT(o,e,i,s,Ou,zu,Pu,Ax);if(g){const m=new at;Zi.getBarycoord(Ax,Ou,zu,Pu,m),l&&(g.uv=Zi.getInterpolatedAttribute(l,d,v,p,m,new _e)),c&&(g.uv1=Zi.getInterpolatedAttribute(c,d,v,p,m,new _e)),h&&(g.normal=Zi.getInterpolatedAttribute(h,d,v,p,m,new at),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const _={a:d,b:v,c:p,normal:new at,materialIndex:0};Zi.getNormal(Ou,zu,Pu,_.normal),g.face=_,g.barycoord=m}return g}class Cs extends pa{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const v=[],p=[],g=[],m=[];let _=0,y=0;E("z","y","x",-1,-1,s,i,e,h,c,0),E("z","y","x",1,-1,s,i,-e,h,c,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(v),this.setAttribute("position",new ha(p,3)),this.setAttribute("normal",new ha(g,3)),this.setAttribute("uv",new ha(m,2));function E(A,M,S,U,N,T,z,L,O,F,C){const w=T/O,I=z/F,Q=T/2,st=z/2,ft=L/2,Y=O+1,W=F+1;let rt=0,Z=0;const xt=new at;for(let St=0;St<W;St++){const Nt=St*I-st;for(let ae=0;ae<Y;ae++){const Se=ae*w-Q;xt[A]=Se*U,xt[M]=Nt*N,xt[S]=ft,p.push(xt.x,xt.y,xt.z),xt[A]=0,xt[M]=0,xt[S]=L>0?1:-1,g.push(xt.x,xt.y,xt.z),m.push(ae/O),m.push(1-St/F),rt+=1}}for(let St=0;St<F;St++)for(let Nt=0;Nt<O;Nt++){const ae=_+Nt+Y*St,Se=_+Nt+Y*(St+1),G=_+(Nt+1)+Y*(St+1),dt=_+(Nt+1)+Y*St;v.push(ae,Se,dt),v.push(Se,G,dt),Z+=6}d.addGroup(y,Z,C),y+=Z,_+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Oo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function ti(o){const e={};for(let i=0;i<o.length;i++){const s=Oo(o[i]);for(const l in s)e[l]=s[l]}return e}function kT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Oy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const qT={clone:Oo,merge:ti};var WT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,YT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends lf{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WT,this.fragmentShader=YT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oo(e.uniforms),this.uniformsGroups=kT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class zy extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=fa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const As=new at,wx=new _e,Rx=new _e;class yi extends zy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Yl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yl*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,i){return this.getViewBounds(e,wx,Rx),i.subVectors(Rx,wx)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Hl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const v=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/v,i-=h.offsetY*s/p,l*=h.width/v,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const vo=-90,go=1;class jT extends Ei{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new yi(vo,go,e,i);l.layers=this.layers,this.add(l);const c=new yi(vo,go,e,i);c.layers=this.layers,this.add(c);const h=new yi(vo,go,e,i);h.layers=this.layers,this.add(h);const d=new yi(vo,go,e,i);d.layers=this.layers,this.add(d);const v=new yi(vo,go,e,i);v.layers=this.layers,this.add(v);const p=new yi(vo,go,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,v]=i;for(const p of i)this.remove(p);if(e===fa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),v.up.set(0,1,0),v.lookAt(0,0,-1);else if(e===tf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),v.up.set(0,-1,0),v.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,v,p,g]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,v),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(m,_,y),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Py extends Hn{constructor(e=[],i=No,s,l,c,h,d,v,p,g){super(e,i,s,l,c,h,d,v,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ZT extends _r{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Py(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Cs(5,5,5),c=new Yn({name:"CubemapFromEquirect",uniforms:Oo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:li,blending:Rs});c.uniforms.tEquirect.value=i;const h=new hn(l,c),d=i.minFilter;return i.minFilter===ua&&(i.minFilter=zi),new jT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class Ii extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}}const KT={type:"move"};class hp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,v=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,s),S=this._getHandJoint(p,A);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const g=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],_=g.position.distanceTo(m.position),y=.02,E=.005;p.inputState.pinching&&_>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else v!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(v.matrix.fromArray(c.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,c.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(c.linearVelocity)):v.hasLinearVelocity=!1,c.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(c.angularVelocity)):v.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(KT)))}return d!==null&&(d.visible=l!==null),v!==null&&(v.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ii;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class pr extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qa,this.environmentIntensity=1,this.environmentRotation=new qa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class QT extends Hn{constructor(e=null,i=1,s=1,l,c,h,d,v,p=Mi,g=Mi,m,_){super(null,h,d,v,p,g,l,c,m,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dp extends ei{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const pp=new at,JT=new at,$T=new ve;class Fa{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=pp.subVectors(s,i).cross(JT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(pp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||$T.getNormalMatrix(e),l=this.coplanarPoint(pp).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new Am,tb=new _e(.5,.5),Hu=new at;class Iy{constructor(e=new Fa,i=new Fa,s=new Fa,l=new Fa,c=new Fa,h=new Fa){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=fa,s=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],v=c[2],p=c[3],g=c[4],m=c[5],_=c[6],y=c[7],E=c[8],A=c[9],M=c[10],S=c[11],U=c[12],N=c[13],T=c[14],z=c[15];if(l[0].setComponents(p-h,y-g,S-E,z-U).normalize(),l[1].setComponents(p+h,y+g,S+E,z+U).normalize(),l[2].setComponents(p+d,y+m,S+A,z+N).normalize(),l[3].setComponents(p-d,y-m,S-A,z-N).normalize(),s)l[4].setComponents(v,_,M,T).normalize(),l[5].setComponents(p-v,y-_,S-M,z-T).normalize();else if(l[4].setComponents(p-v,y-_,S-M,z-T).normalize(),i===fa)l[5].setComponents(p+v,y+_,S+M,z+T).normalize();else if(i===tf)l[5].setComponents(v,_,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);const i=tb.distanceTo(e.center);return sr.radius=.7071067811865476+i,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Hu.x=l.normal.x>0?e.max.x:e.min.x,Hu.y=l.normal.y>0?e.max.y:e.min.y,Hu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Hu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class By extends Hn{constructor(e,i,s,l,c,h,d,v,p){super(e,i,s,l,c,h,d,v,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fy extends Hn{constructor(e,i,s=gr,l,c,h,d=Mi,v=Mi,p,g=ql,m=1){if(g!==ql&&g!==Wl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:m};super(_,l,c,h,d,v,g,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Hy extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rm extends pa{constructor(e=1,i=1,s=1,l=32,c=1,h=!1,d=0,v=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:v};const p=this;l=Math.floor(l),c=Math.floor(c);const g=[],m=[],_=[],y=[];let E=0;const A=[],M=s/2;let S=0;U(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(g),this.setAttribute("position",new ha(m,3)),this.setAttribute("normal",new ha(_,3)),this.setAttribute("uv",new ha(y,2));function U(){const T=new at,z=new at;let L=0;const O=(i-e)/s;for(let F=0;F<=c;F++){const C=[],w=F/c,I=w*(i-e)+e;for(let Q=0;Q<=l;Q++){const st=Q/l,ft=st*v+d,Y=Math.sin(ft),W=Math.cos(ft);z.x=I*Y,z.y=-w*s+M,z.z=I*W,m.push(z.x,z.y,z.z),T.set(Y,O,W).normalize(),_.push(T.x,T.y,T.z),y.push(st,1-w),C.push(E++)}A.push(C)}for(let F=0;F<l;F++)for(let C=0;C<c;C++){const w=A[C][F],I=A[C+1][F],Q=A[C+1][F+1],st=A[C][F+1];(e>0||C!==0)&&(g.push(w,I,st),L+=3),(i>0||C!==c-1)&&(g.push(I,Q,st),L+=3)}p.addGroup(S,L,0),S+=L}function N(T){const z=E,L=new _e,O=new at;let F=0;const C=T===!0?e:i,w=T===!0?1:-1;for(let Q=1;Q<=l;Q++)m.push(0,M*w,0),_.push(0,w,0),y.push(.5,.5),E++;const I=E;for(let Q=0;Q<=l;Q++){const ft=Q/l*v+d,Y=Math.cos(ft),W=Math.sin(ft);O.x=C*W,O.y=M*w,O.z=C*Y,m.push(O.x,O.y,O.z),_.push(0,w,0),L.x=Y*.5+.5,L.y=W*.5*w+.5,y.push(L.x,L.y),E++}for(let Q=0;Q<l;Q++){const st=z+Q,ft=I+Q;T===!0?g.push(ft,ft+1,st):g.push(ft+1,ft,st),F+=3}p.addGroup(S,F,T===!0?1:2),S+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bi extends pa{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),v=Math.floor(l),p=d+1,g=v+1,m=e/d,_=i/v,y=[],E=[],A=[],M=[];for(let S=0;S<g;S++){const U=S*_-h;for(let N=0;N<p;N++){const T=N*m-c;E.push(T,-U,0),A.push(0,0,1),M.push(N/d),M.push(1-S/v)}}for(let S=0;S<v;S++)for(let U=0;U<d;U++){const N=U+p*S,T=U+p*(S+1),z=U+1+p*(S+1),L=U+1+p*S;y.push(N,T,L),y.push(T,z,L)}this.setIndex(y),this.setAttribute("position",new ha(E,3)),this.setAttribute("normal",new ha(A,3)),this.setAttribute("uv",new ha(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class eb extends lf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=QE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nb extends lf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ib extends zy{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,v=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=g*this.view.offsetY,v=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,v,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ab extends pa{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class sb extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Cx=new Sn;class rb{constructor(e,i,s=0,l=1/0){this.ray=new Cy(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new wm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Cx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cx),this}intersectObject(e,i=!0,s=[]){return cm(e,this,s,i),s.sort(Dx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)cm(e[l],this,s,i);return s.sort(Dx),s}}function Dx(o,e){return o.distance-e.distance}function cm(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)cm(c[h],e,i,!0)}}function Nx(o,e,i,s){const l=ob(s);switch(i){case Ey:return o*e;case by:return o*e/l.components*l.byteLength;case ym:return o*e/l.components*l.byteLength;case Ay:return o*e*2/l.components*l.byteLength;case Sm:return o*e*2/l.components*l.byteLength;case Ty:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case Mm:return o*e*4/l.components*l.byteLength;case Wu:case Yu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ju:case Zu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case zp:case Ip:return Math.max(o,16)*Math.max(e,8)/4;case Op:case Pp:return Math.max(o,8)*Math.max(e,8)/2;case Bp:case Fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Xp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case kp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case jp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case $p:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case em:case nm:case im:return Math.ceil(o/4)*Math.ceil(e/4)*16;case am:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case rm:case om:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ob(o){switch(o){case da:case xy:return{byteLength:1,components:1};case Xl:case yy:case Zl:return{byteLength:2,components:1};case _m:case xm:return{byteLength:2,components:4};case gr:case gm:case Ga:return{byteLength:4,components:1};case Sy:case My:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vy(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function lb(o){const e=new WeakMap;function i(d,v){const p=d.array,g=d.usage,m=p.byteLength,_=o.createBuffer();o.bindBuffer(v,_),o.bufferData(v,p,g),d.onUploadCallback();let y;if(p instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=o.SHORT;else if(p instanceof Uint32Array)y=o.UNSIGNED_INT;else if(p instanceof Int32Array)y=o.INT;else if(p instanceof Int8Array)y=o.BYTE;else if(p instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,v,p){const g=v.array,m=v.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,g);else{m.sort((y,E)=>y.start-E.start);let _=0;for(let y=1;y<m.length;y++){const E=m[_],A=m[y];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++_,m[_]=A)}m.length=_+1;for(let y=0,E=m.length;y<E;y++){const A=m[y];o.bufferSubData(p,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}v.clearUpdateRanges()}v.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const v=e.get(d);v&&(o.deleteBuffer(v.buffer),e.delete(d))}function h(d,v){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,v));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,v),p.version=d.version}}return{get:l,remove:c,update:h}}var cb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ub=`#ifdef USE_ALPHAHASH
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
#endif`,fb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,db=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mb=`#ifdef USE_AOMAP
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
#endif`,vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gb=`#ifdef USE_BATCHING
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
#endif`,_b=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mb=`#ifdef USE_IRIDESCENCE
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
#endif`,Eb=`#ifdef USE_BUMPMAP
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ub=`#define PI 3.141592653589793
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
} // validated`,Lb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ob=`vec3 transformedNormal = objectNormal;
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
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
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
#endif`,Wb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kb=`#ifdef USE_GRADIENTMAP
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
}`,Qb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tA=`uniform bool receiveShadow;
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
#endif`,eA=`#ifdef USE_ENVMAP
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
#endif`,nA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rA=`PhysicalMaterial material;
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
#endif`,oA=`struct PhysicalMaterial {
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
}`,lA=`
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
#endif`,cA=`#if defined( RE_IndirectDiffuse )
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
#endif`,uA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_A=`#if defined( USE_POINTS_UV )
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
#endif`,xA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TA=`#ifdef USE_MORPHTARGETS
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
#endif`,bA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,NA=`#ifdef USE_NORMALMAP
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
#endif`,UA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,YA=`float getShadowMask() {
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
}`,jA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZA=`#ifdef USE_SKINNING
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
#endif`,KA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QA=`#ifdef USE_SKINNING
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
#endif`,JA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$A=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n2=`#ifdef USE_TRANSMISSION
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
#endif`,i2=`#ifdef USE_TRANSMISSION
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c2=`uniform sampler2D t2D;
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p2=`#include <common>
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
}`,m2=`#if DEPTH_PACKING == 3200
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
}`,v2=`#define DISTANCE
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
}`,g2=`#define DISTANCE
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
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y2=`uniform float scale;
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
}`,S2=`uniform vec3 diffuse;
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
}`,M2=`#include <common>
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
}`,E2=`uniform vec3 diffuse;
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
}`,T2=`#define LAMBERT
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
}`,b2=`#define LAMBERT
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
}`,A2=`#define MATCAP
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
}`,w2=`#define MATCAP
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
}`,R2=`#define NORMAL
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
}`,C2=`#define NORMAL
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
}`,D2=`#define PHONG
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
}`,N2=`#define PHONG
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
}`,U2=`#define STANDARD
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
}`,L2=`#define STANDARD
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
}`,O2=`#define TOON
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
}`,z2=`#define TOON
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
}`,P2=`uniform float size;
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
}`,I2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,F2=`uniform vec3 color;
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
}`,H2=`uniform float rotation;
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
}`,V2=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:cb,alphahash_pars_fragment:ub,alphamap_fragment:fb,alphamap_pars_fragment:hb,alphatest_fragment:db,alphatest_pars_fragment:pb,aomap_fragment:mb,aomap_pars_fragment:vb,batching_pars_vertex:gb,batching_vertex:_b,begin_vertex:xb,beginnormal_vertex:yb,bsdfs:Sb,iridescence_fragment:Mb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Tb,clipping_planes_pars_fragment:bb,clipping_planes_pars_vertex:Ab,clipping_planes_vertex:wb,color_fragment:Rb,color_pars_fragment:Cb,color_pars_vertex:Db,color_vertex:Nb,common:Ub,cube_uv_reflection_fragment:Lb,defaultnormal_vertex:Ob,displacementmap_pars_vertex:zb,displacementmap_vertex:Pb,emissivemap_fragment:Ib,emissivemap_pars_fragment:Bb,colorspace_fragment:Fb,colorspace_pars_fragment:Hb,envmap_fragment:Vb,envmap_common_pars_fragment:Gb,envmap_pars_fragment:Xb,envmap_pars_vertex:kb,envmap_physical_pars_fragment:eA,envmap_vertex:qb,fog_vertex:Wb,fog_pars_vertex:Yb,fog_fragment:jb,fog_pars_fragment:Zb,gradientmap_pars_fragment:Kb,lightmap_pars_fragment:Qb,lights_lambert_fragment:Jb,lights_lambert_pars_fragment:$b,lights_pars_begin:tA,lights_toon_fragment:nA,lights_toon_pars_fragment:iA,lights_phong_fragment:aA,lights_phong_pars_fragment:sA,lights_physical_fragment:rA,lights_physical_pars_fragment:oA,lights_fragment_begin:lA,lights_fragment_maps:cA,lights_fragment_end:uA,logdepthbuf_fragment:fA,logdepthbuf_pars_fragment:hA,logdepthbuf_pars_vertex:dA,logdepthbuf_vertex:pA,map_fragment:mA,map_pars_fragment:vA,map_particle_fragment:gA,map_particle_pars_fragment:_A,metalnessmap_fragment:xA,metalnessmap_pars_fragment:yA,morphinstance_vertex:SA,morphcolor_vertex:MA,morphnormal_vertex:EA,morphtarget_pars_vertex:TA,morphtarget_vertex:bA,normal_fragment_begin:AA,normal_fragment_maps:wA,normal_pars_fragment:RA,normal_pars_vertex:CA,normal_vertex:DA,normalmap_pars_fragment:NA,clearcoat_normal_fragment_begin:UA,clearcoat_normal_fragment_maps:LA,clearcoat_pars_fragment:OA,iridescence_pars_fragment:zA,opaque_fragment:PA,packing:IA,premultiplied_alpha_fragment:BA,project_vertex:FA,dithering_fragment:HA,dithering_pars_fragment:VA,roughnessmap_fragment:GA,roughnessmap_pars_fragment:XA,shadowmap_pars_fragment:kA,shadowmap_pars_vertex:qA,shadowmap_vertex:WA,shadowmask_pars_fragment:YA,skinbase_vertex:jA,skinning_pars_vertex:ZA,skinning_vertex:KA,skinnormal_vertex:QA,specularmap_fragment:JA,specularmap_pars_fragment:$A,tonemapping_fragment:t2,tonemapping_pars_fragment:e2,transmission_fragment:n2,transmission_pars_fragment:i2,uv_pars_fragment:a2,uv_pars_vertex:s2,uv_vertex:r2,worldpos_vertex:o2,background_vert:l2,background_frag:c2,backgroundCube_vert:u2,backgroundCube_frag:f2,cube_vert:h2,cube_frag:d2,depth_vert:p2,depth_frag:m2,distanceRGBA_vert:v2,distanceRGBA_frag:g2,equirect_vert:_2,equirect_frag:x2,linedashed_vert:y2,linedashed_frag:S2,meshbasic_vert:M2,meshbasic_frag:E2,meshlambert_vert:T2,meshlambert_frag:b2,meshmatcap_vert:A2,meshmatcap_frag:w2,meshnormal_vert:R2,meshnormal_frag:C2,meshphong_vert:D2,meshphong_frag:N2,meshphysical_vert:U2,meshphysical_frag:L2,meshtoon_vert:O2,meshtoon_frag:z2,points_vert:P2,points_frag:I2,shadow_vert:B2,shadow_frag:F2,sprite_vert:H2,sprite_frag:V2},Ht={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},la={basic:{uniforms:ti([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:ti([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:ti([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:ti([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:ti([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:ti([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:ti([Ht.points,Ht.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:ti([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:ti([Ht.common,Ht.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:ti([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:ti([Ht.sprite,Ht.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:ti([Ht.common,Ht.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:ti([Ht.lights,Ht.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};la.physical={uniforms:ti([la.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Vu={r:0,b:0,g:0},rr=new qa,G2=new Sn;function X2(o,e,i,s,l,c,h){const d=new he(0);let v=c===!0?0:1,p,g,m=null,_=0,y=null;function E(N){let T=N.isScene===!0?N.background:null;return T&&T.isTexture&&(T=(N.backgroundBlurriness>0?i:e).get(T)),T}function A(N){let T=!1;const z=E(N);z===null?S(d,v):z&&z.isColor&&(S(z,1),T=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?s.buffers.color.setClear(0,0,0,1,h):L==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||T)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,T){const z=E(T);z&&(z.isCubeTexture||z.mapping===of)?(g===void 0&&(g=new hn(new Cs(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Oo(la.backgroundCube.uniforms),vertexShader:la.backgroundCube.vertexShader,fragmentShader:la.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(L,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),rr.copy(T.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),g.material.uniforms.envMap.value=z,g.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(G2.makeRotationFromEuler(rr)),g.material.toneMapped=Oe.getTransfer(z.colorSpace)!==We,(m!==z||_!==z.version||y!==o.toneMapping)&&(g.material.needsUpdate=!0,m=z,_=z.version,y=o.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):z&&z.isTexture&&(p===void 0&&(p=new hn(new Bi(2,2),new Yn({name:"BackgroundMaterial",uniforms:Oo(la.background.uniforms),vertexShader:la.background.vertexShader,fragmentShader:la.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=z,p.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,p.material.toneMapped=Oe.getTransfer(z.colorSpace)!==We,z.matrixAutoUpdate===!0&&z.updateMatrix(),p.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||_!==z.version||y!==o.toneMapping)&&(p.material.needsUpdate=!0,m=z,_=z.version,y=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function S(N,T){N.getRGB(Vu,Oy(o)),s.buffers.color.setClear(Vu.r,Vu.g,Vu.b,T,h)}function U(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,T=1){d.set(N),v=T,S(d,v)},getClearAlpha:function(){return v},setClearAlpha:function(N){v=N,S(d,v)},render:A,addToRenderList:M,dispose:U}}function k2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,h=!1;function d(w,I,Q,st,ft){let Y=!1;const W=m(st,Q,I);c!==W&&(c=W,p(c.object)),Y=y(w,st,Q,ft),Y&&E(w,st,Q,ft),ft!==null&&e.update(ft,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,T(w,I,Q,st),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function v(){return o.createVertexArray()}function p(w){return o.bindVertexArray(w)}function g(w){return o.deleteVertexArray(w)}function m(w,I,Q){const st=Q.wireframe===!0;let ft=s[w.id];ft===void 0&&(ft={},s[w.id]=ft);let Y=ft[I.id];Y===void 0&&(Y={},ft[I.id]=Y);let W=Y[st];return W===void 0&&(W=_(v()),Y[st]=W),W}function _(w){const I=[],Q=[],st=[];for(let ft=0;ft<i;ft++)I[ft]=0,Q[ft]=0,st[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Q,attributeDivisors:st,object:w,attributes:{},index:null}}function y(w,I,Q,st){const ft=c.attributes,Y=I.attributes;let W=0;const rt=Q.getAttributes();for(const Z in rt)if(rt[Z].location>=0){const St=ft[Z];let Nt=Y[Z];if(Nt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Nt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Nt=w.instanceColor)),St===void 0||St.attribute!==Nt||Nt&&St.data!==Nt.data)return!0;W++}return c.attributesNum!==W||c.index!==st}function E(w,I,Q,st){const ft={},Y=I.attributes;let W=0;const rt=Q.getAttributes();for(const Z in rt)if(rt[Z].location>=0){let St=Y[Z];St===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Nt={};Nt.attribute=St,St&&St.data&&(Nt.data=St.data),ft[Z]=Nt,W++}c.attributes=ft,c.attributesNum=W,c.index=st}function A(){const w=c.newAttributes;for(let I=0,Q=w.length;I<Q;I++)w[I]=0}function M(w){S(w,0)}function S(w,I){const Q=c.newAttributes,st=c.enabledAttributes,ft=c.attributeDivisors;Q[w]=1,st[w]===0&&(o.enableVertexAttribArray(w),st[w]=1),ft[w]!==I&&(o.vertexAttribDivisor(w,I),ft[w]=I)}function U(){const w=c.newAttributes,I=c.enabledAttributes;for(let Q=0,st=I.length;Q<st;Q++)I[Q]!==w[Q]&&(o.disableVertexAttribArray(Q),I[Q]=0)}function N(w,I,Q,st,ft,Y,W){W===!0?o.vertexAttribIPointer(w,I,Q,ft,Y):o.vertexAttribPointer(w,I,Q,st,ft,Y)}function T(w,I,Q,st){A();const ft=st.attributes,Y=Q.getAttributes(),W=I.defaultAttributeValues;for(const rt in Y){const Z=Y[rt];if(Z.location>=0){let xt=ft[rt];if(xt===void 0&&(rt==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),rt==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){const St=xt.normalized,Nt=xt.itemSize,ae=e.get(xt);if(ae===void 0)continue;const Se=ae.buffer,G=ae.type,dt=ae.bytesPerElement,nt=G===o.INT||G===o.UNSIGNED_INT||xt.gpuType===gm;if(xt.isInterleavedBufferAttribute){const ct=xt.data,Tt=ct.stride,zt=xt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Z.locationSize;Ct++)S(Z.location+Ct,ct.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ct=0;Ct<Z.locationSize;Ct++)M(Z.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let Ct=0;Ct<Z.locationSize;Ct++)N(Z.location+Ct,Nt/Z.locationSize,G,St,Tt*dt,(zt+Nt/Z.locationSize*Ct)*dt,nt)}else{if(xt.isInstancedBufferAttribute){for(let ct=0;ct<Z.locationSize;ct++)S(Z.location+ct,xt.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ct=0;ct<Z.locationSize;ct++)M(Z.location+ct);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let ct=0;ct<Z.locationSize;ct++)N(Z.location+ct,Nt/Z.locationSize,G,St,Nt*dt,Nt/Z.locationSize*ct*dt,nt)}}else if(W!==void 0){const St=W[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Z.location,St);break;case 3:o.vertexAttrib3fv(Z.location,St);break;case 4:o.vertexAttrib4fv(Z.location,St);break;default:o.vertexAttrib1fv(Z.location,St)}}}}U()}function z(){F();for(const w in s){const I=s[w];for(const Q in I){const st=I[Q];for(const ft in st)g(st[ft].object),delete st[ft];delete I[Q]}delete s[w]}}function L(w){if(s[w.id]===void 0)return;const I=s[w.id];for(const Q in I){const st=I[Q];for(const ft in st)g(st[ft].object),delete st[ft];delete I[Q]}delete s[w.id]}function O(w){for(const I in s){const Q=s[I];if(Q[w.id]===void 0)continue;const st=Q[w.id];for(const ft in st)g(st[ft].object),delete st[ft];delete Q[w.id]}}function F(){C(),h=!0,c!==l&&(c=l,p(c.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:C,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:M,disableUnusedAttributes:U}}function q2(o,e,i){let s;function l(p){s=p}function c(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function h(p,g,m){m!==0&&(o.drawArraysInstanced(s,p,g,m),i.update(g,s,m))}function d(p,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,m);let y=0;for(let E=0;E<m;E++)y+=g[E];i.update(y,s,1)}function v(p,g,m,_){if(m===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<p.length;E++)h(p[E],g[E],_[E]);else{y.multiDrawArraysInstancedWEBGL(s,p,0,g,0,_,0,m);let E=0;for(let A=0;A<m;A++)E+=g[A]*_[A];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=v}function W2(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Pi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const F=O===Zl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==da&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ga&&!F)}function v(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const g=v(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const m=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),T=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=E>0,L=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:v,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:y,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:T,vertexTextures:z,maxSamples:L}}function Y2(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new Fa,d=new ve,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const y=m.length!==0||_||s!==0||l;return l=_,s=m.length,y},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,_){i=g(m,_,0)},this.setState=function(m,_,y){const E=m.clippingPlanes,A=m.clipIntersection,M=m.clipShadows,S=o.get(m);if(!l||E===null||E.length===0||c&&!M)c?g(null):p();else{const U=c?0:s,N=U*4;let T=S.clippingState||null;v.value=T,T=g(E,_,N,y);for(let z=0;z!==N;++z)T[z]=i[z];S.clippingState=T,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function p(){v.value!==i&&(v.value=i,v.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(m,_,y,E){const A=m!==null?m.length:0;let M=null;if(A!==0){if(M=v.value,E!==!0||M===null){const S=y+A*4,U=_.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<S)&&(M=new Float32Array(S));for(let N=0,T=y;N!==A;++N,T+=4)h.copy(m[N]).applyMatrix4(U,d),h.normal.toArray(M,T),M[T+3]=h.constant}v.value=M,v.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function j2(o){let e=new WeakMap;function i(h,d){return d===Np?h.mapping=No:d===Up&&(h.mapping=Uo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Np||d===Up)if(e.has(h)){const v=e.get(h).texture;return i(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const p=new ZT(v.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const To=4,Ux=[.125,.215,.35,.446,.526,.582],hr=20,mp=new ib,Lx=new he;let vp=null,gp=0,_p=0,xp=!1;const ur=(1+Math.sqrt(5))/2,_o=1/ur,Ox=[new at(-ur,_o,0),new at(ur,_o,0),new at(-_o,0,ur),new at(_o,0,ur),new at(0,ur,-_o),new at(0,ur,_o),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],Z2=new at;class zx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=Z2}=c;vp=this._renderer.getRenderTarget(),gp=this._renderer.getActiveCubeFace(),_p=this._renderer.getActiveMipmapLevel(),xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const v=this._allocateTargets();return v.depthBuffer=!0,this._sceneToCubeUV(e,s,l,v,d),i>0&&this._blur(v,0,0,i),this._applyPMREM(v),this._cleanup(v),v}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ix(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vp,gp,_p),this._renderer.xr.enabled=xp,e.scissorTest=!1,Gu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===No||e.mapping===Uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vp=this._renderer.getRenderTarget(),gp=this._renderer.getActiveCubeFace(),_p=this._renderer.getActiveMipmapLevel(),xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:Zl,format:Pi,colorSpace:Lo,depthBuffer:!1},l=Px(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Px(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K2(c)),this._blurMaterial=Q2(c,e,i)}return l}_compileMaterial(e){const i=new hn(this._lodPlanes[0],e);this._renderer.compile(i,mp)}_sceneToCubeUV(e,i,s,l,c){const v=new yi(90,1,i,s),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,y=m.toneMapping;m.getClearColor(Lx),m.toneMapping=Xa,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null));const A=new Ny({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),M=new hn(new Cs,A);let S=!1;const U=e.background;U?U.isColor&&(A.color.copy(U),e.background=null,S=!0):(A.color.copy(Lx),S=!0);for(let N=0;N<6;N++){const T=N%3;T===0?(v.up.set(0,p[N],0),v.position.set(c.x,c.y,c.z),v.lookAt(c.x+g[N],c.y,c.z)):T===1?(v.up.set(0,0,p[N]),v.position.set(c.x,c.y,c.z),v.lookAt(c.x,c.y+g[N],c.z)):(v.up.set(0,p[N],0),v.position.set(c.x,c.y,c.z),v.lookAt(c.x,c.y,c.z+g[N]));const z=this._cubeSize;Gu(l,T*z,N>2?z:0,z,z),m.setRenderTarget(l),S&&m.render(M,v),m.render(e,v)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=y,m.autoClear=_,e.background=U}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===No||e.mapping===Uo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ix());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new hn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const v=this._cubeSize;Gu(i,0,0,3*v,2*v),s.setRenderTarget(i),s.render(h,mp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Ox[(l-c-1)%Ox.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const v=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,m=new hn(this._lodPlanes[l],p),_=p.uniforms,y=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*hr-1),A=c/E,M=isFinite(c)?1+Math.floor(g*A):hr;M>hr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${hr}`);const S=[];let U=0;for(let O=0;O<hr;++O){const F=O/A,C=Math.exp(-F*F/2);S.push(C),O===0?U+=C:O<M&&(U+=2*C)}for(let O=0;O<S.length;O++)S[O]=S[O]/U;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=S,_.latitudinal.value=h==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:N}=this;_.dTheta.value=E,_.mipInt.value=N-s;const T=this._sizeLods[l],z=3*T*(l>N-To?l-N+To:0),L=4*(this._cubeSize-T);Gu(i,z,L,3*T,2*T),v.setRenderTarget(i),v.render(m,mp)}}function K2(o){const e=[],i=[],s=[];let l=o;const c=o-To+1+Ux.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let v=1/d;h>o-To?v=Ux[h-o+To-1]:h===0&&(v=0),s.push(v);const p=1/(d-2),g=-p,m=1+p,_=[g,g,m,g,m,m,g,g,m,m,g,m],y=6,E=6,A=3,M=2,S=1,U=new Float32Array(A*E*y),N=new Float32Array(M*E*y),T=new Float32Array(S*E*y);for(let L=0;L<y;L++){const O=L%3*2/3-1,F=L>2?0:-1,C=[O,F,0,O+2/3,F,0,O+2/3,F+1,0,O,F,0,O+2/3,F+1,0,O,F+1,0];U.set(C,A*E*L),N.set(_,M*E*L);const w=[L,L,L,L,L,L];T.set(w,S*E*L)}const z=new pa;z.setAttribute("position",new ei(U,A)),z.setAttribute("uv",new ei(N,M)),z.setAttribute("faceIndex",new ei(T,S)),e.push(z),l>To&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Px(o,e,i){const s=new _r(o,e,i);return s.texture.mapping=of,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Gu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function Q2(o,e,i){const s=new Float32Array(hr),l=new at(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Cm(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Ix(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cm(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Bx(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Cm(){return`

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
	`}function J2(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const v=d.mapping,p=v===Np||v===Up,g=v===No||v===Uo;if(p||g){let m=e.get(d);const _=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new zx(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const y=d.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new zx(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d){let v=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&v++;return v===p}function c(d){const v=d.target;v.removeEventListener("dispose",c);const p=e.get(v);p!==void 0&&(e.delete(v),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function $2(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&jl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function tw(o,e,i,s){const l={},c=new WeakMap;function h(m){const _=m.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",h),delete l[_.id];const y=c.get(_);y&&(e.remove(y),c.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function d(m,_){return l[_.id]===!0||(_.addEventListener("dispose",h),l[_.id]=!0,i.memory.geometries++),_}function v(m){const _=m.attributes;for(const y in _)e.update(_[y],o.ARRAY_BUFFER)}function p(m){const _=[],y=m.index,E=m.attributes.position;let A=0;if(y!==null){const U=y.array;A=y.version;for(let N=0,T=U.length;N<T;N+=3){const z=U[N+0],L=U[N+1],O=U[N+2];_.push(z,L,L,O,O,z)}}else if(E!==void 0){const U=E.array;A=E.version;for(let N=0,T=U.length/3-1;N<T;N+=3){const z=N+0,L=N+1,O=N+2;_.push(z,L,L,O,O,z)}}else return;const M=new(Ry(_)?Ly:Uy)(_,1);M.version=A;const S=c.get(m);S&&e.remove(S),c.set(m,M)}function g(m){const _=c.get(m);if(_){const y=m.index;y!==null&&_.version<y.version&&p(m)}else p(m);return c.get(m)}return{get:d,update:v,getWireframeAttribute:g}}function ew(o,e,i){let s;function l(_){s=_}let c,h;function d(_){c=_.type,h=_.bytesPerElement}function v(_,y){o.drawElements(s,y,c,_*h),i.update(y,s,1)}function p(_,y,E){E!==0&&(o.drawElementsInstanced(s,y,c,_*h,E),i.update(y,s,E))}function g(_,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,c,_,0,E);let M=0;for(let S=0;S<E;S++)M+=y[S];i.update(M,s,1)}function m(_,y,E,A){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<_.length;S++)p(_[S]/h,y[S],A[S]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,c,_,0,A,0,E);let S=0;for(let U=0;U<E;U++)S+=y[U]*A[U];i.update(S,s,1)}}this.setMode=l,this.setIndex=d,this.render=v,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=m}function nw(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function iw(o,e,i){const s=new WeakMap,l=new Qe;function c(h,d,v){const p=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=g!==void 0?g.length:0;let _=s.get(d);if(_===void 0||_.count!==m){let w=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var y=w;_!==void 0&&_.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let T=0;E===!0&&(T=1),A===!0&&(T=2),M===!0&&(T=3);let z=d.attributes.position.count*T,L=1;z>e.maxTextureSize&&(L=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const O=new Float32Array(z*L*4*m),F=new bm(O,z,L,m);F.type=Ga,F.needsUpdate=!0;const C=T*4;for(let I=0;I<m;I++){const Q=S[I],st=U[I],ft=N[I],Y=z*L*4*I;for(let W=0;W<Q.count;W++){const rt=W*C;E===!0&&(l.fromBufferAttribute(Q,W),O[Y+rt+0]=l.x,O[Y+rt+1]=l.y,O[Y+rt+2]=l.z,O[Y+rt+3]=0),A===!0&&(l.fromBufferAttribute(st,W),O[Y+rt+4]=l.x,O[Y+rt+5]=l.y,O[Y+rt+6]=l.z,O[Y+rt+7]=0),M===!0&&(l.fromBufferAttribute(ft,W),O[Y+rt+8]=l.x,O[Y+rt+9]=l.y,O[Y+rt+10]=l.z,O[Y+rt+11]=ft.itemSize===4?l.w:1)}}_={count:m,texture:F,size:new _e(z,L)},s.set(d,_),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)v.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<p.length;M++)E+=p[M];const A=d.morphTargetsRelative?1:1-E;v.getUniforms().setValue(o,"morphTargetBaseInfluence",A),v.getUniforms().setValue(o,"morphTargetInfluences",p)}v.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),v.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function aw(o,e,i,s){let l=new WeakMap;function c(v){const p=s.render.frame,g=v.geometry,m=e.get(v,g);if(l.get(m)!==p&&(e.update(m),l.set(m,p)),v.isInstancedMesh&&(v.hasEventListener("dispose",d)===!1&&v.addEventListener("dispose",d),l.get(v)!==p&&(i.update(v.instanceMatrix,o.ARRAY_BUFFER),v.instanceColor!==null&&i.update(v.instanceColor,o.ARRAY_BUFFER),l.set(v,p))),v.isSkinnedMesh){const _=v.skeleton;l.get(_)!==p&&(_.update(),l.set(_,p))}return m}function h(){l=new WeakMap}function d(v){const p=v.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}const Gy=new Hn,Fx=new Fy(1,1),Xy=new bm,ky=new UT,qy=new Py,Hx=[],Vx=[],Gx=new Float32Array(16),Xx=new Float32Array(9),kx=new Float32Array(4);function Io(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=Hx[l];if(c===void 0&&(c=new Float32Array(l),Hx[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function An(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function wn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function cf(o,e){let i=Vx[e];i===void 0&&(i=new Int32Array(e),Vx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function sw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function rw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2fv(this.addr,e),wn(i,e)}}function ow(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(An(i,e))return;o.uniform3fv(this.addr,e),wn(i,e)}}function lw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4fv(this.addr,e),wn(i,e)}}function cw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),wn(i,e)}else{if(An(i,s))return;kx.set(s),o.uniformMatrix2fv(this.addr,!1,kx),wn(i,s)}}function uw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),wn(i,e)}else{if(An(i,s))return;Xx.set(s),o.uniformMatrix3fv(this.addr,!1,Xx),wn(i,s)}}function fw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),wn(i,e)}else{if(An(i,s))return;Gx.set(s),o.uniformMatrix4fv(this.addr,!1,Gx),wn(i,s)}}function hw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function dw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2iv(this.addr,e),wn(i,e)}}function pw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3iv(this.addr,e),wn(i,e)}}function mw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4iv(this.addr,e),wn(i,e)}}function vw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function gw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2uiv(this.addr,e),wn(i,e)}}function _w(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3uiv(this.addr,e),wn(i,e)}}function xw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4uiv(this.addr,e),wn(i,e)}}function yw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Fx.compareFunction=wy,c=Fx):c=Gy,i.setTexture2D(e||c,l)}function Sw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||ky,l)}function Mw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||qy,l)}function Ew(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Xy,l)}function Tw(o){switch(o){case 5126:return sw;case 35664:return rw;case 35665:return ow;case 35666:return lw;case 35674:return cw;case 35675:return uw;case 35676:return fw;case 5124:case 35670:return hw;case 35667:case 35671:return dw;case 35668:case 35672:return pw;case 35669:case 35673:return mw;case 5125:return vw;case 36294:return gw;case 36295:return _w;case 36296:return xw;case 35678:case 36198:case 36298:case 36306:case 35682:return yw;case 35679:case 36299:case 36307:return Sw;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return Ew}}function bw(o,e){o.uniform1fv(this.addr,e)}function Aw(o,e){const i=Io(e,this.size,2);o.uniform2fv(this.addr,i)}function ww(o,e){const i=Io(e,this.size,3);o.uniform3fv(this.addr,i)}function Rw(o,e){const i=Io(e,this.size,4);o.uniform4fv(this.addr,i)}function Cw(o,e){const i=Io(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Dw(o,e){const i=Io(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Nw(o,e){const i=Io(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Uw(o,e){o.uniform1iv(this.addr,e)}function Lw(o,e){o.uniform2iv(this.addr,e)}function Ow(o,e){o.uniform3iv(this.addr,e)}function zw(o,e){o.uniform4iv(this.addr,e)}function Pw(o,e){o.uniform1uiv(this.addr,e)}function Iw(o,e){o.uniform2uiv(this.addr,e)}function Bw(o,e){o.uniform3uiv(this.addr,e)}function Fw(o,e){o.uniform4uiv(this.addr,e)}function Hw(o,e,i){const s=this.cache,l=e.length,c=cf(i,l);An(s,c)||(o.uniform1iv(this.addr,c),wn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Gy,c[h])}function Vw(o,e,i){const s=this.cache,l=e.length,c=cf(i,l);An(s,c)||(o.uniform1iv(this.addr,c),wn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||ky,c[h])}function Gw(o,e,i){const s=this.cache,l=e.length,c=cf(i,l);An(s,c)||(o.uniform1iv(this.addr,c),wn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||qy,c[h])}function Xw(o,e,i){const s=this.cache,l=e.length,c=cf(i,l);An(s,c)||(o.uniform1iv(this.addr,c),wn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Xy,c[h])}function kw(o){switch(o){case 5126:return bw;case 35664:return Aw;case 35665:return ww;case 35666:return Rw;case 35674:return Cw;case 35675:return Dw;case 35676:return Nw;case 5124:case 35670:return Uw;case 35667:case 35671:return Lw;case 35668:case 35672:return Ow;case 35669:case 35673:return zw;case 5125:return Pw;case 36294:return Iw;case 36295:return Bw;case 36296:return Fw;case 35678:case 36198:case 36298:case 36306:case 35682:return Hw;case 35679:case 36299:case 36307:return Vw;case 35680:case 36300:case 36308:case 36293:return Gw;case 36289:case 36303:case 36311:case 36292:return Xw}}class qw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Tw(i.type)}}class Ww{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=kw(i.type)}}class Yw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const yp=/(\w+)(\])?(\[|\.)?/g;function qx(o,e){o.seq.push(e),o.map[e.id]=e}function jw(o,e,i){const s=o.name,l=s.length;for(yp.lastIndex=0;;){const c=yp.exec(s),h=yp.lastIndex;let d=c[1];const v=c[2]==="]",p=c[3];if(v&&(d=d|0),p===void 0||p==="["&&h+2===l){qx(i,p===void 0?new qw(d,o,e):new Ww(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new Yw(d),qx(i,m)),i=m}}}class Ku{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);jw(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],v=s[d.id];v.needsUpdate!==!1&&d.setValue(e,v.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Wx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const Zw=37297;let Kw=0;function Qw(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Yx=new ve;function Jw(o){Oe._getMatrix(Yx,Oe.workingColorSpace,o);const e=`mat3( ${Yx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case $u:return[e,"LinearTransferOETF"];case We:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function jx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+Qw(o.getShaderSource(e),d)}else return c}function $w(o,e){const i=Jw(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function tR(o,e){let i;switch(e){case XE:i="Linear";break;case kE:i="Reinhard";break;case qE:i="Cineon";break;case WE:i="ACESFilmic";break;case jE:i="AgX";break;case ZE:i="Neutral";break;case YE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Xu=new at;function eR(){Oe.getLuminanceCoefficients(Xu);const o=Xu.x.toFixed(4),e=Xu.y.toFixed(4),i=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function iR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function aR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Il(o){return o!==""}function Zx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sR=/^[ \t]*#include +<([\w\d./]+)>/gm;function um(o){return o.replace(sR,oR)}const rR=new Map;function oR(o,e){let i=ge[e];if(i===void 0){const s=rR.get(e);if(s!==void 0)i=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return um(i)}const lR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qx(o){return o.replace(lR,cR)}function cR(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Jx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function uR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===py?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===TE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ia&&(e="SHADOWMAP_TYPE_VSM"),e}function fR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case No:case Uo:e="ENVMAP_TYPE_CUBE";break;case of:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Uo:e="ENVMAP_MODE_REFRACTION";break}return e}function dR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case gy:e="ENVMAP_BLENDING_MULTIPLY";break;case VE:e="ENVMAP_BLENDING_MIX";break;case GE:e="ENVMAP_BLENDING_ADD";break}return e}function pR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function mR(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const v=uR(i),p=fR(i),g=hR(i),m=dR(i),_=pR(i),y=nR(i),E=iR(c),A=l.createProgram();let M,S,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Il).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Il).join(`
`),S.length>0&&(S+=`
`)):(M=[Jx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+v:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),S=[Jx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+v:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Xa?"#define TONE_MAPPING":"",i.toneMapping!==Xa?ge.tonemapping_pars_fragment:"",i.toneMapping!==Xa?tR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,$w("linearToOutputTexel",i.outputColorSpace),eR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Il).join(`
`)),h=um(h),h=Zx(h,i),h=Kx(h,i),d=um(d),d=Zx(d,i),d=Kx(d,i),h=Qx(h),d=Qx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===ux?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ux?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const N=U+M+h,T=U+S+d,z=Wx(l,l.VERTEX_SHADER,N),L=Wx(l,l.FRAGMENT_SHADER,T);l.attachShader(A,z),l.attachShader(A,L),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function O(I){if(o.debug.checkShaderErrors){const Q=l.getProgramInfoLog(A)||"",st=l.getShaderInfoLog(z)||"",ft=l.getShaderInfoLog(L)||"",Y=Q.trim(),W=st.trim(),rt=ft.trim();let Z=!0,xt=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,z,L);else{const St=jx(l,z,"vertex"),Nt=jx(l,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+St+`
`+Nt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||rt==="")&&(xt=!1);xt&&(I.diagnostics={runnable:Z,programLog:Y,vertexShader:{log:W,prefix:M},fragmentShader:{log:rt,prefix:S}})}l.deleteShader(z),l.deleteShader(L),F=new Ku(l,A),C=aR(l,A)}let F;this.getUniforms=function(){return F===void 0&&O(this),F};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(A,Zw)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Kw++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=z,this.fragmentShader=L,this}let vR=0;class gR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new _R(e),i.set(e,s)),s}}class _R{constructor(e){this.id=vR++,this.code=e,this.usedTimes=0}}function xR(o,e,i,s,l,c,h){const d=new wm,v=new gR,p=new Set,g=[],m=l.logarithmicDepthBuffer,_=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(C){return p.add(C),C===0?"uv":`uv${C}`}function M(C,w,I,Q,st){const ft=Q.fog,Y=st.geometry,W=C.isMeshStandardMaterial?Q.environment:null,rt=(C.isMeshStandardMaterial?i:e).get(C.envMap||W),Z=rt&&rt.mapping===of?rt.image.height:null,xt=E[C.type];C.precision!==null&&(y=l.getMaxPrecision(C.precision),y!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",y,"instead."));const St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Nt=St!==void 0?St.length:0;let ae=0;Y.morphAttributes.position!==void 0&&(ae=1),Y.morphAttributes.normal!==void 0&&(ae=2),Y.morphAttributes.color!==void 0&&(ae=3);let Se,G,dt,nt;if(xt){const be=la[xt];Se=be.vertexShader,G=be.fragmentShader}else Se=C.vertexShader,G=C.fragmentShader,v.update(C),dt=v.getVertexShaderID(C),nt=v.getFragmentShaderID(C);const ct=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),zt=st.isInstancedMesh===!0,Ct=st.isBatchedMesh===!0,bt=!!C.map,jt=!!C.matcap,V=!!rt,Xe=!!C.aoMap,le=!!C.lightMap,$t=!!C.bumpMap,Pt=!!C.normalMap,re=!!C.displacementMap,Gt=!!C.emissiveMap,ce=!!C.metalnessMap,je=!!C.roughnessMap,Je=C.anisotropy>0,P=C.clearcoat>0,R=C.dispersion>0,ot=C.iridescence>0,vt=C.sheen>0,Mt=C.transmission>0,pt=Je&&!!C.anisotropyMap,qt=P&&!!C.clearcoatMap,Dt=P&&!!C.clearcoatNormalMap,Kt=P&&!!C.clearcoatRoughnessMap,Jt=ot&&!!C.iridescenceMap,wt=ot&&!!C.iridescenceThicknessMap,It=vt&&!!C.sheenColorMap,se=vt&&!!C.sheenRoughnessMap,Qt=!!C.specularMap,Bt=!!C.specularColorMap,de=!!C.specularIntensityMap,q=Mt&&!!C.transmissionMap,Rt=Mt&&!!C.thicknessMap,Lt=!!C.gradientMap,kt=!!C.alphaMap,Et=C.alphaTest>0,yt=!!C.alphaHash,Zt=!!C.extensions;let fe=Xa;C.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(fe=o.toneMapping);const ke={shaderID:xt,shaderType:C.type,shaderName:C.name,vertexShader:Se,fragmentShader:G,defines:C.defines,customVertexShaderID:dt,customFragmentShaderID:nt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:y,batching:Ct,batchingColor:Ct&&st._colorsTexture!==null,instancing:zt,instancingColor:zt&&st.instanceColor!==null,instancingMorph:zt&&st.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Lo,alphaToCoverage:!!C.alphaToCoverage,map:bt,matcap:jt,envMap:V,envMapMode:V&&rt.mapping,envMapCubeUVHeight:Z,aoMap:Xe,lightMap:le,bumpMap:$t,normalMap:Pt,displacementMap:_&&re,emissiveMap:Gt,normalMapObjectSpace:Pt&&C.normalMapType===tT,normalMapTangentSpace:Pt&&C.normalMapType===$E,metalnessMap:ce,roughnessMap:je,anisotropy:Je,anisotropyMap:pt,clearcoat:P,clearcoatMap:qt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Kt,dispersion:R,iridescence:ot,iridescenceMap:Jt,iridescenceThicknessMap:wt,sheen:vt,sheenColorMap:It,sheenRoughnessMap:se,specularMap:Qt,specularColorMap:Bt,specularIntensityMap:de,transmission:Mt,transmissionMap:q,thicknessMap:Rt,gradientMap:Lt,opaque:C.transparent===!1&&C.blending===Ro&&C.alphaToCoverage===!1,alphaMap:kt,alphaTest:Et,alphaHash:yt,combine:C.combine,mapUv:bt&&A(C.map.channel),aoMapUv:Xe&&A(C.aoMap.channel),lightMapUv:le&&A(C.lightMap.channel),bumpMapUv:$t&&A(C.bumpMap.channel),normalMapUv:Pt&&A(C.normalMap.channel),displacementMapUv:re&&A(C.displacementMap.channel),emissiveMapUv:Gt&&A(C.emissiveMap.channel),metalnessMapUv:ce&&A(C.metalnessMap.channel),roughnessMapUv:je&&A(C.roughnessMap.channel),anisotropyMapUv:pt&&A(C.anisotropyMap.channel),clearcoatMapUv:qt&&A(C.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&A(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&A(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&A(C.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&A(C.iridescenceThicknessMap.channel),sheenColorMapUv:It&&A(C.sheenColorMap.channel),sheenRoughnessMapUv:se&&A(C.sheenRoughnessMap.channel),specularMapUv:Qt&&A(C.specularMap.channel),specularColorMapUv:Bt&&A(C.specularColorMap.channel),specularIntensityMapUv:de&&A(C.specularIntensityMap.channel),transmissionMapUv:q&&A(C.transmissionMap.channel),thicknessMapUv:Rt&&A(C.thicknessMap.channel),alphaMapUv:kt&&A(C.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Pt||Je),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!Y.attributes.uv&&(bt||kt),fog:!!ft,useFog:C.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Tt,skinning:st.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:bt&&C.map.isVideoTexture===!0&&Oe.getTransfer(C.map.colorSpace)===We,decodeVideoTextureEmissive:Gt&&C.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(C.emissiveMap.colorSpace)===We,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Si,flipSided:C.side===li,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Zt&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&C.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return ke.vertexUv1s=p.has(1),ke.vertexUv2s=p.has(2),ke.vertexUv3s=p.has(3),p.clear(),ke}function S(C){const w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(const I in C.defines)w.push(I),w.push(C.defines[I]);return C.isRawShaderMaterial===!1&&(U(w,C),N(w,C),w.push(o.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function U(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function N(C,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),C.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),C.push(d.mask)}function T(C){const w=E[C.type];let I;if(w){const Q=la[w];I=qT.clone(Q.uniforms)}else I=C.uniforms;return I}function z(C,w){let I;for(let Q=0,st=g.length;Q<st;Q++){const ft=g[Q];if(ft.cacheKey===w){I=ft,++I.usedTimes;break}}return I===void 0&&(I=new mR(o,w,C,c),g.push(I)),I}function L(C){if(--C.usedTimes===0){const w=g.indexOf(C);g[w]=g[g.length-1],g.pop(),C.destroy()}}function O(C){v.remove(C)}function F(){v.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:T,acquireProgram:z,releaseProgram:L,releaseShaderCache:O,programs:g,dispose:F}}function yR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,v){o.get(h)[d]=v}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function SR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function $x(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function ty(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(m,_,y,E,A,M){let S=o[e];return S===void 0?(S={id:m.id,object:m,geometry:_,material:y,groupOrder:E,renderOrder:m.renderOrder,z:A,group:M},o[e]=S):(S.id=m.id,S.object=m,S.geometry=_,S.material=y,S.groupOrder=E,S.renderOrder=m.renderOrder,S.z=A,S.group=M),e++,S}function d(m,_,y,E,A,M){const S=h(m,_,y,E,A,M);y.transmission>0?s.push(S):y.transparent===!0?l.push(S):i.push(S)}function v(m,_,y,E,A,M){const S=h(m,_,y,E,A,M);y.transmission>0?s.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function p(m,_){i.length>1&&i.sort(m||SR),s.length>1&&s.sort(_||$x),l.length>1&&l.sort(_||$x)}function g(){for(let m=e,_=o.length;m<_;m++){const y=o[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:v,finish:g,sort:p}}function MR(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new ty,o.set(s,[h])):l>=c.length?(h=new ty,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function ER(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new he};break;case"SpotLight":i={position:new at,direction:new at,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new he,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new he,groundColor:new he};break;case"RectAreaLight":i={color:new he,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function TR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let bR=0;function AR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function wR(o){const e=new ER,i=TR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new at);const l=new at,c=new Sn,h=new Sn;function d(p){let g=0,m=0,_=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let y=0,E=0,A=0,M=0,S=0,U=0,N=0,T=0,z=0,L=0,O=0;p.sort(AR);for(let C=0,w=p.length;C<w;C++){const I=p[C],Q=I.color,st=I.intensity,ft=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)g+=Q.r*st,m+=Q.g*st,_+=Q.b*st;else if(I.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(I.sh.coefficients[W],st);O++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const rt=I.shadow,Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,s.directionalShadow[y]=Z,s.directionalShadowMap[y]=Y,s.directionalShadowMatrix[y]=I.shadow.matrix,U++}s.directional[y]=W,y++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(Q).multiplyScalar(st),W.distance=ft,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,s.spot[A]=W;const rt=I.shadow;if(I.map&&(s.spotLightMap[z]=I.map,z++,rt.updateMatrices(I),I.castShadow&&L++),s.spotLightMatrix[A]=rt.matrix,I.castShadow){const Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,s.spotShadow[A]=Z,s.spotShadowMap[A]=Y,T++}A++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(Q).multiplyScalar(st),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=W,M++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const rt=I.shadow,Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,Z.shadowCameraNear=rt.camera.near,Z.shadowCameraFar=rt.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=Y,s.pointShadowMatrix[E]=I.shadow.matrix,N++}s.point[E]=W,E++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(st),W.groundColor.copy(I.groundColor).multiplyScalar(st),s.hemi[S]=W,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=m,s.ambient[2]=_;const F=s.hash;(F.directionalLength!==y||F.pointLength!==E||F.spotLength!==A||F.rectAreaLength!==M||F.hemiLength!==S||F.numDirectionalShadows!==U||F.numPointShadows!==N||F.numSpotShadows!==T||F.numSpotMaps!==z||F.numLightProbes!==O)&&(s.directional.length=y,s.spot.length=A,s.rectArea.length=M,s.point.length=E,s.hemi.length=S,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=T+z-L,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=O,F.directionalLength=y,F.pointLength=E,F.spotLength=A,F.rectAreaLength=M,F.hemiLength=S,F.numDirectionalShadows=U,F.numPointShadows=N,F.numSpotShadows=T,F.numSpotMaps=z,F.numLightProbes=O,s.version=bR++)}function v(p,g){let m=0,_=0,y=0,E=0,A=0;const M=g.matrixWorldInverse;for(let S=0,U=p.length;S<U;S++){const N=p[S];if(N.isDirectionalLight){const T=s.directional[m];T.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(M),m++}else if(N.isSpotLight){const T=s.spot[y];T.position.setFromMatrixPosition(N.matrixWorld),T.position.applyMatrix4(M),T.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(M),y++}else if(N.isRectAreaLight){const T=s.rectArea[E];T.position.setFromMatrixPosition(N.matrixWorld),T.position.applyMatrix4(M),h.identity(),c.copy(N.matrixWorld),c.premultiply(M),h.extractRotation(c),T.halfWidth.set(N.width*.5,0,0),T.halfHeight.set(0,N.height*.5,0),T.halfWidth.applyMatrix4(h),T.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const T=s.point[_];T.position.setFromMatrixPosition(N.matrixWorld),T.position.applyMatrix4(M),_++}else if(N.isHemisphereLight){const T=s.hemi[A];T.direction.setFromMatrixPosition(N.matrixWorld),T.direction.transformDirection(M),A++}}}return{setup:d,setupView:v,state:s}}function ey(o){const e=new wR(o),i=[],s=[];function l(g){p.camera=g,i.length=0,s.length=0}function c(g){i.push(g)}function h(g){s.push(g)}function d(){e.setup(i)}function v(g){e.setupView(i,g)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:v,pushLight:c,pushShadow:h}}function RR(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new ey(o),e.set(l,[d])):c>=h.length?(d=new ey(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const CR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DR=`uniform sampler2D shadow_pass;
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
}`;function NR(o,e,i){let s=new Iy;const l=new _e,c=new _e,h=new Qe,d=new eb({depthPacking:JE}),v=new nb,p={},g=i.maxTextureSize,m={[Ds]:li,[li]:Ds,[Si]:Si},_=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:CR,fragmentShader:DR}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const E=new pa;E.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new hn(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=py;let S=this.type;this.render=function(L,O,F){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;const C=o.getRenderTarget(),w=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(Rs),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const st=S!==Ia&&this.type===Ia,ft=S===Ia&&this.type!==Ia;for(let Y=0,W=L.length;Y<W;Y++){const rt=L[Y],Z=rt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const xt=Z.getFrameExtents();if(l.multiply(xt),c.copy(Z.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/xt.x),l.x=c.x*xt.x,Z.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/xt.y),l.y=c.y*xt.y,Z.mapSize.y=c.y)),Z.map===null||st===!0||ft===!0){const Nt=this.type!==Ia?{minFilter:Mi,magFilter:Mi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new _r(l.x,l.y,Nt),Z.map.texture.name=rt.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const St=Z.getViewportCount();for(let Nt=0;Nt<St;Nt++){const ae=Z.getViewport(Nt);h.set(c.x*ae.x,c.y*ae.y,c.x*ae.z,c.y*ae.w),Q.viewport(h),Z.updateMatrices(rt,Nt),s=Z.getFrustum(),T(O,F,Z.camera,rt,this.type)}Z.isPointLightShadow!==!0&&this.type===Ia&&U(Z,F),Z.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(C,w,I)};function U(L,O){const F=e.update(A);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new _r(l.x,l.y)),_.uniforms.shadow_pass.value=L.map.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(O,null,F,_,A,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(O,null,F,y,A,null)}function N(L,O,F,C){let w=null;const I=F.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(I!==void 0)w=I;else if(w=F.isPointLight===!0?v:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const Q=w.uuid,st=O.uuid;let ft=p[Q];ft===void 0&&(ft={},p[Q]=ft);let Y=ft[st];Y===void 0&&(Y=w.clone(),ft[st]=Y,O.addEventListener("dispose",z)),w=Y}if(w.visible=O.visible,w.wireframe=O.wireframe,C===Ia?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:m[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Q=o.properties.get(w);Q.light=F}return w}function T(L,O,F,C,w){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Ia)&&(!L.frustumCulled||s.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,L.matrixWorld);const st=e.update(L),ft=L.material;if(Array.isArray(ft)){const Y=st.groups;for(let W=0,rt=Y.length;W<rt;W++){const Z=Y[W],xt=ft[Z.materialIndex];if(xt&&xt.visible){const St=N(L,xt,C,w);L.onBeforeShadow(o,L,O,F,st,St,Z),o.renderBufferDirect(F,null,st,St,L,Z),L.onAfterShadow(o,L,O,F,st,St,Z)}}}else if(ft.visible){const Y=N(L,ft,C,w);L.onBeforeShadow(o,L,O,F,st,Y,null),o.renderBufferDirect(F,null,st,Y,L,null),L.onAfterShadow(o,L,O,F,st,Y,null)}}const Q=L.children;for(let st=0,ft=Q.length;st<ft;st++)T(Q[st],O,F,C,w)}function z(L){L.target.removeEventListener("dispose",z);for(const F in p){const C=p[F],w=L.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}const UR={[Tp]:bp,[Ap]:Cp,[wp]:Dp,[Do]:Rp,[bp]:Tp,[Cp]:Ap,[Dp]:wp,[Rp]:Do};function LR(o,e){function i(){let q=!1;const Rt=new Qe;let Lt=null;const kt=new Qe(0,0,0,0);return{setMask:function(Et){Lt!==Et&&!q&&(o.colorMask(Et,Et,Et,Et),Lt=Et)},setLocked:function(Et){q=Et},setClear:function(Et,yt,Zt,fe,ke){ke===!0&&(Et*=fe,yt*=fe,Zt*=fe),Rt.set(Et,yt,Zt,fe),kt.equals(Rt)===!1&&(o.clearColor(Et,yt,Zt,fe),kt.copy(Rt))},reset:function(){q=!1,Lt=null,kt.set(-1,0,0,0)}}}function s(){let q=!1,Rt=!1,Lt=null,kt=null,Et=null;return{setReversed:function(yt){if(Rt!==yt){const Zt=e.get("EXT_clip_control");yt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Rt=yt;const fe=Et;Et=null,this.setClear(fe)}},getReversed:function(){return Rt},setTest:function(yt){yt?ct(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(yt){Lt!==yt&&!q&&(o.depthMask(yt),Lt=yt)},setFunc:function(yt){if(Rt&&(yt=UR[yt]),kt!==yt){switch(yt){case Tp:o.depthFunc(o.NEVER);break;case bp:o.depthFunc(o.ALWAYS);break;case Ap:o.depthFunc(o.LESS);break;case Do:o.depthFunc(o.LEQUAL);break;case wp:o.depthFunc(o.EQUAL);break;case Rp:o.depthFunc(o.GEQUAL);break;case Cp:o.depthFunc(o.GREATER);break;case Dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}kt=yt}},setLocked:function(yt){q=yt},setClear:function(yt){Et!==yt&&(Rt&&(yt=1-yt),o.clearDepth(yt),Et=yt)},reset:function(){q=!1,Lt=null,kt=null,Et=null,Rt=!1}}}function l(){let q=!1,Rt=null,Lt=null,kt=null,Et=null,yt=null,Zt=null,fe=null,ke=null;return{setTest:function(be){q||(be?ct(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(be){Rt!==be&&!q&&(o.stencilMask(be),Rt=be)},setFunc:function(be,on,Mn){(Lt!==be||kt!==on||Et!==Mn)&&(o.stencilFunc(be,on,Mn),Lt=be,kt=on,Et=Mn)},setOp:function(be,on,Mn){(yt!==be||Zt!==on||fe!==Mn)&&(o.stencilOp(be,on,Mn),yt=be,Zt=on,fe=Mn)},setLocked:function(be){q=be},setClear:function(be){ke!==be&&(o.clearStencil(be),ke=be)},reset:function(){q=!1,Rt=null,Lt=null,kt=null,Et=null,yt=null,Zt=null,fe=null,ke=null}}}const c=new i,h=new s,d=new l,v=new WeakMap,p=new WeakMap;let g={},m={},_=new WeakMap,y=[],E=null,A=!1,M=null,S=null,U=null,N=null,T=null,z=null,L=null,O=new he(0,0,0),F=0,C=!1,w=null,I=null,Q=null,st=null,ft=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,rt=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=rt>=2);let xt=null,St={};const Nt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),Se=new Qe().fromArray(Nt),G=new Qe().fromArray(ae);function dt(q,Rt,Lt,kt){const Et=new Uint8Array(4),yt=o.createTexture();o.bindTexture(q,yt),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<Lt;Zt++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,kt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Rt+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return yt}const nt={};nt[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),nt[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),nt[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ct(o.DEPTH_TEST),h.setFunc(Do),$t(!1),Pt(ax),ct(o.CULL_FACE),Xe(Rs);function ct(q){g[q]!==!0&&(o.enable(q),g[q]=!0)}function Tt(q){g[q]!==!1&&(o.disable(q),g[q]=!1)}function zt(q,Rt){return m[q]!==Rt?(o.bindFramebuffer(q,Rt),m[q]=Rt,q===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Rt),q===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ct(q,Rt){let Lt=y,kt=!1;if(q){Lt=_.get(Rt),Lt===void 0&&(Lt=[],_.set(Rt,Lt));const Et=q.textures;if(Lt.length!==Et.length||Lt[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Zt=Et.length;yt<Zt;yt++)Lt[yt]=o.COLOR_ATTACHMENT0+yt;Lt.length=Et.length,kt=!0}}else Lt[0]!==o.BACK&&(Lt[0]=o.BACK,kt=!0);kt&&o.drawBuffers(Lt)}function bt(q){return E!==q?(o.useProgram(q),E=q,!0):!1}const jt={[fr]:o.FUNC_ADD,[bE]:o.FUNC_SUBTRACT,[AE]:o.FUNC_REVERSE_SUBTRACT};jt[wE]=o.MIN,jt[RE]=o.MAX;const V={[CE]:o.ZERO,[vy]:o.ONE,[DE]:o.SRC_COLOR,[Qu]:o.SRC_ALPHA,[PE]:o.SRC_ALPHA_SATURATE,[OE]:o.DST_COLOR,[UE]:o.DST_ALPHA,[NE]:o.ONE_MINUS_SRC_COLOR,[Gl]:o.ONE_MINUS_SRC_ALPHA,[zE]:o.ONE_MINUS_DST_COLOR,[LE]:o.ONE_MINUS_DST_ALPHA,[IE]:o.CONSTANT_COLOR,[BE]:o.ONE_MINUS_CONSTANT_COLOR,[FE]:o.CONSTANT_ALPHA,[HE]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(q,Rt,Lt,kt,Et,yt,Zt,fe,ke,be){if(q===Rs){A===!0&&(Tt(o.BLEND),A=!1);return}if(A===!1&&(ct(o.BLEND),A=!0),q!==my){if(q!==M||be!==C){if((S!==fr||T!==fr)&&(o.blendEquation(o.FUNC_ADD),S=fr,T=fr),be)switch(q){case Ro:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case sx:o.blendFunc(o.ONE,o.ONE);break;case rx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ox:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ro:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case sx:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case rx:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ox:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}U=null,N=null,z=null,L=null,O.set(0,0,0),F=0,M=q,C=be}return}Et=Et||Rt,yt=yt||Lt,Zt=Zt||kt,(Rt!==S||Et!==T)&&(o.blendEquationSeparate(jt[Rt],jt[Et]),S=Rt,T=Et),(Lt!==U||kt!==N||yt!==z||Zt!==L)&&(o.blendFuncSeparate(V[Lt],V[kt],V[yt],V[Zt]),U=Lt,N=kt,z=yt,L=Zt),(fe.equals(O)===!1||ke!==F)&&(o.blendColor(fe.r,fe.g,fe.b,ke),O.copy(fe),F=ke),M=q,C=!1}function le(q,Rt){q.side===Si?Tt(o.CULL_FACE):ct(o.CULL_FACE);let Lt=q.side===li;Rt&&(Lt=!Lt),$t(Lt),q.blending===Ro&&q.transparent===!1?Xe(Rs):Xe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),h.setFunc(q.depthFunc),h.setTest(q.depthTest),h.setMask(q.depthWrite),c.setMask(q.colorWrite);const kt=q.stencilWrite;d.setTest(kt),kt&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Gt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(q){w!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),w=q)}function Pt(q){q!==ME?(ct(o.CULL_FACE),q!==I&&(q===ax?o.cullFace(o.BACK):q===EE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),I=q}function re(q){q!==Q&&(W&&o.lineWidth(q),Q=q)}function Gt(q,Rt,Lt){q?(ct(o.POLYGON_OFFSET_FILL),(st!==Rt||ft!==Lt)&&(o.polygonOffset(Rt,Lt),st=Rt,ft=Lt)):Tt(o.POLYGON_OFFSET_FILL)}function ce(q){q?ct(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function je(q){q===void 0&&(q=o.TEXTURE0+Y-1),xt!==q&&(o.activeTexture(q),xt=q)}function Je(q,Rt,Lt){Lt===void 0&&(xt===null?Lt=o.TEXTURE0+Y-1:Lt=xt);let kt=St[Lt];kt===void 0&&(kt={type:void 0,texture:void 0},St[Lt]=kt),(kt.type!==q||kt.texture!==Rt)&&(xt!==Lt&&(o.activeTexture(Lt),xt=Lt),o.bindTexture(q,Rt||nt[q]),kt.type=q,kt.texture=Rt)}function P(){const q=St[xt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function R(){try{o.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ot(){try{o.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{o.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function qt(){try{o.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{o.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(){try{o.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Jt(){try{o.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{o.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(q){Se.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),Se.copy(q))}function se(q){G.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function Qt(q,Rt){let Lt=p.get(Rt);Lt===void 0&&(Lt=new WeakMap,p.set(Rt,Lt));let kt=Lt.get(q);kt===void 0&&(kt=o.getUniformBlockIndex(Rt,q.name),Lt.set(q,kt))}function Bt(q,Rt){const kt=p.get(Rt).get(q);v.get(Rt)!==kt&&(o.uniformBlockBinding(Rt,kt,q.__bindingPointIndex),v.set(Rt,kt))}function de(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},xt=null,St={},m={},_=new WeakMap,y=[],E=null,A=!1,M=null,S=null,U=null,N=null,T=null,z=null,L=null,O=new he(0,0,0),F=0,C=!1,w=null,I=null,Q=null,st=null,ft=null,Se.set(0,0,o.canvas.width,o.canvas.height),G.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:ct,disable:Tt,bindFramebuffer:zt,drawBuffers:Ct,useProgram:bt,setBlending:Xe,setMaterial:le,setFlipSided:$t,setCullFace:Pt,setLineWidth:re,setPolygonOffset:Gt,setScissorTest:ce,activeTexture:je,bindTexture:Je,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:ot,texImage2D:Jt,texImage3D:wt,updateUBOMapping:Qt,uniformBlockBinding:Bt,texStorage2D:Dt,texStorage3D:Kt,texSubImage2D:vt,texSubImage3D:Mt,compressedTexSubImage2D:pt,compressedTexSubImage3D:qt,scissor:It,viewport:se,reset:de}}function OR(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new _e,g=new WeakMap;let m;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,R){return y?new OffscreenCanvas(P,R):nf("canvas")}function A(P,R,ot){let vt=1;const Mt=Je(P);if((Mt.width>ot||Mt.height>ot)&&(vt=ot/Math.max(Mt.width,Mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const pt=Math.floor(vt*Mt.width),qt=Math.floor(vt*Mt.height);m===void 0&&(m=E(pt,qt));const Dt=R?E(pt,qt):m;return Dt.width=pt,Dt.height=qt,Dt.getContext("2d").drawImage(P,0,0,pt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+qt+")."),Dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),P;return P}function M(P){return P.generateMipmaps}function S(P){o.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(P,R,ot,vt,Mt=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pt=R;if(R===o.RED&&(ot===o.FLOAT&&(pt=o.R32F),ot===o.HALF_FLOAT&&(pt=o.R16F),ot===o.UNSIGNED_BYTE&&(pt=o.R8)),R===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.R8UI),ot===o.UNSIGNED_SHORT&&(pt=o.R16UI),ot===o.UNSIGNED_INT&&(pt=o.R32UI),ot===o.BYTE&&(pt=o.R8I),ot===o.SHORT&&(pt=o.R16I),ot===o.INT&&(pt=o.R32I)),R===o.RG&&(ot===o.FLOAT&&(pt=o.RG32F),ot===o.HALF_FLOAT&&(pt=o.RG16F),ot===o.UNSIGNED_BYTE&&(pt=o.RG8)),R===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RG16UI),ot===o.UNSIGNED_INT&&(pt=o.RG32UI),ot===o.BYTE&&(pt=o.RG8I),ot===o.SHORT&&(pt=o.RG16I),ot===o.INT&&(pt=o.RG32I)),R===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),ot===o.UNSIGNED_INT&&(pt=o.RGB32UI),ot===o.BYTE&&(pt=o.RGB8I),ot===o.SHORT&&(pt=o.RGB16I),ot===o.INT&&(pt=o.RGB32I)),R===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(pt=o.RGBA32UI),ot===o.BYTE&&(pt=o.RGBA8I),ot===o.SHORT&&(pt=o.RGBA16I),ot===o.INT&&(pt=o.RGBA32I)),R===o.RGB&&(ot===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),ot===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),R===o.RGBA){const qt=Mt?$u:Oe.getTransfer(vt);ot===o.FLOAT&&(pt=o.RGBA32F),ot===o.HALF_FLOAT&&(pt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(pt=qt===We?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function T(P,R){let ot;return P?R===null||R===gr||R===kl?ot=o.DEPTH24_STENCIL8:R===Ga?ot=o.DEPTH32F_STENCIL8:R===Xl&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===gr||R===kl?ot=o.DEPTH_COMPONENT24:R===Ga?ot=o.DEPTH_COMPONENT32F:R===Xl&&(ot=o.DEPTH_COMPONENT16),ot}function z(P,R){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Mi&&P.minFilter!==zi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function L(P){const R=P.target;R.removeEventListener("dispose",L),F(R),R.isVideoTexture&&g.delete(R)}function O(P){const R=P.target;R.removeEventListener("dispose",O),w(R)}function F(P){const R=s.get(P);if(R.__webglInit===void 0)return;const ot=P.source,vt=_.get(ot);if(vt){const Mt=vt[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&C(P),Object.keys(vt).length===0&&_.delete(ot)}s.remove(P)}function C(P){const R=s.get(P);o.deleteTexture(R.__webglTexture);const ot=P.source,vt=_.get(ot);delete vt[R.__cacheKey],h.memory.textures--}function w(P){const R=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(R.__webglFramebuffer[vt]))for(let Mt=0;Mt<R.__webglFramebuffer[vt].length;Mt++)o.deleteFramebuffer(R.__webglFramebuffer[vt][Mt]);else o.deleteFramebuffer(R.__webglFramebuffer[vt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[vt])}else{if(Array.isArray(R.__webglFramebuffer))for(let vt=0;vt<R.__webglFramebuffer.length;vt++)o.deleteFramebuffer(R.__webglFramebuffer[vt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let vt=0;vt<R.__webglColorRenderbuffer.length;vt++)R.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[vt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ot=P.textures;for(let vt=0,Mt=ot.length;vt<Mt;vt++){const pt=s.get(ot[vt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),s.remove(ot[vt])}s.remove(P)}let I=0;function Q(){I=0}function st(){const P=I;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),I+=1,P}function ft(P){const R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function Y(P,R){const ot=s.get(P);if(P.isVideoTexture&&ce(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ot.__version!==P.version){const vt=P.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(ot,P,R);return}}else P.isExternalTexture&&(ot.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+R)}function W(P,R){const ot=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ot.__version!==P.version){nt(ot,P,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+R)}function rt(P,R){const ot=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ot.__version!==P.version){nt(ot,P,R);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+R)}function Z(P,R){const ot=s.get(P);if(P.version>0&&ot.__version!==P.version){ct(ot,P,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+R)}const xt={[Lp]:o.REPEAT,[Va]:o.CLAMP_TO_EDGE,[Ju]:o.MIRRORED_REPEAT},St={[Mi]:o.NEAREST,[KE]:o.NEAREST_MIPMAP_NEAREST,[Eu]:o.NEAREST_MIPMAP_LINEAR,[zi]:o.LINEAR,[qd]:o.LINEAR_MIPMAP_NEAREST,[ua]:o.LINEAR_MIPMAP_LINEAR},Nt={[nT]:o.NEVER,[lT]:o.ALWAYS,[iT]:o.LESS,[wy]:o.LEQUAL,[aT]:o.EQUAL,[oT]:o.GEQUAL,[sT]:o.GREATER,[rT]:o.NOTEQUAL};function ae(P,R){if(R.type===Ga&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===zi||R.magFilter===qd||R.magFilter===Eu||R.magFilter===ua||R.minFilter===zi||R.minFilter===qd||R.minFilter===Eu||R.minFilter===ua)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,xt[R.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,xt[R.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,xt[R.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,St[R.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,St[R.minFilter]),R.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Nt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Mi||R.minFilter!==Eu&&R.minFilter!==ua||R.type===Ga&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Se(P,R){let ot=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",L));const vt=R.source;let Mt=_.get(vt);Mt===void 0&&(Mt={},_.set(vt,Mt));const pt=ft(R);if(pt!==P.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Mt[pt].usedTimes++;const qt=Mt[P.__cacheKey];qt!==void 0&&(Mt[P.__cacheKey].usedTimes--,qt.usedTimes===0&&C(R)),P.__cacheKey=pt,P.__webglTexture=Mt[pt].texture}return ot}function G(P,R,ot){return Math.floor(Math.floor(P/ot)/R)}function dt(P,R,ot,vt){const pt=P.updateRanges;if(pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,ot,vt,R.data);else{pt.sort((wt,It)=>wt.start-It.start);let qt=0;for(let wt=1;wt<pt.length;wt++){const It=pt[qt],se=pt[wt],Qt=It.start+It.count,Bt=G(se.start,R.width,4),de=G(It.start,R.width,4);se.start<=Qt+1&&Bt===de&&G(se.start+se.count-1,R.width,4)===Bt?It.count=Math.max(It.count,se.start+se.count-It.start):(++qt,pt[qt]=se)}pt.length=qt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let wt=0,It=pt.length;wt<It;wt++){const se=pt[wt],Qt=Math.floor(se.start/4),Bt=Math.ceil(se.count/4),de=Qt%R.width,q=Math.floor(Qt/R.width),Rt=Bt,Lt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,de),o.pixelStorei(o.UNPACK_SKIP_ROWS,q),i.texSubImage2D(o.TEXTURE_2D,0,de,q,Rt,Lt,ot,vt,R.data)}P.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Jt)}}function nt(P,R,ot){let vt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(vt=o.TEXTURE_3D);const Mt=Se(P,R),pt=R.source;i.bindTexture(vt,P.__webglTexture,o.TEXTURE0+ot);const qt=s.get(pt);if(pt.version!==qt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+ot);const Dt=Oe.getPrimaries(Oe.workingColorSpace),Kt=R.colorSpace===Ha?null:Oe.getPrimaries(R.colorSpace),Jt=R.colorSpace===Ha||Dt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let wt=A(R.image,!1,l.maxTextureSize);wt=je(R,wt);const It=c.convert(R.format,R.colorSpace),se=c.convert(R.type);let Qt=N(R.internalFormat,It,se,R.colorSpace,R.isVideoTexture);ae(vt,R);let Bt;const de=R.mipmaps,q=R.isVideoTexture!==!0,Rt=qt.__version===void 0||Mt===!0,Lt=pt.dataReady,kt=z(R,wt);if(R.isDepthTexture)Qt=T(R.format===Wl,R.type),Rt&&(q?i.texStorage2D(o.TEXTURE_2D,1,Qt,wt.width,wt.height):i.texImage2D(o.TEXTURE_2D,0,Qt,wt.width,wt.height,0,It,se,null));else if(R.isDataTexture)if(de.length>0){q&&Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,de[0].width,de[0].height);for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],q?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,se,Bt.data):i.texImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,It,se,Bt.data);R.generateMipmaps=!1}else q?(Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,wt.width,wt.height),Lt&&dt(R,wt,It,se)):i.texImage2D(o.TEXTURE_2D,0,Qt,wt.width,wt.height,0,It,se,wt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){q&&Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,de[0].width,de[0].height,wt.depth);for(let Et=0,yt=de.length;Et<yt;Et++)if(Bt=de[Et],R.format!==Pi)if(It!==null)if(q){if(Lt)if(R.layerUpdates.size>0){const Zt=Nx(Bt.width,Bt.height,R.format,R.type);for(const fe of R.layerUpdates){const ke=Bt.data.subarray(fe*Zt/Bt.data.BYTES_PER_ELEMENT,(fe+1)*Zt/Bt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,fe,Bt.width,Bt.height,1,It,ke)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Bt.width,Bt.height,wt.depth,It,Bt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,Qt,Bt.width,Bt.height,wt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Lt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Bt.width,Bt.height,wt.depth,It,se,Bt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,Qt,Bt.width,Bt.height,wt.depth,0,It,se,Bt.data)}else{q&&Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,de[0].width,de[0].height);for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],R.format!==Pi?It!==null?q?Lt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,Bt.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,se,Bt.data):i.texImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,It,se,Bt.data)}else if(R.isDataArrayTexture)if(q){if(Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,wt.width,wt.height,wt.depth),Lt)if(R.layerUpdates.size>0){const Et=Nx(wt.width,wt.height,R.format,R.type);for(const yt of R.layerUpdates){const Zt=wt.data.subarray(yt*Et/wt.data.BYTES_PER_ELEMENT,(yt+1)*Et/wt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,wt.width,wt.height,1,It,se,Zt)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,It,se,wt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Qt,wt.width,wt.height,wt.depth,0,It,se,wt.data);else if(R.isData3DTexture)q?(Rt&&i.texStorage3D(o.TEXTURE_3D,kt,Qt,wt.width,wt.height,wt.depth),Lt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,It,se,wt.data)):i.texImage3D(o.TEXTURE_3D,0,Qt,wt.width,wt.height,wt.depth,0,It,se,wt.data);else if(R.isFramebufferTexture){if(Rt)if(q)i.texStorage2D(o.TEXTURE_2D,kt,Qt,wt.width,wt.height);else{let Et=wt.width,yt=wt.height;for(let Zt=0;Zt<kt;Zt++)i.texImage2D(o.TEXTURE_2D,Zt,Qt,Et,yt,0,It,se,null),Et>>=1,yt>>=1}}else if(de.length>0){if(q&&Rt){const Et=Je(de[0]);i.texStorage2D(o.TEXTURE_2D,kt,Qt,Et.width,Et.height)}for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],q?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,It,se,Bt):i.texImage2D(o.TEXTURE_2D,Et,Qt,It,se,Bt);R.generateMipmaps=!1}else if(q){if(Rt){const Et=Je(wt);i.texStorage2D(o.TEXTURE_2D,kt,Qt,Et.width,Et.height)}Lt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,se,wt)}else i.texImage2D(o.TEXTURE_2D,0,Qt,It,se,wt);M(R)&&S(vt),qt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ct(P,R,ot){if(R.image.length!==6)return;const vt=Se(P,R),Mt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+ot);const pt=s.get(Mt);if(Mt.version!==pt.__version||vt===!0){i.activeTexture(o.TEXTURE0+ot);const qt=Oe.getPrimaries(Oe.workingColorSpace),Dt=R.colorSpace===Ha?null:Oe.getPrimaries(R.colorSpace),Kt=R.colorSpace===Ha||qt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Jt=R.isCompressedTexture||R.image[0].isCompressedTexture,wt=R.image[0]&&R.image[0].isDataTexture,It=[];for(let yt=0;yt<6;yt++)!Jt&&!wt?It[yt]=A(R.image[yt],!0,l.maxCubemapSize):It[yt]=wt?R.image[yt].image:R.image[yt],It[yt]=je(R,It[yt]);const se=It[0],Qt=c.convert(R.format,R.colorSpace),Bt=c.convert(R.type),de=N(R.internalFormat,Qt,Bt,R.colorSpace),q=R.isVideoTexture!==!0,Rt=pt.__version===void 0||vt===!0,Lt=Mt.dataReady;let kt=z(R,se);ae(o.TEXTURE_CUBE_MAP,R);let Et;if(Jt){q&&Rt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,de,se.width,se.height);for(let yt=0;yt<6;yt++){Et=It[yt].mipmaps;for(let Zt=0;Zt<Et.length;Zt++){const fe=Et[Zt];R.format!==Pi?Qt!==null?q?Lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,fe.width,fe.height,Qt,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,fe.width,fe.height,Qt,Bt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,de,fe.width,fe.height,0,Qt,Bt,fe.data)}}}else{if(Et=R.mipmaps,q&&Rt){Et.length>0&&kt++;const yt=Je(It[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,de,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,It[yt].width,It[yt].height,Qt,Bt,It[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,It[yt].width,It[yt].height,0,Qt,Bt,It[yt].data);for(let Zt=0;Zt<Et.length;Zt++){const ke=Et[Zt].image[yt].image;q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,ke.width,ke.height,Qt,Bt,ke.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,de,ke.width,ke.height,0,Qt,Bt,ke.data)}}else{q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Qt,Bt,It[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,Qt,Bt,It[yt]);for(let Zt=0;Zt<Et.length;Zt++){const fe=Et[Zt];q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,Qt,Bt,fe.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,de,Qt,Bt,fe.image[yt])}}}M(R)&&S(o.TEXTURE_CUBE_MAP),pt.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Tt(P,R,ot,vt,Mt,pt){const qt=c.convert(ot.format,ot.colorSpace),Dt=c.convert(ot.type),Kt=N(ot.internalFormat,qt,Dt,ot.colorSpace),Jt=s.get(R),wt=s.get(ot);if(wt.__renderTarget=R,!Jt.__hasExternalTextures){const It=Math.max(1,R.width>>pt),se=Math.max(1,R.height>>pt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,pt,Kt,It,se,R.depth,0,qt,Dt,null):i.texImage2D(Mt,pt,Kt,It,se,0,qt,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,Mt,wt.__webglTexture,0,re(R)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,Mt,wt.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(P,R,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,P),R.depthBuffer){const vt=R.depthTexture,Mt=vt&&vt.isDepthTexture?vt.type:null,pt=T(R.stencilBuffer,Mt),qt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=re(R);Gt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,pt,R.width,R.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,pt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,pt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,P)}else{const vt=R.textures;for(let Mt=0;Mt<vt.length;Mt++){const pt=vt[Mt],qt=c.convert(pt.format,pt.colorSpace),Dt=c.convert(pt.type),Kt=N(pt.internalFormat,qt,Dt,pt.colorSpace),Jt=re(R);ot&&Gt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Kt,R.width,R.height):Gt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Kt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(R.depthTexture);vt.__renderTarget=R,(!vt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),Y(R.depthTexture,0);const Mt=vt.__webglTexture,pt=re(R);if(R.depthTexture.format===ql)Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(R.depthTexture.format===Wl)Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function bt(P){const R=s.get(P),ot=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){const vt=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),vt){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,vt.removeEventListener("dispose",Mt)};vt.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=vt}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const vt=P.texture.mipmaps;vt&&vt.length>0?Ct(R.__webglFramebuffer[0],P):Ct(R.__webglFramebuffer,P)}else if(ot){R.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[vt]),R.__webglDepthbuffer[vt]===void 0)R.__webglDepthbuffer[vt]=o.createRenderbuffer(),zt(R.__webglDepthbuffer[vt],P,!1);else{const Mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}else{const vt=P.texture.mipmaps;if(vt&&vt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),zt(R.__webglDepthbuffer,P,!1);else{const Mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function jt(P,R,ot){const vt=s.get(P);R!==void 0&&Tt(vt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&bt(P)}function V(P){const R=P.texture,ot=s.get(P),vt=s.get(R);P.addEventListener("dispose",O);const Mt=P.textures,pt=P.isWebGLCubeRenderTarget===!0,qt=Mt.length>1;if(qt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=R.version,h.memory.textures++),pt){ot.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer[Dt]=[];for(let Kt=0;Kt<R.mipmaps.length;Kt++)ot.__webglFramebuffer[Dt][Kt]=o.createFramebuffer()}else ot.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Dt=0;Dt<R.mipmaps.length;Dt++)ot.__webglFramebuffer[Dt]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Dt=0,Kt=Mt.length;Dt<Kt;Dt++){const Jt=s.get(Mt[Dt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Gt(P)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Kt=Mt[Dt];ot.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[Dt]);const Jt=c.convert(Kt.format,Kt.colorSpace),wt=c.convert(Kt.type),It=N(Kt.internalFormat,Jt,wt,Kt.colorSpace,P.isXRRenderTarget===!0),se=re(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,se,It,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,ot.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),zt(ot.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,R);for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Kt=0;Kt<R.mipmaps.length;Kt++)Tt(ot.__webglFramebuffer[Dt][Kt],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Kt);else Tt(ot.__webglFramebuffer[Dt],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(R)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Dt=0,Kt=Mt.length;Dt<Kt;Dt++){const Jt=Mt[Dt],wt=s.get(Jt);let It=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(It=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,wt.__webglTexture),ae(It,Jt),Tt(ot.__webglFramebuffer,P,Jt,o.COLOR_ATTACHMENT0+Dt,It,0),M(Jt)&&S(It)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Dt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,vt.__webglTexture),ae(Dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Kt=0;Kt<R.mipmaps.length;Kt++)Tt(ot.__webglFramebuffer[Kt],P,R,o.COLOR_ATTACHMENT0,Dt,Kt);else Tt(ot.__webglFramebuffer,P,R,o.COLOR_ATTACHMENT0,Dt,0);M(R)&&S(Dt),i.unbindTexture()}P.depthBuffer&&bt(P)}function Xe(P){const R=P.textures;for(let ot=0,vt=R.length;ot<vt;ot++){const Mt=R[ot];if(M(Mt)){const pt=U(P),qt=s.get(Mt).__webglTexture;i.bindTexture(pt,qt),S(pt),i.unbindTexture()}}}const le=[],$t=[];function Pt(P){if(P.samples>0){if(Gt(P)===!1){const R=P.textures,ot=P.width,vt=P.height;let Mt=o.COLOR_BUFFER_BIT;const pt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(P),Dt=R.length>1;if(Dt)for(let Jt=0;Jt<R.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const Kt=P.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Jt=0;Jt<R.length;Jt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);const wt=s.get(R[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,wt,0)}o.blitFramebuffer(0,0,ot,vt,0,0,ot,vt,Mt,o.NEAREST),v===!0&&(le.length=0,$t.length=0,le.push(o.COLOR_ATTACHMENT0+Jt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(le.push(pt),$t.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,le))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let Jt=0;Jt<R.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);const wt=s.get(R[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,wt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&v){const R=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function re(P){return Math.min(l.maxSamples,P.samples)}function Gt(P){const R=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ce(P){const R=h.render.frame;g.get(P)!==R&&(g.set(P,R),P.update())}function je(P,R){const ot=P.colorSpace,vt=P.format,Mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ot!==Lo&&ot!==Ha&&(Oe.getTransfer(ot)===We?(vt!==Pi||Mt!==da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),R}function Je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=st,this.resetTextureUnits=Q,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=jt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Gt}function zR(o,e){function i(s,l=Ha){let c;const h=Oe.getTransfer(l);if(s===da)return o.UNSIGNED_BYTE;if(s===_m)return o.UNSIGNED_SHORT_4_4_4_4;if(s===xm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Sy)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===My)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===xy)return o.BYTE;if(s===yy)return o.SHORT;if(s===Xl)return o.UNSIGNED_SHORT;if(s===gm)return o.INT;if(s===gr)return o.UNSIGNED_INT;if(s===Ga)return o.FLOAT;if(s===Zl)return o.HALF_FLOAT;if(s===Ey)return o.ALPHA;if(s===Ty)return o.RGB;if(s===Pi)return o.RGBA;if(s===ql)return o.DEPTH_COMPONENT;if(s===Wl)return o.DEPTH_STENCIL;if(s===by)return o.RED;if(s===ym)return o.RED_INTEGER;if(s===Ay)return o.RG;if(s===Sm)return o.RG_INTEGER;if(s===Mm)return o.RGBA_INTEGER;if(s===Wu||s===Yu||s===ju||s===Zu)if(h===We)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Wu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Yu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ju)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Zu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Wu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Yu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ju)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Zu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Op||s===zp||s===Pp||s===Ip)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Op)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===zp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Pp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ip)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Bp||s===Fp||s===Hp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Bp||s===Fp)return h===We?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Hp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Vp||s===Gp||s===Xp||s===kp||s===qp||s===Wp||s===Yp||s===jp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===tm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Vp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Gp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Xp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===kp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===qp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Wp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Yp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===jp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Zp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Kp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Qp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jp)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$p)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===tm)return h===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===em||s===nm||s===im)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===em)return h===We?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===nm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===im)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===am||s===sm||s===rm||s===om)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===am)return c.COMPRESSED_RED_RGTC1_EXT;if(s===sm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===rm)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===om)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===kl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const PR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IR=`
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

}`;class BR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Hy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Yn({vertexShader:PR,fragmentShader:IR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new hn(new Bi(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FR extends zo{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",v=1,p=null,g=null,m=null,_=null,y=null,E=null;const A=typeof XRWebGLBinding<"u",M=new BR,S={},U=i.getContextAttributes();let N=null,T=null;const z=[],L=[],O=new _e;let F=null;const C=new yi;C.viewport=new Qe;const w=new yi;w.viewport=new Qe;const I=[C,w],Q=new sb;let st=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=z[nt];return ct===void 0&&(ct=new hp,z[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=z[nt];return ct===void 0&&(ct=new hp,z[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=z[nt];return ct===void 0&&(ct=new hp,z[nt]=ct),ct.getHandSpace()};function Y(nt){const ct=L.indexOf(nt.inputSource);if(ct===-1)return;const Tt=z[ct];Tt!==void 0&&(Tt.update(nt.inputSource,nt.frame,p||h),Tt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function W(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",W),l.removeEventListener("inputsourceschange",rt);for(let nt=0;nt<z.length;nt++){const ct=L[nt];ct!==null&&(L[nt]=null,z[nt].disconnect(ct))}st=null,ft=null,M.reset();for(const nt in S)delete S[nt];e.setRenderTarget(N),y=null,_=null,m=null,l=null,T=null,dt.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){c=nt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){d=nt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(nt){p=nt},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(nt){if(l=nt,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",W),l.addEventListener("inputsourceschange",rt),U.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(O),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,zt=null,Ct=null;U.depth&&(Ct=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Tt=U.stencil?Wl:ql,zt=U.stencil?kl:gr);const bt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:c};m=this.getBinding(),_=m.createProjectionLayer(bt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new _r(_.textureWidth,_.textureHeight,{format:Pi,type:da,depthTexture:new Fy(_.textureWidth,_.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Tt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,Tt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),T=new _r(y.framebufferWidth,y.framebufferHeight,{format:Pi,type:da,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(v),p=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function rt(nt){for(let ct=0;ct<nt.removed.length;ct++){const Tt=nt.removed[ct],zt=L.indexOf(Tt);zt>=0&&(L[zt]=null,z[zt].disconnect(Tt))}for(let ct=0;ct<nt.added.length;ct++){const Tt=nt.added[ct];let zt=L.indexOf(Tt);if(zt===-1){for(let bt=0;bt<z.length;bt++)if(bt>=L.length){L.push(Tt),zt=bt;break}else if(L[bt]===null){L[bt]=Tt,zt=bt;break}if(zt===-1)break}const Ct=z[zt];Ct&&Ct.connect(Tt)}}const Z=new at,xt=new at;function St(nt,ct,Tt){Z.setFromMatrixPosition(ct.matrixWorld),xt.setFromMatrixPosition(Tt.matrixWorld);const zt=Z.distanceTo(xt),Ct=ct.projectionMatrix.elements,bt=Tt.projectionMatrix.elements,jt=Ct[14]/(Ct[10]-1),V=Ct[14]/(Ct[10]+1),Xe=(Ct[9]+1)/Ct[5],le=(Ct[9]-1)/Ct[5],$t=(Ct[8]-1)/Ct[0],Pt=(bt[8]+1)/bt[0],re=jt*$t,Gt=jt*Pt,ce=zt/(-$t+Pt),je=ce*-$t;if(ct.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(je),nt.translateZ(ce),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ct[10]===-1)nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const Je=jt+ce,P=V+ce,R=re-je,ot=Gt+(zt-je),vt=Xe*V/P*Je,Mt=le*V/P*Je;nt.projectionMatrix.makePerspective(R,ot,vt,Mt,Je,P),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Nt(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(l===null)return;let ct=nt.near,Tt=nt.far;M.texture!==null&&(M.depthNear>0&&(ct=M.depthNear),M.depthFar>0&&(Tt=M.depthFar)),Q.near=w.near=C.near=ct,Q.far=w.far=C.far=Tt,(st!==Q.near||ft!==Q.far)&&(l.updateRenderState({depthNear:Q.near,depthFar:Q.far}),st=Q.near,ft=Q.far),Q.layers.mask=nt.layers.mask|6,C.layers.mask=Q.layers.mask&3,w.layers.mask=Q.layers.mask&5;const zt=nt.parent,Ct=Q.cameras;Nt(Q,zt);for(let bt=0;bt<Ct.length;bt++)Nt(Ct[bt],zt);Ct.length===2?St(Q,C,w):Q.projectionMatrix.copy(C.projectionMatrix),ae(nt,Q,zt)};function ae(nt,ct,Tt){Tt===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(Tt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Yl*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(_===null&&y===null))return v},this.setFoveation=function(nt){v=nt,_!==null&&(_.fixedFoveation=nt),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=nt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Q)},this.getCameraTexture=function(nt){return S[nt]};let Se=null;function G(nt,ct){if(g=ct.getViewerPose(p||h),E=ct,g!==null){const Tt=g.views;y!==null&&(e.setRenderTargetFramebuffer(T,y.framebuffer),e.setRenderTarget(T));let zt=!1;Tt.length!==Q.cameras.length&&(Q.cameras.length=0,zt=!0);for(let V=0;V<Tt.length;V++){const Xe=Tt[V];let le=null;if(y!==null)le=y.getViewport(Xe);else{const Pt=m.getViewSubImage(_,Xe);le=Pt.viewport,V===0&&(e.setRenderTargetTextures(T,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(T))}let $t=I[V];$t===void 0&&($t=new yi,$t.layers.enable(V),$t.viewport=new Qe,I[V]=$t),$t.matrix.fromArray(Xe.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Xe.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(le.x,le.y,le.width,le.height),V===0&&(Q.matrix.copy($t.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),zt===!0&&Q.cameras.push($t)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){m=s.getBinding();const V=m.getDepthInformation(Tt[0]);V&&V.isValid&&V.texture&&M.init(V,l.renderState)}if(Ct&&Ct.includes("camera-access")&&A){e.state.unbindTexture(),m=s.getBinding();for(let V=0;V<Tt.length;V++){const Xe=Tt[V].camera;if(Xe){let le=S[Xe];le||(le=new Hy,S[Xe]=le);const $t=m.getCameraImage(Xe);le.sourceTexture=$t}}}}for(let Tt=0;Tt<z.length;Tt++){const zt=L[Tt],Ct=z[Tt];zt!==null&&Ct!==void 0&&Ct.update(zt,ct,p||h)}Se&&Se(nt,ct),ct.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ct}),E=null}const dt=new Vy;dt.setAnimationLoop(G),this.setAnimationLoop=function(nt){Se=nt},this.dispose=function(){}}}const or=new qa,HR=new Sn;function VR(o,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,Oy(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,U,N,T){S.isMeshBasicMaterial||S.isMeshLambertMaterial?c(M,S):S.isMeshToonMaterial?(c(M,S),m(M,S)):S.isMeshPhongMaterial?(c(M,S),g(M,S)):S.isMeshStandardMaterial?(c(M,S),_(M,S),S.isMeshPhysicalMaterial&&y(M,S,T)):S.isMeshMatcapMaterial?(c(M,S),E(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),A(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?v(M,S,U,N):S.isSpriteMaterial?p(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===li&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===li&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const U=e.get(S),N=U.envMap,T=U.envMapRotation;N&&(M.envMap.value=N,or.copy(T),or.x*=-1,or.y*=-1,or.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),M.envMapRotation.value.setFromMatrix4(HR.makeRotationFromEuler(or)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function v(M,S,U,N){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*U,M.scale.value=N*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function p(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function m(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function _(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,U){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===li&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function A(M,S){const U=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function GR(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function v(U,N){const T=N.program;s.uniformBlockBinding(U,T)}function p(U,N){let T=l[U.id];T===void 0&&(E(U),T=g(U),l[U.id]=T,U.addEventListener("dispose",M));const z=N.program;s.updateUBOMapping(U,z);const L=e.render.frame;c[U.id]!==L&&(_(U),c[U.id]=L)}function g(U){const N=m();U.__bindingPointIndex=N;const T=o.createBuffer(),z=U.__size,L=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,T),o.bufferData(o.UNIFORM_BUFFER,z,L),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,T),T}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(U){const N=l[U.id],T=U.uniforms,z=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let L=0,O=T.length;L<O;L++){const F=Array.isArray(T[L])?T[L]:[T[L]];for(let C=0,w=F.length;C<w;C++){const I=F[C];if(y(I,L,C,z)===!0){const Q=I.__offset,st=Array.isArray(I.value)?I.value:[I.value];let ft=0;for(let Y=0;Y<st.length;Y++){const W=st[Y],rt=A(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,Q+ft,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,ft),ft+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Q,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(U,N,T,z){const L=U.value,O=N+"_"+T;if(z[O]===void 0)return typeof L=="number"||typeof L=="boolean"?z[O]=L:z[O]=L.clone(),!0;{const F=z[O];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return z[O]=L,!0}else if(F.equals(L)===!1)return F.copy(L),!0}return!1}function E(U){const N=U.uniforms;let T=0;const z=16;for(let O=0,F=N.length;O<F;O++){const C=Array.isArray(N[O])?N[O]:[N[O]];for(let w=0,I=C.length;w<I;w++){const Q=C[w],st=Array.isArray(Q.value)?Q.value:[Q.value];for(let ft=0,Y=st.length;ft<Y;ft++){const W=st[ft],rt=A(W),Z=T%z,xt=Z%rt.boundary,St=Z+xt;T+=xt,St!==0&&z-St<rt.storage&&(T+=z-St),Q.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=T,T+=rt.storage}}}const L=T%z;return L>0&&(T+=z-L),U.__size=T,U.__cache={},this}function A(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function M(U){const N=U.target;N.removeEventListener("dispose",M);const T=h.indexOf(N.__bindingPointIndex);h.splice(T,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function S(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},c={}}return{bind:v,update:p,dispose:S}}class XR{constructor(e={}){const{canvas:i=bT(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=h;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,S=null;const U=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let z=!1;this._outputColorSpace=Fn;let L=0,O=0,F=null,C=-1,w=null;const I=new Qe,Q=new Qe;let st=null;const ft=new he(0);let Y=0,W=i.width,rt=i.height,Z=1,xt=null,St=null;const Nt=new Qe(0,0,W,rt),ae=new Qe(0,0,W,rt);let Se=!1;const G=new Iy;let dt=!1,nt=!1;const ct=new Sn,Tt=new at,zt=new Qe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function jt(){return F===null?Z:1}let V=s;function Xe(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:v,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${vm}`),i.addEventListener("webglcontextlost",Lt,!1),i.addEventListener("webglcontextrestored",kt,!1),i.addEventListener("webglcontextcreationerror",Et,!1),V===null){const $="webgl2";if(V=Xe($,D),V===null)throw Xe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let le,$t,Pt,re,Gt,ce,je,Je,P,R,ot,vt,Mt,pt,qt,Dt,Kt,Jt,wt,It,se,Qt,Bt,de;function q(){le=new $2(V),le.init(),Qt=new zR(V,le),$t=new W2(V,le,e,Qt),Pt=new LR(V,le),$t.reversedDepthBuffer&&_&&Pt.buffers.depth.setReversed(!0),re=new nw(V),Gt=new yR,ce=new OR(V,le,Pt,Gt,$t,Qt,re),je=new j2(T),Je=new J2(T),P=new lb(V),Bt=new k2(V,P),R=new tw(V,P,re,Bt),ot=new aw(V,R,P,re),wt=new iw(V,$t,ce),Dt=new Y2(Gt),vt=new xR(T,je,Je,le,$t,Bt,Dt),Mt=new VR(T,Gt),pt=new MR,qt=new RR(le),Jt=new X2(T,je,Je,Pt,ot,y,v),Kt=new NR(T,ot,$t),de=new GR(V,re,$t,Pt),It=new q2(V,le,re),se=new ew(V,le,re),re.programs=vt.programs,T.capabilities=$t,T.extensions=le,T.properties=Gt,T.renderLists=pt,T.shadowMap=Kt,T.state=Pt,T.info=re}q();const Rt=new FR(T,V);this.xr=Rt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const D=le.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=le.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(D){D!==void 0&&(Z=D,this.setSize(W,rt,!1))},this.getSize=function(D){return D.set(W,rt)},this.setSize=function(D,$,ut=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=D,rt=$,i.width=Math.floor(D*Z),i.height=Math.floor($*Z),ut===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(W*Z,rt*Z).floor()},this.setDrawingBufferSize=function(D,$,ut){W=D,rt=$,Z=ut,i.width=Math.floor(D*ut),i.height=Math.floor($*ut),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(I)},this.getViewport=function(D){return D.copy(Nt)},this.setViewport=function(D,$,ut,ht){D.isVector4?Nt.set(D.x,D.y,D.z,D.w):Nt.set(D,$,ut,ht),Pt.viewport(I.copy(Nt).multiplyScalar(Z).round())},this.getScissor=function(D){return D.copy(ae)},this.setScissor=function(D,$,ut,ht){D.isVector4?ae.set(D.x,D.y,D.z,D.w):ae.set(D,$,ut,ht),Pt.scissor(Q.copy(ae).multiplyScalar(Z).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(D){Pt.setScissorTest(Se=D)},this.setOpaqueSort=function(D){xt=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,ut=!0){let ht=0;if(D){let tt=!1;if(F!==null){const At=F.texture.format;tt=At===Mm||At===Sm||At===ym}if(tt){const At=F.texture.type,Ft=At===da||At===gr||At===Xl||At===kl||At===_m||At===xm,Vt=Jt.getClearColor(),Ut=Jt.getClearAlpha(),Wt=Vt.r,ie=Vt.g,ee=Vt.b;Ft?(E[0]=Wt,E[1]=ie,E[2]=ee,E[3]=Ut,V.clearBufferuiv(V.COLOR,0,E)):(A[0]=Wt,A[1]=ie,A[2]=ee,A[3]=Ut,V.clearBufferiv(V.COLOR,0,A))}else ht|=V.COLOR_BUFFER_BIT}$&&(ht|=V.DEPTH_BUFFER_BIT),ut&&(ht|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Lt,!1),i.removeEventListener("webglcontextrestored",kt,!1),i.removeEventListener("webglcontextcreationerror",Et,!1),Jt.dispose(),pt.dispose(),qt.dispose(),Gt.dispose(),je.dispose(),Je.dispose(),ot.dispose(),Bt.dispose(),de.dispose(),vt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Mn),Rt.removeEventListener("sessionend",Vn),ma.stop()};function Lt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const D=re.autoReset,$=Kt.enabled,ut=Kt.autoUpdate,ht=Kt.needsUpdate,tt=Kt.type;q(),re.autoReset=D,Kt.enabled=$,Kt.autoUpdate=ut,Kt.needsUpdate=ht,Kt.type=tt}function Et(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function yt(D){const $=D.target;$.removeEventListener("dispose",yt),Zt($)}function Zt(D){fe(D),Gt.remove(D)}function fe(D){const $=Gt.get(D).programs;$!==void 0&&($.forEach(function(ut){vt.releaseProgram(ut)}),D.isShaderMaterial&&vt.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ut,ht,tt,At){$===null&&($=Ct);const Ft=tt.isMesh&&tt.matrixWorld.determinant()<0,Vt=tc(D,$,ut,ht,tt);Pt.setMaterial(ht,Ft);let Ut=ut.index,Wt=1;if(ht.wireframe===!0){if(Ut=R.getWireframeAttribute(ut),Ut===void 0)return;Wt=2}const ie=ut.drawRange,ee=ut.attributes.position;let Me=ie.start*Wt,Be=(ie.start+ie.count)*Wt;At!==null&&(Me=Math.max(Me,At.start*Wt),Be=Math.min(Be,(At.start+At.count)*Wt)),Ut!==null?(Me=Math.max(Me,0),Be=Math.min(Be,Ut.count)):ee!=null&&(Me=Math.max(Me,0),Be=Math.min(Be,ee.count));const an=Be-Me;if(an<0||an===1/0)return;Bt.setup(tt,ht,Vt,ut,Ut);let ze,Ne=It;if(Ut!==null&&(ze=P.get(Ut),Ne=se,Ne.setIndex(ze)),tt.isMesh)ht.wireframe===!0?(Pt.setLineWidth(ht.wireframeLinewidth*jt()),Ne.setMode(V.LINES)):Ne.setMode(V.TRIANGLES);else if(tt.isLine){let ne=ht.linewidth;ne===void 0&&(ne=1),Pt.setLineWidth(ne*jt()),tt.isLineSegments?Ne.setMode(V.LINES):tt.isLineLoop?Ne.setMode(V.LINE_LOOP):Ne.setMode(V.LINE_STRIP)}else tt.isPoints?Ne.setMode(V.POINTS):tt.isSprite&&Ne.setMode(V.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)jl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Ne.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ne=tt._multiDrawStarts,Pe=tt._multiDrawCounts,xe=tt._multiDrawCount,En=Ut?P.get(Ut).bytesPerElement:1,ci=Gt.get(ht).currentProgram.getUniforms();for(let Ue=0;Ue<xe;Ue++)ci.setValue(V,"_gl_DrawID",Ue),Ne.render(ne[Ue]/En,Pe[Ue])}else if(tt.isInstancedMesh)Ne.renderInstances(Me,an,tt.count);else if(ut.isInstancedBufferGeometry){const ne=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Pe=Math.min(ut.instanceCount,ne);Ne.renderInstances(Me,an,Pe)}else Ne.render(Me,an)};function ke(D,$,ut){D.transparent===!0&&D.side===Si&&D.forceSinglePass===!1?(D.side=li,D.needsUpdate=!0,Ti(D,$,ut),D.side=Ds,D.needsUpdate=!0,Ti(D,$,ut),D.side=Si):Ti(D,$,ut)}this.compile=function(D,$,ut=null){ut===null&&(ut=D),S=qt.get(ut),S.init($),N.push(S),ut.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),D!==ut&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights();const ht=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const At=tt.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){const Vt=At[Ft];ke(Vt,ut,tt),ht.add(Vt)}else ke(At,ut,tt),ht.add(At)}),S=N.pop(),ht},this.compileAsync=function(D,$,ut=null){const ht=this.compile(D,$,ut);return new Promise(tt=>{function At(){if(ht.forEach(function(Ft){Gt.get(Ft).currentProgram.isReady()&&ht.delete(Ft)}),ht.size===0){tt(D);return}setTimeout(At,10)}le.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let be=null;function on(D){be&&be(D)}function Mn(){ma.stop()}function Vn(){ma.start()}const ma=new Vy;ma.setAnimationLoop(on),typeof self<"u"&&ma.setContext(self),this.setAnimationLoop=function(D){be=D,Rt.setAnimationLoop(D),D===null?ma.stop():ma.start()},Rt.addEventListener("sessionstart",Mn),Rt.addEventListener("sessionend",Vn),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera($),$=Rt.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,$,F),S=qt.get(D,N.length),S.init($),N.push(S),ct.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G.setFromProjectionMatrix(ct,fa,$.reversedDepth),nt=this.localClippingEnabled,dt=Dt.init(this.clippingPlanes,nt),M=pt.get(D,U.length),M.init(),U.push(M),Rt.enabled===!0&&Rt.isPresenting===!0){const At=T.xr.getDepthSensingMesh();At!==null&&Bo(At,$,-1/0,T.sortObjects)}Bo(D,$,0,T.sortObjects),M.finish(),T.sortObjects===!0&&M.sort(xt,St),bt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,bt&&Jt.addToRenderList(M,D),this.info.render.frame++,dt===!0&&Dt.beginShadows();const ut=S.state.shadowsArray;Kt.render(ut,D,$),dt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(S.setupLights(),$.isArrayCamera){const At=$.cameras;if(tt.length>0)for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Ut=At[Ft];Us(ht,tt,D,Ut)}bt&&Jt.render(D);for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Ut=At[Ft];$l(M,D,Ut,Ut.viewport)}}else tt.length>0&&Us(ht,tt,D,$),bt&&Jt.render(D),$l(M,D,$);F!==null&&O===0&&(ce.updateMultisampleRenderTarget(F),ce.updateRenderTargetMipmap(F)),D.isScene===!0&&D.onAfterRender(T,D,$),Bt.resetDefaultState(),C=-1,w=null,N.pop(),N.length>0?(S=N[N.length-1],dt===!0&&Dt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function Bo(D,$,ut,ht){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ut=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||G.intersectsSprite(D)){ht&&zt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ct);const Ft=ot.update(D),Vt=D.material;Vt.visible&&M.push(D,Ft,Vt,ut,zt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||G.intersectsObject(D))){const Ft=ot.update(D),Vt=D.material;if(ht&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),zt.copy(D.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),zt.copy(Ft.boundingSphere.center)),zt.applyMatrix4(D.matrixWorld).applyMatrix4(ct)),Array.isArray(Vt)){const Ut=Ft.groups;for(let Wt=0,ie=Ut.length;Wt<ie;Wt++){const ee=Ut[Wt],Me=Vt[ee.materialIndex];Me&&Me.visible&&M.push(D,Ft,Me,ut,zt.z,ee)}}else Vt.visible&&M.push(D,Ft,Vt,ut,zt.z,null)}}const At=D.children;for(let Ft=0,Vt=At.length;Ft<Vt;Ft++)Bo(At[Ft],$,ut,ht)}function $l(D,$,ut,ht){const tt=D.opaque,At=D.transmissive,Ft=D.transparent;S.setupLightsView(ut),dt===!0&&Dt.setGlobalState(T.clippingPlanes,ut),ht&&Pt.viewport(I.copy(ht)),tt.length>0&&va(tt,$,ut),At.length>0&&va(At,$,ut),Ft.length>0&&va(Ft,$,ut),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Us(D,$,ut,ht){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ht.id]===void 0&&(S.state.transmissionRenderTarget[ht.id]=new _r(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Zl:da,minFilter:ua,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const At=S.state.transmissionRenderTarget[ht.id],Ft=ht.viewport||I;At.setSize(Ft.z*T.transmissionResolutionScale,Ft.w*T.transmissionResolutionScale);const Vt=T.getRenderTarget(),Ut=T.getActiveCubeFace(),Wt=T.getActiveMipmapLevel();T.setRenderTarget(At),T.getClearColor(ft),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),bt&&Jt.render(ut);const ie=T.toneMapping;T.toneMapping=Xa;const ee=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),S.setupLightsView(ht),dt===!0&&Dt.setGlobalState(T.clippingPlanes,ht),va(D,ut,ht),ce.updateMultisampleRenderTarget(At),ce.updateRenderTargetMipmap(At),le.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Be=0,an=$.length;Be<an;Be++){const ze=$[Be],Ne=ze.object,ne=ze.geometry,Pe=ze.material,xe=ze.group;if(Pe.side===Si&&Ne.layers.test(ht.layers)){const En=Pe.side;Pe.side=li,Pe.needsUpdate=!0,Ls(Ne,ut,ht,ne,Pe,xe),Pe.side=En,Pe.needsUpdate=!0,Me=!0}}Me===!0&&(ce.updateMultisampleRenderTarget(At),ce.updateRenderTargetMipmap(At))}T.setRenderTarget(Vt,Ut,Wt),T.setClearColor(ft,Y),ee!==void 0&&(ht.viewport=ee),T.toneMapping=ie}function va(D,$,ut){const ht=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,At=D.length;tt<At;tt++){const Ft=D[tt],Vt=Ft.object,Ut=Ft.geometry,Wt=Ft.group;let ie=Ft.material;ie.allowOverride===!0&&ht!==null&&(ie=ht),Vt.layers.test(ut.layers)&&Ls(Vt,$,ut,Ut,ie,Wt)}}function Ls(D,$,ut,ht,tt,At){D.onBeforeRender(T,$,ut,ht,tt,At),D.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(T,$,ut,ht,D,At),tt.transparent===!0&&tt.side===Si&&tt.forceSinglePass===!1?(tt.side=li,tt.needsUpdate=!0,T.renderBufferDirect(ut,$,ht,tt,D,At),tt.side=Ds,tt.needsUpdate=!0,T.renderBufferDirect(ut,$,ht,tt,D,At),tt.side=Si):T.renderBufferDirect(ut,$,ht,tt,D,At),D.onAfterRender(T,$,ut,ht,tt,At)}function Ti(D,$,ut){$.isScene!==!0&&($=Ct);const ht=Gt.get(D),tt=S.state.lights,At=S.state.shadowsArray,Ft=tt.state.version,Vt=vt.getParameters(D,tt.state,At,$,ut),Ut=vt.getProgramCacheKey(Vt);let Wt=ht.programs;ht.environment=D.isMeshStandardMaterial?$.environment:null,ht.fog=$.fog,ht.envMap=(D.isMeshStandardMaterial?Je:je).get(D.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Wt===void 0&&(D.addEventListener("dispose",yt),Wt=new Map,ht.programs=Wt);let ie=Wt.get(Ut);if(ie!==void 0){if(ht.currentProgram===ie&&ht.lightsStateVersion===Ft)return Wa(D,Vt),ie}else Vt.uniforms=vt.getUniforms(D),D.onBeforeCompile(Vt,T),ie=vt.acquireProgram(Vt,Ut),Wt.set(Ut,ie),ht.uniforms=Vt.uniforms;const ee=ht.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ee.clippingPlanes=Dt.uniform),Wa(D,Vt),ht.needsLights=ec(D),ht.lightsStateVersion=Ft,ht.needsLights&&(ee.ambientLightColor.value=tt.state.ambient,ee.lightProbe.value=tt.state.probe,ee.directionalLights.value=tt.state.directional,ee.directionalLightShadows.value=tt.state.directionalShadow,ee.spotLights.value=tt.state.spot,ee.spotLightShadows.value=tt.state.spotShadow,ee.rectAreaLights.value=tt.state.rectArea,ee.ltc_1.value=tt.state.rectAreaLTC1,ee.ltc_2.value=tt.state.rectAreaLTC2,ee.pointLights.value=tt.state.point,ee.pointLightShadows.value=tt.state.pointShadow,ee.hemisphereLights.value=tt.state.hemi,ee.directionalShadowMap.value=tt.state.directionalShadowMap,ee.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ee.spotShadowMap.value=tt.state.spotShadowMap,ee.spotLightMatrix.value=tt.state.spotLightMatrix,ee.spotLightMap.value=tt.state.spotLightMap,ee.pointShadowMap.value=tt.state.pointShadowMap,ee.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=ie,ht.uniformsList=null,ie}function Os(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=Ku.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Wa(D,$){const ut=Gt.get(D);ut.outputColorSpace=$.outputColorSpace,ut.batching=$.batching,ut.batchingColor=$.batchingColor,ut.instancing=$.instancing,ut.instancingColor=$.instancingColor,ut.instancingMorph=$.instancingMorph,ut.skinning=$.skinning,ut.morphTargets=$.morphTargets,ut.morphNormals=$.morphNormals,ut.morphColors=$.morphColors,ut.morphTargetsCount=$.morphTargetsCount,ut.numClippingPlanes=$.numClippingPlanes,ut.numIntersection=$.numClipIntersection,ut.vertexAlphas=$.vertexAlphas,ut.vertexTangents=$.vertexTangents,ut.toneMapping=$.toneMapping}function tc(D,$,ut,ht,tt){$.isScene!==!0&&($=Ct),ce.resetTextureUnits();const At=$.fog,Ft=ht.isMeshStandardMaterial?$.environment:null,Vt=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Lo,Ut=(ht.isMeshStandardMaterial?Je:je).get(ht.envMap||Ft),Wt=ht.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ie=!!ut.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ee=!!ut.morphAttributes.position,Me=!!ut.morphAttributes.normal,Be=!!ut.morphAttributes.color;let an=Xa;ht.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(an=T.toneMapping);const ze=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ne=ze!==void 0?ze.length:0,ne=Gt.get(ht),Pe=S.state.lights;if(dt===!0&&(nt===!0||D!==w)){const cn=D===w&&ht.id===C;Dt.setState(ht,D,cn)}let xe=!1;ht.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Pe.state.version||ne.outputColorSpace!==Vt||tt.isBatchedMesh&&ne.batching===!1||!tt.isBatchedMesh&&ne.batching===!0||tt.isBatchedMesh&&ne.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ne.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ne.instancing===!1||!tt.isInstancedMesh&&ne.instancing===!0||tt.isSkinnedMesh&&ne.skinning===!1||!tt.isSkinnedMesh&&ne.skinning===!0||tt.isInstancedMesh&&ne.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ne.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ne.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ne.instancingMorph===!1&&tt.morphTexture!==null||ne.envMap!==Ut||ht.fog===!0&&ne.fog!==At||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Dt.numPlanes||ne.numIntersection!==Dt.numIntersection)||ne.vertexAlphas!==Wt||ne.vertexTangents!==ie||ne.morphTargets!==ee||ne.morphNormals!==Me||ne.morphColors!==Be||ne.toneMapping!==an||ne.morphTargetsCount!==Ne)&&(xe=!0):(xe=!0,ne.__version=ht.version);let En=ne.currentProgram;xe===!0&&(En=Ti(ht,$,tt));let ci=!1,Ue=!1,Ya=!1;const $e=En.getUniforms(),jn=ne.uniforms;if(Pt.useProgram(En.program)&&(ci=!0,Ue=!0,Ya=!0),ht.id!==C&&(C=ht.id,Ue=!0),ci||w!==D){Pt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),$e.setValue(V,"projectionMatrix",D.projectionMatrix),$e.setValue(V,"viewMatrix",D.matrixWorldInverse);const Gn=$e.map.cameraPosition;Gn!==void 0&&Gn.setValue(V,Tt.setFromMatrixPosition(D.matrixWorld)),$t.logarithmicDepthBuffer&&$e.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&$e.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,Ue=!0,Ya=!0)}if(tt.isSkinnedMesh){$e.setOptional(V,tt,"bindMatrix"),$e.setOptional(V,tt,"bindMatrixInverse");const cn=tt.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),$e.setValue(V,"boneTexture",cn.boneTexture,ce))}tt.isBatchedMesh&&($e.setOptional(V,tt,"batchingTexture"),$e.setValue(V,"batchingTexture",tt._matricesTexture,ce),$e.setOptional(V,tt,"batchingIdTexture"),$e.setValue(V,"batchingIdTexture",tt._indirectTexture,ce),$e.setOptional(V,tt,"batchingColorTexture"),tt._colorsTexture!==null&&$e.setValue(V,"batchingColorTexture",tt._colorsTexture,ce));const mn=ut.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&wt.update(tt,ut,En),(Ue||ne.receiveShadow!==tt.receiveShadow)&&(ne.receiveShadow=tt.receiveShadow,$e.setValue(V,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(jn.envMap.value=Ut,jn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&$.environment!==null&&(jn.envMapIntensity.value=$.environmentIntensity),Ue&&($e.setValue(V,"toneMappingExposure",T.toneMappingExposure),ne.needsLights&&ff(jn,Ya),At&&ht.fog===!0&&Mt.refreshFogUniforms(jn,At),Mt.refreshMaterialUniforms(jn,ht,Z,rt,S.state.transmissionRenderTarget[D.id]),Ku.upload(V,Os(ne),jn,ce)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Ku.upload(V,Os(ne),jn,ce),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&$e.setValue(V,"center",tt.center),$e.setValue(V,"modelViewMatrix",tt.modelViewMatrix),$e.setValue(V,"normalMatrix",tt.normalMatrix),$e.setValue(V,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const cn=ht.uniformsGroups;for(let Gn=0,xr=cn.length;Gn<xr;Gn++){const Ki=cn[Gn];de.update(Ki,En),de.bind(Ki,En)}}return En}function ff(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function ec(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(D,$,ut){const ht=Gt.get(D);ht.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Gt.get(D.texture).__webglTexture=$,Gt.get(D.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ut,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){const ut=Gt.get(D);ut.__webglFramebuffer=$,ut.__useDefaultFramebuffer=$===void 0};const Fo=V.createFramebuffer();this.setRenderTarget=function(D,$=0,ut=0){F=D,L=$,O=ut;let ht=!0,tt=null,At=!1,Ft=!1;if(D){const Ut=Gt.get(D);if(Ut.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(V.FRAMEBUFFER,null),ht=!1;else if(Ut.__webglFramebuffer===void 0)ce.setupRenderTarget(D);else if(Ut.__hasExternalTextures)ce.rebindTextures(D,Gt.get(D.texture).__webglTexture,Gt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ee=D.depthTexture;if(Ut.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(D.width!==ee.image.width||D.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(D)}}const Wt=D.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ft=!0);const ie=Gt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ie[$])?tt=ie[$][ut]:tt=ie[$],At=!0):D.samples>0&&ce.useMultisampledRTT(D)===!1?tt=Gt.get(D).__webglMultisampledFramebuffer:Array.isArray(ie)?tt=ie[ut]:tt=ie,I.copy(D.viewport),Q.copy(D.scissor),st=D.scissorTest}else I.copy(Nt).multiplyScalar(Z).floor(),Q.copy(ae).multiplyScalar(Z).floor(),st=Se;if(ut!==0&&(tt=Fo),Pt.bindFramebuffer(V.FRAMEBUFFER,tt)&&ht&&Pt.drawBuffers(D,tt),Pt.viewport(I),Pt.scissor(Q),Pt.setScissorTest(st),At){const Ut=Gt.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ut)}else if(Ft){const Ut=$;for(let Wt=0;Wt<D.textures.length;Wt++){const ie=Gt.get(D.textures[Wt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Wt,ie.__webglTexture,ut,Ut)}}else if(D!==null&&ut!==0){const Ut=Gt.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,ut)}C=-1},this.readRenderTargetPixels=function(D,$,ut,ht,tt,At,Ft,Vt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ut=Ut[Ft]),Ut){Pt.bindFramebuffer(V.FRAMEBUFFER,Ut);try{const Wt=D.textures[Vt],ie=Wt.format,ee=Wt.type;if(!$t.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ht&&ut>=0&&ut<=D.height-tt&&(D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Vt),V.readPixels($,ut,ht,tt,Qt.convert(ie),Qt.convert(ee),At))}finally{const Wt=F!==null?Gt.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(V.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(D,$,ut,ht,tt,At,Ft,Vt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ut=Ut[Ft]),Ut)if($>=0&&$<=D.width-ht&&ut>=0&&ut<=D.height-tt){Pt.bindFramebuffer(V.FRAMEBUFFER,Ut);const Wt=D.textures[Vt],ie=Wt.format,ee=Wt.type;if(!$t.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Me),V.bufferData(V.PIXEL_PACK_BUFFER,At.byteLength,V.STREAM_READ),D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Vt),V.readPixels($,ut,ht,tt,Qt.convert(ie),Qt.convert(ee),0);const Be=F!==null?Gt.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(V.FRAMEBUFFER,Be);const an=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await AT(V,an,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Me),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,At),V.deleteBuffer(Me),V.deleteSync(an),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,ut=0){const ht=Math.pow(2,-ut),tt=Math.floor(D.image.width*ht),At=Math.floor(D.image.height*ht),Ft=$!==null?$.x:0,Vt=$!==null?$.y:0;ce.setTexture2D(D,0),V.copyTexSubImage2D(V.TEXTURE_2D,ut,0,0,Ft,Vt,tt,At),Pt.unbindTexture()};const zs=V.createFramebuffer(),hf=V.createFramebuffer();this.copyTextureToTexture=function(D,$,ut=null,ht=null,tt=0,At=null){At===null&&(tt!==0?(jl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=tt,tt=0):At=0);let Ft,Vt,Ut,Wt,ie,ee,Me,Be,an;const ze=D.isCompressedTexture?D.mipmaps[At]:D.image;if(ut!==null)Ft=ut.max.x-ut.min.x,Vt=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,Wt=ut.min.x,ie=ut.min.y,ee=ut.isBox3?ut.min.z:0;else{const mn=Math.pow(2,-tt);Ft=Math.floor(ze.width*mn),Vt=Math.floor(ze.height*mn),D.isDataArrayTexture?Ut=ze.depth:D.isData3DTexture?Ut=Math.floor(ze.depth*mn):Ut=1,Wt=0,ie=0,ee=0}ht!==null?(Me=ht.x,Be=ht.y,an=ht.z):(Me=0,Be=0,an=0);const Ne=Qt.convert($.format),ne=Qt.convert($.type);let Pe;$.isData3DTexture?(ce.setTexture3D($,0),Pe=V.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ce.setTexture2DArray($,0),Pe=V.TEXTURE_2D_ARRAY):(ce.setTexture2D($,0),Pe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment);const xe=V.getParameter(V.UNPACK_ROW_LENGTH),En=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ci=V.getParameter(V.UNPACK_SKIP_PIXELS),Ue=V.getParameter(V.UNPACK_SKIP_ROWS),Ya=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,ze.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ze.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Wt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ee);const $e=D.isDataArrayTexture||D.isData3DTexture,jn=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){const mn=Gt.get(D),cn=Gt.get($),Gn=Gt.get(mn.__renderTarget),xr=Gt.get(cn.__renderTarget);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,xr.__webglFramebuffer);for(let Ki=0;Ki<Ut;Ki++)$e&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.get(D).__webglTexture,tt,ee+Ki),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.get($).__webglTexture,At,an+Ki)),V.blitFramebuffer(Wt,ie,Ft,Vt,Me,Be,Ft,Vt,V.DEPTH_BUFFER_BIT,V.NEAREST);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||Gt.has(D)){const mn=Gt.get(D),cn=Gt.get($);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,zs),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,hf);for(let Gn=0;Gn<Ut;Gn++)$e?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mn.__webglTexture,tt,ee+Gn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mn.__webglTexture,tt),jn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,cn.__webglTexture,At,an+Gn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,cn.__webglTexture,At),tt!==0?V.blitFramebuffer(Wt,ie,Ft,Vt,Me,Be,Ft,Vt,V.COLOR_BUFFER_BIT,V.NEAREST):jn?V.copyTexSubImage3D(Pe,At,Me,Be,an+Gn,Wt,ie,Ft,Vt):V.copyTexSubImage2D(Pe,At,Me,Be,Wt,ie,Ft,Vt);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else jn?D.isDataTexture||D.isData3DTexture?V.texSubImage3D(Pe,At,Me,Be,an,Ft,Vt,Ut,Ne,ne,ze.data):$.isCompressedArrayTexture?V.compressedTexSubImage3D(Pe,At,Me,Be,an,Ft,Vt,Ut,Ne,ze.data):V.texSubImage3D(Pe,At,Me,Be,an,Ft,Vt,Ut,Ne,ne,ze):D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,At,Me,Be,Ft,Vt,Ne,ne,ze.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,At,Me,Be,ze.width,ze.height,Ne,ze.data):V.texSubImage2D(V.TEXTURE_2D,At,Me,Be,Ft,Vt,Ne,ne,ze);V.pixelStorei(V.UNPACK_ROW_LENGTH,xe),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,En),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ci),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ue),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ya),At===0&&$.generateMipmaps&&V.generateMipmap(Pe),Pt.unbindTexture()},this.initRenderTarget=function(D){Gt.get(D).__webglFramebuffer===void 0&&ce.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ce.setTextureCube(D,0):D.isData3DTexture?ce.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ce.setTexture2DArray(D,0):ce.setTexture2D(D,0),Pt.unbindTexture()},this.resetState=function(){L=0,O=0,F=null,Pt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const lr=12;let fm=72,Wy=84;const Yy="./media/";function kR(o){return new Promise((e,i)=>{const s=new Image;s.decoding="async",s.onload=()=>e(s),s.onerror=()=>i(new Error(`failed to load ${o}`)),s.src=o})}async function qR(){const o=await fetch(`${Yy}manifest.json`);if(!o.ok)throw new Error("media/manifest.json missing");return await o.json()}async function WR(o,e){const i=await qR();let s=0,l=0;const c=()=>e(++l/Math.max(1,s)),h=L=>(s++,kR(`${Yy}${L}`).then(O=>(c(),O))),d=(L,O)=>h(L).then(F=>{const C=new Hn(F),w=O!=="depth";return C.colorSpace=w?Fn:Ha,C.anisotropy=w?Math.min(8,o):1,C.generateMipmaps=w,C.minFilter=w?ua:zi,C.wrapS=C.wrapT=O==="repeat"?Ju:Va,C.needsUpdate=!0,C}),v=window.innerWidth<760,p=async L=>{const[O,F]=await Promise.all([d(v&&L.mobile?L.mobile:L.color,"color"),d(L.depth,"depth")]);return{map:O,depth:F,info:L}},g=[...i.bits,...i.flakes],[m,_,y,E,A]=await Promise.all([Promise.all(i.whole.map(p)),Promise.all(i.torn.map(L=>L?Promise.all([p(L.halves[0]),p(L.halves[1])]):Promise.resolve(null))),Promise.all(i.top.map(p)),Promise.all(i.cream.map(L=>d(v&&L.mobile?L.mobile:L.file,"repeat"))),Promise.all(g.map(L=>h(L.file)))]),M=v?128:256;fm=lr*i.bits.length,Wy=fm+lr;const S=lr*g.length,U=new Uint8Array(M*M*4*S),N=document.createElement("canvas");N.width=M,N.height=M*lr;const T=N.getContext("2d",{willReadFrequently:!0});A.forEach((L,O)=>{T.clearRect(0,0,N.width,N.height),T.drawImage(L,0,0,M,M*lr),U.set(T.getImageData(0,0,M,M*lr).data,O*M*M*4*lr)});const z=new bm(U,M,M,S);return z.format=Pi,z.type=da,z.colorSpace=Fn,z.generateMipmaps=!0,z.minFilter=ua,z.magFilter=zi,z.wrapS=z.wrapT=Va,z.needsUpdate=!0,{manifest:i,whole:m,torn:_,top:y,cream:E,atlas:z,flakeImgs:A.slice(i.bits.length)}}const Dm=30,af=12,YR=Math.tan(ef.degToRad(Dm/2));function hm(o,e){const i=2*af*YR,s=o/Math.max(1,e);return{visH:i,visW:i*s,aspect:s,mobile:o<760||s<.85,w:o,h:e}}function jR(o,e){const i=(af-e)/af;return{hw:o.visW/2*i,hh:o.visH/2*i}}function jy(){const o=new yi(Dm,1,.1,100);return o.position.set(0,0,af),o}const Nm=(o,e,i=Dm)=>2*Math.tan(ef.degToRad(i/2))/(o*e);function ku(o,e){o.traverse(i=>{const s=i.material;s&&(s.stencilWrite=e!==0,s.stencilRef=1,s.stencilFuncMask=255,s.stencilWriteMask=e===1?255:0,s.stencilFunc=e===2?eT:lm,s.stencilFail=Ba,s.stencilZFail=e===1?lx:Ba,s.stencilZPass=e===1?lx:Ba)})}function ZR(o,e,i,s,l,c={}){const h=sf(o),d=Ye[s].bitSize,v=[],p=Math.round(e*.2),g=Math.round(e*.3),m=c.keepOut??.3,_=c.cx??0;for(let y=0;y<e;y++){const E=y<p?0:y<p+g?2:1;let A=0,M=0,S=0;for(let L=0;L<40;L++){if(E===0)S=3.2+h()*3,A=(y%2?-1:1)*(.6+h()*.36),M=(h()*2-1)*.9;else if(E===1){S=h()<.6?1.2+h()*1.4:-1.4-h()*1.2;const F=h()<.5?-1:1;A=_+F*(m+h()*(.9-m)),M=(h()*2-1)*.84}else S=-3-h()*3,A=(h()*2-1)*.95,M=(h()*2-1)*.9;if(!(E!==2&&Math.abs(A)>.97||E!==2&&(c.avoid??[]).some(([F,C,w,I])=>A>F&&A<w&&M>C&&M<I)))break}const{hw:U,hh:N}=jR(i,S),T=Math.floor(h()*12),z=d[T]*l*(E===0?1.3:E===2?.7:1)*(.85+h()*.3);v.push({x:A*U,y:M*N,z:S,size:z,spin:h()*Math.PI*2,spinV:(h()-.5)*.45,tx:(h()-.5)*.7,ty:(h()-.5)*.7,ph:h()*100,cell:T})}return v}function KR(o,e,i,s){if(i.x=o.x+Math.sin(e*.55+o.ph)*.08,i.y=o.y+Math.sin(e*.7+o.ph*1.3)*.11,i.z=o.z+Math.sin(e*.4+o.ph*.7)*.08,s){const l=i.x-s.x,c=i.y-s.y,h=l*l+c*c,d=Math.exp(-h/1.4)*.55,v=Math.sqrt(h)||1;i.x+=l/v*d,i.y+=c/v*d}i.size=o.size,i.spin=o.spin+e*o.spinV,i.tx=o.tx+Math.sin(e*.8+o.ph)*.25,i.ty=o.ty+Math.cos(e*.6+o.ph)*.25,i.alpha=1,i.blur=0,i.stretch=0}const Jl=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
// integer hash for lattice noise: a float hash can evaluate a corner (i + 1) a hair differently from the
// neighbouring cell's floor(p) on D3D, which tears the noise along every cell edge. Integer maths is exact.
float hi21(ivec2 c){ uvec2 q = uvec2(c)*uvec2(1597334673u, 3812015801u); uint n = (q.x ^ q.y)*1597334673u; return float(n >> 8)*(1.0/16777215.0); }
float vnoise(vec2 p){ vec2 fl = floor(p); ivec2 i = ivec2(fl); vec2 f = p - fl; vec2 u = f*f*f*(f*(f*6.0 - 15.0) + 10.0);
  return mix(mix(hi21(i), hi21(i + ivec2(1, 0)), u.x), mix(hi21(i + ivec2(0, 1)), hi21(i + ivec2(1, 1)), u.x), u.y); }
float fbm3(vec2 p){ float s = 0.5*vnoise(p); p = p*2.03 + 7.1; s += 0.25*vnoise(p); p = p*2.03 + 7.1; s += 0.125*vnoise(p); return s/0.875; }
`,Zy=`
${Jl}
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
`,QR=`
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
${Jl}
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
`,JR=`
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
${Jl}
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
`,ny=new Map;function $R(o,e){const i=`${o}x${e}`;let s=ny.get(i);return s||ny.set(i,s=new Bi(1,1,o,e)),s}const uf={blending:my,blendSrc:Qu,blendDst:Gl,blendSrcAlpha:vy,blendDstAlpha:Gl},Ky=new at(-.42,.55,.72).normalize();class dr{constructor(e,i=.32,s){k(this,"mesh");k(this,"material");k(this,"uniforms");k(this,"aspect");k(this,"height",1);k(this,"width",1);k(this,"amp",1);k(this,"ampScale");this.aspect=e.info.aspect,this.ampScale=i;const l=s??$R(this.aspect>=1?200:Math.round(200*this.aspect),this.aspect>=1?Math.round(200/this.aspect):200);this.uniforms={uMap:{value:e.map},uDepth:{value:e.depth},uSize:{value:new _e(1,1)},uAmp:{value:1},uTime:{value:0},uBlur:{value:0},uOpacity:{value:1},uLight:{value:Ky.clone()},uKey:{value:new he(1,1,1)},uRim:{value:new he(1,1,1)},uRimStr:{value:.3},uRelight:{value:1},uPx:{value:.001},uSweep:{value:-1},uDust:{value:0},uSeam:{value:new Qe(0,.5,.02,0)},uCrumb:{value:new he("#f2dfae")},uGrade:{value:0}},this.material=new Yn({uniforms:this.uniforms,vertexShader:QR,fragmentShader:JR,alphaToCoverage:!0,side:Si,...uf}),this.mesh=new hn(l,this.material),this.mesh.frustumCulled=!1}setHeight(e){this.height=e,this.width=e*this.aspect,this.amp=e*this.ampScale,this.uniforms.uSize.value.set(this.width,this.height),this.uniforms.uAmp.value=this.amp}set opacity(e){this.uniforms.uOpacity.value=e,this.mesh.visible=e>.004}seam(e,i=.5,s=.018){this.uniforms.uSeam.value.set(e,i,s,0)}}const tC=`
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
`,eC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }
`;class Qy{constructor(e){k(this,"mesh");k(this,"uniforms");this.uniforms={uMap:{value:e},uColor:{value:new he("#000")},uOpacity:{value:.25},uBlur:{value:4.5},uSpread:{value:1.18}};const i=new Yn({uniforms:this.uniforms,vertexShader:eC,fragmentShader:tC,transparent:!0,depthWrite:!1,depthTest:!0});this.mesh=new hn(new Bi(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-5}fit(e){const i=this.uniforms.uSpread.value;this.mesh.scale.set(e.width*i,e.height*i,1)}}const nC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,iC=`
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
${Zy}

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
`;class iy{constructor(e){k(this,"mesh");k(this,"uniforms");this.uniforms={uRes:{value:new _e(1,1)},uTime:{value:0},uC0:{value:new he},uC1:{value:new he},uRim:{value:new he},uDark:{value:0},uPastry:{value:new Qe(.5,.45,.2,.12)},uMouse:{value:new _e},uWord:{value:e},uWordOn:{value:0},uWordRect:{value:new Qe(0,.4,1,.2)},uWordCol:{value:new Qe(0,0,0,1)},uLetters:{value:new Array(12).fill(2)},uLetterN:{value:1},uWordIn:{value:1},uCapTop:{value:.86},uCapH:{value:.72},uMask:{value:0},uReveal:{value:0},uMotes:{value:0},uMoteCol:{value:new he("#fff")},uShadow:{value:1}};const i=new Yn({uniforms:this.uniforms,vertexShader:nC,fragmentShader:iC,depthTest:!1,depthWrite:!1,alphaToCoverage:!0,...uf});this.mesh=new hn(new Bi(2,2),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100}dress(e,i,s,l,c,h){this.uniforms.uC0.value.set(e),this.uniforms.uC1.value.set(i),this.uniforms.uRim.value.set(s),this.uniforms.uMoteCol.value.set(h),this.uniforms.uDark.value=l?1:0,this.uniforms.uMotes.value=c}setWord(e,i,s=1){this.uniforms.uWordOn.value=1,this.uniforms.uWord.value=e.tex;const l=this.uniforms.uLetters.value;for(let h=0;h<12;h++)l[h]=h<e.letters.length?e.letters[h]:2;this.uniforms.uLetterN.value=e.letters.length-1,this.uniforms.uCapTop.value=.5+e.capF/2,this.uniforms.uCapH.value=e.capF;const c=new he(i);this.uniforms.uWordCol.value.set(c.r,c.g,c.b,s)}}const Jy=(o,e)=>`800 condensed ${o}px ${e}`;function aC(o,e){const l=document.createElement("canvas");l.width=2560,l.height=720;const c=l.getContext("2d"),h=A=>{c.font=Jy(A,e);try{c.fontStretch="condensed",c.letterSpacing=`${(-.01*A).toFixed(1)}px`}catch{}};h(400);const d=c.measureText(o),v=c.measureText("H").actualBoundingBoxAscent||290,p=Math.min(400*2560*.96/d.width,400*720*.6/v);h(p);const g=c.measureText(o).width,m=c.measureText("H").actualBoundingBoxAscent||v*(p/400),_=(2560-g)/2;c.fillStyle="#fff",c.textBaseline="alphabetic",c.textAlign="left",c.fillText(o,_,720/2+m/2);const y=[0];for(let A=1;A<o.length;A++)y.push((_+c.measureText(o.slice(0,A)).width)/2560);y.push(1);const E=new By(l);return E.colorSpace=Fn,E.generateMipmaps=!0,E.minFilter=ua,E.anisotropy=4,{tex:E,letters:y,ratio:g/m,inkF:g/2560,capF:m/720,texAspect:2560/720}}const sC=`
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
`,rC=`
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
`;class Um{constructor(e,i){k(this,"mesh");k(this,"uniforms");k(this,"max");k(this,"layer");k(this,"round");k(this,"poses");k(this,"aPos");k(this,"aRot");k(this,"aMisc");k(this,"zs");k(this,"live",[]);k(this,"v",new at);this.max=i;const s=new Bi(1,1,1,1),l=new ab;l.index=s.index,l.setAttribute("position",s.getAttribute("position")),l.setAttribute("uv",s.getAttribute("uv")),this.aPos=new dp(new Float32Array(i*4),4).setUsage(Fl),this.aRot=new dp(new Float32Array(i*4),4).setUsage(Fl),this.aMisc=new dp(new Float32Array(i*4),4).setUsage(Fl),l.setAttribute("iPosSize",this.aPos),l.setAttribute("iRot",this.aRot),l.setAttribute("iMisc",this.aMisc),l.instanceCount=0,this.uniforms={uAtlas:{value:e},uFocus:{value:12},uBlurScale:{value:70},uLight:{value:Ky.clone()},uKey:{value:new he(1,1,1)},uRim:{value:new he(1,1,1)},uRimStr:{value:.3}};const c=new Yn({uniforms:this.uniforms,vertexShader:sC,fragmentShader:rC,transparent:!0,depthWrite:!1,side:Si});this.mesh=new hn(l,c),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.layer=new Float32Array(i),this.round=new Float32Array(i).fill(.5),this.poses=Array.from({length:i},()=>({x:0,y:0,z:0,size:0,spin:0,tx:0,ty:0,alpha:0,blur:0,stretch:0})),this.zs=new Float32Array(i)}assign(e,i,s){this.layer[e]=i,this.round[e]=s}commit(e,i){const s=Math.min(e,this.max);this.mesh.updateMatrixWorld();const l=i.matrixWorldInverse,c=this.live;c.length=0;for(let p=0;p<s;p++){const g=this.poses[p];g.alpha<=.004||g.size<=0||(this.v.set(g.x,g.y,g.z).applyMatrix4(this.mesh.matrixWorld).applyMatrix4(l),this.zs[p]=this.v.z,c.push(p))}c.sort((p,g)=>this.zs[p]-this.zs[g]);const h=this.aPos.array,d=this.aRot.array,v=this.aMisc.array;for(let p=0;p<c.length;p++){const g=c[p],m=this.poses[g];h[p*4]=m.x,h[p*4+1]=m.y,h[p*4+2]=m.z,h[p*4+3]=m.size,d[p*4]=m.spin,d[p*4+1]=m.tx,d[p*4+2]=m.ty,d[p*4+3]=this.layer[g],v[p*4]=m.alpha,v[p*4+1]=m.blur,v[p*4+2]=this.round[g],v[p*4+3]=m.stretch}this.mesh.geometry.instanceCount=c.length,this.mesh.visible=c.length>0,this.aPos.needsUpdate=this.aRot.needsUpdate=this.aMisc.needsUpdate=!0,this.aPos.clearUpdateRanges(),this.aRot.clearUpdateRanges(),this.aMisc.clearUpdateRanges(),this.aPos.addUpdateRange(0,Math.max(4,c.length*4)),this.aRot.addUpdateRange(0,Math.max(4,c.length*4)),this.aMisc.addUpdateRange(0,Math.max(4,c.length*4))}}class $y{constructor(e,i=160){k(this,"bits");k(this,"f",[]);k(this,"n",0);k(this,"r",sf(7));k(this,"gravity",9);this.bits=new Um(e,i),this.bits.mesh.renderOrder=8;for(let s=0;s<i;s++)this.f.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,spinV:0,tx:0,ty:0,txV:0,tyV:0,size:0,age:1,life:0,floor:-1/0})}get active(){return this.n}spawn(e,i,s,l,c={}){const h=this.r,d=c.speed??3,v=c.up??1.5,p=c.bias??0,g=c.size??.3,m=c.life??1.6,_=c.crumbs??.4,[y,E,A]=c.jitter??[.1,.1,.1],[M,S]=c.dir??[0,1];for(let U=0;U<e;U++){if(this.n>=this.bits.max){let w=0;for(let I=1;I<this.n;I++)this.f[I].age/this.f[I].life>this.f[w].age/this.f[w].life&&(w=I);this.f[w]=this.f[this.n-1],this.n--}const N=this.n++,T=this.f[N],z=h()*Math.PI*2,L=d*(.35+h()*.85);let O=Math.cos(z),F=Math.sin(z);O=O*(1-p)+M*p,F=F*(1-p)+S*p,T.x=i+(h()*2-1)*y,T.y=s+(h()*2-1)*E,T.z=l+(h()*2-1)*A,T.vx=O*L,T.vy=F*L+v*(.5+h()),T.vz=(h()*2-1)*L*.7,T.spin=h()*6.28,T.spinV=(h()*2-1)*9,T.tx=h()*6.28,T.ty=h()*6.28,T.txV=(h()*2-1)*7,T.tyV=(h()*2-1)*7;const C=h()<_;T.size=g*(C?.45+h()*.4:.6+h()*.7),T.age=0,T.life=m*(.7+h()*.6),T.floor=c.floor??-1/0,this.bits.assign(N,(C?Wy:fm)+Math.floor(h()*12),C?.55:.25)}}clear(){this.n=0}update(e,i){const s=this.gravity;for(let l=0;l<this.n;l++){const c=this.f[l];if(c.age+=e,c.age>=c.life){const p=this.n-1;this.f[l]=this.f[p],this.f[p]=c,this.bits.layer[l]=this.bits.layer[p],this.bits.round[l]=this.bits.round[p],this.n--,l--;continue}const h=Math.exp(-e*1.6);c.vx*=h,c.vz*=h,c.vy=c.vy*Math.exp(-e*.6)-s*e,c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e,c.y<c.floor&&(c.y=c.floor,c.vy=Math.abs(c.vy)*.2,c.vx*=.5,c.vz*=.5,c.spinV*=.6,c.txV*=.4,c.tyV*=.4),c.spin+=c.spinV*e,c.tx+=c.txV*e,c.ty+=c.tyV*e;const d=this.bits.poses[l];d.x=c.x,d.y=c.y,d.z=c.z,d.size=c.size,d.spin=c.spin,d.tx=c.tx,d.ty=c.ty;const v=c.age/c.life;d.alpha=Math.min(1,c.age*20)*(1-Math.max(0,(v-.75)/.25)),d.blur=0,d.stretch=Math.min(.5,Math.abs(c.vy)*.02)}this.bits.commit(this.n,i)}}const So=3,dm=2,bo=2.3,Ao=1.55,bn=.07,zl=.62,ay=.42,Wn=So*bo,Bn=dm*Ao,oC=new at(-.4,.9,.45).normalize(),lC=`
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
`,cC=`
uniform vec3 uKeyDir;
uniform vec3 uTint;
uniform float uKind;       // 0 card, 1 floor (compartment AO), 2 lid top (printed), 3 counter, 4 wax
uniform sampler2D uPrint;
uniform vec4 uShadow;      // counter: box centre x, z, half w, half d
uniform float uLidShadow;
uniform float uSeal;
uniform vec4 uVp;          // counter: this stage's viewport in drawing-buffer px (x, y from the bottom, w, h)
uniform vec3 uPaper;       // counter: the page colour around the stage
${Jl}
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
    vec2 cell = vec2(${bo.toFixed(3)}, ${Ao.toFixed(3)});
    vec2 f = mod(q + vec2(${(Wn/2).toFixed(3)}, ${(Bn/2).toFixed(3)}), cell) - cell*0.5;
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
`;class uC{constructor(e){k(this,"camera",new yi(30,1,.1,200));k(this,"scene",new pr);k(this,"dpr",1);k(this,"lid",new Ii);k(this,"seal");k(this,"pieces",new Array(rf).fill(null));k(this,"leaving",[]);k(this,"assets");k(this,"burst");k(this,"ray",new rb);k(this,"plane",new Fa(new at(0,1,0),-2.2));k(this,"v",new at);k(this,"view",{x:0,y:0,w:1,h:1});k(this,"sealT",-1);k(this,"time",0);k(this,"mats",[]);this.assets=e;const i=(y,E,A={})=>{const M=new Yn({uniforms:{uKeyDir:{value:oC.clone()},uTint:{value:new he(E)},uKind:{value:y},uPrint:{value:null},uShadow:{value:new Qe(0,0,Wn/2,Bn/2)},uLidShadow:{value:0},uSeal:{value:0},uVp:{value:new Qe(0,0,1,1)},uPaper:{value:new he(Ke.paper)},...A},vertexShader:lC,fragmentShader:cC,side:Si});return this.mats.push(M),M},s=i(0,"#efe3cd"),l=i(0,"#e9dcc3"),c=i(1,"#e6d7bb"),h=new hn(new Bi(60,60),i(3,Ke.paper));h.rotation.x=-Math.PI/2,h.position.y=-.001,this.scene.add(h);const d=new hn(new Bi(Wn,Bn),c);d.rotation.x=-Math.PI/2,d.position.y=.02,this.scene.add(d);const v=(y,E,A,M,S,U)=>{const N=new hn(new Cs(y,E,A),U);return N.position.set(M,E/2,S),this.scene.add(N),N};v(Wn+bn*2,zl,bn,0,Bn/2+bn/2,s),v(Wn+bn*2,zl,bn,0,-Bn/2-bn/2,s),v(bn,zl,Bn,Wn/2+bn/2,0,s),v(bn,zl,Bn,-Wn/2-bn/2,0,s);for(let y=1;y<So;y++)v(.035,ay,Bn,-Wn/2+y*bo,0,l);for(let y=1;y<dm;y++)v(Wn,ay,.035,0,-Bn/2+y*Ao,l);const p=this.printTexture(),g=i(2,"#f1e6d1",{uPrint:{value:p}}),m=new hn(new Cs(Wn+bn*2+.04,.05,Bn+bn*2+.04),[s,s,g,l,s,s]);m.position.set(0,.025,(Bn+bn*2)/2+.02);const _=new hn(new Cs(Wn+bn*2+.04,.22,.04),s);_.position.set(0,-.08,Bn+bn*2+.04),this.lid.add(m,_),this.lid.position.set(0,zl,-Bn/2-bn),this.scene.add(this.lid),this.seal=new hn(new Rm(.5,.52,.08,48,1),i(4,"#7a0c12")),this.seal.position.set(0,.07,Bn+bn*2-.25),this.lid.add(this.seal),this.burst=new $y(e.atlas,120),this.scene.add(this.burst.bits.mesh)}printTexture(){const i=Math.round(1400*(Bn+bn*2)/(Wn+bn*2)),s=document.createElement("canvas");s.width=1400,s.height=i;const l=s.getContext("2d");l.clearRect(0,0,1400,i),l.fillStyle=Ke.paper;const c=1400/2,h=i*.22;l.beginPath(),l.moveTo(c,h-62),l.lineTo(c+74,h+58),l.lineTo(c-74,h+58),l.closePath(),l.moveTo(c,h-8),l.lineTo(c-22,h+34),l.lineTo(c+22,h+34),l.closePath(),l.fill("evenodd"),l.textAlign="center",l.font='800 condensed 150px "Bricolage Grotesque", sans-serif';try{l.fontStretch="condensed"}catch{}l.fillText(Ke.name,1400/2,i*.5),l.font='italic 46px "Instrument Serif", serif',l.fillText("authentic taste of Terengganu",1400/2,i*.61),l.font='500 24px "JetBrains Mono", monospace',l.fillText("SATA · KAMPUNG RAJA, BESUT, TERENGGANU",1400/2,i*.695);const d=new By(s);return d.colorSpace=Fn,d.anisotropy=8,d}slotPos(e,i=new at){const s=e%So,l=Math.floor(e/So);return i.set(-Wn/2+(s+.5)*bo,.05,-Bn/2+(l+.5)*Ao)}hitSlot(e,i){const s=this.view,l=new _e((e-s.x)/s.w*2-1,-((i-s.y)/s.h*2-1));this.ray.setFromCamera(l,this.camera);const c=new at;if(!this.ray.ray.intersectPlane(new Fa(new at(0,1,0),-.1),c))return-1;const h=Math.floor((c.x+Wn/2)/bo),d=Math.floor((c.z+Bn/2)/Ao);return h<0||h>=So||d<0||d>=dm?-1:d*So+h}makePiece(e,i){const s=new dr(this.assets.top[e],.16),l=s.aspect;s.setHeight(Math.min(Ao*.82,bo*.84/l)),s.uniforms.uRim.value.set(Ye[e].rim),s.uniforms.uDust.value=Ye[e].dust*.8,s.uniforms.uRelight.value=.6;const c=new Ii;return s.mesh.rotation.x=-Math.PI/2,c.add(s.mesh),this.scene.add(c),{k:e,relief:s,g:c,from:i.clone(),t0:this.time,state:"fly",spin:(Math.random()*2-1)*2.4}}worldFromClient(e,i){if(e<0||i<this.view.y-40||i>this.view.y+this.view.h+40)return new at(Wn*.9,3.2,-1);const s=this.view,l=new _e((e-s.x)/s.w*2-1,-((i-s.y)/s.h*2-1));this.ray.setFromCamera(l,this.camera);const c=new at;return this.ray.ray.intersectPlane(this.plane,c)||c.set(0,2.2,4),c}frame(e,i,s,l){this.time=e,this.view=s;const c=s.w/s.h;this.camera.aspect=c,this.camera.updateProjectionMatrix();const h=_t.pointer,d=_t.box.lid,v=Math.max(13.5,(Wn+1.6)/(.536*c)+1.5)*oi(1,.94,d),p=ef.degToRad(oi(52,60,d)+h.y*2),g=ef.degToRad(h.x*4);this.camera.position.set(Math.sin(g)*Math.cos(p)*v,Math.sin(p)*v,Math.cos(g)*Math.cos(p)*v+.6),this.camera.lookAt(0,.3,.3+d*.9);const m=l.getPixelRatio();for(const T of this.mats)T.uniforms.uVp.value.set(s.x*m,(window.innerHeight-s.y-s.h)*m,s.w*m,s.h*m);for(;_t.box.flights.length;){const T=_t.box.flights.shift(),z=this.pieces[T.slot];z&&this.leaving.push({...z,state:"out",t0:e}),this.pieces[T.slot]=this.makePiece(T.k,this.worldFromClient(T.x,T.y))}for(;_t.box.removals.length;){const T=_t.box.removals.shift(),z=this.pieces[T.slot];z&&(this.leaving.push({...z,state:"out",t0:e}),this.pieces[T.slot]=null)}const _=Nm(s.h,this.dpr,this.camera.fov),y=new at;this.pieces.forEach((T,z)=>{if(!T)return;this.slotPos(z,y);const L=e-T.t0,O=_t.reduced?1:dn(L/.75),F=Bl(O),C=oi(T.from.x,y.x,F),w=oi(T.from.z,y.z,F),I=oi(T.from.y,y.y,Eo(O))+Math.sin(O*Math.PI)*1.6;T.g.position.set(C,I,w),T.g.rotation.set(Math.sin(O*Math.PI)*.35,T.spin*(1-F),Math.sin(O*Math.PI)*.2);const Q=dn((L-.75)/.5),st=O>=1?Math.sin(Q*Math.PI*2.5)*Math.exp(-Q*4)*.22:0;T.g.scale.set(1+st*.5,1-st,1+st*.5),T.state==="fly"&&O>=1&&(T.state="rest",_t.box.placedAt[z]=e,_t.reduced||this.burst.spawn(12,y.x,.35,y.z,{speed:1.8,up:2.2,size:.16,jitter:[.6,.05,.4],life:1,floor:.06})),T.relief.uniforms.uPx.value=_}),this.leaving=this.leaving.filter(T=>{const z=e-T.t0,L=dn(z/.5);return T.g.position.y+=i*6*(1-L*.5),T.g.rotation.y+=i*3,T.relief.opacity=1-mm(L),L>=1?(this.scene.remove(T.g),T.relief.material.dispose(),!1):!0});const E=_t.box;E.lid+=(E.lidTarget-E.lid)*(1-Math.exp(-i*(E.lidTarget>E.lid?3.2:5))),Math.abs(E.lidTarget-E.lid)<.002&&(E.lid=E.lidTarget);const A=Bl(E.lid);this.lid.rotation.x=oi(-2.05,0,A),E.lid>.995&&this.sealT<0&&(this.sealT=e),E.lid<.9&&(this.sealT=-1);const M=this.sealT<0?0:dn((e-this.sealT)/.6);E.seal=M,this.seal.visible=M>0;const S=Eo(dn(M/.5)),U=M>.5?Math.sin((M-.5)/.5*Math.PI*2)*Math.exp(-((M-.5)/.5)*3)*.35:0;this.seal.position.y=.07+(1-S)*2.5,this.seal.scale.set((1+U*.6)*oi(1.3,1,S),1-U,(1+U*.6)*oi(1.3,1,S)),M>.5&&M-i/.6<=.5&&!_t.reduced&&(this.seal.getWorldPosition(this.v),this.burst.spawn(10,this.v.x,this.v.y+.1,this.v.z,{speed:1.5,up:1.6,size:.12,life:.8,crumbs:1}));const N=rn(A,.6,1)*.45;this.pieces.forEach(T=>T&&T.relief.uniforms.uKey.value.setScalar(1-N)),this.burst.update(i,this.camera),l.render(this.scene,this.camera)}}const fC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,hC=`
uniform sampler2D uCream;
uniform vec2 uRes;
uniform vec2 uFrom;
uniform float uR;
uniform float uTime;
uniform float uRadius;    // card corner radius, px
${Jl}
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
`;class dC{constructor(e,i){k(this,"camera",jy());k(this,"scene",new pr);k(this,"floodScene",new pr);k(this,"dpr",1);k(this,"relief");k(this,"shadow");k(this,"g",new Ii);k(this,"tilt",new Ii);k(this,"bits");k(this,"flood");k(this,"k");k(this,"hover",0);k(this,"r",0);this.k=i;const s=Ye[i];this.relief=new dr(e.whole[i],.34),this.relief.uniforms.uRim.value.set(s.rim),this.relief.uniforms.uRimStr.value=s.dark?.5:.3,this.relief.uniforms.uDust.value=s.dust,this.tilt.add(this.relief.mesh),this.g.add(this.tilt),this.shadow=new Qy(e.whole[i].map),this.shadow.uniforms.uColor.value.set(s.dark?"#000":"#3a2208"),this.scene.add(this.shadow.mesh,this.g),this.bits=new Um(e.atlas,6);for(let l=0;l<6;l++)this.bits.assign(l,i*12+(l*5+i)%12,s.round[(l*5+i)%12]);this.scene.add(this.bits.mesh),this.flood=new hn(new Bi(2,2),new Yn({uniforms:{uCream:{value:e.cream[i]},uRes:{value:new _e},uFrom:{value:new _e(.5,.5)},uR:{value:0},uTime:{value:0},uRadius:{value:18}},vertexShader:fC,fragmentShader:hC,transparent:!0,depthTest:!1,depthWrite:!1,...uf})),this.flood.frustumCulled=!1,this.floodScene.add(this.flood)}frame(e,i,s,l){const c=_t.cards[this.k];this.hover+=(c.target-this.hover)*(1-Math.exp(-i*(c.target>this.hover?5:3.5))),i===.016&&c.hover===1&&(this.hover=1),c.hover=this.hover;const h=this.hover,d=hm(s.w,s.h);this.camera.aspect=d.aspect,this.camera.updateProjectionMatrix(),this.camera.position.set(0,0,12),this.camera.lookAt(0,0,0);const v=this.flood.material.uniforms;v.uRes.value.set(s.w,s.h),v.uFrom.value.set(dn(c.px,0,1),dn(1-c.py,0,1)),this.r=oi(this.r,h>.02?1.6:0,1-Math.exp(-i*(h>.02?2.4:4))),v.uR.value=this.r*mm(h),v.uTime.value=e;const p=d.visW*.74,g=Math.min(p/this.relief.aspect,d.visH*.36);this.relief.setHeight(g),this.relief.uniforms.uPx.value=Nm(d.h,this.dpr),this.relief.uniforms.uTime.value=e;const m=Q_(h,1.4);this.g.position.set(0,oi(-d.visH*.04,d.visH*.02,m)+Math.sin(e*1.1+this.k)*.03*h,m*1.6),this.g.scale.setScalar(oi(.92,1.08,m)),this.tilt.rotation.set(-(c.py-.5)*.5*h,(c.px-.5)*.7*h,0),this.shadow.fit(this.relief),this.shadow.mesh.position.set(.1,this.g.position.y-g*.22-m*.25,-1),this.shadow.uniforms.uOpacity.value=.18+.18*h,this.shadow.uniforms.uBlur.value=3+m*2.5;for(let _=0;_<6;_++){const y=this.bits.poses[_],E=_/6*Math.PI*2+.4,A=(_%2?.56:.42)*d.visW*Q_(Math.max(0,h*1.15-_*.03),1.6);y.x=Math.cos(E)*A*.9,y.y=this.g.position.y+Math.sin(E)*A*.75*d.visH/d.visW,y.z=.5+_%3*.6,y.size=Ye[this.k].bitSize[(_*5+this.k)%12]*g*1.4*h,y.spin=e*.4*(_%2?1:-1)+_,y.tx=Math.sin(e*.7+_)*.3,y.ty=Math.cos(e*.6+_)*.3,y.alpha=dn(h*2-.1),y.blur=0,y.stretch=0}this.bits.commit(6,this.camera),h>.005&&l.render(this.floodScene,this.camera),l.render(this.scene,this.camera)}}const pC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,mC=`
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
${Zy}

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
`;class vC{constructor(e){k(this,"mesh");k(this,"uniforms");this.uniforms={uRes:{value:new _e(1,1)},uTime:{value:0},uLead:{value:-1},uReveal:{value:-1},uFlowT:{value:0},uOrigin:{value:new _e(.5,.45)},uCream:{value:e},uC:{value:new he},uC2:{value:new he},uDark:{value:0}};const i=new Yn({uniforms:this.uniforms,vertexShader:pC,fragmentShader:mC,depthTest:!1,depthWrite:!1,transparent:!0,...uf});this.mesh=new hn(new Bi(2,2),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100}dress(e,i,s,l){this.uniforms.uCream.value=e,this.uniforms.uC.value.set(i),this.uniforms.uC2.value.set(s),this.uniforms.uDark.value=l?1:0}}const ji=14,gC=`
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
`,_C=`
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
`;class xC{constructor(e=9,i=3){k(this,"mesh");k(this,"uniforms");k(this,"list",[]);k(this,"pos");k(this,"alpha");k(this,"aPos");k(this,"aAlpha");k(this,"tmp",new at);k(this,"cam",new at);k(this,"n");this.n=e;const s=sf(i);for(let p=0;p<e;p++)this.list.push({yL:(s()*2-1)*.32,yR:(s()*2-1)*.32,w0:.012+s()*.02,snapAt:.08+s()*.34,snapped:!1,snapT:0,snapLen:0});const l=e*2*(ji+1)*2;this.pos=new Float32Array(l*3),this.alpha=new Float32Array(l);const c=new Float32Array(l),h=new Float32Array(l),d=[];for(let p=0;p<e*2;p++)for(let g=0;g<=ji;g++){const m=(p*(ji+1)+g)*2;c[m]=-1,c[m+1]=1,h[m]=h[m+1]=g/ji,g<ji&&d.push(m,m+1,m+2,m+1,m+3,m+2)}const v=new pa;this.aPos=new ei(this.pos,3).setUsage(Fl),this.aAlpha=new ei(this.alpha,1).setUsage(Fl),v.setAttribute("position",this.aPos),v.setAttribute("aSide",new ei(c,1)),v.setAttribute("aAlong",new ei(h,1)),v.setAttribute("aAlpha",this.aAlpha),v.setIndex(d),this.uniforms={uColor:{value:new he("#f2dfae")},uRim:{value:new he("#fff")}},this.mesh=new hn(v,new Yn({uniforms:this.uniforms,vertexShader:gC,fragmentShader:_C,transparent:!0,depthWrite:!1,side:Si})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}reset(){for(const e of this.list)e.snapped=!1}update(e,i,s,l,c,h,d=1){h.getWorldPosition(this.cam);const v=new at,p=new at;let g=!1;for(let m=0;m<this.n;m++){const _=this.list[m];e(_.yL,v),i(_.yR,p),!_.snapped&&l>_.snapAt&&(_.snapped=!0,_.snapT=c,_.snapLen=v.distanceTo(p)),_.snapped&&l<_.snapAt*.3&&(_.snapped=!1);const y=v.distanceTo(p),E=l>.004?d:0;if(_.snapped){const A=c-_.snapT,M=Math.exp(-A*5)*Math.cos(A*18),S=Math.max(.15,.5+.5*M)*Math.min(_.snapLen,s*.4)*.5,U=_.w0*s*.9,N=Math.max(0,1-A/1.6);this.loose(m*2,v,p,S,U,E*N),this.loose(m*2+1,p,v,S,U,E*N)}else{const A=_.w0*s*Math.min(1.4,Math.sqrt(.05/Math.max(.02,l)))*.8,M=y*.18+s*.02;this.ribbon(m*2,v,p,0,.5,M,A,E,!0),this.ribbon(m*2+1,p,v,0,.5,M,A,E,!1)}E>0&&(g=!0)}this.aPos.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.mesh.visible=g}ribbon(e,i,s,l,c,h,d,v,p){for(let g=0;g<=ji;g++){const m=l+(c-l)*g/ji,_=this.tmp.lerpVectors(i,s,m);_.y-=h*4*m*(1-m);const y=1-.55*Math.sin(Math.PI*Math.min(1,m*2)*.5)**2;this.write(e,g,_,i,s,d*y,v*1)}}loose(e,i,s,l,c,h){const d=new at().subVectors(s,i).normalize();for(let v=0;v<=ji;v++){const p=v/ji,g=this.tmp.copy(i).addScaledVector(d,l*p);g.y-=l*.6*p*p,this.write(e,v,g,i,s,c*(1-p*.85),h*(1-p*.3))}}write(e,i,s,l,c,h,d){const v=new at().subVectors(c,l).normalize(),p=new at().subVectors(this.cam,s).normalize(),g=new at().crossVectors(v,p).normalize().multiplyScalar(h),m=(e*(ji+1)+i)*2;this.pos[m*3]=s.x-g.x,this.pos[m*3+1]=s.y-g.y,this.pos[m*3+2]=s.z-g.z,this.pos[m*3+3]=s.x+g.x,this.pos[m*3+4]=s.y+g.y,this.pos[m*3+5]=s.z+g.z,this.alpha[m]=this.alpha[m+1]=d}}const yC=o=>1/(1+.05*Math.max(1,o));class SC{constructor(e,i){k(this,"group",new Ii);k(this,"tilt",new Ii);k(this,"whole");k(this,"halves");k(this,"halfGroups",[new Ii,new Ii]);k(this,"strands");k(this,"shadow");k(this,"synthetic");k(this,"objH",1);k(this,"closed",[new _e,new _e]);k(this,"edge",[0,0]);k(this,"gap",0);k(this,"info");k(this,"k");k(this,"sq",0);k(this,"sqV",0);this.k=i;const s=Ye[i];this.whole=new dr(e.whole[i],.34);const l=e.torn[i];this.info=e.manifest.torn[i],this.synthetic=!l,l?this.halves=[new dr(l[0],.34),new dr(l[1],.34)]:(this.halves=[new dr(e.whole[i],.34),new dr(e.whole[i],.34)],this.halves[0].seam(-1,.5,.02),this.halves[1].seam(1,.5,.02));for(const c of[this.whole,...this.halves])c.uniforms.uRim.value.set(s.rim),c.uniforms.uCrumb.value.set(s.crumb),c.uniforms.uRimStr.value=s.dark?.5:.3,c.uniforms.uDust.value=s.dust;this.halfGroups[0].add(this.halves[0].mesh),this.halfGroups[1].add(this.halves[1].mesh),this.strands=new xC(9,11+i),this.strands.uniforms.uColor.value.set(s.crumb),this.strands.uniforms.uRim.value.set(s.rim),this.shadow=new Qy(e.whole[i].map),this.shadow.uniforms.uColor.value.set(s.dark?"#000000":"#3a2208"),this.tilt.add(this.whole.mesh),this.group.add(this.tilt)}setHeight(e){if(this.objH=e,this.whole.setHeight(e/yC(this.whole.aspect)),this.shadow.fit(this.whole),this.synthetic){for(const i of this.halves)i.setHeight(this.whole.height);this.closed[0].set(0,0),this.closed[1].set(0,0),this.edge=[0,0],this.gap=0}else{const i=this.info,s=e;this.gap=i.gap*s,i.halves.forEach((l,c)=>{this.halves[c].setHeight(l.hh*s);const h=(c===0?1:-1)*this.gap*.5;this.closed[c].set(l.cx*s+h,l.cy*s),this.edge[c]=(l.edgeU-.5)*this.halves[c].width})}}anchor(e,i,s){const l=this.halves[e];return s.set(this.edge[e]+(e===0?-1:1)*l.width*.02,i*this.objH*.9,l.amp*.12),l.mesh.localToWorld(s)}setPx(e){for(const i of[this.whole,...this.halves])i.uniforms.uPx.value=e}setTime(e){for(const i of[this.whole,...this.halves])i.uniforms.uTime.value=e}spring(e){return this.sqV+=(-260*this.sq-13*this.sqV)*e,this.sq+=this.sqV*e,this.sq}}const Pl=Ye.length,sy=20,MC=12,Pa=.12;class EC{constructor(e,i){k(this,"camera",jy());k(this,"sceneA",new pr);k(this,"sceneB",new pr);k(this,"sceneF",new pr);k(this,"sceneT",new pr);k(this,"bgA");k(this,"bgB");k(this,"flood");k(this,"rigs");k(this,"bits");k(this,"homes",[]);k(this,"words");k(this,"burst");k(this,"L");k(this,"layKey","");k(this,"pastryY",0);k(this,"pastryX",0);k(this,"wordY",.55);k(this,"wordCap",.3);k(this,"setA",-1);k(this,"setB",-1);k(this,"lastU",0);k(this,"lastA",-1);k(this,"lastPull",0);k(this,"lastE",1);k(this,"settleK",-1);k(this,"settleT",0);k(this,"shedT",0);k(this,"dpr",1);k(this,"push",{x:0,y:0});k(this,"assets");k(this,"v",new at);k(this,"lastLand",1);this.assets=e;const s=new QT(new Uint8Array(4),1,1);s.needsUpdate=!0,this.bgA=new iy(s),this.bgB=new iy(s),this.bgB.uniforms.uMask.value=1,ku(this.bgB.mesh,1),this.flood=new vC(s),this.sceneA.add(this.bgA.mesh),this.sceneB.add(this.bgB.mesh),this.sceneF.add(this.flood.mesh),this.rigs=Ye.map((l,c)=>new SC(e,c)),this.words=Ye.map(l=>aC(l.word,i)),this.L=hm(1440,900),this.bits=Ye.map(()=>new Um(e.atlas,sy)),this.burst=new $y(e.atlas,180),this.sceneT.add(this.burst.bits.mesh)}setDpr(e){this.dpr=e}pastryRect(e){const i=this.rigs[dn(Math.round(_t.hero.pos),0,Pl-1)],s=this.L,l=i.whole.width/s.visW*e.w,c=i.objH/s.visH*e.h,h=(.5-this.pastryY/s.visH)*e.h;return{x:(.5+this.pastryX/s.visW)*e.w-l/2,y:h-c/2,w:l,h:c}}relayout(e){const i=hm(e.w,e.h);this.L=i,this.camera.aspect=i.aspect,this.camera.updateProjectionMatrix();const s=`${Math.round(e.w/24)}x${Math.round(e.h/24)}`;if(s===this.layKey)return;this.layKey=s,this.setA=this.setB=-9,this.pastryY=i.mobile?i.visH*.07:-i.visH*.035,this.pastryX=i.mobile?0:i.visW*.06;const l=i.mobile?i.visW*.86:Math.min(i.visW*.44,i.visH*.92),c=(i.mobile?.3:.42)*i.visH;this.rigs.forEach(d=>{const v=d.whole.aspect*.97;d.setHeight(Math.min(l/v,c))}),this.wordCap=i.mobile?.14:.29,this.wordY=.5+this.pastryY/i.visH+(i.mobile?.12:.075);const h=i.mobile?[[-1.1,-1.1,1.1,-.25],[-1.1,.8,1.1,1.1]]:[[-1.05,-.75,-.42,.55],[-.5,-1.05,1.05,-.62],[-1.05,.82,1.05,1.05]];this.bits.forEach((d,v)=>{const p=this.rigs[v];this.homes[v]=ZR(101+v*31,i.mobile?MC:sy,i,v,p.objH*1.25,{avoid:h,keepOut:p.whole.width/i.visW*1.05,cx:this.pastryX/i.visW*2}),this.homes[v].forEach((g,m)=>d.assign(m,v*12+g.cell,Ye[v].round[g.cell]))})}dressBackdrop(e,i,s){const l=Ye[i];e.dress(l.bg,l.bg2,l.rim,l.dark,l.motes,l.moteCol),e.setWord(this.words[i],l.wordCol,l.dark?.9:.95);const c=this.words[i],d=Math.min(this.wordCap*s.h,s.w*(this.L.mobile?.92:.95)/c.ratio)*c.ratio/c.inkF,v=d/c.texAspect;e.uniforms.uWordRect.value.set(.5-d/s.w/2,this.wordY-v/s.h/2,d/s.w,v/s.h);const p=this.rigs[i],g=this.L;e.uniforms.uPastry.value.set(.5+this.pastryX/g.visW,.5+this.pastryY/g.visH,p.whole.width*.45/g.visW,p.objH*.5/g.visH)}place(e,i){e.parent!==i&&(i?i.add(e):e.removeFromParent())}assign(e,i,s){if(!(e===this.setA&&i===this.setB)){if(this.setA=e,this.setB=i,this.dressBackdrop(this.bgA,e,s),i>=0){this.dressBackdrop(this.bgB,i,s);const l=Ye[i];this.flood.dress(this.assets.cream[i],l.flood,l.flood2,l.dark)}this.bgB.mesh.visible=i>=0,this.flood.mesh.visible=i>=0;for(let l=0;l<Pl;l++){const c=this.rigs[l],h=l===e?this.sceneA:l===i?this.sceneB:null;this.place(c.group,h),this.place(c.shadow.mesh,h),this.place(this.bits[l].mesh,h),this.place(c.halfGroups[0],l===e?this.sceneT:null),this.place(c.halfGroups[1],l===e?this.sceneT:null),this.place(c.strands.mesh,l===e?this.sceneT:null),ku(c.group,l===i?2:0),ku(c.shadow.mesh,l===i?2:0),ku(this.bits[l].mesh,l===i?2:0)}}}toWorld(e,i,s){const l=this.L;return{x:((e-s.x)/s.w-.5)*l.visW,y:-((i-s.y)/s.h-.5)*l.visH}}poseArrive(e,i,s,l){const c=this.rigs[e],h=this.L,d=_t.pointer,v=Eo(rn(i,0,.42)),p=rn(i,.42,1),g=c.spring(l),m=i<.42?-.1*rn(i,.25,.42):Math.sin(p*Math.PI*3)*Math.exp(-p*4.5)*.2,_=dn(m+g,-.25,.3);c.group.position.set(this.pastryX,this.pastryY+(1-v)*h.visH*.75-_*c.objH*.5+Math.sin(s*.9)*.025,0),c.group.scale.set(1+_*.6,1-_,1),c.group.rotation.set(0,0,(1-v)*.25);const y=_t.hero.hover;if(c.tilt.rotation.set(-d.y*(.06+y*.08),d.x*(.18+y*.12)+Math.sin(s*.35)*.03,Math.sin(s*.5)*.012),c.whole.opacity=1,c.whole.uniforms.uBlur.value=(1-v)*1.5,c.shadow.mesh.position.set(this.pastryX+.05*c.objH,this.pastryY-c.objH*.12,-c.whole.amp*.6),c.shadow.uniforms.uOpacity.value=(Ye[e].dark?.5:.24)*rn(i,.3,.6),i>=1){this.settleK!==e&&(this.settleK=e,this.settleT=s-.2);const E=(s-this.settleT)%6.5/1.3;c.whole.uniforms.uSweep.value=E<1?oi(-.3,1.3,Bl(E)):-1}else c.whole.uniforms.uSweep.value=-1;return p}poseBits(e,i,s,l){const c=this.bits[e],h=this.homes[e];if(!h)return;const d=this.L,v=rn(i,.25,1);for(let p=0;p<h.length;p++){const g=h[p],m=c.poses[p];KR(g,l,m,this.push);const _=Math.atan2(g.y-this.pastryY,g.x-this.pastryX),y=Math.cos(_),E=Math.sin(_);if(v<1){const A=p*7%11/11*.35,M=nE(rn(v,A,A+.6));m.x+=y*(1-M)*d.visW*.7,m.y+=E*(1-M)*d.visW*.7,m.spin+=(1-M)*4,m.alpha=rn(v,A,A+.08),m.blur+=(1-M)*1.5}if(s>0){const A=p*5%9/9*.2,M=Eo(rn(s,A,A+.7));m.x+=y*M*d.visW*.8,m.y+=E*M*d.visW*.8,m.z+=M*2.5,m.spin+=M*4,m.blur+=M*2.5,m.stretch=Math.max(m.stretch,M*.6)}}c.commit(h.length,this.camera)}poseHalves(e,i,s,l,c){const h=this.rigs[e],d=this.L,v=_t.pointer;for(let p=0;p<2;p++){const g=h.halfGroups[p],m=p===0?-1:1;if(g.visible=c,!c)continue;const _=h.closed[p];g.position.set(this.pastryX+_.x+m*(i+s*d.visW*.6),this.pastryY+_.y+s*d.visH*.05-s*s*d.visH*.32,s*2.2),g.rotation.set(-v.y*.08+s*.3,v.x*.2+m*s*.7,m*(s*.75+Math.min(i/h.objH,.3)*.25));const y=h.halves[p];y.opacity=1,y.uniforms.uBlur.value=s*3,y.uniforms.uTime.value=l}}frame(e,i,s,l){this.relayout(s);const c=this.L,h=dn(_t.hero.pos,0,Pl-1);let d=Math.floor(h),v=h-d;d>=Pl-1&&(d=Pl-1,v=0);const p=v>1e-4?d+1:-1;this.assign(d,p,s);const g=Nm(c.h,this.dpr);this.rigs.forEach(L=>L.setPx(g));const m=_t.pointer;this.camera.position.set(m.x*.3,m.y*.16,12),this.camera.lookAt(0,0,0),this.push.x=m.x*c.visW*.5,this.push.y=m.y*c.visH*.5;for(const L of[this.bgA,this.bgB])L.uniforms.uRes.value.set(s.w,s.h),L.uniforms.uTime.value=e,L.uniforms.uMouse.value.set(m.x,m.y);const _=d===0&&p<0?_t.intro:1;this.bgA.uniforms.uWordIn.value=rn(_,.25,1),this.bgA.uniforms.uShadow.value=rn(_,.3,.6);const y=this.rigs[d];y.setTime(e);const E=v>=Pa,A=p<0&&_>=1?_t.hero.pull:0,M=Math.abs(A)>.015;this.poseArrive(d,_,e,i);const S=rn(v,0,Pa);S>0&&(y.group.scale.x*=1+.07*Eo(S),y.group.scale.y*=1-.11*Eo(S),y.group.position.x+=Math.sin(e*70)*.012*S),y.whole.opacity=E||M?0:1;const U=mm(rn(v,Pa,.62)),N=M?Math.abs(A)*y.objH*.2:E?rn(v,Pa,.2)*y.objH*.25:0;if(this.poseHalves(d,N,U,e,E||M),E||M){const L=(N*2+U*c.visW*1.2)/y.objH;y.strands.update((O,F)=>y.anchor(0,O,F),(O,F)=>y.anchor(1,O,F),y.objH,L,e,this.camera,1-rn(v,.4,.6))}else y.strands.mesh.visible=!1;y.shadow.uniforms.uOpacity.value*=1-rn(v,Pa,.3),this.bgA.uniforms.uShadow.value*=1-rn(v,Pa,.3),this.poseBits(d,_,rn(v,Pa,.6),e);const T=this.pastryY,z=this.pastryX;for(d===this.lastA&&this.lastU<Pa&&v>=Pa&&!_t.reduced&&this.burst.spawn(80,z,T,y.whole.amp*.4,{speed:6,up:2.5,size:y.objH*.1,jitter:[y.objH*.1,y.objH*.3,.2],crumbs:.45,life:1.8}),p<0&&Math.abs(this.lastPull)<.05&&Math.abs(A)>=.05&&this.burst.spawn(16,z,T,y.whole.amp*.4,{speed:2.5,up:1.5,size:y.objH*.08,jitter:[.05,y.objH*.3,.1]}),p<0&&_>=1&&this.lastE<1&&!_t.reduced&&this.burst.spawn(18,z,T-y.objH*.45,.4,{speed:2.6,up:1.2,size:y.objH*.07,jitter:[y.whole.width*.35,.05,.3],life:1.2});_t.hero.crunch.length;){const L=_t.hero.crunch.shift(),O=this.toWorld(L.x,L.y,s);L.kind==="crunch"?(y.sqV+=2.6,this.burst.spawn(28,O.x,O.y,y.whole.amp*.5,{speed:4,up:2.2,size:y.objH*.085,jitter:[.1,.1,.2],crumbs:.5})):this.burst.spawn(3,O.x,O.y,y.whole.amp*.5,{speed:1,up:.5,size:y.objH*.07,jitter:[.2,.1,.1]})}if(_t.hero.hover>.5&&p<0&&!_t.reduced&&(this.shedT+=i,this.shedT>.35)){this.shedT=0;const L=Math.random()*2-1;this.burst.spawn(1,z+L*y.whole.width*.35,T+y.objH*(.1+Math.random()*.25),y.whole.amp*.5,{speed:.6,up:.2,size:y.objH*.07,jitter:[.05,.05,.05],life:2.2})}if(this.lastU=v,this.lastA=d,this.lastPull=A,this.lastE=p<0?_:1,p>=0){const L=oi(-.06,1.18,Bl(rn(v,.13,.6))),O=oi(-.3,1.32,Bl(rn(v,.5,.97))),F=this.flood.uniforms;F.uRes.value.set(s.w,s.h),F.uOrigin.value.set(.5+z/c.visW,.5+T/c.visH),F.uTime.value=e,F.uLead.value=L,F.uReveal.value=O,F.uFlowT.value=v*3+e*.05,this.bgB.uniforms.uReveal.value=O;const C=rn(v,.55,1);this.bgB.uniforms.uWordIn.value=rn(C,.25,1),this.bgB.uniforms.uShadow.value=rn(C,.3,.6),this.rigs[p].setTime(e),this.poseArrive(p,C,e,i),this.poseBits(p,C,0,e),this.lastLand<.42&&C>=.42&&!_t.reduced&&this.burst.spawn(16,z,T-this.rigs[p].objH*.45,.4,{speed:2.6,up:1.2,size:this.rigs[p].objH*.07,jitter:[this.rigs[p].whole.width*.35,.05,.3],life:1.2}),this.lastLand=C}else this.lastLand=1;this.burst.update(i,this.camera),l.render(this.sceneA,this.camera),p>=0&&(l.clearDepth(),l.render(this.sceneB,this.camera),l.render(this.sceneF,this.camera)),l.clearDepth(),l.render(this.sceneT,this.camera)}pastryScreen(e){return this.v.set(this.pastryX,this.pastryY,0).project(this.camera),{x:e.x+(this.v.x*.5+.5)*e.w,y:e.y+(.5-this.v.y*.5)*e.h}}}const ry='"Bricolage Grotesque", "Arial Narrow", sans-serif';class TC{constructor(e){k(this,"renderer");k(this,"assets");k(this,"hero");k(this,"box");k(this,"cards",[]);k(this,"targets",[]);k(this,"dpr",1);k(this,"maxDpr",1.75);k(this,"drewLast",!0);k(this,"last",0);k(this,"slow",0);k(this,"fast",0);k(this,"stop",null);k(this,"disposed",!1);k(this,"onPointer",e=>{_t.pointer.tx=e.clientX/window.innerWidth*2-1,_t.pointer.ty=-(e.clientY/window.innerHeight*2-1),_t.pointer.cx=e.clientX,_t.pointer.cy=e.clientY});k(this,"onResize",()=>this.resize());this.renderer=new XR({canvas:e,antialias:!0,alpha:!0,stencil:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Fn,this.renderer.toneMapping=Xa;const i=window.innerWidth<760;this.maxDpr=Math.min(window.devicePixelRatio||1,i?1.5:1.75),this.dpr=i?Math.min(this.maxDpr,1.25):this.maxDpr,this.resize()}async init(e){performance.mark("tg-init"),await Promise.race([document.fonts.load(Jy(200,ry)),new Promise(i=>setTimeout(i,2500))]),this.assets=await WR(this.renderer.capabilities.getMaxAnisotropy(),i=>e(i*.85)),!this.disposed&&(performance.measure("tg-assets","tg-init"),this.hero=new EC(this.assets,ry),this.box=new uC(this.assets),this.cards=Array.from({length:ws},(i,s)=>new dC(this.assets,s)),this.applyDpr(),e(.88),await this.warm(e),!this.disposed&&(performance.measure("tg-warm","tg-init"),this.refreshTargets(),window.addEventListener("pointermove",this.onPointer,{passive:!0}),window.addEventListener("resize",this.onResize),this.last=performance.now(),this.stop=Ns(i=>this.frame(i))))}async warm(e){const i=this.renderer,s=window.innerWidth,l=window.innerHeight,c={x:0,y:0,w:s,h:l},h={hero:_t.hero.pos,pull:_t.hero.pull,intro:_t.intro,turns:_t.turns.p,cut:_t.cut.p,cards:_t.cards.map(p=>p.hover),lid:_t.box.lid};i.setViewport(0,0,s,l),i.setScissor(0,0,2,2),i.setScissorTest(!0);const d=()=>new Promise(p=>setTimeout(p,0)),v=[];_t.intro=1;for(let p=0;p<ws-1;p++)v.push(()=>{_t.hero.pos=p+.4,this.hero.frame(.5,.016,c,i),_t.hero.pos=p+.8,this.hero.frame(.6,.016,c,i),_t.hero.pos=p,this.hero.frame(.7,.016,c,i)});v.push(()=>{_t.hero.pull=.5,this.hero.frame(.8,.016,c,i),_t.hero.pull=0}),v.push(()=>{_t.box.lid=.5,this.box.frame(.5,.016,c,i)}),v.push(()=>{this.cards.forEach((p,g)=>{_t.cards[g].hover=1,p.frame(.5,.016,c,i)})});for(let p=0;p<v.length;p++){const g=performance.now();if(i.clear(!0,!0,!0),v[p](),i.getContext().finish(),performance.measure(`tgw ${p}`,{start:g,end:performance.now()}),e(.88+.12*(p+1)/v.length),await d(),this.disposed)return}_t.hero.pos=h.hero,_t.hero.pull=h.pull,_t.intro=h.intro,_t.turns.p=h.turns,_t.cut.p=h.cut,_t.box.lid=h.lid,_t.cards.forEach((p,g)=>p.hover=h.cards[g]),i.setScissorTest(!1),i.clear(!0,!0,!0)}refreshTargets(){const e=[];document.querySelectorAll("[data-stage]").forEach(i=>{const s=i.dataset.stage,l=Number(i.dataset.k??0),c=s==="hero"?this.hero:s==="box"?this.box:s==="card"?this.cards[l]:null;c&&e.push({kind:s,k:l,el:i,scene:c})}),this.targets=e}resize(){this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.refreshTargets()}applyDpr(){this.hero?.setDpr(this.dpr);for(const e of[this.box,...this.cards])e&&(e.dpr=this.dpr)}adapt(e){e>24?this.slow++:this.slow=Math.max(0,this.slow-1),e<14?this.fast++:this.fast=0,this.slow>(this.maxDpr<=1.5?20:45)&&this.dpr>1?(this.dpr=Math.max(1,this.dpr-.25),this.slow=0,this.resize(),this.applyDpr()):this.fast>240&&this.dpr<this.maxDpr&&(this.dpr=Math.min(this.maxDpr,this.dpr+.25),this.fast=0,this.resize(),this.applyDpr())}frame(e){const i=Math.min(.05,Math.max(0,(e-this.last)/1e3));this.last=e;const s=e/1e3;this.adapt(i*1e3);const l=_t.pointer,c=1-Math.exp(-i*4);l.x+=(l.tx-l.x)*c,l.y+=(l.ty-l.y)*c,_t.ready&&(_t.intro=_t.reduced?1:Math.min(1,_t.intro+i/1.5)),_t.reduced?_t.hero.pos=_t.hero.target:_t.hero.pos=iE(_t.hero.pos,dn(_t.hero.target,0,ws-1),i,.62);const h=this.renderer,d=window.innerWidth,v=window.innerHeight,p=[];for(const g of this.targets){const m=g.el.getBoundingClientRect();m.bottom<=0||m.top>=v||m.right<=0||m.left>=d||m.width<2||m.height<2||p.push({tg:g,rect:m})}if(!(!p.length&&!this.drewLast)){h.setScissorTest(!1),h.clear(!0,!0,!0),this.drewLast=p.length>0;for(const{tg:g,rect:m}of p){const _=Math.max(0,m.left),y=Math.min(d,m.right),E=Math.max(0,m.top),A=Math.min(v,m.bottom);h.setViewport(m.left,v-m.bottom,m.width,m.height),h.setScissor(_,v-A,y-_,A-E),h.setScissorTest(!0),h.clear(!1,!0,!0),g.scene.frame(s,i,{x:m.left,y:m.top,w:m.width,h:m.height},h)}h.setScissorTest(!1)}}dispose(){this.disposed=!0,this.stop?.(),window.removeEventListener("pointermove",this.onPointer),window.removeEventListener("resize",this.onResize),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}}}const nn={qty:new Array(ws).fill(0),pay:"",placed:!1},Lm=()=>nn.qty.reduce((o,e)=>o+e,0),bC=()=>nn.qty.reduce((o,e,i)=>o+e*Ye[i].price,0);function tS(o,e){if(nn.qty[o]>=99)return!1;nn.qty[o]++,nn.placed=!1;const i=_t.box.slots.indexOf(-1);return i>=0&&(_t.box.slots[i]=o,_t.box.flights.push({k:o,slot:i,x:e?.x??-1,y:e?.y??-1,t:performance.now()})),_t.box.lidTarget>0&&(_t.box.lidTarget=0),wo(),!0}function eS(o){const e=_t.box.slots[o];e<0||(_t.box.removals.push({slot:o,k:e,t:performance.now()}),_t.box.slots[o]=-1)}function AC(){const o=new Array(ws).fill(0);_t.box.slots.forEach(e=>e>=0&&o[e]++);for(let e=0;e<ws;e++)for(;o[e]<nn.qty[e];){const i=_t.box.slots.indexOf(-1);if(i<0)return;_t.box.slots[i]=e,_t.box.flights.push({k:e,slot:i,x:-1,y:-1,t:performance.now()}),o[e]++}}function nS(o){if(nn.qty[o]<=0)return;if(nn.qty[o]--,nn.placed=!1,_t.box.slots.filter(i=>i===o).length>nn.qty[o]){for(let i=rf-1;i>=0;i--)if(_t.box.slots[i]===o){eS(i);break}}AC(),_t.box.lidTarget>0&&(_t.box.lidTarget=0),wo()}function wC(o){const e=_t.box.slots[o];e>=0&&nS(e)}function oy(){nn.qty.fill(0),nn.placed=!1,_t.box.slots.forEach((o,e)=>eS(e)),_t.box.lidTarget=0,wo()}function iS({className:o=""}){return H.jsxs("svg",{className:o,viewBox:"0 0 30 24",fill:"currentColor","aria-hidden":!0,children:[H.jsx("path",{d:"M13.6 22.6C7 21.5 3.2 16.4 4.3 9.6 4.8 6.4 6.6 3.4 9.2 1.4c1.8 5.4 3.6 10.6 4.4 21.2Z"}),H.jsx("path",{d:"M15.6 22.8c1.2-7.4 4.4-13.6 10.6-17.6 1.4 3.6 1.2 7.6-.6 11-2 3.8-5.6 6.2-10 6.6Z"})]})}function RC(){return H.jsxs("a",{href:"#top",onClick:o=>(o.preventDefault(),mr("#top")),className:"logo","aria-label":"SATAGO home",children:[H.jsx(iS,{className:"h-[19px] w-auto"}),H.jsx("span",{className:"display logo-word",children:Ke.name})]})}function CC(){const[o,e]=De.useState(0);return De.useEffect(()=>dy(()=>e(Lm())),[]),o}function DC(){const o=CC();return H.jsxs("header",{className:"nav",children:[H.jsx(RC,{}),H.jsx("nav",{className:"nav-links","aria-label":"Main",children:Ke.nav.map(e=>H.jsx("a",{href:e.href,onClick:i=>(i.preventDefault(),mr(e.href)),children:e.label},e.href))}),H.jsxs("div",{className:"nav-right",children:[H.jsxs("a",{href:"#box",className:"pill ghost nav-box",onClick:e=>(e.preventDefault(),mr("#box")),children:[H.jsx("span",{children:"Order"}),H.jsx("span",{className:"mono nav-count",children:o},o)]}),H.jsxs("a",{href:"#visit",className:"pill solid nav-cta",onClick:e=>(e.preventDefault(),mr("#visit")),children:[H.jsx("span",{children:"Contact us"}),H.jsx(vr,{})]})]})]})}function NC(){const o=De.useRef(null);return De.useEffect(()=>Ns(()=>{const e=o.current;if(!e)return;const i=document.documentElement.scrollHeight-window.innerHeight;e.style.transform=`scaleX(${i>0?window.scrollY/i:0})`}),[]),H.jsx("div",{ref:o,className:"progress","aria-hidden":!0})}const ly="M78 3 148 71H8L78 3Zm0 30-16 24h32L78 33Z";function UC({progress:o,done:e}){const i=o<.25?1:o<.55?3:o<.85?9:27,s=o<.34?"wrapping":o<.67?"grilling":"serving",l=i*2+1;return H.jsx("div",{className:`loader ${e?"done":""}`,"aria-hidden":e,children:H.jsxs("div",{className:"loader-in",children:[H.jsxs("svg",{className:"loader-c",viewBox:"0 0 156 74",fill:"none",children:[H.jsx("defs",{children:H.jsx("clipPath",{id:"lc",children:H.jsx("path",{d:ly,clipRule:"evenodd",fillRule:"evenodd"})})}),H.jsx("g",{clipPath:"url(#lc)",children:Array.from({length:l},(c,h)=>h%2?H.jsx("rect",{x:"0",y:74-(h+1)*74/l,width:156*Math.min(1,o*1.15),height:74/l,fill:"currentColor"},h):null)}),H.jsx("path",{d:ly,fillRule:"evenodd",stroke:"currentColor",strokeWidth:"1.6"})]}),H.jsx("div",{className:"display loader-word",children:Ke.name}),H.jsxs("div",{className:"mono loader-count",children:["Now ",H.jsx("b",{children:s})]})]})})}function LC(){const o=De.useRef(null),e=De.useRef(null);return De.useEffect(()=>{if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;document.documentElement.classList.add("has-cursor");const i=Array.from({length:7},()=>({x:-100,y:-100}));let s=-100,l=-100;const c=d=>{s=d.clientX,l=d.clientY;const v=d.target,p=v?.closest("[data-cursor]")?.getAttribute("data-cursor")??(v?.closest("a,button,input,label")?"link":"");o.current?.setAttribute("data-mode",p)};window.addEventListener("pointermove",c,{passive:!0});const h=Ns(()=>{o.current&&(o.current.style.transform=`translate3d(${s}px, ${l}px, 0)`);let d=s,v=l;i.forEach((p,g)=>{p.x+=(d-p.x)*.35,p.y+=(v-p.y)*.35,d=p.x,v=p.y;const m=e.current?.children[g];m&&(m.style.transform=`translate3d(${p.x}px, ${p.y}px, 0) scale(${1-g*.12})`)})});return()=>{window.removeEventListener("pointermove",c),h(),document.documentElement.classList.remove("has-cursor")}},[]),H.jsxs(H.Fragment,{children:[H.jsx("div",{ref:e,className:"cursor-trail","aria-hidden":!0,children:Array.from({length:7},(i,s)=>H.jsx("i",{},s))}),H.jsx("div",{ref:o,className:"cursor","aria-hidden":!0,children:H.jsxs("span",{className:"cursor-tear mono",children:[H.jsx("svg",{width:"14",height:"10",viewBox:"0 0 14 10",fill:"none",children:H.jsx("path",{d:"M5 1 1 5l4 4M9 1l4 4-4 4",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})}),"tear"]})})]})}const vr=({dir:o=1})=>H.jsx("svg",{width:"16",height:"16",viewBox:"0 0 18 18",fill:"none",style:{transform:o<0?"scaleX(-1)":void 0},"aria-hidden":!0,children:H.jsx("path",{d:"M3 9h11M10 4.5 14.5 9 10 13.5",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})});function OC(){const[,o]=De.useState(0),[e,i]=De.useState(!1);De.useEffect(()=>dy(()=>o(_=>_+1)),[]);const s=Lm(),l=bC(),c=_t.box.lidTarget>0,h=_=>{const y=window.__tg?.engine?.box;if(!y||c)return;const E=y.hitSlot(_.clientX,_.clientY);E>=0&&wC(E)},d=_=>y=>{const E=y.currentTarget.getBoundingClientRect();tS(_,{x:E.left+E.width/2,y:E.top+E.height/2})},v=_=>{nn.pay=_,wo()},p=()=>{!s||!nn.pay||(nn.placed=!0,_t.box.lidTarget=1,wo(),i(!0))},g=()=>{i(!1),_t.box.lidTarget=0,wo()},m=()=>{i(!1),oy(),nn.pay="",mr("#top")};return H.jsxs("section",{id:"box",className:"boxsec","aria-label":"Place your order",children:[H.jsxs("div",{className:"box-stage","data-stage":"box",onClick:h,children:[H.jsx("div",{className:"fb box-fb","aria-hidden":!0,children:_t.box.slots.map((_,y)=>H.jsx("span",{children:_>=0&&H.jsx("img",{src:`media/top-${Ye[_].id}-thumb.webp`,alt:""})},y))}),H.jsx("div",{className:"box-tip mono","aria-hidden":!0,children:c?"order placed":s?H.jsxs(H.Fragment,{children:[H.jsx("span",{className:"hint-click",children:"click"}),H.jsx("span",{className:"hint-tap",children:"tap"})," a sata to take it out"]}):"your box, waiting"})]}),H.jsxs("div",{className:"box-side",children:[H.jsx("div",{className:"mono",children:"Order details"}),H.jsxs("h2",{className:"display box-title",children:["Place your",H.jsx("br",{}),"order."]}),H.jsx("div",{className:"order-rows",role:"list",children:Ye.map((_,y)=>H.jsxs("div",{className:"order-row",role:"listitem",children:[H.jsx("img",{src:_.photo,alt:_.name,className:"order-photo",loading:"lazy"}),H.jsxs("div",{className:"order-name",children:[H.jsx("span",{className:"serif",children:_.name}),H.jsxs("span",{className:"mono",children:[Mo(_.price)," / ",_.unit==="set"?"set":"pieces"]})]}),H.jsxs("div",{className:"stepper","aria-label":`Quantity of ${_.name}`,children:[H.jsx("button",{onClick:()=>nS(y),disabled:!nn.qty[y],"aria-label":`One fewer ${_.name}`,children:"−"}),H.jsx("span",{className:"mono","aria-live":"polite",children:nn.qty[y]}),H.jsx("button",{onClick:d(y),"aria-label":`One more ${_.name}`,children:"+"})]})]},_.id))}),H.jsxs("div",{className:"pay",children:[H.jsx("div",{className:"mono",children:"Payment method"}),H.jsx("div",{className:"pay-opts",role:"radiogroup","aria-label":"Payment method",children:$1.map(_=>H.jsxs("button",{role:"radio","aria-checked":nn.pay===_,className:`pay-opt ${nn.pay===_?"on":""}`,onClick:()=>v(_),children:[H.jsx("i",{"aria-hidden":!0}),_]},_))})]}),H.jsxs("div",{className:"receipt","aria-live":"polite",children:[H.jsxs("div",{className:"receipt-rows",children:[s===0&&H.jsx("div",{className:"receipt-empty serif",children:"Nothing in your order yet."}),Ye.map((_,y)=>nn.qty[y]?H.jsxs("div",{className:"receipt-row",children:[H.jsxs("span",{children:[_.name," ×",nn.qty[y]]}),H.jsx("i",{}),H.jsx("span",{className:"mono",children:Mo(nn.qty[y]*_.price)})]},_.id):null)]}),H.jsxs("div",{className:"receipt-total",children:[H.jsx("span",{className:"mono",children:"Total price"}),H.jsx("span",{className:"display",children:Mo(l)})]})]}),H.jsxs("div",{className:"box-actions",children:[H.jsxs("button",{className:"pill solid",onClick:p,disabled:!s||!nn.pay,children:[H.jsx("span",{children:"Place order"}),H.jsx(vr,{})]}),s>0&&H.jsx("button",{className:"pill ghost",onClick:oy,children:H.jsx("span",{children:"Clear"})})]}),H.jsx("p",{className:"order-hint mono",children:s?nn.pay?"Demo order: nothing is charged":"Choose a payment method":"Add a sata to start your order"})]}),e&&H.jsx("div",{className:"order-done",role:"dialog","aria-modal":"true","aria-label":"Order successful",children:H.jsxs("div",{className:"order-done-card",children:[H.jsx("h3",{className:"serif",children:"Order successful!"}),H.jsxs("p",{className:"mono",children:[s," ",s===1?"item":"items"," · ",Mo(l)," · ",nn.pay]}),H.jsxs("div",{className:"order-done-links",children:[H.jsx("button",{className:"pill ghost",onClick:g,children:H.jsx("span",{children:"Back"})}),H.jsxs("button",{className:"pill solid",onClick:m,children:[H.jsx("span",{children:"Home"}),H.jsx(vr,{})]})]})]})})]})}const cr=ws;function aS(o,e){return tS(o,e)}function zC(){const o=De.useRef(null),e=De.useRef(null),i=De.useRef(null),s=De.useRef(null),l=De.useRef(null),c=De.useRef(null),[h,d]=De.useState(null),v=U=>{const N=o.current;if(!N)return;U=dn(U,0,cr-1);const T=N.getBoundingClientRect().top+window.scrollY,z=N.offsetHeight-window.innerHeight;xE(T+z*(U+.5)/cr,!0)},p=U=>v(_t.hero.target+U);De.useEffect(()=>{let U=-1,N="",T=0,z=performance.now();const L=Ns(F=>{const C=Math.min(.05,(F-z)/1e3);z=F;const w=o.current,I=e.current;if(!w||!I)return;const{p:Q,rect:st,vh:ft}=cy(w);_t.hero.target=Math.min(cr-1,Math.floor(Q*cr*.9999));const Y=_t.hero;if(Y.dragging?T=0:(T+=(-180*Y.pull-16*T)*C,Y.pull+=T*C,Math.abs(Y.pull)<.002&&Math.abs(T)<.01&&(Y.pull=T=0)),Y.hover+=((i.current?.matches(":hover")?1:0)-Y.hover)*(1-Math.exp(-C*6)),st.bottom<0||st.top>ft)return;const W=window.__tg?.engine;if(W?.hero&&i.current){const Nt=W.hero.pastryRect({x:0,y:0,w:window.innerWidth,h:ft});i.current.style.cssText=`left:${Nt.x}px;top:${Nt.y}px;width:${Nt.w}px;height:${Nt.h}px`}const rt=dn(Y.pos,0,cr-1),Z=Math.round(rt),xt=_t.ready&&Math.abs(rt-Z)<.08&&(Z>0||_t.intro>.7),St=xt?`${Z}`:"-";if(St!==N&&(N=St,I.querySelectorAll(".hero-copy").forEach(Nt=>{const ae=xt&&Number(Nt.dataset.k)===Z;Nt.classList.toggle("on",ae),Nt.setAttribute("aria-hidden",ae?"false":"true"),Nt.querySelectorAll("button").forEach(Se=>Se.setAttribute("tabindex",ae?"0":"-1"))})),I.classList.toggle("ready",_t.ready&&_t.intro>.4),Z!==U){U=Z;const Nt=Ye[Z];I.style.setProperty("--ink",Nt.ink),I.style.setProperty("--on",Nt.bg),s.current&&(s.current.textContent=String(Z+1)),I.querySelectorAll(".hero-rail button").forEach((ae,Se)=>ae.classList.toggle("cur",Se===Z)),_t.glFailed&&l.current&&(l.current.src=`media/whole-${Nt.id}.webp`,w.firstElementChild.style.background=`radial-gradient(70% 60% at 50% 45%, ${Nt.bg}, ${Nt.bg2})`)}}),O=F=>{if(F.key!=="ArrowLeft"&&F.key!=="ArrowRight")return;const C=F.target;if(C&&/INPUT|TEXTAREA|SELECT/.test(C.tagName))return;const w=o.current?.getBoundingClientRect();!w||w.top>1||w.bottom<window.innerHeight*.6||(F.preventDefault(),p(F.key==="ArrowRight"?1:-1))};return window.addEventListener("keydown",O),()=>{L(),window.removeEventListener("keydown",O)}},[]);const g=()=>Math.max(110,window.innerWidth*.16),m=U=>{if(!(Math.abs(_t.hero.pos-_t.hero.target)>.01)){c.current={x:U.clientX,y:U.clientY,id:U.pointerId,moved:!1,fired:!1};try{U.currentTarget.setPointerCapture(U.pointerId)}catch{}}},_=U=>{const N=c.current;if(!N||N.id!==U.pointerId||N.fired)return;const T=U.clientX-N.x,z=U.clientY-N.y;if(!N.moved&&Math.abs(T)>6&&Math.abs(T)>Math.abs(z)&&(N.moved=!0),!N.moved)return;_t.hero.dragging=!0;const L=_t.hero.target,O=T<0?1:-1,F=L+O>=0&&L+O<cr,C=Math.abs(T)/g();_t.hero.pull=Math.sign(T)*(F?C:Math.min(.6,C*.5)),F&&C>=1&&(N.fired=!0,_t.hero.dragging=!1,p(O))},y=U=>{const N=c.current;c.current=null,_t.hero.dragging=!1,!(!N||N.id!==U.pointerId)&&!N.moved&&!N.fired&&_t.hero.crunch.push({kind:"crunch",x:U.clientX,y:U.clientY,t:performance.now()})},E=De.useRef(null),A=U=>{U.target.closest("a,button,.tear-zone")||(E.current={x:U.clientX,y:U.clientY,id:U.pointerId})},M=U=>{const N=E.current;if(E.current=null,!N||N.id!==U.pointerId)return;const T=U.clientX-N.x,z=U.clientY-N.y;Math.abs(T)>56&&Math.abs(T)>Math.abs(z)*1.3&&p(T<0?1:-1)},S=(U,N)=>{const T=N.getBoundingClientRect(),z=aS(U,{x:T.left+T.width/2,y:T.top});d({k:z?U:-1,n:Lm(),key:performance.now()})};return H.jsx("section",{id:"pastries",ref:o,className:"hero","aria-label":"Three SATAGO sata",children:H.jsxs("div",{className:"hero-stick","data-stage":"hero",onPointerDown:A,onPointerUp:M,onPointerCancel:()=>E.current=null,children:[H.jsxs("h1",{className:"sr-only",children:[Ke.name,". ",Ke.line]}),H.jsx("img",{ref:l,className:"fb hero-fb",src:"media/whole-fish.webp",alt:"",loading:"lazy"}),H.jsx("div",{ref:i,className:"tear-zone","data-cursor":"tear",onPointerDown:m,onPointerMove:_,onPointerUp:y,onPointerCancel:y,"aria-hidden":!0}),H.jsxs("div",{ref:e,className:"hero-ui",style:{"--ink":Ye[0].ink,"--on":Ye[0].bg},children:[Ye.map((U,N)=>H.jsxs("div",{className:"hero-copy","data-k":N,"aria-hidden":"true",children:[H.jsxs("div",{className:"mono hero-meta fade",children:["N°",qu(N+1)," ",H.jsx("i",{children:"·"})," ",Ke.kicker]}),H.jsx("h2",{className:"hero-name serif",children:U.name.split(" ").map((T,z)=>H.jsxs(De.Fragment,{children:[z>0&&" ",H.jsx("span",{className:"word",style:{"--d":`${.04+z*.06}s`},children:H.jsx("span",{children:T})})]},z))}),H.jsx("p",{className:"hero-line fade",style:{"--d":"0.16s"},children:U.line}),H.jsx("p",{className:"hero-body fade",style:{"--d":"0.22s"},children:U.body}),H.jsxs("div",{className:"hero-buy fade",style:{"--d":"0.3s"},children:[H.jsxs("span",{className:"mono hero-specs",children:[Mo(U.price),H.jsx("br",{}),"per ",U.unit]}),H.jsxs("button",{className:"pill solid",tabIndex:-1,onClick:T=>S(N,T.currentTarget),children:[H.jsx("span",{children:"Order"}),H.jsx(vr,{})]})]})]},U.id)),H.jsxs("div",{className:"hero-hint mono","aria-hidden":!0,children:[H.jsx("svg",{width:"22",height:"12",viewBox:"0 0 22 12",fill:"none",children:H.jsx("path",{d:"M6 1 1 6l5 5M16 1l5 5-5 5M1 6h20",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})}),"pull to tear · ",H.jsx("span",{className:"hint-click",children:"click"}),H.jsx("span",{className:"hint-tap",children:"tap"})," to crunch"]}),H.jsx("nav",{className:"hero-rail","aria-label":"Choose a sata",children:Ye.map((U,N)=>H.jsxs("button",{className:N===0?"cur":"",onClick:()=>v(N),"aria-label":`${qu(N+1)} ${U.name}`,children:[H.jsx("img",{src:`media/whole-${U.id}-thumb.webp`,alt:"",draggable:!1}),H.jsx("span",{className:"mono",children:qu(N+1)})]},U.id))}),H.jsxs("div",{className:"hero-pager",children:[H.jsxs("div",{className:"mono",children:["Sata ",H.jsx("span",{ref:s,children:"1"})," · ",cr]}),H.jsxs("div",{className:"flex gap-2",children:[H.jsx("button",{className:"round",onClick:()=>p(-1),"aria-label":"Previous sata",children:H.jsx(vr,{dir:-1})}),H.jsx("button",{className:"round",onClick:()=>p(1),"aria-label":"Next sata",children:H.jsx(vr,{})})]})]}),h&&H.jsx("div",{className:"toast mono",role:"status",children:h.k>=0?H.jsxs(H.Fragment,{children:[Ye[h.k].name," added ",H.jsxs("b",{children:[h.n," in your order"]})]}):H.jsx(H.Fragment,{children:"That is the most we take online. Call us for more."})},h.key)]})]})})}function PC(){const o=De.useRef(null),e=De.useRef(null);De.useEffect(()=>{const c=!window.matchMedia("(hover: hover)").matches;return Ns(()=>{const h=o.current;if(!h)return;const d=h.getBoundingClientRect();if(!(d.bottom<0||d.top>window.innerHeight)&&(e.current&&(e.current.style.transform=`translate3d(${(-d.top*.12).toFixed(1)}px, 0, 0)`),h.querySelectorAll(".card").forEach((v,p)=>v.classList.toggle("hot",_t.cards[p].hover>.35)),c)){let v=-1,p=1e9;h.querySelectorAll(".card").forEach((g,m)=>{const _=g.getBoundingClientRect(),y=Math.abs(_.top+_.height/2-window.innerHeight/2);y<p&&(p=y,v=m)}),_t.cards.forEach((g,m)=>{g.target=m===v&&p<window.innerHeight*.3?1:0,g.px=.5,g.py=.55})}})},[]);const i=c=>h=>{h.pointerType==="mouse"&&(_t.cards[c].target=1,s(c)(h))},s=c=>h=>{const d=h.currentTarget.getBoundingClientRect();_t.cards[c].px=(h.clientX-d.left)/d.width,_t.cards[c].py=(h.clientY-d.top)/d.height},l=c=>()=>_t.cards[c].target=0;return H.jsxs("section",{id:"carte",ref:o,className:"carte","aria-label":"The menu",children:[H.jsxs("div",{className:"carte-head",children:[H.jsx("div",{ref:e,className:"display carte-ghost","aria-hidden":!0,children:"THE MENU THE MENU THE MENU"}),H.jsx("h2",{className:"display carte-word",children:"The Menu"}),H.jsx("p",{className:"carte-sub serif",children:"fish sata, fried sata and the complete set · grilled in banana leaf"})]}),H.jsx("div",{className:"cards",children:Ye.map((c,h)=>H.jsxs("article",{className:"card","data-stage":"card","data-k":h,style:{"--c":c.bg,"--c2":c.bg2,"--ink":c.ink,"--fink":c.floodInk,"--fglow":c.floodInk==="#2a1708"?"rgba(255,248,230,0.55)":"rgba(20,8,2,0.5)"},onPointerEnter:i(h),onPointerMove:s(h),onPointerLeave:l(h),children:[H.jsx("img",{className:"fb card-fb",src:`media/whole-${c.id}.webp`,alt:"",loading:"lazy"}),H.jsxs("div",{className:"card-top mono",children:[H.jsxs("span",{children:["N°",qu(h+1)]}),H.jsx("span",{children:"SATAGO"})]}),H.jsxs("div",{className:"card-bottom",children:[H.jsx("h3",{className:"serif card-name",children:c.name}),H.jsx("p",{className:"card-menu",children:c.menu}),H.jsxs("div",{className:"card-row",children:[H.jsxs("span",{className:"mono card-price",children:[Mo(c.price)," / ",c.unit==="set"?"set":"pieces"]}),H.jsxs("button",{className:"card-add",onClick:d=>(aS(h,{x:d.clientX,y:d.clientY}),mr("#box")),"aria-label":`Order ${c.name}`,children:[H.jsx("span",{className:"display",children:"Order"}),H.jsx("span",{className:"plus","aria-hidden":!0,children:"+"})]})]})]})]},c.id))})]})}function IC(){const o=De.useRef(null),e=De.useRef(null);return De.useEffect(()=>{const i=o.current,s=e.current,l=s.getContext("2d"),c=["media/flakes-gold.webp","media/flakes-crumb.webp"].map(w=>{const I=new Image;return I.src=w,I});let h=0,d=0,v=1,p=new Float32Array(0),g=new Float32Array(0),m=null;const _=[];let y=!1,E=0,A=performance.now(),M=!0;const S={x:-999,y:-999,vx:0,vy:0},U=()=>{v=Math.min(2,window.devicePixelRatio||1),h=i.clientWidth,d=i.clientHeight,s.width=Math.round(h*v),s.height=Math.round(d*v),s.style.width=`${h}px`,s.style.height=`${d}px`,m=document.createElement("canvas"),m.width=s.width,m.height=s.height;const w=m.getContext("2d");w.scale(v,v);let I=d*.9;const Q=rt=>`800 condensed ${rt}px "Bricolage Grotesque", "Arial Narrow", sans-serif`;w.font=Q(I);try{w.fontStretch="condensed",w.letterSpacing=`${(-.01*I).toFixed(1)}px`}catch{}const st=w.measureText(Ke.name);I=Math.min(I,I*h*.98/st.width),w.font=Q(I);const ft=w.measureText("H").actualBoundingBoxAscent||I*.7,Y=w.measureText(Ke.name).width;w.fillStyle=getComputedStyle(i).color||"#f6efe2",w.textBaseline="alphabetic",w.fillText(Ke.name,(h-Y)/2,d-(d-ft)*.12);const W=w.getImageData(0,0,m.width,m.height).data;p=new Float32Array(Math.ceil(h)).fill(d);for(let rt=0;rt<p.length;rt++){const Z=Math.min(m.width-1,Math.round(rt*v));for(let xt=0;xt<m.height;xt++)if(W[(xt*m.width+Z)*4+3]>128){p[rt]=xt/v;break}}g=new Float32Array(p),_.length=0,M=!0},N=()=>{g.set(p);for(const w of _){if(!w.rest)continue;const I=Math.max(0,Math.floor(w.x-w.s*.35)),Q=Math.min(g.length-1,Math.ceil(w.x+w.s*.35));for(let st=I;st<=Q;st++)g[st]=Math.min(g[st],w.y-w.s*.18)}M=!1},T=w=>g[Math.max(0,Math.min(g.length-1,Math.round(w)))]??d,z=w=>{const I=Math.min(.04,(w-A)/1e3);if(A=w,!y||!h)return;M&&N();const Q=_.reduce((ft,Y)=>ft+(Y.rest?1:0),0);if(!_t.reduced&&Q<520)for(E+=I*9;E>1;)E--,_.push({x:Math.random()*h,y:-30,vx:(Math.random()-.5)*20,vy:30+Math.random()*40,a:Math.random()*6.28,va:(Math.random()-.5)*4,s:13+Math.random()*15,cell:Math.floor(Math.random()*12),img:Math.random()<.25?1:0,rest:!1,t:0});let st=!1;for(let ft=_.length-1;ft>=0;ft--){const Y=_[ft],W=Y.x-S.x,rt=Y.y-S.y;if(W*W+rt*rt<2116&&Math.abs(S.vx)+Math.abs(S.vy)>40&&(Y.rest&&(st=!0),Y.rest=!1,Y.vx=S.vx*.6+W*2,Y.vy=Math.min(-60,S.vy*.4-120*Math.random()),Y.va=(Math.random()-.5)*14),Y.rest)continue;Y.vy+=260*I,Y.vx*=Math.exp(-I*1.5),Y.vx+=Math.sin(w*.0015+Y.cell)*8*I,Y.x+=Y.vx*I,Y.y+=Y.vy*I,Y.a+=Y.va*I;const xt=T(Y.x);if(Y.vy>0&&Y.y+Y.s*.2>=xt&&xt<d-2){const St=T(Y.x-Y.s*.6),Nt=T(Y.x+Y.s*.6);St-xt>Y.s*.5||Nt-xt>Y.s*.5?(Y.vx+=(St>Nt?-1:1)*60,Y.y=xt-Y.s*.2,Y.vy=0):(Y.y=xt-Y.s*.2,Y.rest=!0,Y.va=0,Y.a=(Math.random()-.5)*.6+(Y.cell%2?Math.PI:0),st=!0)}(Y.y>d+40||Y.x<-40||Y.x>h+40)&&_.splice(ft,1)}st&&(M=!0),S.vx*=.8,S.vy*=.8,l.setTransform(v,0,0,v,0,0),l.clearRect(0,0,h,d),m&&l.drawImage(m,0,0,h,d);for(const ft of _){const Y=c[ft.img];if(!Y.complete||!Y.naturalWidth)continue;const W=Y.naturalWidth;l.save(),l.translate(ft.x,ft.y),l.rotate(ft.a),l.drawImage(Y,0,ft.cell*W,W,W,-ft.s/2,-ft.s/2,ft.s,ft.s),l.restore()}},L=new ResizeObserver(U);L.observe(i),document.fonts.ready.then(U);const O=new IntersectionObserver(([w])=>y=w.isIntersecting);O.observe(i);const F=w=>{const I=i.getBoundingClientRect(),Q=w.clientX-I.left,st=w.clientY-I.top;S.vx=(Q-S.x)*30,S.vy=(st-S.y)*30,S.x=Q,S.y=st};i.addEventListener("pointermove",F),i.addEventListener("pointerleave",()=>S.x=S.y=-999);const C=Ns(z);return()=>{L.disconnect(),O.disconnect(),i.removeEventListener("pointermove",F),C()}},[]),H.jsx("div",{ref:o,className:"heap",children:H.jsx("canvas",{ref:e,"aria-hidden":!0})})}function BC(){return H.jsxs("footer",{id:"visit",className:"footer",children:[H.jsxs("div",{className:"ft-grid",children:[H.jsxs("div",{className:"ft-alert",children:[H.jsx("div",{className:"mono",children:"Contact us"}),H.jsx("p",{className:"serif ft-big",children:Ke.line}),H.jsxs("div",{className:"ft-form",children:[H.jsxs("a",{className:"pill solid",href:J1,children:[H.jsxs("span",{children:["Call ",Ke.phone]}),H.jsx(vr,{})]}),H.jsx("a",{className:"pill ghost",href:Z_,target:"_blank",rel:"noopener noreferrer",children:H.jsx("span",{children:"Directions"})})]})]}),H.jsxs("div",{className:"ft-col",children:[H.jsx("div",{className:"mono",children:"Opening hours"}),eE.hours.map(([o,e])=>H.jsxs("div",{className:"ft-hour",children:[H.jsx("span",{children:o}),H.jsx("i",{}),H.jsx("span",{className:"mono",children:e})]},o))]}),H.jsxs("div",{className:"ft-col",children:[H.jsx("div",{className:"mono",children:"Phone"}),H.jsx("a",{href:`tel:${Ke.tel}`,className:"ft-link",children:Ke.phone}),H.jsx("div",{className:"mono ft-sub",children:"Location"}),H.jsx("p",{className:"ft-addr",children:Ke.address}),H.jsx("a",{href:Z_,target:"_blank",rel:"noopener noreferrer",className:"ft-link",children:"Directions on Google Maps"}),H.jsx("a",{href:"#top",className:"ft-link",onClick:o=>(o.preventDefault(),mr("#top")),children:"Back to the top ↑"})]})]}),H.jsx("h2",{className:"sr-only",children:Ke.name}),H.jsx(IC,{}),H.jsxs("div",{className:"ft-base mono",children:[H.jsxs("span",{className:"flex items-center gap-2",children:[H.jsx(iS,{className:"h-3 w-auto"})," ",Ke.full," · ",Ke.kicker]}),H.jsx("span",{children:"Brush the crumbs off the letters."})]})]})}function FC(){return H.jsxs("section",{id:"about",className:"about","aria-label":"About us",children:[H.jsx("figure",{className:"about-photo",children:H.jsx("img",{src:"media/photo/about.webp",alt:"Sata grilling over charcoal",loading:"lazy"})}),H.jsxs("div",{className:"about-text",children:[H.jsx("div",{className:"mono",children:Mu.kicker}),H.jsx("h2",{className:"serif about-title",children:Mu.title}),H.jsx("i",{className:"about-rule","aria-hidden":!0}),H.jsx("p",{className:"about-body",children:Mu.body}),H.jsx("p",{className:"serif about-note",children:Mu.note})]})]})}function HC(){return H.jsxs("section",{id:"reviews",className:"reviews","aria-label":"Reviews",children:[H.jsx("div",{className:"reviews-bg","aria-hidden":!0,style:{backgroundImage:"url(media/photo/grill.webp)"}}),H.jsxs("div",{className:"reviews-in",children:[H.jsx("div",{className:"mono",children:"Reviews"}),H.jsx("h2",{className:"display reviews-title",children:"What our customers say"}),H.jsx("div",{className:"quotes",children:tE.map(o=>H.jsxs("figure",{className:"quote",children:[H.jsx("span",{className:"quote-mark serif","aria-hidden":!0,children:"“"}),H.jsx("blockquote",{className:"serif",children:o.text}),H.jsx("i",{"aria-hidden":!0}),H.jsx("figcaption",{className:"mono",children:o.name})]},o.name))})]})]})}const Sp=[0,1,3,9,27],xo=sf(5),VC=Array.from({length:14},(o,e)=>({x:xo()*100,y:xo()*100,s:28+xo()*46,cell:Math.floor(xo()*12),crumb:e%3===0,depth:.4+xo()*1.4,rot:xo()*360}));function GC(){const o=De.useRef(null),e=De.useRef(null);return De.useEffect(()=>Ns(()=>{const i=o.current;if(!i)return;const{p:s,rect:l,vh:c}=cy(i);l.bottom<-50||l.top>c+50||(i.querySelectorAll(".st-line").forEach((h,d)=>{const v=rn(s,.05+d*.03,.8+d*.03),p=Sp[Math.min(Sp.length-1,Math.floor(v*Sp.length*.9999))];if(h.dataset.n===String(p))return;h.dataset.n=String(p);const g=h.getBoundingClientRect().height;h.style.setProperty("--bh",`${(g/(2*p+1)).toFixed(3)}px`),h.style.setProperty("--shift",p?`${(.035+.12/(p+1)).toFixed(3)}em`:"0em")}),i.querySelectorAll(".st-flake").forEach(h=>{const d=Number(h.dataset.depth);h.style.transform=`translate3d(0, ${((.5-s)*60*d).toFixed(1)}vh, 0) rotate(${(Number(h.dataset.rot)+s*220*d).toFixed(1)}deg)`}))}),[]),H.jsx("section",{ref:o,className:"statement","aria-label":"Fish, coconut, ginger and chilli",children:H.jsxs("div",{className:"st-stick",children:[H.jsx("div",{className:"st-flakes","aria-hidden":!0,children:VC.map((i,s)=>H.jsx("i",{className:"st-flake","data-depth":i.depth,"data-rot":i.rot,style:{left:`${i.x}%`,top:`${i.y}%`,width:i.s*i.depth,height:i.s*i.depth,backgroundImage:`url(media/flakes-${i.crumb?"crumb":"gold"}.webp)`,backgroundPosition:`0 ${(i.cell/11*100).toFixed(3)}%`,filter:i.depth<.8?"blur(2px)":i.depth>1.5?"blur(1.5px)":void 0}},s))}),H.jsx("div",{className:"st-text",children:K_.lines.map((i,s)=>H.jsxs("div",{className:"st-line display","data-n":"-1",children:[H.jsx("span",{className:"st-ink",children:i}),H.jsx("span",{className:"st-butter","aria-hidden":!0,children:i})]},s))}),H.jsxs("div",{className:"st-foot",children:[H.jsx("p",{className:"st-note",children:K_.note}),H.jsxs("div",{className:"st-count",children:[H.jsx("span",{ref:e,className:"display",children:"11–9"}),H.jsx("span",{className:"mono",children:"daily · closed Friday"})]})]})]})})}function XC(){De.useEffect(()=>{const o=document.documentElement.style;let e="";const i=(s,l)=>{const c=document.getElementById(s)?.getBoundingClientRect();return!!c&&c.top<=l&&c.bottom>l};return Ns(()=>{let l=Ke.ink,c=Ke.paper;if(i("pastries",34)){const d=Ye[Math.round(dn(_t.hero.pos,0,Ye.length-1))];[l,c]=[d.ink,d.bg]}else i("turns",34)?[l,c]=_t.turns.p>.89?["#fff3df","#2a1708"]:["#f6efe2","#1c0f08"]:i("cut",34)?[l,c]=_t.cut.p>.95?[Ke.ink,Ke.paper]:["#f6efe2","#1c0f08"]:i("oven",34)?[l,c]=["#f6efe2","#1a120c"]:(i("visit",34)||i("about",34))&&([l,c]=[Ke.paper,Ke.ink]);!J_(c)&&!J_(l)&&(c="#ffffff");const h=l+c;h!==e&&(e=h,o.setProperty("--nav-ink",l),o.setProperty("--nav-on",c))})},[])}function kC(){const[o,e]=De.useState(0),[i,s]=De.useState(!1);return XC(),De.useEffect(()=>{const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches;_t.reduced=l,window.scrollTo(0,0);const c=_E(l);kd(!0);const h=document.createElement("canvas");h.id="stage",h.setAttribute("aria-hidden","true"),document.body.appendChild(h);let d=!0,v=null;const p=()=>{d&&(e(1),s(!0),kd(!1),SE(),v?.refreshTargets(),window.__tg={engine:v,state:_t})},g=m=>{d&&(console.warn("[satago] WebGL stage unavailable, showing still images instead.",m),_t.glFailed=!0,document.documentElement.classList.add("gl-failed"),h.remove(),p())};try{performance.mark("tg-ctx"),v=new TC(h),performance.measure("tg-context","tg-ctx"),v.init(m=>d&&e(m)).then(p,g)}catch(m){g(m)}return()=>{d=!1,v?.dispose(),h.remove(),c(),kd(!1)}},[]),H.jsxs(H.Fragment,{children:[H.jsx(UC,{progress:o,done:i}),H.jsx(LC,{}),H.jsx(NC,{}),H.jsx(DC,{}),H.jsxs("main",{id:"top",children:[H.jsx(zC,{}),H.jsx(GC,{}),H.jsx(FC,{}),H.jsx(PC,{}),H.jsx(OC,{}),H.jsx(HC,{})]}),H.jsx(BC,{})]})}"scrollRestoration"in history&&(history.scrollRestoration="manual");Q1.createRoot(document.getElementById("root")).render(H.jsx(De.StrictMode,{children:H.jsx(kC,{})}));
