function Jo(s,a){for(var n=0;n<a.length;n++){const e=a[n];if(typeof e!="string"&&!Array.isArray(e)){for(const l in e)if(l!=="default"&&!(l in s)){const r=Object.getOwnPropertyDescriptor(e,l);r&&Object.defineProperty(s,l,r.get?r:{enumerable:!0,get:()=>e[l]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))e(l);new MutationObserver(l=>{for(const r of l)if(r.type==="childList")for(const p of r.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&e(p)}).observe(document,{childList:!0,subtree:!0});function n(l){const r={};return l.integrity&&(r.integrity=l.integrity),l.referrerPolicy&&(r.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?r.credentials="include":l.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function e(l){if(l.ep)return;l.ep=!0;const r=n(l);fetch(l.href,r)}})();function su(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var _c={exports:{}},gt={},Cc={exports:{}},b={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ie=Symbol.for("react.element"),au=Symbol.for("react.portal"),nu=Symbol.for("react.fragment"),eu=Symbol.for("react.strict_mode"),tu=Symbol.for("react.profiler"),lu=Symbol.for("react.provider"),ru=Symbol.for("react.context"),pu=Symbol.for("react.forward_ref"),cu=Symbol.for("react.suspense"),iu=Symbol.for("react.memo"),ou=Symbol.for("react.lazy"),rp=Symbol.iterator;function uu(s){return s===null||typeof s!="object"?null:(s=rp&&s[rp]||s["@@iterator"],typeof s=="function"?s:null)}var Oc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ic=Object.assign,xc={};function fn(s,a,n){this.props=s,this.context=a,this.refs=xc,this.updater=n||Oc}fn.prototype.isReactComponent={};fn.prototype.setState=function(s,a){if(typeof s!="object"&&typeof s!="function"&&s!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,s,a,"setState")};fn.prototype.forceUpdate=function(s){this.updater.enqueueForceUpdate(this,s,"forceUpdate")};function Dc(){}Dc.prototype=fn.prototype;function pr(s,a,n){this.props=s,this.context=a,this.refs=xc,this.updater=n||Oc}var cr=pr.prototype=new Dc;cr.constructor=pr;Ic(cr,fn.prototype);cr.isPureReactComponent=!0;var pp=Array.isArray,Pc=Object.prototype.hasOwnProperty,ir={current:null},Nc={key:!0,ref:!0,__self:!0,__source:!0};function Rc(s,a,n){var e,l={},r=null,p=null;if(a!=null)for(e in a.ref!==void 0&&(p=a.ref),a.key!==void 0&&(r=""+a.key),a)Pc.call(a,e)&&!Nc.hasOwnProperty(e)&&(l[e]=a[e]);var c=arguments.length-2;if(c===1)l.children=n;else if(1<c){for(var i=Array(c),o=0;o<c;o++)i[o]=arguments[o+2];l.children=i}if(s&&s.defaultProps)for(e in c=s.defaultProps,c)l[e]===void 0&&(l[e]=c[e]);return{$$typeof:ie,type:s,key:r,ref:p,props:l,_owner:ir.current}}function du(s,a){return{$$typeof:ie,type:s.type,key:a,ref:s.ref,props:s.props,_owner:s._owner}}function or(s){return typeof s=="object"&&s!==null&&s.$$typeof===ie}function mu(s){var a={"=":"=0",":":"=2"};return"$"+s.replace(/[=:]/g,function(n){return a[n]})}var cp=/\/+/g;function Bt(s,a){return typeof s=="object"&&s!==null&&s.key!=null?mu(""+s.key):a.toString(36)}function be(s,a,n,e,l){var r=typeof s;(r==="undefined"||r==="boolean")&&(s=null);var p=!1;if(s===null)p=!0;else switch(r){case"string":case"number":p=!0;break;case"object":switch(s.$$typeof){case ie:case au:p=!0}}if(p)return p=s,l=l(p),s=e===""?"."+Bt(p,0):e,pp(l)?(n="",s!=null&&(n=s.replace(cp,"$&/")+"/"),be(l,a,n,"",function(o){return o})):l!=null&&(or(l)&&(l=du(l,n+(!l.key||p&&p.key===l.key?"":(""+l.key).replace(cp,"$&/")+"/")+s)),a.push(l)),1;if(p=0,e=e===""?".":e+":",pp(s))for(var c=0;c<s.length;c++){r=s[c];var i=e+Bt(r,c);p+=be(r,a,n,i,l)}else if(i=uu(s),typeof i=="function")for(s=i.call(s),c=0;!(r=s.next()).done;)r=r.value,i=e+Bt(r,c++),p+=be(r,a,n,i,l);else if(r==="object")throw a=String(s),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.");return p}function ke(s,a,n){if(s==null)return s;var e=[],l=0;return be(s,e,"","",function(r){return a.call(n,r,l++)}),e}function hu(s){if(s._status===-1){var a=s._result;a=a(),a.then(function(n){(s._status===0||s._status===-1)&&(s._status=1,s._result=n)},function(n){(s._status===0||s._status===-1)&&(s._status=2,s._result=n)}),s._status===-1&&(s._status=0,s._result=a)}if(s._status===1)return s._result.default;throw s._result}var hs={current:null},Fe={transition:null},fu={ReactCurrentDispatcher:hs,ReactCurrentBatchConfig:Fe,ReactCurrentOwner:ir};function Lc(){throw Error("act(...) is not supported in production builds of React.")}b.Children={map:ke,forEach:function(s,a,n){ke(s,function(){a.apply(this,arguments)},n)},count:function(s){var a=0;return ke(s,function(){a++}),a},toArray:function(s){return ke(s,function(a){return a})||[]},only:function(s){if(!or(s))throw Error("React.Children.only expected to receive a single React element child.");return s}};b.Component=fn;b.Fragment=nu;b.Profiler=tu;b.PureComponent=pr;b.StrictMode=eu;b.Suspense=cu;b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fu;b.act=Lc;b.cloneElement=function(s,a,n){if(s==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+s+".");var e=Ic({},s.props),l=s.key,r=s.ref,p=s._owner;if(a!=null){if(a.ref!==void 0&&(r=a.ref,p=ir.current),a.key!==void 0&&(l=""+a.key),s.type&&s.type.defaultProps)var c=s.type.defaultProps;for(i in a)Pc.call(a,i)&&!Nc.hasOwnProperty(i)&&(e[i]=a[i]===void 0&&c!==void 0?c[i]:a[i])}var i=arguments.length-2;if(i===1)e.children=n;else if(1<i){c=Array(i);for(var o=0;o<i;o++)c[o]=arguments[o+2];e.children=c}return{$$typeof:ie,type:s.type,key:l,ref:r,props:e,_owner:p}};b.createContext=function(s){return s={$$typeof:ru,_currentValue:s,_currentValue2:s,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},s.Provider={$$typeof:lu,_context:s},s.Consumer=s};b.createElement=Rc;b.createFactory=function(s){var a=Rc.bind(null,s);return a.type=s,a};b.createRef=function(){return{current:null}};b.forwardRef=function(s){return{$$typeof:pu,render:s}};b.isValidElement=or;b.lazy=function(s){return{$$typeof:ou,_payload:{_status:-1,_result:s},_init:hu}};b.memo=function(s,a){return{$$typeof:iu,type:s,compare:a===void 0?null:a}};b.startTransition=function(s){var a=Fe.transition;Fe.transition={};try{s()}finally{Fe.transition=a}};b.unstable_act=Lc;b.useCallback=function(s,a){return hs.current.useCallback(s,a)};b.useContext=function(s){return hs.current.useContext(s)};b.useDebugValue=function(){};b.useDeferredValue=function(s){return hs.current.useDeferredValue(s)};b.useEffect=function(s,a){return hs.current.useEffect(s,a)};b.useId=function(){return hs.current.useId()};b.useImperativeHandle=function(s,a,n){return hs.current.useImperativeHandle(s,a,n)};b.useInsertionEffect=function(s,a){return hs.current.useInsertionEffect(s,a)};b.useLayoutEffect=function(s,a){return hs.current.useLayoutEffect(s,a)};b.useMemo=function(s,a){return hs.current.useMemo(s,a)};b.useReducer=function(s,a,n){return hs.current.useReducer(s,a,n)};b.useRef=function(s){return hs.current.useRef(s)};b.useState=function(s){return hs.current.useState(s)};b.useSyncExternalStore=function(s,a,n){return hs.current.useSyncExternalStore(s,a,n)};b.useTransition=function(){return hs.current.useTransition()};b.version="18.3.1";Cc.exports=b;var S=Cc.exports;const jc=su(S),vu=Jo({__proto__:null,default:jc},[S]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wu=S,gu=Symbol.for("react.element"),ku=Symbol.for("react.fragment"),yu=Object.prototype.hasOwnProperty,Eu=wu.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Tu={key:!0,ref:!0,__self:!0,__source:!0};function bc(s,a,n){var e,l={},r=null,p=null;n!==void 0&&(r=""+n),a.key!==void 0&&(r=""+a.key),a.ref!==void 0&&(p=a.ref);for(e in a)yu.call(a,e)&&!Tu.hasOwnProperty(e)&&(l[e]=a[e]);if(s&&s.defaultProps)for(e in a=s.defaultProps,a)l[e]===void 0&&(l[e]=a[e]);return{$$typeof:gu,type:s,key:r,ref:p,props:l,_owner:Eu.current}}gt.Fragment=ku;gt.jsx=bc;gt.jsxs=bc;_c.exports=gt;var t=_c.exports,ul={},Fc={exports:{}},Cs={},Bc={exports:{}},Mc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(s){function a(O,R){var L=O.length;O.push(R);s:for(;0<L;){var X=L-1>>>1,as=O[X];if(0<l(as,R))O[X]=R,O[L]=as,L=X;else break s}}function n(O){return O.length===0?null:O[0]}function e(O){if(O.length===0)return null;var R=O[0],L=O.pop();if(L!==R){O[0]=L;s:for(var X=0,as=O.length,we=as>>>1;X<we;){var _a=2*(X+1)-1,Ft=O[_a],Ca=_a+1,ge=O[Ca];if(0>l(Ft,L))Ca<as&&0>l(ge,Ft)?(O[X]=ge,O[Ca]=L,X=Ca):(O[X]=Ft,O[_a]=L,X=_a);else if(Ca<as&&0>l(ge,L))O[X]=ge,O[Ca]=L,X=Ca;else break s}}return R}function l(O,R){var L=O.sortIndex-R.sortIndex;return L!==0?L:O.id-R.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;s.unstable_now=function(){return r.now()}}else{var p=Date,c=p.now();s.unstable_now=function(){return p.now()-c}}var i=[],o=[],f=1,h=null,v=3,E=!1,g=!1,k=!1,A=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(O){for(var R=n(o);R!==null;){if(R.callback===null)e(o);else if(R.startTime<=O)e(o),R.sortIndex=R.expirationTime,a(i,R);else break;R=n(o)}}function y(O){if(k=!1,m(O),!g)if(n(i)!==null)g=!0,jt(_);else{var R=n(o);R!==null&&bt(y,R.startTime-O)}}function _(O,R){g=!1,k&&(k=!1,d(P),P=-1),E=!0;var L=v;try{for(m(R),h=n(i);h!==null&&(!(h.expirationTime>R)||O&&!us());){var X=h.callback;if(typeof X=="function"){h.callback=null,v=h.priorityLevel;var as=X(h.expirationTime<=R);R=s.unstable_now(),typeof as=="function"?h.callback=as:h===n(i)&&e(i),m(R)}else e(i);h=n(i)}if(h!==null)var we=!0;else{var _a=n(o);_a!==null&&bt(y,_a.startTime-R),we=!1}return we}finally{h=null,v=L,E=!1}}var x=!1,D=null,P=-1,$=5,N=-1;function us(){return!(s.unstable_now()-N<$)}function En(){if(D!==null){var O=s.unstable_now();N=O;var R=!0;try{R=D(!0,O)}finally{R?Tn():(x=!1,D=null)}}else x=!1}var Tn;if(typeof u=="function")Tn=function(){u(En)};else if(typeof MessageChannel<"u"){var lp=new MessageChannel,Ko=lp.port2;lp.port1.onmessage=En,Tn=function(){Ko.postMessage(null)}}else Tn=function(){A(En,0)};function jt(O){D=O,x||(x=!0,Tn())}function bt(O,R){P=A(function(){O(s.unstable_now())},R)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(O){O.callback=null},s.unstable_continueExecution=function(){g||E||(g=!0,jt(_))},s.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<O?Math.floor(1e3/O):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return n(i)},s.unstable_next=function(O){switch(v){case 1:case 2:case 3:var R=3;break;default:R=v}var L=v;v=R;try{return O()}finally{v=L}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(O,R){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var L=v;v=O;try{return R()}finally{v=L}},s.unstable_scheduleCallback=function(O,R,L){var X=s.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?X+L:X):L=X,O){case 1:var as=-1;break;case 2:as=250;break;case 5:as=1073741823;break;case 4:as=1e4;break;default:as=5e3}return as=L+as,O={id:f++,callback:R,priorityLevel:O,startTime:L,expirationTime:as,sortIndex:-1},L>X?(O.sortIndex=L,a(o,O),n(i)===null&&O===n(o)&&(k?(d(P),P=-1):k=!0,bt(y,L-X))):(O.sortIndex=as,a(i,O),g||E||(g=!0,jt(_))),O},s.unstable_shouldYield=us,s.unstable_wrapCallback=function(O){var R=v;return function(){var L=v;v=R;try{return O.apply(this,arguments)}finally{v=L}}}})(Mc);Bc.exports=Mc;var Su=Bc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Au=S,_s=Su;function T(s){for(var a="https://reactjs.org/docs/error-decoder.html?invariant="+s,n=1;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+s+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Uc=new Set,Gn={};function Ua(s,a){pn(s,a),pn(s+"Capture",a)}function pn(s,a){for(Gn[s]=a,s=0;s<a.length;s++)Uc.add(a[s])}var Ks=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),dl=Object.prototype.hasOwnProperty,_u=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ip={},op={};function Cu(s){return dl.call(op,s)?!0:dl.call(ip,s)?!1:_u.test(s)?op[s]=!0:(ip[s]=!0,!1)}function Ou(s,a,n,e){if(n!==null&&n.type===0)return!1;switch(typeof a){case"function":case"symbol":return!0;case"boolean":return e?!1:n!==null?!n.acceptsBooleans:(s=s.toLowerCase().slice(0,5),s!=="data-"&&s!=="aria-");default:return!1}}function Iu(s,a,n,e){if(a===null||typeof a>"u"||Ou(s,a,n,e))return!0;if(e)return!1;if(n!==null)switch(n.type){case 3:return!a;case 4:return a===!1;case 5:return isNaN(a);case 6:return isNaN(a)||1>a}return!1}function fs(s,a,n,e,l,r,p){this.acceptsBooleans=a===2||a===3||a===4,this.attributeName=e,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=s,this.type=a,this.sanitizeURL=r,this.removeEmptyString=p}var rs={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(s){rs[s]=new fs(s,0,!1,s,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(s){var a=s[0];rs[a]=new fs(a,1,!1,s[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(s){rs[s]=new fs(s,2,!1,s.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(s){rs[s]=new fs(s,2,!1,s,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(s){rs[s]=new fs(s,3,!1,s.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(s){rs[s]=new fs(s,3,!0,s,null,!1,!1)});["capture","download"].forEach(function(s){rs[s]=new fs(s,4,!1,s,null,!1,!1)});["cols","rows","size","span"].forEach(function(s){rs[s]=new fs(s,6,!1,s,null,!1,!1)});["rowSpan","start"].forEach(function(s){rs[s]=new fs(s,5,!1,s.toLowerCase(),null,!1,!1)});var ur=/[\-:]([a-z])/g;function dr(s){return s[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(s){var a=s.replace(ur,dr);rs[a]=new fs(a,1,!1,s,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(s){var a=s.replace(ur,dr);rs[a]=new fs(a,1,!1,s,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(s){var a=s.replace(ur,dr);rs[a]=new fs(a,1,!1,s,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(s){rs[s]=new fs(s,1,!1,s.toLowerCase(),null,!1,!1)});rs.xlinkHref=new fs("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(s){rs[s]=new fs(s,1,!1,s.toLowerCase(),null,!0,!0)});function mr(s,a,n,e){var l=rs.hasOwnProperty(a)?rs[a]:null;(l!==null?l.type!==0:e||!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(Iu(a,n,l,e)&&(n=null),e||l===null?Cu(a)&&(n===null?s.removeAttribute(a):s.setAttribute(a,""+n)):l.mustUseProperty?s[l.propertyName]=n===null?l.type===3?!1:"":n:(a=l.attributeName,e=l.attributeNamespace,n===null?s.removeAttribute(a):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,e?s.setAttributeNS(e,a,n):s.setAttribute(a,n))))}var na=Au.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ye=Symbol.for("react.element"),za=Symbol.for("react.portal"),Ga=Symbol.for("react.fragment"),hr=Symbol.for("react.strict_mode"),ml=Symbol.for("react.profiler"),Hc=Symbol.for("react.provider"),Vc=Symbol.for("react.context"),fr=Symbol.for("react.forward_ref"),hl=Symbol.for("react.suspense"),fl=Symbol.for("react.suspense_list"),vr=Symbol.for("react.memo"),ta=Symbol.for("react.lazy"),zc=Symbol.for("react.offscreen"),up=Symbol.iterator;function Sn(s){return s===null||typeof s!="object"?null:(s=up&&s[up]||s["@@iterator"],typeof s=="function"?s:null)}var Y=Object.assign,Mt;function Pn(s){if(Mt===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);Mt=a&&a[1]||""}return`
`+Mt+s}var Ut=!1;function Ht(s,a){if(!s||Ut)return"";Ut=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(a)if(a=function(){throw Error()},Object.defineProperty(a.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(a,[])}catch(o){var e=o}Reflect.construct(s,[],a)}else{try{a.call()}catch(o){e=o}s.call(a.prototype)}else{try{throw Error()}catch(o){e=o}s()}}catch(o){if(o&&e&&typeof o.stack=="string"){for(var l=o.stack.split(`
`),r=e.stack.split(`
`),p=l.length-1,c=r.length-1;1<=p&&0<=c&&l[p]!==r[c];)c--;for(;1<=p&&0<=c;p--,c--)if(l[p]!==r[c]){if(p!==1||c!==1)do if(p--,c--,0>c||l[p]!==r[c]){var i=`
`+l[p].replace(" at new "," at ");return s.displayName&&i.includes("<anonymous>")&&(i=i.replace("<anonymous>",s.displayName)),i}while(1<=p&&0<=c);break}}}finally{Ut=!1,Error.prepareStackTrace=n}return(s=s?s.displayName||s.name:"")?Pn(s):""}function xu(s){switch(s.tag){case 5:return Pn(s.type);case 16:return Pn("Lazy");case 13:return Pn("Suspense");case 19:return Pn("SuspenseList");case 0:case 2:case 15:return s=Ht(s.type,!1),s;case 11:return s=Ht(s.type.render,!1),s;case 1:return s=Ht(s.type,!0),s;default:return""}}function vl(s){if(s==null)return null;if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s;switch(s){case Ga:return"Fragment";case za:return"Portal";case ml:return"Profiler";case hr:return"StrictMode";case hl:return"Suspense";case fl:return"SuspenseList"}if(typeof s=="object")switch(s.$$typeof){case Vc:return(s.displayName||"Context")+".Consumer";case Hc:return(s._context.displayName||"Context")+".Provider";case fr:var a=s.render;return s=s.displayName,s||(s=a.displayName||a.name||"",s=s!==""?"ForwardRef("+s+")":"ForwardRef"),s;case vr:return a=s.displayName||null,a!==null?a:vl(s.type)||"Memo";case ta:a=s._payload,s=s._init;try{return vl(s(a))}catch{}}return null}function Du(s){var a=s.type;switch(s.tag){case 24:return"Cache";case 9:return(a.displayName||"Context")+".Consumer";case 10:return(a._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return s=a.render,s=s.displayName||s.name||"",a.displayName||(s!==""?"ForwardRef("+s+")":"ForwardRef");case 7:return"Fragment";case 5:return a;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return vl(a);case 8:return a===hr?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof a=="function")return a.displayName||a.name||null;if(typeof a=="string")return a}return null}function ka(s){switch(typeof s){case"boolean":case"number":case"string":case"undefined":return s;case"object":return s;default:return""}}function Gc(s){var a=s.type;return(s=s.nodeName)&&s.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Pu(s){var a=Gc(s)?"checked":"value",n=Object.getOwnPropertyDescriptor(s.constructor.prototype,a),e=""+s[a];if(!s.hasOwnProperty(a)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,r=n.set;return Object.defineProperty(s,a,{configurable:!0,get:function(){return l.call(this)},set:function(p){e=""+p,r.call(this,p)}}),Object.defineProperty(s,a,{enumerable:n.enumerable}),{getValue:function(){return e},setValue:function(p){e=""+p},stopTracking:function(){s._valueTracker=null,delete s[a]}}}}function Ee(s){s._valueTracker||(s._valueTracker=Pu(s))}function Wc(s){if(!s)return!1;var a=s._valueTracker;if(!a)return!0;var n=a.getValue(),e="";return s&&(e=Gc(s)?s.checked?"true":"false":s.value),s=e,s!==n?(a.setValue(s),!0):!1}function Ze(s){if(s=s||(typeof document<"u"?document:void 0),typeof s>"u")return null;try{return s.activeElement||s.body}catch{return s.body}}function wl(s,a){var n=a.checked;return Y({},a,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??s._wrapperState.initialChecked})}function dp(s,a){var n=a.defaultValue==null?"":a.defaultValue,e=a.checked!=null?a.checked:a.defaultChecked;n=ka(a.value!=null?a.value:n),s._wrapperState={initialChecked:e,initialValue:n,controlled:a.type==="checkbox"||a.type==="radio"?a.checked!=null:a.value!=null}}function Yc(s,a){a=a.checked,a!=null&&mr(s,"checked",a,!1)}function gl(s,a){Yc(s,a);var n=ka(a.value),e=a.type;if(n!=null)e==="number"?(n===0&&s.value===""||s.value!=n)&&(s.value=""+n):s.value!==""+n&&(s.value=""+n);else if(e==="submit"||e==="reset"){s.removeAttribute("value");return}a.hasOwnProperty("value")?kl(s,a.type,n):a.hasOwnProperty("defaultValue")&&kl(s,a.type,ka(a.defaultValue)),a.checked==null&&a.defaultChecked!=null&&(s.defaultChecked=!!a.defaultChecked)}function mp(s,a,n){if(a.hasOwnProperty("value")||a.hasOwnProperty("defaultValue")){var e=a.type;if(!(e!=="submit"&&e!=="reset"||a.value!==void 0&&a.value!==null))return;a=""+s._wrapperState.initialValue,n||a===s.value||(s.value=a),s.defaultValue=a}n=s.name,n!==""&&(s.name=""),s.defaultChecked=!!s._wrapperState.initialChecked,n!==""&&(s.name=n)}function kl(s,a,n){(a!=="number"||Ze(s.ownerDocument)!==s)&&(n==null?s.defaultValue=""+s._wrapperState.initialValue:s.defaultValue!==""+n&&(s.defaultValue=""+n))}var Nn=Array.isArray;function an(s,a,n,e){if(s=s.options,a){a={};for(var l=0;l<n.length;l++)a["$"+n[l]]=!0;for(n=0;n<s.length;n++)l=a.hasOwnProperty("$"+s[n].value),s[n].selected!==l&&(s[n].selected=l),l&&e&&(s[n].defaultSelected=!0)}else{for(n=""+ka(n),a=null,l=0;l<s.length;l++){if(s[l].value===n){s[l].selected=!0,e&&(s[l].defaultSelected=!0);return}a!==null||s[l].disabled||(a=s[l])}a!==null&&(a.selected=!0)}}function yl(s,a){if(a.dangerouslySetInnerHTML!=null)throw Error(T(91));return Y({},a,{value:void 0,defaultValue:void 0,children:""+s._wrapperState.initialValue})}function hp(s,a){var n=a.value;if(n==null){if(n=a.children,a=a.defaultValue,n!=null){if(a!=null)throw Error(T(92));if(Nn(n)){if(1<n.length)throw Error(T(93));n=n[0]}a=n}a==null&&(a=""),n=a}s._wrapperState={initialValue:ka(n)}}function $c(s,a){var n=ka(a.value),e=ka(a.defaultValue);n!=null&&(n=""+n,n!==s.value&&(s.value=n),a.defaultValue==null&&s.defaultValue!==n&&(s.defaultValue=n)),e!=null&&(s.defaultValue=""+e)}function fp(s){var a=s.textContent;a===s._wrapperState.initialValue&&a!==""&&a!==null&&(s.value=a)}function Zc(s){switch(s){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function El(s,a){return s==null||s==="http://www.w3.org/1999/xhtml"?Zc(a):s==="http://www.w3.org/2000/svg"&&a==="foreignObject"?"http://www.w3.org/1999/xhtml":s}var Te,Xc=function(s){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(a,n,e,l){MSApp.execUnsafeLocalFunction(function(){return s(a,n,e,l)})}:s}(function(s,a){if(s.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in s)s.innerHTML=a;else{for(Te=Te||document.createElement("div"),Te.innerHTML="<svg>"+a.valueOf().toString()+"</svg>",a=Te.firstChild;s.firstChild;)s.removeChild(s.firstChild);for(;a.firstChild;)s.appendChild(a.firstChild)}});function Wn(s,a){if(a){var n=s.firstChild;if(n&&n===s.lastChild&&n.nodeType===3){n.nodeValue=a;return}}s.textContent=a}var jn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Nu=["Webkit","ms","Moz","O"];Object.keys(jn).forEach(function(s){Nu.forEach(function(a){a=a+s.charAt(0).toUpperCase()+s.substring(1),jn[a]=jn[s]})});function Qc(s,a,n){return a==null||typeof a=="boolean"||a===""?"":n||typeof a!="number"||a===0||jn.hasOwnProperty(s)&&jn[s]?(""+a).trim():a+"px"}function qc(s,a){s=s.style;for(var n in a)if(a.hasOwnProperty(n)){var e=n.indexOf("--")===0,l=Qc(n,a[n],e);n==="float"&&(n="cssFloat"),e?s.setProperty(n,l):s[n]=l}}var Ru=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Tl(s,a){if(a){if(Ru[s]&&(a.children!=null||a.dangerouslySetInnerHTML!=null))throw Error(T(137,s));if(a.dangerouslySetInnerHTML!=null){if(a.children!=null)throw Error(T(60));if(typeof a.dangerouslySetInnerHTML!="object"||!("__html"in a.dangerouslySetInnerHTML))throw Error(T(61))}if(a.style!=null&&typeof a.style!="object")throw Error(T(62))}}function Sl(s,a){if(s.indexOf("-")===-1)return typeof a.is=="string";switch(s){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Al=null;function wr(s){return s=s.target||s.srcElement||window,s.correspondingUseElement&&(s=s.correspondingUseElement),s.nodeType===3?s.parentNode:s}var _l=null,nn=null,en=null;function vp(s){if(s=de(s)){if(typeof _l!="function")throw Error(T(280));var a=s.stateNode;a&&(a=St(a),_l(s.stateNode,s.type,a))}}function Kc(s){nn?en?en.push(s):en=[s]:nn=s}function Jc(){if(nn){var s=nn,a=en;if(en=nn=null,vp(s),a)for(s=0;s<a.length;s++)vp(a[s])}}function si(s,a){return s(a)}function ai(){}var Vt=!1;function ni(s,a,n){if(Vt)return s(a,n);Vt=!0;try{return si(s,a,n)}finally{Vt=!1,(nn!==null||en!==null)&&(ai(),Jc())}}function Yn(s,a){var n=s.stateNode;if(n===null)return null;var e=St(n);if(e===null)return null;n=e[a];s:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(e=!e.disabled)||(s=s.type,e=!(s==="button"||s==="input"||s==="select"||s==="textarea")),s=!e;break s;default:s=!1}if(s)return null;if(n&&typeof n!="function")throw Error(T(231,a,typeof n));return n}var Cl=!1;if(Ks)try{var An={};Object.defineProperty(An,"passive",{get:function(){Cl=!0}}),window.addEventListener("test",An,An),window.removeEventListener("test",An,An)}catch{Cl=!1}function Lu(s,a,n,e,l,r,p,c,i){var o=Array.prototype.slice.call(arguments,3);try{a.apply(n,o)}catch(f){this.onError(f)}}var bn=!1,Xe=null,Qe=!1,Ol=null,ju={onError:function(s){bn=!0,Xe=s}};function bu(s,a,n,e,l,r,p,c,i){bn=!1,Xe=null,Lu.apply(ju,arguments)}function Fu(s,a,n,e,l,r,p,c,i){if(bu.apply(this,arguments),bn){if(bn){var o=Xe;bn=!1,Xe=null}else throw Error(T(198));Qe||(Qe=!0,Ol=o)}}function Ha(s){var a=s,n=s;if(s.alternate)for(;a.return;)a=a.return;else{s=a;do a=s,a.flags&4098&&(n=a.return),s=a.return;while(s)}return a.tag===3?n:null}function ei(s){if(s.tag===13){var a=s.memoizedState;if(a===null&&(s=s.alternate,s!==null&&(a=s.memoizedState)),a!==null)return a.dehydrated}return null}function wp(s){if(Ha(s)!==s)throw Error(T(188))}function Bu(s){var a=s.alternate;if(!a){if(a=Ha(s),a===null)throw Error(T(188));return a!==s?null:s}for(var n=s,e=a;;){var l=n.return;if(l===null)break;var r=l.alternate;if(r===null){if(e=l.return,e!==null){n=e;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===n)return wp(l),s;if(r===e)return wp(l),a;r=r.sibling}throw Error(T(188))}if(n.return!==e.return)n=l,e=r;else{for(var p=!1,c=l.child;c;){if(c===n){p=!0,n=l,e=r;break}if(c===e){p=!0,e=l,n=r;break}c=c.sibling}if(!p){for(c=r.child;c;){if(c===n){p=!0,n=r,e=l;break}if(c===e){p=!0,e=r,n=l;break}c=c.sibling}if(!p)throw Error(T(189))}}if(n.alternate!==e)throw Error(T(190))}if(n.tag!==3)throw Error(T(188));return n.stateNode.current===n?s:a}function ti(s){return s=Bu(s),s!==null?li(s):null}function li(s){if(s.tag===5||s.tag===6)return s;for(s=s.child;s!==null;){var a=li(s);if(a!==null)return a;s=s.sibling}return null}var ri=_s.unstable_scheduleCallback,gp=_s.unstable_cancelCallback,Mu=_s.unstable_shouldYield,Uu=_s.unstable_requestPaint,Q=_s.unstable_now,Hu=_s.unstable_getCurrentPriorityLevel,gr=_s.unstable_ImmediatePriority,pi=_s.unstable_UserBlockingPriority,qe=_s.unstable_NormalPriority,Vu=_s.unstable_LowPriority,ci=_s.unstable_IdlePriority,kt=null,Ws=null;function zu(s){if(Ws&&typeof Ws.onCommitFiberRoot=="function")try{Ws.onCommitFiberRoot(kt,s,void 0,(s.current.flags&128)===128)}catch{}}var Bs=Math.clz32?Math.clz32:Yu,Gu=Math.log,Wu=Math.LN2;function Yu(s){return s>>>=0,s===0?32:31-(Gu(s)/Wu|0)|0}var Se=64,Ae=4194304;function Rn(s){switch(s&-s){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return s&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return s}}function Ke(s,a){var n=s.pendingLanes;if(n===0)return 0;var e=0,l=s.suspendedLanes,r=s.pingedLanes,p=n&268435455;if(p!==0){var c=p&~l;c!==0?e=Rn(c):(r&=p,r!==0&&(e=Rn(r)))}else p=n&~l,p!==0?e=Rn(p):r!==0&&(e=Rn(r));if(e===0)return 0;if(a!==0&&a!==e&&!(a&l)&&(l=e&-e,r=a&-a,l>=r||l===16&&(r&4194240)!==0))return a;if(e&4&&(e|=n&16),a=s.entangledLanes,a!==0)for(s=s.entanglements,a&=e;0<a;)n=31-Bs(a),l=1<<n,e|=s[n],a&=~l;return e}function $u(s,a){switch(s){case 1:case 2:case 4:return a+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zu(s,a){for(var n=s.suspendedLanes,e=s.pingedLanes,l=s.expirationTimes,r=s.pendingLanes;0<r;){var p=31-Bs(r),c=1<<p,i=l[p];i===-1?(!(c&n)||c&e)&&(l[p]=$u(c,a)):i<=a&&(s.expiredLanes|=c),r&=~c}}function Il(s){return s=s.pendingLanes&-1073741825,s!==0?s:s&1073741824?1073741824:0}function ii(){var s=Se;return Se<<=1,!(Se&4194240)&&(Se=64),s}function zt(s){for(var a=[],n=0;31>n;n++)a.push(s);return a}function oe(s,a,n){s.pendingLanes|=a,a!==536870912&&(s.suspendedLanes=0,s.pingedLanes=0),s=s.eventTimes,a=31-Bs(a),s[a]=n}function Xu(s,a){var n=s.pendingLanes&~a;s.pendingLanes=a,s.suspendedLanes=0,s.pingedLanes=0,s.expiredLanes&=a,s.mutableReadLanes&=a,s.entangledLanes&=a,a=s.entanglements;var e=s.eventTimes;for(s=s.expirationTimes;0<n;){var l=31-Bs(n),r=1<<l;a[l]=0,e[l]=-1,s[l]=-1,n&=~r}}function kr(s,a){var n=s.entangledLanes|=a;for(s=s.entanglements;n;){var e=31-Bs(n),l=1<<e;l&a|s[e]&a&&(s[e]|=a),n&=~l}}var B=0;function oi(s){return s&=-s,1<s?4<s?s&268435455?16:536870912:4:1}var ui,yr,di,mi,hi,xl=!1,_e=[],ua=null,da=null,ma=null,$n=new Map,Zn=new Map,ra=[],Qu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function kp(s,a){switch(s){case"focusin":case"focusout":ua=null;break;case"dragenter":case"dragleave":da=null;break;case"mouseover":case"mouseout":ma=null;break;case"pointerover":case"pointerout":$n.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zn.delete(a.pointerId)}}function _n(s,a,n,e,l,r){return s===null||s.nativeEvent!==r?(s={blockedOn:a,domEventName:n,eventSystemFlags:e,nativeEvent:r,targetContainers:[l]},a!==null&&(a=de(a),a!==null&&yr(a)),s):(s.eventSystemFlags|=e,a=s.targetContainers,l!==null&&a.indexOf(l)===-1&&a.push(l),s)}function qu(s,a,n,e,l){switch(a){case"focusin":return ua=_n(ua,s,a,n,e,l),!0;case"dragenter":return da=_n(da,s,a,n,e,l),!0;case"mouseover":return ma=_n(ma,s,a,n,e,l),!0;case"pointerover":var r=l.pointerId;return $n.set(r,_n($n.get(r)||null,s,a,n,e,l)),!0;case"gotpointercapture":return r=l.pointerId,Zn.set(r,_n(Zn.get(r)||null,s,a,n,e,l)),!0}return!1}function fi(s){var a=xa(s.target);if(a!==null){var n=Ha(a);if(n!==null){if(a=n.tag,a===13){if(a=ei(n),a!==null){s.blockedOn=a,hi(s.priority,function(){di(n)});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){s.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}s.blockedOn=null}function Be(s){if(s.blockedOn!==null)return!1;for(var a=s.targetContainers;0<a.length;){var n=Dl(s.domEventName,s.eventSystemFlags,a[0],s.nativeEvent);if(n===null){n=s.nativeEvent;var e=new n.constructor(n.type,n);Al=e,n.target.dispatchEvent(e),Al=null}else return a=de(n),a!==null&&yr(a),s.blockedOn=n,!1;a.shift()}return!0}function yp(s,a,n){Be(s)&&n.delete(a)}function Ku(){xl=!1,ua!==null&&Be(ua)&&(ua=null),da!==null&&Be(da)&&(da=null),ma!==null&&Be(ma)&&(ma=null),$n.forEach(yp),Zn.forEach(yp)}function Cn(s,a){s.blockedOn===a&&(s.blockedOn=null,xl||(xl=!0,_s.unstable_scheduleCallback(_s.unstable_NormalPriority,Ku)))}function Xn(s){function a(l){return Cn(l,s)}if(0<_e.length){Cn(_e[0],s);for(var n=1;n<_e.length;n++){var e=_e[n];e.blockedOn===s&&(e.blockedOn=null)}}for(ua!==null&&Cn(ua,s),da!==null&&Cn(da,s),ma!==null&&Cn(ma,s),$n.forEach(a),Zn.forEach(a),n=0;n<ra.length;n++)e=ra[n],e.blockedOn===s&&(e.blockedOn=null);for(;0<ra.length&&(n=ra[0],n.blockedOn===null);)fi(n),n.blockedOn===null&&ra.shift()}var tn=na.ReactCurrentBatchConfig,Je=!0;function Ju(s,a,n,e){var l=B,r=tn.transition;tn.transition=null;try{B=1,Er(s,a,n,e)}finally{B=l,tn.transition=r}}function sd(s,a,n,e){var l=B,r=tn.transition;tn.transition=null;try{B=4,Er(s,a,n,e)}finally{B=l,tn.transition=r}}function Er(s,a,n,e){if(Je){var l=Dl(s,a,n,e);if(l===null)Jt(s,a,e,st,n),kp(s,e);else if(qu(l,s,a,n,e))e.stopPropagation();else if(kp(s,e),a&4&&-1<Qu.indexOf(s)){for(;l!==null;){var r=de(l);if(r!==null&&ui(r),r=Dl(s,a,n,e),r===null&&Jt(s,a,e,st,n),r===l)break;l=r}l!==null&&e.stopPropagation()}else Jt(s,a,e,null,n)}}var st=null;function Dl(s,a,n,e){if(st=null,s=wr(e),s=xa(s),s!==null)if(a=Ha(s),a===null)s=null;else if(n=a.tag,n===13){if(s=ei(a),s!==null)return s;s=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;s=null}else a!==s&&(s=null);return st=s,null}function vi(s){switch(s){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Hu()){case gr:return 1;case pi:return 4;case qe:case Vu:return 16;case ci:return 536870912;default:return 16}default:return 16}}var ca=null,Tr=null,Me=null;function wi(){if(Me)return Me;var s,a=Tr,n=a.length,e,l="value"in ca?ca.value:ca.textContent,r=l.length;for(s=0;s<n&&a[s]===l[s];s++);var p=n-s;for(e=1;e<=p&&a[n-e]===l[r-e];e++);return Me=l.slice(s,1<e?1-e:void 0)}function Ue(s){var a=s.keyCode;return"charCode"in s?(s=s.charCode,s===0&&a===13&&(s=13)):s=a,s===10&&(s=13),32<=s||s===13?s:0}function Ce(){return!0}function Ep(){return!1}function Os(s){function a(n,e,l,r,p){this._reactName=n,this._targetInst=l,this.type=e,this.nativeEvent=r,this.target=p,this.currentTarget=null;for(var c in s)s.hasOwnProperty(c)&&(n=s[c],this[c]=n?n(r):r[c]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ce:Ep,this.isPropagationStopped=Ep,this}return Y(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ce)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ce)},persist:function(){},isPersistent:Ce}),a}var vn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(s){return s.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sr=Os(vn),ue=Y({},vn,{view:0,detail:0}),ad=Os(ue),Gt,Wt,On,yt=Y({},ue,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ar,button:0,buttons:0,relatedTarget:function(s){return s.relatedTarget===void 0?s.fromElement===s.srcElement?s.toElement:s.fromElement:s.relatedTarget},movementX:function(s){return"movementX"in s?s.movementX:(s!==On&&(On&&s.type==="mousemove"?(Gt=s.screenX-On.screenX,Wt=s.screenY-On.screenY):Wt=Gt=0,On=s),Gt)},movementY:function(s){return"movementY"in s?s.movementY:Wt}}),Tp=Os(yt),nd=Y({},yt,{dataTransfer:0}),ed=Os(nd),td=Y({},ue,{relatedTarget:0}),Yt=Os(td),ld=Y({},vn,{animationName:0,elapsedTime:0,pseudoElement:0}),rd=Os(ld),pd=Y({},vn,{clipboardData:function(s){return"clipboardData"in s?s.clipboardData:window.clipboardData}}),cd=Os(pd),id=Y({},vn,{data:0}),Sp=Os(id),od={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ud={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function md(s){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(s):(s=dd[s])?!!a[s]:!1}function Ar(){return md}var hd=Y({},ue,{key:function(s){if(s.key){var a=od[s.key]||s.key;if(a!=="Unidentified")return a}return s.type==="keypress"?(s=Ue(s),s===13?"Enter":String.fromCharCode(s)):s.type==="keydown"||s.type==="keyup"?ud[s.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ar,charCode:function(s){return s.type==="keypress"?Ue(s):0},keyCode:function(s){return s.type==="keydown"||s.type==="keyup"?s.keyCode:0},which:function(s){return s.type==="keypress"?Ue(s):s.type==="keydown"||s.type==="keyup"?s.keyCode:0}}),fd=Os(hd),vd=Y({},yt,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ap=Os(vd),wd=Y({},ue,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ar}),gd=Os(wd),kd=Y({},vn,{propertyName:0,elapsedTime:0,pseudoElement:0}),yd=Os(kd),Ed=Y({},yt,{deltaX:function(s){return"deltaX"in s?s.deltaX:"wheelDeltaX"in s?-s.wheelDeltaX:0},deltaY:function(s){return"deltaY"in s?s.deltaY:"wheelDeltaY"in s?-s.wheelDeltaY:"wheelDelta"in s?-s.wheelDelta:0},deltaZ:0,deltaMode:0}),Td=Os(Ed),Sd=[9,13,27,32],_r=Ks&&"CompositionEvent"in window,Fn=null;Ks&&"documentMode"in document&&(Fn=document.documentMode);var Ad=Ks&&"TextEvent"in window&&!Fn,gi=Ks&&(!_r||Fn&&8<Fn&&11>=Fn),_p=" ",Cp=!1;function ki(s,a){switch(s){case"keyup":return Sd.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yi(s){return s=s.detail,typeof s=="object"&&"data"in s?s.data:null}var Wa=!1;function _d(s,a){switch(s){case"compositionend":return yi(a);case"keypress":return a.which!==32?null:(Cp=!0,_p);case"textInput":return s=a.data,s===_p&&Cp?null:s;default:return null}}function Cd(s,a){if(Wa)return s==="compositionend"||!_r&&ki(s,a)?(s=wi(),Me=Tr=ca=null,Wa=!1,s):null;switch(s){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return gi&&a.locale!=="ko"?null:a.data;default:return null}}var Od={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Op(s){var a=s&&s.nodeName&&s.nodeName.toLowerCase();return a==="input"?!!Od[s.type]:a==="textarea"}function Ei(s,a,n,e){Kc(e),a=at(a,"onChange"),0<a.length&&(n=new Sr("onChange","change",null,n,e),s.push({event:n,listeners:a}))}var Bn=null,Qn=null;function Id(s){Ni(s,0)}function Et(s){var a=Za(s);if(Wc(a))return s}function xd(s,a){if(s==="change")return a}var Ti=!1;if(Ks){var $t;if(Ks){var Zt="oninput"in document;if(!Zt){var Ip=document.createElement("div");Ip.setAttribute("oninput","return;"),Zt=typeof Ip.oninput=="function"}$t=Zt}else $t=!1;Ti=$t&&(!document.documentMode||9<document.documentMode)}function xp(){Bn&&(Bn.detachEvent("onpropertychange",Si),Qn=Bn=null)}function Si(s){if(s.propertyName==="value"&&Et(Qn)){var a=[];Ei(a,Qn,s,wr(s)),ni(Id,a)}}function Dd(s,a,n){s==="focusin"?(xp(),Bn=a,Qn=n,Bn.attachEvent("onpropertychange",Si)):s==="focusout"&&xp()}function Pd(s){if(s==="selectionchange"||s==="keyup"||s==="keydown")return Et(Qn)}function Nd(s,a){if(s==="click")return Et(a)}function Rd(s,a){if(s==="input"||s==="change")return Et(a)}function Ld(s,a){return s===a&&(s!==0||1/s===1/a)||s!==s&&a!==a}var Us=typeof Object.is=="function"?Object.is:Ld;function qn(s,a){if(Us(s,a))return!0;if(typeof s!="object"||s===null||typeof a!="object"||a===null)return!1;var n=Object.keys(s),e=Object.keys(a);if(n.length!==e.length)return!1;for(e=0;e<n.length;e++){var l=n[e];if(!dl.call(a,l)||!Us(s[l],a[l]))return!1}return!0}function Dp(s){for(;s&&s.firstChild;)s=s.firstChild;return s}function Pp(s,a){var n=Dp(s);s=0;for(var e;n;){if(n.nodeType===3){if(e=s+n.textContent.length,s<=a&&e>=a)return{node:n,offset:a-s};s=e}s:{for(;n;){if(n.nextSibling){n=n.nextSibling;break s}n=n.parentNode}n=void 0}n=Dp(n)}}function Ai(s,a){return s&&a?s===a?!0:s&&s.nodeType===3?!1:a&&a.nodeType===3?Ai(s,a.parentNode):"contains"in s?s.contains(a):s.compareDocumentPosition?!!(s.compareDocumentPosition(a)&16):!1:!1}function _i(){for(var s=window,a=Ze();a instanceof s.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)s=a.contentWindow;else break;a=Ze(s.document)}return a}function Cr(s){var a=s&&s.nodeName&&s.nodeName.toLowerCase();return a&&(a==="input"&&(s.type==="text"||s.type==="search"||s.type==="tel"||s.type==="url"||s.type==="password")||a==="textarea"||s.contentEditable==="true")}function jd(s){var a=_i(),n=s.focusedElem,e=s.selectionRange;if(a!==n&&n&&n.ownerDocument&&Ai(n.ownerDocument.documentElement,n)){if(e!==null&&Cr(n)){if(a=e.start,s=e.end,s===void 0&&(s=a),"selectionStart"in n)n.selectionStart=a,n.selectionEnd=Math.min(s,n.value.length);else if(s=(a=n.ownerDocument||document)&&a.defaultView||window,s.getSelection){s=s.getSelection();var l=n.textContent.length,r=Math.min(e.start,l);e=e.end===void 0?r:Math.min(e.end,l),!s.extend&&r>e&&(l=e,e=r,r=l),l=Pp(n,r);var p=Pp(n,e);l&&p&&(s.rangeCount!==1||s.anchorNode!==l.node||s.anchorOffset!==l.offset||s.focusNode!==p.node||s.focusOffset!==p.offset)&&(a=a.createRange(),a.setStart(l.node,l.offset),s.removeAllRanges(),r>e?(s.addRange(a),s.extend(p.node,p.offset)):(a.setEnd(p.node,p.offset),s.addRange(a)))}}for(a=[],s=n;s=s.parentNode;)s.nodeType===1&&a.push({element:s,left:s.scrollLeft,top:s.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<a.length;n++)s=a[n],s.element.scrollLeft=s.left,s.element.scrollTop=s.top}}var bd=Ks&&"documentMode"in document&&11>=document.documentMode,Ya=null,Pl=null,Mn=null,Nl=!1;function Np(s,a,n){var e=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Nl||Ya==null||Ya!==Ze(e)||(e=Ya,"selectionStart"in e&&Cr(e)?e={start:e.selectionStart,end:e.selectionEnd}:(e=(e.ownerDocument&&e.ownerDocument.defaultView||window).getSelection(),e={anchorNode:e.anchorNode,anchorOffset:e.anchorOffset,focusNode:e.focusNode,focusOffset:e.focusOffset}),Mn&&qn(Mn,e)||(Mn=e,e=at(Pl,"onSelect"),0<e.length&&(a=new Sr("onSelect","select",null,a,n),s.push({event:a,listeners:e}),a.target=Ya)))}function Oe(s,a){var n={};return n[s.toLowerCase()]=a.toLowerCase(),n["Webkit"+s]="webkit"+a,n["Moz"+s]="moz"+a,n}var $a={animationend:Oe("Animation","AnimationEnd"),animationiteration:Oe("Animation","AnimationIteration"),animationstart:Oe("Animation","AnimationStart"),transitionend:Oe("Transition","TransitionEnd")},Xt={},Ci={};Ks&&(Ci=document.createElement("div").style,"AnimationEvent"in window||(delete $a.animationend.animation,delete $a.animationiteration.animation,delete $a.animationstart.animation),"TransitionEvent"in window||delete $a.transitionend.transition);function Tt(s){if(Xt[s])return Xt[s];if(!$a[s])return s;var a=$a[s],n;for(n in a)if(a.hasOwnProperty(n)&&n in Ci)return Xt[s]=a[n];return s}var Oi=Tt("animationend"),Ii=Tt("animationiteration"),xi=Tt("animationstart"),Di=Tt("transitionend"),Pi=new Map,Rp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ea(s,a){Pi.set(s,a),Ua(a,[s])}for(var Qt=0;Qt<Rp.length;Qt++){var qt=Rp[Qt],Fd=qt.toLowerCase(),Bd=qt[0].toUpperCase()+qt.slice(1);Ea(Fd,"on"+Bd)}Ea(Oi,"onAnimationEnd");Ea(Ii,"onAnimationIteration");Ea(xi,"onAnimationStart");Ea("dblclick","onDoubleClick");Ea("focusin","onFocus");Ea("focusout","onBlur");Ea(Di,"onTransitionEnd");pn("onMouseEnter",["mouseout","mouseover"]);pn("onMouseLeave",["mouseout","mouseover"]);pn("onPointerEnter",["pointerout","pointerover"]);pn("onPointerLeave",["pointerout","pointerover"]);Ua("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ua("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ua("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ua("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ua("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ua("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ln="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Md=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ln));function Lp(s,a,n){var e=s.type||"unknown-event";s.currentTarget=n,Fu(e,a,void 0,s),s.currentTarget=null}function Ni(s,a){a=(a&4)!==0;for(var n=0;n<s.length;n++){var e=s[n],l=e.event;e=e.listeners;s:{var r=void 0;if(a)for(var p=e.length-1;0<=p;p--){var c=e[p],i=c.instance,o=c.currentTarget;if(c=c.listener,i!==r&&l.isPropagationStopped())break s;Lp(l,c,o),r=i}else for(p=0;p<e.length;p++){if(c=e[p],i=c.instance,o=c.currentTarget,c=c.listener,i!==r&&l.isPropagationStopped())break s;Lp(l,c,o),r=i}}}if(Qe)throw s=Ol,Qe=!1,Ol=null,s}function H(s,a){var n=a[Fl];n===void 0&&(n=a[Fl]=new Set);var e=s+"__bubble";n.has(e)||(Ri(a,s,2,!1),n.add(e))}function Kt(s,a,n){var e=0;a&&(e|=4),Ri(n,s,e,a)}var Ie="_reactListening"+Math.random().toString(36).slice(2);function Kn(s){if(!s[Ie]){s[Ie]=!0,Uc.forEach(function(n){n!=="selectionchange"&&(Md.has(n)||Kt(n,!1,s),Kt(n,!0,s))});var a=s.nodeType===9?s:s.ownerDocument;a===null||a[Ie]||(a[Ie]=!0,Kt("selectionchange",!1,a))}}function Ri(s,a,n,e){switch(vi(a)){case 1:var l=Ju;break;case 4:l=sd;break;default:l=Er}n=l.bind(null,a,n,s),l=void 0,!Cl||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(l=!0),e?l!==void 0?s.addEventListener(a,n,{capture:!0,passive:l}):s.addEventListener(a,n,!0):l!==void 0?s.addEventListener(a,n,{passive:l}):s.addEventListener(a,n,!1)}function Jt(s,a,n,e,l){var r=e;if(!(a&1)&&!(a&2)&&e!==null)s:for(;;){if(e===null)return;var p=e.tag;if(p===3||p===4){var c=e.stateNode.containerInfo;if(c===l||c.nodeType===8&&c.parentNode===l)break;if(p===4)for(p=e.return;p!==null;){var i=p.tag;if((i===3||i===4)&&(i=p.stateNode.containerInfo,i===l||i.nodeType===8&&i.parentNode===l))return;p=p.return}for(;c!==null;){if(p=xa(c),p===null)return;if(i=p.tag,i===5||i===6){e=r=p;continue s}c=c.parentNode}}e=e.return}ni(function(){var o=r,f=wr(n),h=[];s:{var v=Pi.get(s);if(v!==void 0){var E=Sr,g=s;switch(s){case"keypress":if(Ue(n)===0)break s;case"keydown":case"keyup":E=fd;break;case"focusin":g="focus",E=Yt;break;case"focusout":g="blur",E=Yt;break;case"beforeblur":case"afterblur":E=Yt;break;case"click":if(n.button===2)break s;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=Tp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=ed;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=gd;break;case Oi:case Ii:case xi:E=rd;break;case Di:E=yd;break;case"scroll":E=ad;break;case"wheel":E=Td;break;case"copy":case"cut":case"paste":E=cd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=Ap}var k=(a&4)!==0,A=!k&&s==="scroll",d=k?v!==null?v+"Capture":null:v;k=[];for(var u=o,m;u!==null;){m=u;var y=m.stateNode;if(m.tag===5&&y!==null&&(m=y,d!==null&&(y=Yn(u,d),y!=null&&k.push(Jn(u,y,m)))),A)break;u=u.return}0<k.length&&(v=new E(v,g,null,n,f),h.push({event:v,listeners:k}))}}if(!(a&7)){s:{if(v=s==="mouseover"||s==="pointerover",E=s==="mouseout"||s==="pointerout",v&&n!==Al&&(g=n.relatedTarget||n.fromElement)&&(xa(g)||g[Js]))break s;if((E||v)&&(v=f.window===f?f:(v=f.ownerDocument)?v.defaultView||v.parentWindow:window,E?(g=n.relatedTarget||n.toElement,E=o,g=g?xa(g):null,g!==null&&(A=Ha(g),g!==A||g.tag!==5&&g.tag!==6)&&(g=null)):(E=null,g=o),E!==g)){if(k=Tp,y="onMouseLeave",d="onMouseEnter",u="mouse",(s==="pointerout"||s==="pointerover")&&(k=Ap,y="onPointerLeave",d="onPointerEnter",u="pointer"),A=E==null?v:Za(E),m=g==null?v:Za(g),v=new k(y,u+"leave",E,n,f),v.target=A,v.relatedTarget=m,y=null,xa(f)===o&&(k=new k(d,u+"enter",g,n,f),k.target=m,k.relatedTarget=A,y=k),A=y,E&&g)a:{for(k=E,d=g,u=0,m=k;m;m=Va(m))u++;for(m=0,y=d;y;y=Va(y))m++;for(;0<u-m;)k=Va(k),u--;for(;0<m-u;)d=Va(d),m--;for(;u--;){if(k===d||d!==null&&k===d.alternate)break a;k=Va(k),d=Va(d)}k=null}else k=null;E!==null&&jp(h,v,E,k,!1),g!==null&&A!==null&&jp(h,A,g,k,!0)}}s:{if(v=o?Za(o):window,E=v.nodeName&&v.nodeName.toLowerCase(),E==="select"||E==="input"&&v.type==="file")var _=xd;else if(Op(v))if(Ti)_=Rd;else{_=Pd;var x=Dd}else(E=v.nodeName)&&E.toLowerCase()==="input"&&(v.type==="checkbox"||v.type==="radio")&&(_=Nd);if(_&&(_=_(s,o))){Ei(h,_,n,f);break s}x&&x(s,v,o),s==="focusout"&&(x=v._wrapperState)&&x.controlled&&v.type==="number"&&kl(v,"number",v.value)}switch(x=o?Za(o):window,s){case"focusin":(Op(x)||x.contentEditable==="true")&&(Ya=x,Pl=o,Mn=null);break;case"focusout":Mn=Pl=Ya=null;break;case"mousedown":Nl=!0;break;case"contextmenu":case"mouseup":case"dragend":Nl=!1,Np(h,n,f);break;case"selectionchange":if(bd)break;case"keydown":case"keyup":Np(h,n,f)}var D;if(_r)s:{switch(s){case"compositionstart":var P="onCompositionStart";break s;case"compositionend":P="onCompositionEnd";break s;case"compositionupdate":P="onCompositionUpdate";break s}P=void 0}else Wa?ki(s,n)&&(P="onCompositionEnd"):s==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(gi&&n.locale!=="ko"&&(Wa||P!=="onCompositionStart"?P==="onCompositionEnd"&&Wa&&(D=wi()):(ca=f,Tr="value"in ca?ca.value:ca.textContent,Wa=!0)),x=at(o,P),0<x.length&&(P=new Sp(P,s,null,n,f),h.push({event:P,listeners:x}),D?P.data=D:(D=yi(n),D!==null&&(P.data=D)))),(D=Ad?_d(s,n):Cd(s,n))&&(o=at(o,"onBeforeInput"),0<o.length&&(f=new Sp("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:o}),f.data=D))}Ni(h,a)})}function Jn(s,a,n){return{instance:s,listener:a,currentTarget:n}}function at(s,a){for(var n=a+"Capture",e=[];s!==null;){var l=s,r=l.stateNode;l.tag===5&&r!==null&&(l=r,r=Yn(s,n),r!=null&&e.unshift(Jn(s,r,l)),r=Yn(s,a),r!=null&&e.push(Jn(s,r,l))),s=s.return}return e}function Va(s){if(s===null)return null;do s=s.return;while(s&&s.tag!==5);return s||null}function jp(s,a,n,e,l){for(var r=a._reactName,p=[];n!==null&&n!==e;){var c=n,i=c.alternate,o=c.stateNode;if(i!==null&&i===e)break;c.tag===5&&o!==null&&(c=o,l?(i=Yn(n,r),i!=null&&p.unshift(Jn(n,i,c))):l||(i=Yn(n,r),i!=null&&p.push(Jn(n,i,c)))),n=n.return}p.length!==0&&s.push({event:a,listeners:p})}var Ud=/\r\n?/g,Hd=/\u0000|\uFFFD/g;function bp(s){return(typeof s=="string"?s:""+s).replace(Ud,`
`).replace(Hd,"")}function xe(s,a,n){if(a=bp(a),bp(s)!==a&&n)throw Error(T(425))}function nt(){}var Rl=null,Ll=null;function jl(s,a){return s==="textarea"||s==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var bl=typeof setTimeout=="function"?setTimeout:void 0,Vd=typeof clearTimeout=="function"?clearTimeout:void 0,Fp=typeof Promise=="function"?Promise:void 0,zd=typeof queueMicrotask=="function"?queueMicrotask:typeof Fp<"u"?function(s){return Fp.resolve(null).then(s).catch(Gd)}:bl;function Gd(s){setTimeout(function(){throw s})}function sl(s,a){var n=a,e=0;do{var l=n.nextSibling;if(s.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0){s.removeChild(l),Xn(a);return}e--}else n!=="$"&&n!=="$?"&&n!=="$!"||e++;n=l}while(n);Xn(a)}function ha(s){for(;s!=null;s=s.nextSibling){var a=s.nodeType;if(a===1||a===3)break;if(a===8){if(a=s.data,a==="$"||a==="$!"||a==="$?")break;if(a==="/$")return null}}return s}function Bp(s){s=s.previousSibling;for(var a=0;s;){if(s.nodeType===8){var n=s.data;if(n==="$"||n==="$!"||n==="$?"){if(a===0)return s;a--}else n==="/$"&&a++}s=s.previousSibling}return null}var wn=Math.random().toString(36).slice(2),Gs="__reactFiber$"+wn,se="__reactProps$"+wn,Js="__reactContainer$"+wn,Fl="__reactEvents$"+wn,Wd="__reactListeners$"+wn,Yd="__reactHandles$"+wn;function xa(s){var a=s[Gs];if(a)return a;for(var n=s.parentNode;n;){if(a=n[Js]||n[Gs]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(s=Bp(s);s!==null;){if(n=s[Gs])return n;s=Bp(s)}return a}s=n,n=s.parentNode}return null}function de(s){return s=s[Gs]||s[Js],!s||s.tag!==5&&s.tag!==6&&s.tag!==13&&s.tag!==3?null:s}function Za(s){if(s.tag===5||s.tag===6)return s.stateNode;throw Error(T(33))}function St(s){return s[se]||null}var Bl=[],Xa=-1;function Ta(s){return{current:s}}function V(s){0>Xa||(s.current=Bl[Xa],Bl[Xa]=null,Xa--)}function U(s,a){Xa++,Bl[Xa]=s.current,s.current=a}var ya={},os=Ta(ya),gs=Ta(!1),ja=ya;function cn(s,a){var n=s.type.contextTypes;if(!n)return ya;var e=s.stateNode;if(e&&e.__reactInternalMemoizedUnmaskedChildContext===a)return e.__reactInternalMemoizedMaskedChildContext;var l={},r;for(r in n)l[r]=a[r];return e&&(s=s.stateNode,s.__reactInternalMemoizedUnmaskedChildContext=a,s.__reactInternalMemoizedMaskedChildContext=l),l}function ks(s){return s=s.childContextTypes,s!=null}function et(){V(gs),V(os)}function Mp(s,a,n){if(os.current!==ya)throw Error(T(168));U(os,a),U(gs,n)}function Li(s,a,n){var e=s.stateNode;if(a=a.childContextTypes,typeof e.getChildContext!="function")return n;e=e.getChildContext();for(var l in e)if(!(l in a))throw Error(T(108,Du(s)||"Unknown",l));return Y({},n,e)}function tt(s){return s=(s=s.stateNode)&&s.__reactInternalMemoizedMergedChildContext||ya,ja=os.current,U(os,s),U(gs,gs.current),!0}function Up(s,a,n){var e=s.stateNode;if(!e)throw Error(T(169));n?(s=Li(s,a,ja),e.__reactInternalMemoizedMergedChildContext=s,V(gs),V(os),U(os,s)):V(gs),U(gs,n)}var Zs=null,At=!1,al=!1;function ji(s){Zs===null?Zs=[s]:Zs.push(s)}function $d(s){At=!0,ji(s)}function Sa(){if(!al&&Zs!==null){al=!0;var s=0,a=B;try{var n=Zs;for(B=1;s<n.length;s++){var e=n[s];do e=e(!0);while(e!==null)}Zs=null,At=!1}catch(l){throw Zs!==null&&(Zs=Zs.slice(s+1)),ri(gr,Sa),l}finally{B=a,al=!1}}return null}var Qa=[],qa=0,lt=null,rt=0,Is=[],xs=0,ba=null,Xs=1,Qs="";function Oa(s,a){Qa[qa++]=rt,Qa[qa++]=lt,lt=s,rt=a}function bi(s,a,n){Is[xs++]=Xs,Is[xs++]=Qs,Is[xs++]=ba,ba=s;var e=Xs;s=Qs;var l=32-Bs(e)-1;e&=~(1<<l),n+=1;var r=32-Bs(a)+l;if(30<r){var p=l-l%5;r=(e&(1<<p)-1).toString(32),e>>=p,l-=p,Xs=1<<32-Bs(a)+l|n<<l|e,Qs=r+s}else Xs=1<<r|n<<l|e,Qs=s}function Or(s){s.return!==null&&(Oa(s,1),bi(s,1,0))}function Ir(s){for(;s===lt;)lt=Qa[--qa],Qa[qa]=null,rt=Qa[--qa],Qa[qa]=null;for(;s===ba;)ba=Is[--xs],Is[xs]=null,Qs=Is[--xs],Is[xs]=null,Xs=Is[--xs],Is[xs]=null}var As=null,Ts=null,z=!1,Fs=null;function Fi(s,a){var n=Ds(5,null,null,0);n.elementType="DELETED",n.stateNode=a,n.return=s,a=s.deletions,a===null?(s.deletions=[n],s.flags|=16):a.push(n)}function Hp(s,a){switch(s.tag){case 5:var n=s.type;return a=a.nodeType!==1||n.toLowerCase()!==a.nodeName.toLowerCase()?null:a,a!==null?(s.stateNode=a,As=s,Ts=ha(a.firstChild),!0):!1;case 6:return a=s.pendingProps===""||a.nodeType!==3?null:a,a!==null?(s.stateNode=a,As=s,Ts=null,!0):!1;case 13:return a=a.nodeType!==8?null:a,a!==null?(n=ba!==null?{id:Xs,overflow:Qs}:null,s.memoizedState={dehydrated:a,treeContext:n,retryLane:1073741824},n=Ds(18,null,null,0),n.stateNode=a,n.return=s,s.child=n,As=s,Ts=null,!0):!1;default:return!1}}function Ml(s){return(s.mode&1)!==0&&(s.flags&128)===0}function Ul(s){if(z){var a=Ts;if(a){var n=a;if(!Hp(s,a)){if(Ml(s))throw Error(T(418));a=ha(n.nextSibling);var e=As;a&&Hp(s,a)?Fi(e,n):(s.flags=s.flags&-4097|2,z=!1,As=s)}}else{if(Ml(s))throw Error(T(418));s.flags=s.flags&-4097|2,z=!1,As=s}}}function Vp(s){for(s=s.return;s!==null&&s.tag!==5&&s.tag!==3&&s.tag!==13;)s=s.return;As=s}function De(s){if(s!==As)return!1;if(!z)return Vp(s),z=!0,!1;var a;if((a=s.tag!==3)&&!(a=s.tag!==5)&&(a=s.type,a=a!=="head"&&a!=="body"&&!jl(s.type,s.memoizedProps)),a&&(a=Ts)){if(Ml(s))throw Bi(),Error(T(418));for(;a;)Fi(s,a),a=ha(a.nextSibling)}if(Vp(s),s.tag===13){if(s=s.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(T(317));s:{for(s=s.nextSibling,a=0;s;){if(s.nodeType===8){var n=s.data;if(n==="/$"){if(a===0){Ts=ha(s.nextSibling);break s}a--}else n!=="$"&&n!=="$!"&&n!=="$?"||a++}s=s.nextSibling}Ts=null}}else Ts=As?ha(s.stateNode.nextSibling):null;return!0}function Bi(){for(var s=Ts;s;)s=ha(s.nextSibling)}function on(){Ts=As=null,z=!1}function xr(s){Fs===null?Fs=[s]:Fs.push(s)}var Zd=na.ReactCurrentBatchConfig;function In(s,a,n){if(s=n.ref,s!==null&&typeof s!="function"&&typeof s!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(T(309));var e=n.stateNode}if(!e)throw Error(T(147,s));var l=e,r=""+s;return a!==null&&a.ref!==null&&typeof a.ref=="function"&&a.ref._stringRef===r?a.ref:(a=function(p){var c=l.refs;p===null?delete c[r]:c[r]=p},a._stringRef=r,a)}if(typeof s!="string")throw Error(T(284));if(!n._owner)throw Error(T(290,s))}return s}function Pe(s,a){throw s=Object.prototype.toString.call(a),Error(T(31,s==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":s))}function zp(s){var a=s._init;return a(s._payload)}function Mi(s){function a(d,u){if(s){var m=d.deletions;m===null?(d.deletions=[u],d.flags|=16):m.push(u)}}function n(d,u){if(!s)return null;for(;u!==null;)a(d,u),u=u.sibling;return null}function e(d,u){for(d=new Map;u!==null;)u.key!==null?d.set(u.key,u):d.set(u.index,u),u=u.sibling;return d}function l(d,u){return d=ga(d,u),d.index=0,d.sibling=null,d}function r(d,u,m){return d.index=m,s?(m=d.alternate,m!==null?(m=m.index,m<u?(d.flags|=2,u):m):(d.flags|=2,u)):(d.flags|=1048576,u)}function p(d){return s&&d.alternate===null&&(d.flags|=2),d}function c(d,u,m,y){return u===null||u.tag!==6?(u=cl(m,d.mode,y),u.return=d,u):(u=l(u,m),u.return=d,u)}function i(d,u,m,y){var _=m.type;return _===Ga?f(d,u,m.props.children,y,m.key):u!==null&&(u.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===ta&&zp(_)===u.type)?(y=l(u,m.props),y.ref=In(d,u,m),y.return=d,y):(y=$e(m.type,m.key,m.props,null,d.mode,y),y.ref=In(d,u,m),y.return=d,y)}function o(d,u,m,y){return u===null||u.tag!==4||u.stateNode.containerInfo!==m.containerInfo||u.stateNode.implementation!==m.implementation?(u=il(m,d.mode,y),u.return=d,u):(u=l(u,m.children||[]),u.return=d,u)}function f(d,u,m,y,_){return u===null||u.tag!==7?(u=Ra(m,d.mode,y,_),u.return=d,u):(u=l(u,m),u.return=d,u)}function h(d,u,m){if(typeof u=="string"&&u!==""||typeof u=="number")return u=cl(""+u,d.mode,m),u.return=d,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case ye:return m=$e(u.type,u.key,u.props,null,d.mode,m),m.ref=In(d,null,u),m.return=d,m;case za:return u=il(u,d.mode,m),u.return=d,u;case ta:var y=u._init;return h(d,y(u._payload),m)}if(Nn(u)||Sn(u))return u=Ra(u,d.mode,m,null),u.return=d,u;Pe(d,u)}return null}function v(d,u,m,y){var _=u!==null?u.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return _!==null?null:c(d,u,""+m,y);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ye:return m.key===_?i(d,u,m,y):null;case za:return m.key===_?o(d,u,m,y):null;case ta:return _=m._init,v(d,u,_(m._payload),y)}if(Nn(m)||Sn(m))return _!==null?null:f(d,u,m,y,null);Pe(d,m)}return null}function E(d,u,m,y,_){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(m)||null,c(u,d,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ye:return d=d.get(y.key===null?m:y.key)||null,i(u,d,y,_);case za:return d=d.get(y.key===null?m:y.key)||null,o(u,d,y,_);case ta:var x=y._init;return E(d,u,m,x(y._payload),_)}if(Nn(y)||Sn(y))return d=d.get(m)||null,f(u,d,y,_,null);Pe(u,y)}return null}function g(d,u,m,y){for(var _=null,x=null,D=u,P=u=0,$=null;D!==null&&P<m.length;P++){D.index>P?($=D,D=null):$=D.sibling;var N=v(d,D,m[P],y);if(N===null){D===null&&(D=$);break}s&&D&&N.alternate===null&&a(d,D),u=r(N,u,P),x===null?_=N:x.sibling=N,x=N,D=$}if(P===m.length)return n(d,D),z&&Oa(d,P),_;if(D===null){for(;P<m.length;P++)D=h(d,m[P],y),D!==null&&(u=r(D,u,P),x===null?_=D:x.sibling=D,x=D);return z&&Oa(d,P),_}for(D=e(d,D);P<m.length;P++)$=E(D,d,P,m[P],y),$!==null&&(s&&$.alternate!==null&&D.delete($.key===null?P:$.key),u=r($,u,P),x===null?_=$:x.sibling=$,x=$);return s&&D.forEach(function(us){return a(d,us)}),z&&Oa(d,P),_}function k(d,u,m,y){var _=Sn(m);if(typeof _!="function")throw Error(T(150));if(m=_.call(m),m==null)throw Error(T(151));for(var x=_=null,D=u,P=u=0,$=null,N=m.next();D!==null&&!N.done;P++,N=m.next()){D.index>P?($=D,D=null):$=D.sibling;var us=v(d,D,N.value,y);if(us===null){D===null&&(D=$);break}s&&D&&us.alternate===null&&a(d,D),u=r(us,u,P),x===null?_=us:x.sibling=us,x=us,D=$}if(N.done)return n(d,D),z&&Oa(d,P),_;if(D===null){for(;!N.done;P++,N=m.next())N=h(d,N.value,y),N!==null&&(u=r(N,u,P),x===null?_=N:x.sibling=N,x=N);return z&&Oa(d,P),_}for(D=e(d,D);!N.done;P++,N=m.next())N=E(D,d,P,N.value,y),N!==null&&(s&&N.alternate!==null&&D.delete(N.key===null?P:N.key),u=r(N,u,P),x===null?_=N:x.sibling=N,x=N);return s&&D.forEach(function(En){return a(d,En)}),z&&Oa(d,P),_}function A(d,u,m,y){if(typeof m=="object"&&m!==null&&m.type===Ga&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case ye:s:{for(var _=m.key,x=u;x!==null;){if(x.key===_){if(_=m.type,_===Ga){if(x.tag===7){n(d,x.sibling),u=l(x,m.props.children),u.return=d,d=u;break s}}else if(x.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===ta&&zp(_)===x.type){n(d,x.sibling),u=l(x,m.props),u.ref=In(d,x,m),u.return=d,d=u;break s}n(d,x);break}else a(d,x);x=x.sibling}m.type===Ga?(u=Ra(m.props.children,d.mode,y,m.key),u.return=d,d=u):(y=$e(m.type,m.key,m.props,null,d.mode,y),y.ref=In(d,u,m),y.return=d,d=y)}return p(d);case za:s:{for(x=m.key;u!==null;){if(u.key===x)if(u.tag===4&&u.stateNode.containerInfo===m.containerInfo&&u.stateNode.implementation===m.implementation){n(d,u.sibling),u=l(u,m.children||[]),u.return=d,d=u;break s}else{n(d,u);break}else a(d,u);u=u.sibling}u=il(m,d.mode,y),u.return=d,d=u}return p(d);case ta:return x=m._init,A(d,u,x(m._payload),y)}if(Nn(m))return g(d,u,m,y);if(Sn(m))return k(d,u,m,y);Pe(d,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,u!==null&&u.tag===6?(n(d,u.sibling),u=l(u,m),u.return=d,d=u):(n(d,u),u=cl(m,d.mode,y),u.return=d,d=u),p(d)):n(d,u)}return A}var un=Mi(!0),Ui=Mi(!1),pt=Ta(null),ct=null,Ka=null,Dr=null;function Pr(){Dr=Ka=ct=null}function Nr(s){var a=pt.current;V(pt),s._currentValue=a}function Hl(s,a,n){for(;s!==null;){var e=s.alternate;if((s.childLanes&a)!==a?(s.childLanes|=a,e!==null&&(e.childLanes|=a)):e!==null&&(e.childLanes&a)!==a&&(e.childLanes|=a),s===n)break;s=s.return}}function ln(s,a){ct=s,Dr=Ka=null,s=s.dependencies,s!==null&&s.firstContext!==null&&(s.lanes&a&&(ws=!0),s.firstContext=null)}function Ns(s){var a=s._currentValue;if(Dr!==s)if(s={context:s,memoizedValue:a,next:null},Ka===null){if(ct===null)throw Error(T(308));Ka=s,ct.dependencies={lanes:0,firstContext:s}}else Ka=Ka.next=s;return a}var Da=null;function Rr(s){Da===null?Da=[s]:Da.push(s)}function Hi(s,a,n,e){var l=a.interleaved;return l===null?(n.next=n,Rr(a)):(n.next=l.next,l.next=n),a.interleaved=n,sa(s,e)}function sa(s,a){s.lanes|=a;var n=s.alternate;for(n!==null&&(n.lanes|=a),n=s,s=s.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),n=s,s=s.return;return n.tag===3?n.stateNode:null}var la=!1;function Lr(s){s.updateQueue={baseState:s.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vi(s,a){s=s.updateQueue,a.updateQueue===s&&(a.updateQueue={baseState:s.baseState,firstBaseUpdate:s.firstBaseUpdate,lastBaseUpdate:s.lastBaseUpdate,shared:s.shared,effects:s.effects})}function qs(s,a){return{eventTime:s,lane:a,tag:0,payload:null,callback:null,next:null}}function fa(s,a,n){var e=s.updateQueue;if(e===null)return null;if(e=e.shared,F&2){var l=e.pending;return l===null?a.next=a:(a.next=l.next,l.next=a),e.pending=a,sa(s,n)}return l=e.interleaved,l===null?(a.next=a,Rr(e)):(a.next=l.next,l.next=a),e.interleaved=a,sa(s,n)}function He(s,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194240)!==0)){var e=a.lanes;e&=s.pendingLanes,n|=e,a.lanes=n,kr(s,n)}}function Gp(s,a){var n=s.updateQueue,e=s.alternate;if(e!==null&&(e=e.updateQueue,n===e)){var l=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var p={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};r===null?l=r=p:r=r.next=p,n=n.next}while(n!==null);r===null?l=r=a:r=r.next=a}else l=r=a;n={baseState:e.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:e.shared,effects:e.effects},s.updateQueue=n;return}s=n.lastBaseUpdate,s===null?n.firstBaseUpdate=a:s.next=a,n.lastBaseUpdate=a}function it(s,a,n,e){var l=s.updateQueue;la=!1;var r=l.firstBaseUpdate,p=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var i=c,o=i.next;i.next=null,p===null?r=o:p.next=o,p=i;var f=s.alternate;f!==null&&(f=f.updateQueue,c=f.lastBaseUpdate,c!==p&&(c===null?f.firstBaseUpdate=o:c.next=o,f.lastBaseUpdate=i))}if(r!==null){var h=l.baseState;p=0,f=o=i=null,c=r;do{var v=c.lane,E=c.eventTime;if((e&v)===v){f!==null&&(f=f.next={eventTime:E,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});s:{var g=s,k=c;switch(v=a,E=n,k.tag){case 1:if(g=k.payload,typeof g=="function"){h=g.call(E,h,v);break s}h=g;break s;case 3:g.flags=g.flags&-65537|128;case 0:if(g=k.payload,v=typeof g=="function"?g.call(E,h,v):g,v==null)break s;h=Y({},h,v);break s;case 2:la=!0}}c.callback!==null&&c.lane!==0&&(s.flags|=64,v=l.effects,v===null?l.effects=[c]:v.push(c))}else E={eventTime:E,lane:v,tag:c.tag,payload:c.payload,callback:c.callback,next:null},f===null?(o=f=E,i=h):f=f.next=E,p|=v;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;v=c,c=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);if(f===null&&(i=h),l.baseState=i,l.firstBaseUpdate=o,l.lastBaseUpdate=f,a=l.shared.interleaved,a!==null){l=a;do p|=l.lane,l=l.next;while(l!==a)}else r===null&&(l.shared.lanes=0);Ba|=p,s.lanes=p,s.memoizedState=h}}function Wp(s,a,n){if(s=a.effects,a.effects=null,s!==null)for(a=0;a<s.length;a++){var e=s[a],l=e.callback;if(l!==null){if(e.callback=null,e=n,typeof l!="function")throw Error(T(191,l));l.call(e)}}}var me={},Ys=Ta(me),ae=Ta(me),ne=Ta(me);function Pa(s){if(s===me)throw Error(T(174));return s}function jr(s,a){switch(U(ne,a),U(ae,s),U(Ys,me),s=a.nodeType,s){case 9:case 11:a=(a=a.documentElement)?a.namespaceURI:El(null,"");break;default:s=s===8?a.parentNode:a,a=s.namespaceURI||null,s=s.tagName,a=El(a,s)}V(Ys),U(Ys,a)}function dn(){V(Ys),V(ae),V(ne)}function zi(s){Pa(ne.current);var a=Pa(Ys.current),n=El(a,s.type);a!==n&&(U(ae,s),U(Ys,n))}function br(s){ae.current===s&&(V(Ys),V(ae))}var G=Ta(0);function ot(s){for(var a=s;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!==void 0){if(a.flags&128)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var nl=[];function Fr(){for(var s=0;s<nl.length;s++)nl[s]._workInProgressVersionPrimary=null;nl.length=0}var Ve=na.ReactCurrentDispatcher,el=na.ReactCurrentBatchConfig,Fa=0,W=null,J=null,ns=null,ut=!1,Un=!1,ee=0,Xd=0;function ps(){throw Error(T(321))}function Br(s,a){if(a===null)return!1;for(var n=0;n<a.length&&n<s.length;n++)if(!Us(s[n],a[n]))return!1;return!0}function Mr(s,a,n,e,l,r){if(Fa=r,W=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,Ve.current=s===null||s.memoizedState===null?Jd:sm,s=n(e,l),Un){r=0;do{if(Un=!1,ee=0,25<=r)throw Error(T(301));r+=1,ns=J=null,a.updateQueue=null,Ve.current=am,s=n(e,l)}while(Un)}if(Ve.current=dt,a=J!==null&&J.next!==null,Fa=0,ns=J=W=null,ut=!1,a)throw Error(T(300));return s}function Ur(){var s=ee!==0;return ee=0,s}function zs(){var s={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ns===null?W.memoizedState=ns=s:ns=ns.next=s,ns}function Rs(){if(J===null){var s=W.alternate;s=s!==null?s.memoizedState:null}else s=J.next;var a=ns===null?W.memoizedState:ns.next;if(a!==null)ns=a,J=s;else{if(s===null)throw Error(T(310));J=s,s={memoizedState:J.memoizedState,baseState:J.baseState,baseQueue:J.baseQueue,queue:J.queue,next:null},ns===null?W.memoizedState=ns=s:ns=ns.next=s}return ns}function te(s,a){return typeof a=="function"?a(s):a}function tl(s){var a=Rs(),n=a.queue;if(n===null)throw Error(T(311));n.lastRenderedReducer=s;var e=J,l=e.baseQueue,r=n.pending;if(r!==null){if(l!==null){var p=l.next;l.next=r.next,r.next=p}e.baseQueue=l=r,n.pending=null}if(l!==null){r=l.next,e=e.baseState;var c=p=null,i=null,o=r;do{var f=o.lane;if((Fa&f)===f)i!==null&&(i=i.next={lane:0,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),e=o.hasEagerState?o.eagerState:s(e,o.action);else{var h={lane:f,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null};i===null?(c=i=h,p=e):i=i.next=h,W.lanes|=f,Ba|=f}o=o.next}while(o!==null&&o!==r);i===null?p=e:i.next=c,Us(e,a.memoizedState)||(ws=!0),a.memoizedState=e,a.baseState=p,a.baseQueue=i,n.lastRenderedState=e}if(s=n.interleaved,s!==null){l=s;do r=l.lane,W.lanes|=r,Ba|=r,l=l.next;while(l!==s)}else l===null&&(n.lanes=0);return[a.memoizedState,n.dispatch]}function ll(s){var a=Rs(),n=a.queue;if(n===null)throw Error(T(311));n.lastRenderedReducer=s;var e=n.dispatch,l=n.pending,r=a.memoizedState;if(l!==null){n.pending=null;var p=l=l.next;do r=s(r,p.action),p=p.next;while(p!==l);Us(r,a.memoizedState)||(ws=!0),a.memoizedState=r,a.baseQueue===null&&(a.baseState=r),n.lastRenderedState=r}return[r,e]}function Gi(){}function Wi(s,a){var n=W,e=Rs(),l=a(),r=!Us(e.memoizedState,l);if(r&&(e.memoizedState=l,ws=!0),e=e.queue,Hr(Zi.bind(null,n,e,s),[s]),e.getSnapshot!==a||r||ns!==null&&ns.memoizedState.tag&1){if(n.flags|=2048,le(9,$i.bind(null,n,e,l,a),void 0,null),es===null)throw Error(T(349));Fa&30||Yi(n,a,l)}return l}function Yi(s,a,n){s.flags|=16384,s={getSnapshot:a,value:n},a=W.updateQueue,a===null?(a={lastEffect:null,stores:null},W.updateQueue=a,a.stores=[s]):(n=a.stores,n===null?a.stores=[s]:n.push(s))}function $i(s,a,n,e){a.value=n,a.getSnapshot=e,Xi(a)&&Qi(s)}function Zi(s,a,n){return n(function(){Xi(a)&&Qi(s)})}function Xi(s){var a=s.getSnapshot;s=s.value;try{var n=a();return!Us(s,n)}catch{return!0}}function Qi(s){var a=sa(s,1);a!==null&&Ms(a,s,1,-1)}function Yp(s){var a=zs();return typeof s=="function"&&(s=s()),a.memoizedState=a.baseState=s,s={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:te,lastRenderedState:s},a.queue=s,s=s.dispatch=Kd.bind(null,W,s),[a.memoizedState,s]}function le(s,a,n,e){return s={tag:s,create:a,destroy:n,deps:e,next:null},a=W.updateQueue,a===null?(a={lastEffect:null,stores:null},W.updateQueue=a,a.lastEffect=s.next=s):(n=a.lastEffect,n===null?a.lastEffect=s.next=s:(e=n.next,n.next=s,s.next=e,a.lastEffect=s)),s}function qi(){return Rs().memoizedState}function ze(s,a,n,e){var l=zs();W.flags|=s,l.memoizedState=le(1|a,n,void 0,e===void 0?null:e)}function _t(s,a,n,e){var l=Rs();e=e===void 0?null:e;var r=void 0;if(J!==null){var p=J.memoizedState;if(r=p.destroy,e!==null&&Br(e,p.deps)){l.memoizedState=le(a,n,r,e);return}}W.flags|=s,l.memoizedState=le(1|a,n,r,e)}function $p(s,a){return ze(8390656,8,s,a)}function Hr(s,a){return _t(2048,8,s,a)}function Ki(s,a){return _t(4,2,s,a)}function Ji(s,a){return _t(4,4,s,a)}function so(s,a){if(typeof a=="function")return s=s(),a(s),function(){a(null)};if(a!=null)return s=s(),a.current=s,function(){a.current=null}}function ao(s,a,n){return n=n!=null?n.concat([s]):null,_t(4,4,so.bind(null,a,s),n)}function Vr(){}function no(s,a){var n=Rs();a=a===void 0?null:a;var e=n.memoizedState;return e!==null&&a!==null&&Br(a,e[1])?e[0]:(n.memoizedState=[s,a],s)}function eo(s,a){var n=Rs();a=a===void 0?null:a;var e=n.memoizedState;return e!==null&&a!==null&&Br(a,e[1])?e[0]:(s=s(),n.memoizedState=[s,a],s)}function to(s,a,n){return Fa&21?(Us(n,a)||(n=ii(),W.lanes|=n,Ba|=n,s.baseState=!0),a):(s.baseState&&(s.baseState=!1,ws=!0),s.memoizedState=n)}function Qd(s,a){var n=B;B=n!==0&&4>n?n:4,s(!0);var e=el.transition;el.transition={};try{s(!1),a()}finally{B=n,el.transition=e}}function lo(){return Rs().memoizedState}function qd(s,a,n){var e=wa(s);if(n={lane:e,action:n,hasEagerState:!1,eagerState:null,next:null},ro(s))po(a,n);else if(n=Hi(s,a,n,e),n!==null){var l=ms();Ms(n,s,e,l),co(n,a,e)}}function Kd(s,a,n){var e=wa(s),l={lane:e,action:n,hasEagerState:!1,eagerState:null,next:null};if(ro(s))po(a,l);else{var r=s.alternate;if(s.lanes===0&&(r===null||r.lanes===0)&&(r=a.lastRenderedReducer,r!==null))try{var p=a.lastRenderedState,c=r(p,n);if(l.hasEagerState=!0,l.eagerState=c,Us(c,p)){var i=a.interleaved;i===null?(l.next=l,Rr(a)):(l.next=i.next,i.next=l),a.interleaved=l;return}}catch{}finally{}n=Hi(s,a,l,e),n!==null&&(l=ms(),Ms(n,s,e,l),co(n,a,e))}}function ro(s){var a=s.alternate;return s===W||a!==null&&a===W}function po(s,a){Un=ut=!0;var n=s.pending;n===null?a.next=a:(a.next=n.next,n.next=a),s.pending=a}function co(s,a,n){if(n&4194240){var e=a.lanes;e&=s.pendingLanes,n|=e,a.lanes=n,kr(s,n)}}var dt={readContext:Ns,useCallback:ps,useContext:ps,useEffect:ps,useImperativeHandle:ps,useInsertionEffect:ps,useLayoutEffect:ps,useMemo:ps,useReducer:ps,useRef:ps,useState:ps,useDebugValue:ps,useDeferredValue:ps,useTransition:ps,useMutableSource:ps,useSyncExternalStore:ps,useId:ps,unstable_isNewReconciler:!1},Jd={readContext:Ns,useCallback:function(s,a){return zs().memoizedState=[s,a===void 0?null:a],s},useContext:Ns,useEffect:$p,useImperativeHandle:function(s,a,n){return n=n!=null?n.concat([s]):null,ze(4194308,4,so.bind(null,a,s),n)},useLayoutEffect:function(s,a){return ze(4194308,4,s,a)},useInsertionEffect:function(s,a){return ze(4,2,s,a)},useMemo:function(s,a){var n=zs();return a=a===void 0?null:a,s=s(),n.memoizedState=[s,a],s},useReducer:function(s,a,n){var e=zs();return a=n!==void 0?n(a):a,e.memoizedState=e.baseState=a,s={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:s,lastRenderedState:a},e.queue=s,s=s.dispatch=qd.bind(null,W,s),[e.memoizedState,s]},useRef:function(s){var a=zs();return s={current:s},a.memoizedState=s},useState:Yp,useDebugValue:Vr,useDeferredValue:function(s){return zs().memoizedState=s},useTransition:function(){var s=Yp(!1),a=s[0];return s=Qd.bind(null,s[1]),zs().memoizedState=s,[a,s]},useMutableSource:function(){},useSyncExternalStore:function(s,a,n){var e=W,l=zs();if(z){if(n===void 0)throw Error(T(407));n=n()}else{if(n=a(),es===null)throw Error(T(349));Fa&30||Yi(e,a,n)}l.memoizedState=n;var r={value:n,getSnapshot:a};return l.queue=r,$p(Zi.bind(null,e,r,s),[s]),e.flags|=2048,le(9,$i.bind(null,e,r,n,a),void 0,null),n},useId:function(){var s=zs(),a=es.identifierPrefix;if(z){var n=Qs,e=Xs;n=(e&~(1<<32-Bs(e)-1)).toString(32)+n,a=":"+a+"R"+n,n=ee++,0<n&&(a+="H"+n.toString(32)),a+=":"}else n=Xd++,a=":"+a+"r"+n.toString(32)+":";return s.memoizedState=a},unstable_isNewReconciler:!1},sm={readContext:Ns,useCallback:no,useContext:Ns,useEffect:Hr,useImperativeHandle:ao,useInsertionEffect:Ki,useLayoutEffect:Ji,useMemo:eo,useReducer:tl,useRef:qi,useState:function(){return tl(te)},useDebugValue:Vr,useDeferredValue:function(s){var a=Rs();return to(a,J.memoizedState,s)},useTransition:function(){var s=tl(te)[0],a=Rs().memoizedState;return[s,a]},useMutableSource:Gi,useSyncExternalStore:Wi,useId:lo,unstable_isNewReconciler:!1},am={readContext:Ns,useCallback:no,useContext:Ns,useEffect:Hr,useImperativeHandle:ao,useInsertionEffect:Ki,useLayoutEffect:Ji,useMemo:eo,useReducer:ll,useRef:qi,useState:function(){return ll(te)},useDebugValue:Vr,useDeferredValue:function(s){var a=Rs();return J===null?a.memoizedState=s:to(a,J.memoizedState,s)},useTransition:function(){var s=ll(te)[0],a=Rs().memoizedState;return[s,a]},useMutableSource:Gi,useSyncExternalStore:Wi,useId:lo,unstable_isNewReconciler:!1};function js(s,a){if(s&&s.defaultProps){a=Y({},a),s=s.defaultProps;for(var n in s)a[n]===void 0&&(a[n]=s[n]);return a}return a}function Vl(s,a,n,e){a=s.memoizedState,n=n(e,a),n=n==null?a:Y({},a,n),s.memoizedState=n,s.lanes===0&&(s.updateQueue.baseState=n)}var Ct={isMounted:function(s){return(s=s._reactInternals)?Ha(s)===s:!1},enqueueSetState:function(s,a,n){s=s._reactInternals;var e=ms(),l=wa(s),r=qs(e,l);r.payload=a,n!=null&&(r.callback=n),a=fa(s,r,l),a!==null&&(Ms(a,s,l,e),He(a,s,l))},enqueueReplaceState:function(s,a,n){s=s._reactInternals;var e=ms(),l=wa(s),r=qs(e,l);r.tag=1,r.payload=a,n!=null&&(r.callback=n),a=fa(s,r,l),a!==null&&(Ms(a,s,l,e),He(a,s,l))},enqueueForceUpdate:function(s,a){s=s._reactInternals;var n=ms(),e=wa(s),l=qs(n,e);l.tag=2,a!=null&&(l.callback=a),a=fa(s,l,e),a!==null&&(Ms(a,s,e,n),He(a,s,e))}};function Zp(s,a,n,e,l,r,p){return s=s.stateNode,typeof s.shouldComponentUpdate=="function"?s.shouldComponentUpdate(e,r,p):a.prototype&&a.prototype.isPureReactComponent?!qn(n,e)||!qn(l,r):!0}function io(s,a,n){var e=!1,l=ya,r=a.contextType;return typeof r=="object"&&r!==null?r=Ns(r):(l=ks(a)?ja:os.current,e=a.contextTypes,r=(e=e!=null)?cn(s,l):ya),a=new a(n,r),s.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ct,s.stateNode=a,a._reactInternals=s,e&&(s=s.stateNode,s.__reactInternalMemoizedUnmaskedChildContext=l,s.__reactInternalMemoizedMaskedChildContext=r),a}function Xp(s,a,n,e){s=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,e),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,e),a.state!==s&&Ct.enqueueReplaceState(a,a.state,null)}function zl(s,a,n,e){var l=s.stateNode;l.props=n,l.state=s.memoizedState,l.refs={},Lr(s);var r=a.contextType;typeof r=="object"&&r!==null?l.context=Ns(r):(r=ks(a)?ja:os.current,l.context=cn(s,r)),l.state=s.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Vl(s,a,r,n),l.state=s.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(a=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),a!==l.state&&Ct.enqueueReplaceState(l,l.state,null),it(s,n,l,e),l.state=s.memoizedState),typeof l.componentDidMount=="function"&&(s.flags|=4194308)}function mn(s,a){try{var n="",e=a;do n+=xu(e),e=e.return;while(e);var l=n}catch(r){l=`
Error generating stack: `+r.message+`
`+r.stack}return{value:s,source:a,stack:l,digest:null}}function rl(s,a,n){return{value:s,source:null,stack:n??null,digest:a??null}}function Gl(s,a){try{console.error(a.value)}catch(n){setTimeout(function(){throw n})}}var nm=typeof WeakMap=="function"?WeakMap:Map;function oo(s,a,n){n=qs(-1,n),n.tag=3,n.payload={element:null};var e=a.value;return n.callback=function(){ht||(ht=!0,sr=e),Gl(s,a)},n}function uo(s,a,n){n=qs(-1,n),n.tag=3;var e=s.type.getDerivedStateFromError;if(typeof e=="function"){var l=a.value;n.payload=function(){return e(l)},n.callback=function(){Gl(s,a)}}var r=s.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(n.callback=function(){Gl(s,a),typeof e!="function"&&(va===null?va=new Set([this]):va.add(this));var p=a.stack;this.componentDidCatch(a.value,{componentStack:p!==null?p:""})}),n}function Qp(s,a,n){var e=s.pingCache;if(e===null){e=s.pingCache=new nm;var l=new Set;e.set(a,l)}else l=e.get(a),l===void 0&&(l=new Set,e.set(a,l));l.has(n)||(l.add(n),s=vm.bind(null,s,a,n),a.then(s,s))}function qp(s){do{var a;if((a=s.tag===13)&&(a=s.memoizedState,a=a!==null?a.dehydrated!==null:!0),a)return s;s=s.return}while(s!==null);return null}function Kp(s,a,n,e,l){return s.mode&1?(s.flags|=65536,s.lanes=l,s):(s===a?s.flags|=65536:(s.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(a=qs(-1,1),a.tag=2,fa(n,a,1))),n.lanes|=1),s)}var em=na.ReactCurrentOwner,ws=!1;function ds(s,a,n,e){a.child=s===null?Ui(a,null,n,e):un(a,s.child,n,e)}function Jp(s,a,n,e,l){n=n.render;var r=a.ref;return ln(a,l),e=Mr(s,a,n,e,r,l),n=Ur(),s!==null&&!ws?(a.updateQueue=s.updateQueue,a.flags&=-2053,s.lanes&=~l,aa(s,a,l)):(z&&n&&Or(a),a.flags|=1,ds(s,a,e,l),a.child)}function sc(s,a,n,e,l){if(s===null){var r=n.type;return typeof r=="function"&&!Qr(r)&&r.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(a.tag=15,a.type=r,mo(s,a,r,e,l)):(s=$e(n.type,null,e,a,a.mode,l),s.ref=a.ref,s.return=a,a.child=s)}if(r=s.child,!(s.lanes&l)){var p=r.memoizedProps;if(n=n.compare,n=n!==null?n:qn,n(p,e)&&s.ref===a.ref)return aa(s,a,l)}return a.flags|=1,s=ga(r,e),s.ref=a.ref,s.return=a,a.child=s}function mo(s,a,n,e,l){if(s!==null){var r=s.memoizedProps;if(qn(r,e)&&s.ref===a.ref)if(ws=!1,a.pendingProps=e=r,(s.lanes&l)!==0)s.flags&131072&&(ws=!0);else return a.lanes=s.lanes,aa(s,a,l)}return Wl(s,a,n,e,l)}function ho(s,a,n){var e=a.pendingProps,l=e.children,r=s!==null?s.memoizedState:null;if(e.mode==="hidden")if(!(a.mode&1))a.memoizedState={baseLanes:0,cachePool:null,transitions:null},U(sn,Es),Es|=n;else{if(!(n&1073741824))return s=r!==null?r.baseLanes|n:n,a.lanes=a.childLanes=1073741824,a.memoizedState={baseLanes:s,cachePool:null,transitions:null},a.updateQueue=null,U(sn,Es),Es|=s,null;a.memoizedState={baseLanes:0,cachePool:null,transitions:null},e=r!==null?r.baseLanes:n,U(sn,Es),Es|=e}else r!==null?(e=r.baseLanes|n,a.memoizedState=null):e=n,U(sn,Es),Es|=e;return ds(s,a,l,n),a.child}function fo(s,a){var n=a.ref;(s===null&&n!==null||s!==null&&s.ref!==n)&&(a.flags|=512,a.flags|=2097152)}function Wl(s,a,n,e,l){var r=ks(n)?ja:os.current;return r=cn(a,r),ln(a,l),n=Mr(s,a,n,e,r,l),e=Ur(),s!==null&&!ws?(a.updateQueue=s.updateQueue,a.flags&=-2053,s.lanes&=~l,aa(s,a,l)):(z&&e&&Or(a),a.flags|=1,ds(s,a,n,l),a.child)}function ac(s,a,n,e,l){if(ks(n)){var r=!0;tt(a)}else r=!1;if(ln(a,l),a.stateNode===null)Ge(s,a),io(a,n,e),zl(a,n,e,l),e=!0;else if(s===null){var p=a.stateNode,c=a.memoizedProps;p.props=c;var i=p.context,o=n.contextType;typeof o=="object"&&o!==null?o=Ns(o):(o=ks(n)?ja:os.current,o=cn(a,o));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof p.getSnapshotBeforeUpdate=="function";h||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(c!==e||i!==o)&&Xp(a,p,e,o),la=!1;var v=a.memoizedState;p.state=v,it(a,e,p,l),i=a.memoizedState,c!==e||v!==i||gs.current||la?(typeof f=="function"&&(Vl(a,n,f,e),i=a.memoizedState),(c=la||Zp(a,n,c,e,v,i,o))?(h||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(a.flags|=4194308)):(typeof p.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=e,a.memoizedState=i),p.props=e,p.state=i,p.context=o,e=c):(typeof p.componentDidMount=="function"&&(a.flags|=4194308),e=!1)}else{p=a.stateNode,Vi(s,a),c=a.memoizedProps,o=a.type===a.elementType?c:js(a.type,c),p.props=o,h=a.pendingProps,v=p.context,i=n.contextType,typeof i=="object"&&i!==null?i=Ns(i):(i=ks(n)?ja:os.current,i=cn(a,i));var E=n.getDerivedStateFromProps;(f=typeof E=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(c!==h||v!==i)&&Xp(a,p,e,i),la=!1,v=a.memoizedState,p.state=v,it(a,e,p,l);var g=a.memoizedState;c!==h||v!==g||gs.current||la?(typeof E=="function"&&(Vl(a,n,E,e),g=a.memoizedState),(o=la||Zp(a,n,o,e,v,g,i)||!1)?(f||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(e,g,i),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(e,g,i)),typeof p.componentDidUpdate=="function"&&(a.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof p.componentDidUpdate!="function"||c===s.memoizedProps&&v===s.memoizedState||(a.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||c===s.memoizedProps&&v===s.memoizedState||(a.flags|=1024),a.memoizedProps=e,a.memoizedState=g),p.props=e,p.state=g,p.context=i,e=o):(typeof p.componentDidUpdate!="function"||c===s.memoizedProps&&v===s.memoizedState||(a.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||c===s.memoizedProps&&v===s.memoizedState||(a.flags|=1024),e=!1)}return Yl(s,a,n,e,r,l)}function Yl(s,a,n,e,l,r){fo(s,a);var p=(a.flags&128)!==0;if(!e&&!p)return l&&Up(a,n,!1),aa(s,a,r);e=a.stateNode,em.current=a;var c=p&&typeof n.getDerivedStateFromError!="function"?null:e.render();return a.flags|=1,s!==null&&p?(a.child=un(a,s.child,null,r),a.child=un(a,null,c,r)):ds(s,a,c,r),a.memoizedState=e.state,l&&Up(a,n,!0),a.child}function vo(s){var a=s.stateNode;a.pendingContext?Mp(s,a.pendingContext,a.pendingContext!==a.context):a.context&&Mp(s,a.context,!1),jr(s,a.containerInfo)}function nc(s,a,n,e,l){return on(),xr(l),a.flags|=256,ds(s,a,n,e),a.child}var $l={dehydrated:null,treeContext:null,retryLane:0};function Zl(s){return{baseLanes:s,cachePool:null,transitions:null}}function wo(s,a,n){var e=a.pendingProps,l=G.current,r=!1,p=(a.flags&128)!==0,c;if((c=p)||(c=s!==null&&s.memoizedState===null?!1:(l&2)!==0),c?(r=!0,a.flags&=-129):(s===null||s.memoizedState!==null)&&(l|=1),U(G,l&1),s===null)return Ul(a),s=a.memoizedState,s!==null&&(s=s.dehydrated,s!==null)?(a.mode&1?s.data==="$!"?a.lanes=8:a.lanes=1073741824:a.lanes=1,null):(p=e.children,s=e.fallback,r?(e=a.mode,r=a.child,p={mode:"hidden",children:p},!(e&1)&&r!==null?(r.childLanes=0,r.pendingProps=p):r=xt(p,e,0,null),s=Ra(s,e,n,null),r.return=a,s.return=a,r.sibling=s,a.child=r,a.child.memoizedState=Zl(n),a.memoizedState=$l,s):zr(a,p));if(l=s.memoizedState,l!==null&&(c=l.dehydrated,c!==null))return tm(s,a,p,e,c,l,n);if(r){r=e.fallback,p=a.mode,l=s.child,c=l.sibling;var i={mode:"hidden",children:e.children};return!(p&1)&&a.child!==l?(e=a.child,e.childLanes=0,e.pendingProps=i,a.deletions=null):(e=ga(l,i),e.subtreeFlags=l.subtreeFlags&14680064),c!==null?r=ga(c,r):(r=Ra(r,p,n,null),r.flags|=2),r.return=a,e.return=a,e.sibling=r,a.child=e,e=r,r=a.child,p=s.child.memoizedState,p=p===null?Zl(n):{baseLanes:p.baseLanes|n,cachePool:null,transitions:p.transitions},r.memoizedState=p,r.childLanes=s.childLanes&~n,a.memoizedState=$l,e}return r=s.child,s=r.sibling,e=ga(r,{mode:"visible",children:e.children}),!(a.mode&1)&&(e.lanes=n),e.return=a,e.sibling=null,s!==null&&(n=a.deletions,n===null?(a.deletions=[s],a.flags|=16):n.push(s)),a.child=e,a.memoizedState=null,e}function zr(s,a){return a=xt({mode:"visible",children:a},s.mode,0,null),a.return=s,s.child=a}function Ne(s,a,n,e){return e!==null&&xr(e),un(a,s.child,null,n),s=zr(a,a.pendingProps.children),s.flags|=2,a.memoizedState=null,s}function tm(s,a,n,e,l,r,p){if(n)return a.flags&256?(a.flags&=-257,e=rl(Error(T(422))),Ne(s,a,p,e)):a.memoizedState!==null?(a.child=s.child,a.flags|=128,null):(r=e.fallback,l=a.mode,e=xt({mode:"visible",children:e.children},l,0,null),r=Ra(r,l,p,null),r.flags|=2,e.return=a,r.return=a,e.sibling=r,a.child=e,a.mode&1&&un(a,s.child,null,p),a.child.memoizedState=Zl(p),a.memoizedState=$l,r);if(!(a.mode&1))return Ne(s,a,p,null);if(l.data==="$!"){if(e=l.nextSibling&&l.nextSibling.dataset,e)var c=e.dgst;return e=c,r=Error(T(419)),e=rl(r,e,void 0),Ne(s,a,p,e)}if(c=(p&s.childLanes)!==0,ws||c){if(e=es,e!==null){switch(p&-p){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(e.suspendedLanes|p)?0:l,l!==0&&l!==r.retryLane&&(r.retryLane=l,sa(s,l),Ms(e,s,l,-1))}return Xr(),e=rl(Error(T(421))),Ne(s,a,p,e)}return l.data==="$?"?(a.flags|=128,a.child=s.child,a=wm.bind(null,s),l._reactRetry=a,null):(s=r.treeContext,Ts=ha(l.nextSibling),As=a,z=!0,Fs=null,s!==null&&(Is[xs++]=Xs,Is[xs++]=Qs,Is[xs++]=ba,Xs=s.id,Qs=s.overflow,ba=a),a=zr(a,e.children),a.flags|=4096,a)}function ec(s,a,n){s.lanes|=a;var e=s.alternate;e!==null&&(e.lanes|=a),Hl(s.return,a,n)}function pl(s,a,n,e,l){var r=s.memoizedState;r===null?s.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:e,tail:n,tailMode:l}:(r.isBackwards=a,r.rendering=null,r.renderingStartTime=0,r.last=e,r.tail=n,r.tailMode=l)}function go(s,a,n){var e=a.pendingProps,l=e.revealOrder,r=e.tail;if(ds(s,a,e.children,n),e=G.current,e&2)e=e&1|2,a.flags|=128;else{if(s!==null&&s.flags&128)s:for(s=a.child;s!==null;){if(s.tag===13)s.memoizedState!==null&&ec(s,n,a);else if(s.tag===19)ec(s,n,a);else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===a)break s;for(;s.sibling===null;){if(s.return===null||s.return===a)break s;s=s.return}s.sibling.return=s.return,s=s.sibling}e&=1}if(U(G,e),!(a.mode&1))a.memoizedState=null;else switch(l){case"forwards":for(n=a.child,l=null;n!==null;)s=n.alternate,s!==null&&ot(s)===null&&(l=n),n=n.sibling;n=l,n===null?(l=a.child,a.child=null):(l=n.sibling,n.sibling=null),pl(a,!1,l,n,r);break;case"backwards":for(n=null,l=a.child,a.child=null;l!==null;){if(s=l.alternate,s!==null&&ot(s)===null){a.child=l;break}s=l.sibling,l.sibling=n,n=l,l=s}pl(a,!0,n,null,r);break;case"together":pl(a,!1,null,null,void 0);break;default:a.memoizedState=null}return a.child}function Ge(s,a){!(a.mode&1)&&s!==null&&(s.alternate=null,a.alternate=null,a.flags|=2)}function aa(s,a,n){if(s!==null&&(a.dependencies=s.dependencies),Ba|=a.lanes,!(n&a.childLanes))return null;if(s!==null&&a.child!==s.child)throw Error(T(153));if(a.child!==null){for(s=a.child,n=ga(s,s.pendingProps),a.child=n,n.return=a;s.sibling!==null;)s=s.sibling,n=n.sibling=ga(s,s.pendingProps),n.return=a;n.sibling=null}return a.child}function lm(s,a,n){switch(a.tag){case 3:vo(a),on();break;case 5:zi(a);break;case 1:ks(a.type)&&tt(a);break;case 4:jr(a,a.stateNode.containerInfo);break;case 10:var e=a.type._context,l=a.memoizedProps.value;U(pt,e._currentValue),e._currentValue=l;break;case 13:if(e=a.memoizedState,e!==null)return e.dehydrated!==null?(U(G,G.current&1),a.flags|=128,null):n&a.child.childLanes?wo(s,a,n):(U(G,G.current&1),s=aa(s,a,n),s!==null?s.sibling:null);U(G,G.current&1);break;case 19:if(e=(n&a.childLanes)!==0,s.flags&128){if(e)return go(s,a,n);a.flags|=128}if(l=a.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),U(G,G.current),e)break;return null;case 22:case 23:return a.lanes=0,ho(s,a,n)}return aa(s,a,n)}var ko,Xl,yo,Eo;ko=function(s,a){for(var n=a.child;n!==null;){if(n.tag===5||n.tag===6)s.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===a)break;for(;n.sibling===null;){if(n.return===null||n.return===a)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Xl=function(){};yo=function(s,a,n,e){var l=s.memoizedProps;if(l!==e){s=a.stateNode,Pa(Ys.current);var r=null;switch(n){case"input":l=wl(s,l),e=wl(s,e),r=[];break;case"select":l=Y({},l,{value:void 0}),e=Y({},e,{value:void 0}),r=[];break;case"textarea":l=yl(s,l),e=yl(s,e),r=[];break;default:typeof l.onClick!="function"&&typeof e.onClick=="function"&&(s.onclick=nt)}Tl(n,e);var p;n=null;for(o in l)if(!e.hasOwnProperty(o)&&l.hasOwnProperty(o)&&l[o]!=null)if(o==="style"){var c=l[o];for(p in c)c.hasOwnProperty(p)&&(n||(n={}),n[p]="")}else o!=="dangerouslySetInnerHTML"&&o!=="children"&&o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Gn.hasOwnProperty(o)?r||(r=[]):(r=r||[]).push(o,null));for(o in e){var i=e[o];if(c=l!=null?l[o]:void 0,e.hasOwnProperty(o)&&i!==c&&(i!=null||c!=null))if(o==="style")if(c){for(p in c)!c.hasOwnProperty(p)||i&&i.hasOwnProperty(p)||(n||(n={}),n[p]="");for(p in i)i.hasOwnProperty(p)&&c[p]!==i[p]&&(n||(n={}),n[p]=i[p])}else n||(r||(r=[]),r.push(o,n)),n=i;else o==="dangerouslySetInnerHTML"?(i=i?i.__html:void 0,c=c?c.__html:void 0,i!=null&&c!==i&&(r=r||[]).push(o,i)):o==="children"?typeof i!="string"&&typeof i!="number"||(r=r||[]).push(o,""+i):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&(Gn.hasOwnProperty(o)?(i!=null&&o==="onScroll"&&H("scroll",s),r||c===i||(r=[])):(r=r||[]).push(o,i))}n&&(r=r||[]).push("style",n);var o=r;(a.updateQueue=o)&&(a.flags|=4)}};Eo=function(s,a,n,e){n!==e&&(a.flags|=4)};function xn(s,a){if(!z)switch(s.tailMode){case"hidden":a=s.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?s.tail=null:n.sibling=null;break;case"collapsed":n=s.tail;for(var e=null;n!==null;)n.alternate!==null&&(e=n),n=n.sibling;e===null?a||s.tail===null?s.tail=null:s.tail.sibling=null:e.sibling=null}}function cs(s){var a=s.alternate!==null&&s.alternate.child===s.child,n=0,e=0;if(a)for(var l=s.child;l!==null;)n|=l.lanes|l.childLanes,e|=l.subtreeFlags&14680064,e|=l.flags&14680064,l.return=s,l=l.sibling;else for(l=s.child;l!==null;)n|=l.lanes|l.childLanes,e|=l.subtreeFlags,e|=l.flags,l.return=s,l=l.sibling;return s.subtreeFlags|=e,s.childLanes=n,a}function rm(s,a,n){var e=a.pendingProps;switch(Ir(a),a.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return cs(a),null;case 1:return ks(a.type)&&et(),cs(a),null;case 3:return e=a.stateNode,dn(),V(gs),V(os),Fr(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(s===null||s.child===null)&&(De(a)?a.flags|=4:s===null||s.memoizedState.isDehydrated&&!(a.flags&256)||(a.flags|=1024,Fs!==null&&(er(Fs),Fs=null))),Xl(s,a),cs(a),null;case 5:br(a);var l=Pa(ne.current);if(n=a.type,s!==null&&a.stateNode!=null)yo(s,a,n,e,l),s.ref!==a.ref&&(a.flags|=512,a.flags|=2097152);else{if(!e){if(a.stateNode===null)throw Error(T(166));return cs(a),null}if(s=Pa(Ys.current),De(a)){e=a.stateNode,n=a.type;var r=a.memoizedProps;switch(e[Gs]=a,e[se]=r,s=(a.mode&1)!==0,n){case"dialog":H("cancel",e),H("close",e);break;case"iframe":case"object":case"embed":H("load",e);break;case"video":case"audio":for(l=0;l<Ln.length;l++)H(Ln[l],e);break;case"source":H("error",e);break;case"img":case"image":case"link":H("error",e),H("load",e);break;case"details":H("toggle",e);break;case"input":dp(e,r),H("invalid",e);break;case"select":e._wrapperState={wasMultiple:!!r.multiple},H("invalid",e);break;case"textarea":hp(e,r),H("invalid",e)}Tl(n,r),l=null;for(var p in r)if(r.hasOwnProperty(p)){var c=r[p];p==="children"?typeof c=="string"?e.textContent!==c&&(r.suppressHydrationWarning!==!0&&xe(e.textContent,c,s),l=["children",c]):typeof c=="number"&&e.textContent!==""+c&&(r.suppressHydrationWarning!==!0&&xe(e.textContent,c,s),l=["children",""+c]):Gn.hasOwnProperty(p)&&c!=null&&p==="onScroll"&&H("scroll",e)}switch(n){case"input":Ee(e),mp(e,r,!0);break;case"textarea":Ee(e),fp(e);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(e.onclick=nt)}e=l,a.updateQueue=e,e!==null&&(a.flags|=4)}else{p=l.nodeType===9?l:l.ownerDocument,s==="http://www.w3.org/1999/xhtml"&&(s=Zc(n)),s==="http://www.w3.org/1999/xhtml"?n==="script"?(s=p.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild)):typeof e.is=="string"?s=p.createElement(n,{is:e.is}):(s=p.createElement(n),n==="select"&&(p=s,e.multiple?p.multiple=!0:e.size&&(p.size=e.size))):s=p.createElementNS(s,n),s[Gs]=a,s[se]=e,ko(s,a,!1,!1),a.stateNode=s;s:{switch(p=Sl(n,e),n){case"dialog":H("cancel",s),H("close",s),l=e;break;case"iframe":case"object":case"embed":H("load",s),l=e;break;case"video":case"audio":for(l=0;l<Ln.length;l++)H(Ln[l],s);l=e;break;case"source":H("error",s),l=e;break;case"img":case"image":case"link":H("error",s),H("load",s),l=e;break;case"details":H("toggle",s),l=e;break;case"input":dp(s,e),l=wl(s,e),H("invalid",s);break;case"option":l=e;break;case"select":s._wrapperState={wasMultiple:!!e.multiple},l=Y({},e,{value:void 0}),H("invalid",s);break;case"textarea":hp(s,e),l=yl(s,e),H("invalid",s);break;default:l=e}Tl(n,l),c=l;for(r in c)if(c.hasOwnProperty(r)){var i=c[r];r==="style"?qc(s,i):r==="dangerouslySetInnerHTML"?(i=i?i.__html:void 0,i!=null&&Xc(s,i)):r==="children"?typeof i=="string"?(n!=="textarea"||i!=="")&&Wn(s,i):typeof i=="number"&&Wn(s,""+i):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(Gn.hasOwnProperty(r)?i!=null&&r==="onScroll"&&H("scroll",s):i!=null&&mr(s,r,i,p))}switch(n){case"input":Ee(s),mp(s,e,!1);break;case"textarea":Ee(s),fp(s);break;case"option":e.value!=null&&s.setAttribute("value",""+ka(e.value));break;case"select":s.multiple=!!e.multiple,r=e.value,r!=null?an(s,!!e.multiple,r,!1):e.defaultValue!=null&&an(s,!!e.multiple,e.defaultValue,!0);break;default:typeof l.onClick=="function"&&(s.onclick=nt)}switch(n){case"button":case"input":case"select":case"textarea":e=!!e.autoFocus;break s;case"img":e=!0;break s;default:e=!1}}e&&(a.flags|=4)}a.ref!==null&&(a.flags|=512,a.flags|=2097152)}return cs(a),null;case 6:if(s&&a.stateNode!=null)Eo(s,a,s.memoizedProps,e);else{if(typeof e!="string"&&a.stateNode===null)throw Error(T(166));if(n=Pa(ne.current),Pa(Ys.current),De(a)){if(e=a.stateNode,n=a.memoizedProps,e[Gs]=a,(r=e.nodeValue!==n)&&(s=As,s!==null))switch(s.tag){case 3:xe(e.nodeValue,n,(s.mode&1)!==0);break;case 5:s.memoizedProps.suppressHydrationWarning!==!0&&xe(e.nodeValue,n,(s.mode&1)!==0)}r&&(a.flags|=4)}else e=(n.nodeType===9?n:n.ownerDocument).createTextNode(e),e[Gs]=a,a.stateNode=e}return cs(a),null;case 13:if(V(G),e=a.memoizedState,s===null||s.memoizedState!==null&&s.memoizedState.dehydrated!==null){if(z&&Ts!==null&&a.mode&1&&!(a.flags&128))Bi(),on(),a.flags|=98560,r=!1;else if(r=De(a),e!==null&&e.dehydrated!==null){if(s===null){if(!r)throw Error(T(318));if(r=a.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(T(317));r[Gs]=a}else on(),!(a.flags&128)&&(a.memoizedState=null),a.flags|=4;cs(a),r=!1}else Fs!==null&&(er(Fs),Fs=null),r=!0;if(!r)return a.flags&65536?a:null}return a.flags&128?(a.lanes=n,a):(e=e!==null,e!==(s!==null&&s.memoizedState!==null)&&e&&(a.child.flags|=8192,a.mode&1&&(s===null||G.current&1?ss===0&&(ss=3):Xr())),a.updateQueue!==null&&(a.flags|=4),cs(a),null);case 4:return dn(),Xl(s,a),s===null&&Kn(a.stateNode.containerInfo),cs(a),null;case 10:return Nr(a.type._context),cs(a),null;case 17:return ks(a.type)&&et(),cs(a),null;case 19:if(V(G),r=a.memoizedState,r===null)return cs(a),null;if(e=(a.flags&128)!==0,p=r.rendering,p===null)if(e)xn(r,!1);else{if(ss!==0||s!==null&&s.flags&128)for(s=a.child;s!==null;){if(p=ot(s),p!==null){for(a.flags|=128,xn(r,!1),e=p.updateQueue,e!==null&&(a.updateQueue=e,a.flags|=4),a.subtreeFlags=0,e=n,n=a.child;n!==null;)r=n,s=e,r.flags&=14680066,p=r.alternate,p===null?(r.childLanes=0,r.lanes=s,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=p.childLanes,r.lanes=p.lanes,r.child=p.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=p.memoizedProps,r.memoizedState=p.memoizedState,r.updateQueue=p.updateQueue,r.type=p.type,s=p.dependencies,r.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext}),n=n.sibling;return U(G,G.current&1|2),a.child}s=s.sibling}r.tail!==null&&Q()>hn&&(a.flags|=128,e=!0,xn(r,!1),a.lanes=4194304)}else{if(!e)if(s=ot(p),s!==null){if(a.flags|=128,e=!0,n=s.updateQueue,n!==null&&(a.updateQueue=n,a.flags|=4),xn(r,!0),r.tail===null&&r.tailMode==="hidden"&&!p.alternate&&!z)return cs(a),null}else 2*Q()-r.renderingStartTime>hn&&n!==1073741824&&(a.flags|=128,e=!0,xn(r,!1),a.lanes=4194304);r.isBackwards?(p.sibling=a.child,a.child=p):(n=r.last,n!==null?n.sibling=p:a.child=p,r.last=p)}return r.tail!==null?(a=r.tail,r.rendering=a,r.tail=a.sibling,r.renderingStartTime=Q(),a.sibling=null,n=G.current,U(G,e?n&1|2:n&1),a):(cs(a),null);case 22:case 23:return Zr(),e=a.memoizedState!==null,s!==null&&s.memoizedState!==null!==e&&(a.flags|=8192),e&&a.mode&1?Es&1073741824&&(cs(a),a.subtreeFlags&6&&(a.flags|=8192)):cs(a),null;case 24:return null;case 25:return null}throw Error(T(156,a.tag))}function pm(s,a){switch(Ir(a),a.tag){case 1:return ks(a.type)&&et(),s=a.flags,s&65536?(a.flags=s&-65537|128,a):null;case 3:return dn(),V(gs),V(os),Fr(),s=a.flags,s&65536&&!(s&128)?(a.flags=s&-65537|128,a):null;case 5:return br(a),null;case 13:if(V(G),s=a.memoizedState,s!==null&&s.dehydrated!==null){if(a.alternate===null)throw Error(T(340));on()}return s=a.flags,s&65536?(a.flags=s&-65537|128,a):null;case 19:return V(G),null;case 4:return dn(),null;case 10:return Nr(a.type._context),null;case 22:case 23:return Zr(),null;case 24:return null;default:return null}}var Re=!1,is=!1,cm=typeof WeakSet=="function"?WeakSet:Set,C=null;function Ja(s,a){var n=s.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(e){Z(s,a,e)}else n.current=null}function Ql(s,a,n){try{n()}catch(e){Z(s,a,e)}}var tc=!1;function im(s,a){if(Rl=Je,s=_i(),Cr(s)){if("selectionStart"in s)var n={start:s.selectionStart,end:s.selectionEnd};else s:{n=(n=s.ownerDocument)&&n.defaultView||window;var e=n.getSelection&&n.getSelection();if(e&&e.rangeCount!==0){n=e.anchorNode;var l=e.anchorOffset,r=e.focusNode;e=e.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break s}var p=0,c=-1,i=-1,o=0,f=0,h=s,v=null;a:for(;;){for(var E;h!==n||l!==0&&h.nodeType!==3||(c=p+l),h!==r||e!==0&&h.nodeType!==3||(i=p+e),h.nodeType===3&&(p+=h.nodeValue.length),(E=h.firstChild)!==null;)v=h,h=E;for(;;){if(h===s)break a;if(v===n&&++o===l&&(c=p),v===r&&++f===e&&(i=p),(E=h.nextSibling)!==null)break;h=v,v=h.parentNode}h=E}n=c===-1||i===-1?null:{start:c,end:i}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ll={focusedElem:s,selectionRange:n},Je=!1,C=a;C!==null;)if(a=C,s=a.child,(a.subtreeFlags&1028)!==0&&s!==null)s.return=a,C=s;else for(;C!==null;){a=C;try{var g=a.alternate;if(a.flags&1024)switch(a.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var k=g.memoizedProps,A=g.memoizedState,d=a.stateNode,u=d.getSnapshotBeforeUpdate(a.elementType===a.type?k:js(a.type,k),A);d.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var m=a.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(T(163))}}catch(y){Z(a,a.return,y)}if(s=a.sibling,s!==null){s.return=a.return,C=s;break}C=a.return}return g=tc,tc=!1,g}function Hn(s,a,n){var e=a.updateQueue;if(e=e!==null?e.lastEffect:null,e!==null){var l=e=e.next;do{if((l.tag&s)===s){var r=l.destroy;l.destroy=void 0,r!==void 0&&Ql(a,n,r)}l=l.next}while(l!==e)}}function Ot(s,a){if(a=a.updateQueue,a=a!==null?a.lastEffect:null,a!==null){var n=a=a.next;do{if((n.tag&s)===s){var e=n.create;n.destroy=e()}n=n.next}while(n!==a)}}function ql(s){var a=s.ref;if(a!==null){var n=s.stateNode;switch(s.tag){case 5:s=n;break;default:s=n}typeof a=="function"?a(s):a.current=s}}function To(s){var a=s.alternate;a!==null&&(s.alternate=null,To(a)),s.child=null,s.deletions=null,s.sibling=null,s.tag===5&&(a=s.stateNode,a!==null&&(delete a[Gs],delete a[se],delete a[Fl],delete a[Wd],delete a[Yd])),s.stateNode=null,s.return=null,s.dependencies=null,s.memoizedProps=null,s.memoizedState=null,s.pendingProps=null,s.stateNode=null,s.updateQueue=null}function So(s){return s.tag===5||s.tag===3||s.tag===4}function lc(s){s:for(;;){for(;s.sibling===null;){if(s.return===null||So(s.return))return null;s=s.return}for(s.sibling.return=s.return,s=s.sibling;s.tag!==5&&s.tag!==6&&s.tag!==18;){if(s.flags&2||s.child===null||s.tag===4)continue s;s.child.return=s,s=s.child}if(!(s.flags&2))return s.stateNode}}function Kl(s,a,n){var e=s.tag;if(e===5||e===6)s=s.stateNode,a?n.nodeType===8?n.parentNode.insertBefore(s,a):n.insertBefore(s,a):(n.nodeType===8?(a=n.parentNode,a.insertBefore(s,n)):(a=n,a.appendChild(s)),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=nt));else if(e!==4&&(s=s.child,s!==null))for(Kl(s,a,n),s=s.sibling;s!==null;)Kl(s,a,n),s=s.sibling}function Jl(s,a,n){var e=s.tag;if(e===5||e===6)s=s.stateNode,a?n.insertBefore(s,a):n.appendChild(s);else if(e!==4&&(s=s.child,s!==null))for(Jl(s,a,n),s=s.sibling;s!==null;)Jl(s,a,n),s=s.sibling}var ts=null,bs=!1;function ea(s,a,n){for(n=n.child;n!==null;)Ao(s,a,n),n=n.sibling}function Ao(s,a,n){if(Ws&&typeof Ws.onCommitFiberUnmount=="function")try{Ws.onCommitFiberUnmount(kt,n)}catch{}switch(n.tag){case 5:is||Ja(n,a);case 6:var e=ts,l=bs;ts=null,ea(s,a,n),ts=e,bs=l,ts!==null&&(bs?(s=ts,n=n.stateNode,s.nodeType===8?s.parentNode.removeChild(n):s.removeChild(n)):ts.removeChild(n.stateNode));break;case 18:ts!==null&&(bs?(s=ts,n=n.stateNode,s.nodeType===8?sl(s.parentNode,n):s.nodeType===1&&sl(s,n),Xn(s)):sl(ts,n.stateNode));break;case 4:e=ts,l=bs,ts=n.stateNode.containerInfo,bs=!0,ea(s,a,n),ts=e,bs=l;break;case 0:case 11:case 14:case 15:if(!is&&(e=n.updateQueue,e!==null&&(e=e.lastEffect,e!==null))){l=e=e.next;do{var r=l,p=r.destroy;r=r.tag,p!==void 0&&(r&2||r&4)&&Ql(n,a,p),l=l.next}while(l!==e)}ea(s,a,n);break;case 1:if(!is&&(Ja(n,a),e=n.stateNode,typeof e.componentWillUnmount=="function"))try{e.props=n.memoizedProps,e.state=n.memoizedState,e.componentWillUnmount()}catch(c){Z(n,a,c)}ea(s,a,n);break;case 21:ea(s,a,n);break;case 22:n.mode&1?(is=(e=is)||n.memoizedState!==null,ea(s,a,n),is=e):ea(s,a,n);break;default:ea(s,a,n)}}function rc(s){var a=s.updateQueue;if(a!==null){s.updateQueue=null;var n=s.stateNode;n===null&&(n=s.stateNode=new cm),a.forEach(function(e){var l=gm.bind(null,s,e);n.has(e)||(n.add(e),e.then(l,l))})}}function Ls(s,a){var n=a.deletions;if(n!==null)for(var e=0;e<n.length;e++){var l=n[e];try{var r=s,p=a,c=p;s:for(;c!==null;){switch(c.tag){case 5:ts=c.stateNode,bs=!1;break s;case 3:ts=c.stateNode.containerInfo,bs=!0;break s;case 4:ts=c.stateNode.containerInfo,bs=!0;break s}c=c.return}if(ts===null)throw Error(T(160));Ao(r,p,l),ts=null,bs=!1;var i=l.alternate;i!==null&&(i.return=null),l.return=null}catch(o){Z(l,a,o)}}if(a.subtreeFlags&12854)for(a=a.child;a!==null;)_o(a,s),a=a.sibling}function _o(s,a){var n=s.alternate,e=s.flags;switch(s.tag){case 0:case 11:case 14:case 15:if(Ls(a,s),Hs(s),e&4){try{Hn(3,s,s.return),Ot(3,s)}catch(k){Z(s,s.return,k)}try{Hn(5,s,s.return)}catch(k){Z(s,s.return,k)}}break;case 1:Ls(a,s),Hs(s),e&512&&n!==null&&Ja(n,n.return);break;case 5:if(Ls(a,s),Hs(s),e&512&&n!==null&&Ja(n,n.return),s.flags&32){var l=s.stateNode;try{Wn(l,"")}catch(k){Z(s,s.return,k)}}if(e&4&&(l=s.stateNode,l!=null)){var r=s.memoizedProps,p=n!==null?n.memoizedProps:r,c=s.type,i=s.updateQueue;if(s.updateQueue=null,i!==null)try{c==="input"&&r.type==="radio"&&r.name!=null&&Yc(l,r),Sl(c,p);var o=Sl(c,r);for(p=0;p<i.length;p+=2){var f=i[p],h=i[p+1];f==="style"?qc(l,h):f==="dangerouslySetInnerHTML"?Xc(l,h):f==="children"?Wn(l,h):mr(l,f,h,o)}switch(c){case"input":gl(l,r);break;case"textarea":$c(l,r);break;case"select":var v=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!r.multiple;var E=r.value;E!=null?an(l,!!r.multiple,E,!1):v!==!!r.multiple&&(r.defaultValue!=null?an(l,!!r.multiple,r.defaultValue,!0):an(l,!!r.multiple,r.multiple?[]:"",!1))}l[se]=r}catch(k){Z(s,s.return,k)}}break;case 6:if(Ls(a,s),Hs(s),e&4){if(s.stateNode===null)throw Error(T(162));l=s.stateNode,r=s.memoizedProps;try{l.nodeValue=r}catch(k){Z(s,s.return,k)}}break;case 3:if(Ls(a,s),Hs(s),e&4&&n!==null&&n.memoizedState.isDehydrated)try{Xn(a.containerInfo)}catch(k){Z(s,s.return,k)}break;case 4:Ls(a,s),Hs(s);break;case 13:Ls(a,s),Hs(s),l=s.child,l.flags&8192&&(r=l.memoizedState!==null,l.stateNode.isHidden=r,!r||l.alternate!==null&&l.alternate.memoizedState!==null||(Yr=Q())),e&4&&rc(s);break;case 22:if(f=n!==null&&n.memoizedState!==null,s.mode&1?(is=(o=is)||f,Ls(a,s),is=o):Ls(a,s),Hs(s),e&8192){if(o=s.memoizedState!==null,(s.stateNode.isHidden=o)&&!f&&s.mode&1)for(C=s,f=s.child;f!==null;){for(h=C=f;C!==null;){switch(v=C,E=v.child,v.tag){case 0:case 11:case 14:case 15:Hn(4,v,v.return);break;case 1:Ja(v,v.return);var g=v.stateNode;if(typeof g.componentWillUnmount=="function"){e=v,n=v.return;try{a=e,g.props=a.memoizedProps,g.state=a.memoizedState,g.componentWillUnmount()}catch(k){Z(e,n,k)}}break;case 5:Ja(v,v.return);break;case 22:if(v.memoizedState!==null){cc(h);continue}}E!==null?(E.return=v,C=E):cc(h)}f=f.sibling}s:for(f=null,h=s;;){if(h.tag===5){if(f===null){f=h;try{l=h.stateNode,o?(r=l.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(c=h.stateNode,i=h.memoizedProps.style,p=i!=null&&i.hasOwnProperty("display")?i.display:null,c.style.display=Qc("display",p))}catch(k){Z(s,s.return,k)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=o?"":h.memoizedProps}catch(k){Z(s,s.return,k)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===s)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===s)break s;for(;h.sibling===null;){if(h.return===null||h.return===s)break s;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ls(a,s),Hs(s),e&4&&rc(s);break;case 21:break;default:Ls(a,s),Hs(s)}}function Hs(s){var a=s.flags;if(a&2){try{s:{for(var n=s.return;n!==null;){if(So(n)){var e=n;break s}n=n.return}throw Error(T(160))}switch(e.tag){case 5:var l=e.stateNode;e.flags&32&&(Wn(l,""),e.flags&=-33);var r=lc(s);Jl(s,r,l);break;case 3:case 4:var p=e.stateNode.containerInfo,c=lc(s);Kl(s,c,p);break;default:throw Error(T(161))}}catch(i){Z(s,s.return,i)}s.flags&=-3}a&4096&&(s.flags&=-4097)}function om(s,a,n){C=s,Co(s)}function Co(s,a,n){for(var e=(s.mode&1)!==0;C!==null;){var l=C,r=l.child;if(l.tag===22&&e){var p=l.memoizedState!==null||Re;if(!p){var c=l.alternate,i=c!==null&&c.memoizedState!==null||is;c=Re;var o=is;if(Re=p,(is=i)&&!o)for(C=l;C!==null;)p=C,i=p.child,p.tag===22&&p.memoizedState!==null?ic(l):i!==null?(i.return=p,C=i):ic(l);for(;r!==null;)C=r,Co(r),r=r.sibling;C=l,Re=c,is=o}pc(s)}else l.subtreeFlags&8772&&r!==null?(r.return=l,C=r):pc(s)}}function pc(s){for(;C!==null;){var a=C;if(a.flags&8772){var n=a.alternate;try{if(a.flags&8772)switch(a.tag){case 0:case 11:case 15:is||Ot(5,a);break;case 1:var e=a.stateNode;if(a.flags&4&&!is)if(n===null)e.componentDidMount();else{var l=a.elementType===a.type?n.memoizedProps:js(a.type,n.memoizedProps);e.componentDidUpdate(l,n.memoizedState,e.__reactInternalSnapshotBeforeUpdate)}var r=a.updateQueue;r!==null&&Wp(a,r,e);break;case 3:var p=a.updateQueue;if(p!==null){if(n=null,a.child!==null)switch(a.child.tag){case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}Wp(a,p,n)}break;case 5:var c=a.stateNode;if(n===null&&a.flags&4){n=c;var i=a.memoizedProps;switch(a.type){case"button":case"input":case"select":case"textarea":i.autoFocus&&n.focus();break;case"img":i.src&&(n.src=i.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(a.memoizedState===null){var o=a.alternate;if(o!==null){var f=o.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&Xn(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(T(163))}is||a.flags&512&&ql(a)}catch(v){Z(a,a.return,v)}}if(a===s){C=null;break}if(n=a.sibling,n!==null){n.return=a.return,C=n;break}C=a.return}}function cc(s){for(;C!==null;){var a=C;if(a===s){C=null;break}var n=a.sibling;if(n!==null){n.return=a.return,C=n;break}C=a.return}}function ic(s){for(;C!==null;){var a=C;try{switch(a.tag){case 0:case 11:case 15:var n=a.return;try{Ot(4,a)}catch(i){Z(a,n,i)}break;case 1:var e=a.stateNode;if(typeof e.componentDidMount=="function"){var l=a.return;try{e.componentDidMount()}catch(i){Z(a,l,i)}}var r=a.return;try{ql(a)}catch(i){Z(a,r,i)}break;case 5:var p=a.return;try{ql(a)}catch(i){Z(a,p,i)}}}catch(i){Z(a,a.return,i)}if(a===s){C=null;break}var c=a.sibling;if(c!==null){c.return=a.return,C=c;break}C=a.return}}var um=Math.ceil,mt=na.ReactCurrentDispatcher,Gr=na.ReactCurrentOwner,Ps=na.ReactCurrentBatchConfig,F=0,es=null,q=null,ls=0,Es=0,sn=Ta(0),ss=0,re=null,Ba=0,It=0,Wr=0,Vn=null,vs=null,Yr=0,hn=1/0,$s=null,ht=!1,sr=null,va=null,Le=!1,ia=null,ft=0,zn=0,ar=null,We=-1,Ye=0;function ms(){return F&6?Q():We!==-1?We:We=Q()}function wa(s){return s.mode&1?F&2&&ls!==0?ls&-ls:Zd.transition!==null?(Ye===0&&(Ye=ii()),Ye):(s=B,s!==0||(s=window.event,s=s===void 0?16:vi(s.type)),s):1}function Ms(s,a,n,e){if(50<zn)throw zn=0,ar=null,Error(T(185));oe(s,n,e),(!(F&2)||s!==es)&&(s===es&&(!(F&2)&&(It|=n),ss===4&&pa(s,ls)),ys(s,e),n===1&&F===0&&!(a.mode&1)&&(hn=Q()+500,At&&Sa()))}function ys(s,a){var n=s.callbackNode;Zu(s,a);var e=Ke(s,s===es?ls:0);if(e===0)n!==null&&gp(n),s.callbackNode=null,s.callbackPriority=0;else if(a=e&-e,s.callbackPriority!==a){if(n!=null&&gp(n),a===1)s.tag===0?$d(oc.bind(null,s)):ji(oc.bind(null,s)),zd(function(){!(F&6)&&Sa()}),n=null;else{switch(oi(e)){case 1:n=gr;break;case 4:n=pi;break;case 16:n=qe;break;case 536870912:n=ci;break;default:n=qe}n=Lo(n,Oo.bind(null,s))}s.callbackPriority=a,s.callbackNode=n}}function Oo(s,a){if(We=-1,Ye=0,F&6)throw Error(T(327));var n=s.callbackNode;if(rn()&&s.callbackNode!==n)return null;var e=Ke(s,s===es?ls:0);if(e===0)return null;if(e&30||e&s.expiredLanes||a)a=vt(s,e);else{a=e;var l=F;F|=2;var r=xo();(es!==s||ls!==a)&&($s=null,hn=Q()+500,Na(s,a));do try{hm();break}catch(c){Io(s,c)}while(!0);Pr(),mt.current=r,F=l,q!==null?a=0:(es=null,ls=0,a=ss)}if(a!==0){if(a===2&&(l=Il(s),l!==0&&(e=l,a=nr(s,l))),a===1)throw n=re,Na(s,0),pa(s,e),ys(s,Q()),n;if(a===6)pa(s,e);else{if(l=s.current.alternate,!(e&30)&&!dm(l)&&(a=vt(s,e),a===2&&(r=Il(s),r!==0&&(e=r,a=nr(s,r))),a===1))throw n=re,Na(s,0),pa(s,e),ys(s,Q()),n;switch(s.finishedWork=l,s.finishedLanes=e,a){case 0:case 1:throw Error(T(345));case 2:Ia(s,vs,$s);break;case 3:if(pa(s,e),(e&130023424)===e&&(a=Yr+500-Q(),10<a)){if(Ke(s,0)!==0)break;if(l=s.suspendedLanes,(l&e)!==e){ms(),s.pingedLanes|=s.suspendedLanes&l;break}s.timeoutHandle=bl(Ia.bind(null,s,vs,$s),a);break}Ia(s,vs,$s);break;case 4:if(pa(s,e),(e&4194240)===e)break;for(a=s.eventTimes,l=-1;0<e;){var p=31-Bs(e);r=1<<p,p=a[p],p>l&&(l=p),e&=~r}if(e=l,e=Q()-e,e=(120>e?120:480>e?480:1080>e?1080:1920>e?1920:3e3>e?3e3:4320>e?4320:1960*um(e/1960))-e,10<e){s.timeoutHandle=bl(Ia.bind(null,s,vs,$s),e);break}Ia(s,vs,$s);break;case 5:Ia(s,vs,$s);break;default:throw Error(T(329))}}}return ys(s,Q()),s.callbackNode===n?Oo.bind(null,s):null}function nr(s,a){var n=Vn;return s.current.memoizedState.isDehydrated&&(Na(s,a).flags|=256),s=vt(s,a),s!==2&&(a=vs,vs=n,a!==null&&er(a)),s}function er(s){vs===null?vs=s:vs.push.apply(vs,s)}function dm(s){for(var a=s;;){if(a.flags&16384){var n=a.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var e=0;e<n.length;e++){var l=n[e],r=l.getSnapshot;l=l.value;try{if(!Us(r(),l))return!1}catch{return!1}}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function pa(s,a){for(a&=~Wr,a&=~It,s.suspendedLanes|=a,s.pingedLanes&=~a,s=s.expirationTimes;0<a;){var n=31-Bs(a),e=1<<n;s[n]=-1,a&=~e}}function oc(s){if(F&6)throw Error(T(327));rn();var a=Ke(s,0);if(!(a&1))return ys(s,Q()),null;var n=vt(s,a);if(s.tag!==0&&n===2){var e=Il(s);e!==0&&(a=e,n=nr(s,e))}if(n===1)throw n=re,Na(s,0),pa(s,a),ys(s,Q()),n;if(n===6)throw Error(T(345));return s.finishedWork=s.current.alternate,s.finishedLanes=a,Ia(s,vs,$s),ys(s,Q()),null}function $r(s,a){var n=F;F|=1;try{return s(a)}finally{F=n,F===0&&(hn=Q()+500,At&&Sa())}}function Ma(s){ia!==null&&ia.tag===0&&!(F&6)&&rn();var a=F;F|=1;var n=Ps.transition,e=B;try{if(Ps.transition=null,B=1,s)return s()}finally{B=e,Ps.transition=n,F=a,!(F&6)&&Sa()}}function Zr(){Es=sn.current,V(sn)}function Na(s,a){s.finishedWork=null,s.finishedLanes=0;var n=s.timeoutHandle;if(n!==-1&&(s.timeoutHandle=-1,Vd(n)),q!==null)for(n=q.return;n!==null;){var e=n;switch(Ir(e),e.tag){case 1:e=e.type.childContextTypes,e!=null&&et();break;case 3:dn(),V(gs),V(os),Fr();break;case 5:br(e);break;case 4:dn();break;case 13:V(G);break;case 19:V(G);break;case 10:Nr(e.type._context);break;case 22:case 23:Zr()}n=n.return}if(es=s,q=s=ga(s.current,null),ls=Es=a,ss=0,re=null,Wr=It=Ba=0,vs=Vn=null,Da!==null){for(a=0;a<Da.length;a++)if(n=Da[a],e=n.interleaved,e!==null){n.interleaved=null;var l=e.next,r=n.pending;if(r!==null){var p=r.next;r.next=l,e.next=p}n.pending=e}Da=null}return s}function Io(s,a){do{var n=q;try{if(Pr(),Ve.current=dt,ut){for(var e=W.memoizedState;e!==null;){var l=e.queue;l!==null&&(l.pending=null),e=e.next}ut=!1}if(Fa=0,ns=J=W=null,Un=!1,ee=0,Gr.current=null,n===null||n.return===null){ss=1,re=a,q=null;break}s:{var r=s,p=n.return,c=n,i=a;if(a=ls,c.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){var o=i,f=c,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var v=f.alternate;v?(f.updateQueue=v.updateQueue,f.memoizedState=v.memoizedState,f.lanes=v.lanes):(f.updateQueue=null,f.memoizedState=null)}var E=qp(p);if(E!==null){E.flags&=-257,Kp(E,p,c,r,a),E.mode&1&&Qp(r,o,a),a=E,i=o;var g=a.updateQueue;if(g===null){var k=new Set;k.add(i),a.updateQueue=k}else g.add(i);break s}else{if(!(a&1)){Qp(r,o,a),Xr();break s}i=Error(T(426))}}else if(z&&c.mode&1){var A=qp(p);if(A!==null){!(A.flags&65536)&&(A.flags|=256),Kp(A,p,c,r,a),xr(mn(i,c));break s}}r=i=mn(i,c),ss!==4&&(ss=2),Vn===null?Vn=[r]:Vn.push(r),r=p;do{switch(r.tag){case 3:r.flags|=65536,a&=-a,r.lanes|=a;var d=oo(r,i,a);Gp(r,d);break s;case 1:c=i;var u=r.type,m=r.stateNode;if(!(r.flags&128)&&(typeof u.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(va===null||!va.has(m)))){r.flags|=65536,a&=-a,r.lanes|=a;var y=uo(r,c,a);Gp(r,y);break s}}r=r.return}while(r!==null)}Po(n)}catch(_){a=_,q===n&&n!==null&&(q=n=n.return);continue}break}while(!0)}function xo(){var s=mt.current;return mt.current=dt,s===null?dt:s}function Xr(){(ss===0||ss===3||ss===2)&&(ss=4),es===null||!(Ba&268435455)&&!(It&268435455)||pa(es,ls)}function vt(s,a){var n=F;F|=2;var e=xo();(es!==s||ls!==a)&&($s=null,Na(s,a));do try{mm();break}catch(l){Io(s,l)}while(!0);if(Pr(),F=n,mt.current=e,q!==null)throw Error(T(261));return es=null,ls=0,ss}function mm(){for(;q!==null;)Do(q)}function hm(){for(;q!==null&&!Mu();)Do(q)}function Do(s){var a=Ro(s.alternate,s,Es);s.memoizedProps=s.pendingProps,a===null?Po(s):q=a,Gr.current=null}function Po(s){var a=s;do{var n=a.alternate;if(s=a.return,a.flags&32768){if(n=pm(n,a),n!==null){n.flags&=32767,q=n;return}if(s!==null)s.flags|=32768,s.subtreeFlags=0,s.deletions=null;else{ss=6,q=null;return}}else if(n=rm(n,a,Es),n!==null){q=n;return}if(a=a.sibling,a!==null){q=a;return}q=a=s}while(a!==null);ss===0&&(ss=5)}function Ia(s,a,n){var e=B,l=Ps.transition;try{Ps.transition=null,B=1,fm(s,a,n,e)}finally{Ps.transition=l,B=e}return null}function fm(s,a,n,e){do rn();while(ia!==null);if(F&6)throw Error(T(327));n=s.finishedWork;var l=s.finishedLanes;if(n===null)return null;if(s.finishedWork=null,s.finishedLanes=0,n===s.current)throw Error(T(177));s.callbackNode=null,s.callbackPriority=0;var r=n.lanes|n.childLanes;if(Xu(s,r),s===es&&(q=es=null,ls=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Le||(Le=!0,Lo(qe,function(){return rn(),null})),r=(n.flags&15990)!==0,n.subtreeFlags&15990||r){r=Ps.transition,Ps.transition=null;var p=B;B=1;var c=F;F|=4,Gr.current=null,im(s,n),_o(n,s),jd(Ll),Je=!!Rl,Ll=Rl=null,s.current=n,om(n),Uu(),F=c,B=p,Ps.transition=r}else s.current=n;if(Le&&(Le=!1,ia=s,ft=l),r=s.pendingLanes,r===0&&(va=null),zu(n.stateNode),ys(s,Q()),a!==null)for(e=s.onRecoverableError,n=0;n<a.length;n++)l=a[n],e(l.value,{componentStack:l.stack,digest:l.digest});if(ht)throw ht=!1,s=sr,sr=null,s;return ft&1&&s.tag!==0&&rn(),r=s.pendingLanes,r&1?s===ar?zn++:(zn=0,ar=s):zn=0,Sa(),null}function rn(){if(ia!==null){var s=oi(ft),a=Ps.transition,n=B;try{if(Ps.transition=null,B=16>s?16:s,ia===null)var e=!1;else{if(s=ia,ia=null,ft=0,F&6)throw Error(T(331));var l=F;for(F|=4,C=s.current;C!==null;){var r=C,p=r.child;if(C.flags&16){var c=r.deletions;if(c!==null){for(var i=0;i<c.length;i++){var o=c[i];for(C=o;C!==null;){var f=C;switch(f.tag){case 0:case 11:case 15:Hn(8,f,r)}var h=f.child;if(h!==null)h.return=f,C=h;else for(;C!==null;){f=C;var v=f.sibling,E=f.return;if(To(f),f===o){C=null;break}if(v!==null){v.return=E,C=v;break}C=E}}}var g=r.alternate;if(g!==null){var k=g.child;if(k!==null){g.child=null;do{var A=k.sibling;k.sibling=null,k=A}while(k!==null)}}C=r}}if(r.subtreeFlags&2064&&p!==null)p.return=r,C=p;else s:for(;C!==null;){if(r=C,r.flags&2048)switch(r.tag){case 0:case 11:case 15:Hn(9,r,r.return)}var d=r.sibling;if(d!==null){d.return=r.return,C=d;break s}C=r.return}}var u=s.current;for(C=u;C!==null;){p=C;var m=p.child;if(p.subtreeFlags&2064&&m!==null)m.return=p,C=m;else s:for(p=u;C!==null;){if(c=C,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:Ot(9,c)}}catch(_){Z(c,c.return,_)}if(c===p){C=null;break s}var y=c.sibling;if(y!==null){y.return=c.return,C=y;break s}C=c.return}}if(F=l,Sa(),Ws&&typeof Ws.onPostCommitFiberRoot=="function")try{Ws.onPostCommitFiberRoot(kt,s)}catch{}e=!0}return e}finally{B=n,Ps.transition=a}}return!1}function uc(s,a,n){a=mn(n,a),a=oo(s,a,1),s=fa(s,a,1),a=ms(),s!==null&&(oe(s,1,a),ys(s,a))}function Z(s,a,n){if(s.tag===3)uc(s,s,n);else for(;a!==null;){if(a.tag===3){uc(a,s,n);break}else if(a.tag===1){var e=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof e.componentDidCatch=="function"&&(va===null||!va.has(e))){s=mn(n,s),s=uo(a,s,1),a=fa(a,s,1),s=ms(),a!==null&&(oe(a,1,s),ys(a,s));break}}a=a.return}}function vm(s,a,n){var e=s.pingCache;e!==null&&e.delete(a),a=ms(),s.pingedLanes|=s.suspendedLanes&n,es===s&&(ls&n)===n&&(ss===4||ss===3&&(ls&130023424)===ls&&500>Q()-Yr?Na(s,0):Wr|=n),ys(s,a)}function No(s,a){a===0&&(s.mode&1?(a=Ae,Ae<<=1,!(Ae&130023424)&&(Ae=4194304)):a=1);var n=ms();s=sa(s,a),s!==null&&(oe(s,a,n),ys(s,n))}function wm(s){var a=s.memoizedState,n=0;a!==null&&(n=a.retryLane),No(s,n)}function gm(s,a){var n=0;switch(s.tag){case 13:var e=s.stateNode,l=s.memoizedState;l!==null&&(n=l.retryLane);break;case 19:e=s.stateNode;break;default:throw Error(T(314))}e!==null&&e.delete(a),No(s,n)}var Ro;Ro=function(s,a,n){if(s!==null)if(s.memoizedProps!==a.pendingProps||gs.current)ws=!0;else{if(!(s.lanes&n)&&!(a.flags&128))return ws=!1,lm(s,a,n);ws=!!(s.flags&131072)}else ws=!1,z&&a.flags&1048576&&bi(a,rt,a.index);switch(a.lanes=0,a.tag){case 2:var e=a.type;Ge(s,a),s=a.pendingProps;var l=cn(a,os.current);ln(a,n),l=Mr(null,a,e,s,l,n);var r=Ur();return a.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(a.tag=1,a.memoizedState=null,a.updateQueue=null,ks(e)?(r=!0,tt(a)):r=!1,a.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Lr(a),l.updater=Ct,a.stateNode=l,l._reactInternals=a,zl(a,e,s,n),a=Yl(null,a,e,!0,r,n)):(a.tag=0,z&&r&&Or(a),ds(null,a,l,n),a=a.child),a;case 16:e=a.elementType;s:{switch(Ge(s,a),s=a.pendingProps,l=e._init,e=l(e._payload),a.type=e,l=a.tag=ym(e),s=js(e,s),l){case 0:a=Wl(null,a,e,s,n);break s;case 1:a=ac(null,a,e,s,n);break s;case 11:a=Jp(null,a,e,s,n);break s;case 14:a=sc(null,a,e,js(e.type,s),n);break s}throw Error(T(306,e,""))}return a;case 0:return e=a.type,l=a.pendingProps,l=a.elementType===e?l:js(e,l),Wl(s,a,e,l,n);case 1:return e=a.type,l=a.pendingProps,l=a.elementType===e?l:js(e,l),ac(s,a,e,l,n);case 3:s:{if(vo(a),s===null)throw Error(T(387));e=a.pendingProps,r=a.memoizedState,l=r.element,Vi(s,a),it(a,e,null,n);var p=a.memoizedState;if(e=p.element,r.isDehydrated)if(r={element:e,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},a.updateQueue.baseState=r,a.memoizedState=r,a.flags&256){l=mn(Error(T(423)),a),a=nc(s,a,e,n,l);break s}else if(e!==l){l=mn(Error(T(424)),a),a=nc(s,a,e,n,l);break s}else for(Ts=ha(a.stateNode.containerInfo.firstChild),As=a,z=!0,Fs=null,n=Ui(a,null,e,n),a.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(on(),e===l){a=aa(s,a,n);break s}ds(s,a,e,n)}a=a.child}return a;case 5:return zi(a),s===null&&Ul(a),e=a.type,l=a.pendingProps,r=s!==null?s.memoizedProps:null,p=l.children,jl(e,l)?p=null:r!==null&&jl(e,r)&&(a.flags|=32),fo(s,a),ds(s,a,p,n),a.child;case 6:return s===null&&Ul(a),null;case 13:return wo(s,a,n);case 4:return jr(a,a.stateNode.containerInfo),e=a.pendingProps,s===null?a.child=un(a,null,e,n):ds(s,a,e,n),a.child;case 11:return e=a.type,l=a.pendingProps,l=a.elementType===e?l:js(e,l),Jp(s,a,e,l,n);case 7:return ds(s,a,a.pendingProps,n),a.child;case 8:return ds(s,a,a.pendingProps.children,n),a.child;case 12:return ds(s,a,a.pendingProps.children,n),a.child;case 10:s:{if(e=a.type._context,l=a.pendingProps,r=a.memoizedProps,p=l.value,U(pt,e._currentValue),e._currentValue=p,r!==null)if(Us(r.value,p)){if(r.children===l.children&&!gs.current){a=aa(s,a,n);break s}}else for(r=a.child,r!==null&&(r.return=a);r!==null;){var c=r.dependencies;if(c!==null){p=r.child;for(var i=c.firstContext;i!==null;){if(i.context===e){if(r.tag===1){i=qs(-1,n&-n),i.tag=2;var o=r.updateQueue;if(o!==null){o=o.shared;var f=o.pending;f===null?i.next=i:(i.next=f.next,f.next=i),o.pending=i}}r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),Hl(r.return,n,a),c.lanes|=n;break}i=i.next}}else if(r.tag===10)p=r.type===a.type?null:r.child;else if(r.tag===18){if(p=r.return,p===null)throw Error(T(341));p.lanes|=n,c=p.alternate,c!==null&&(c.lanes|=n),Hl(p,n,a),p=r.sibling}else p=r.child;if(p!==null)p.return=r;else for(p=r;p!==null;){if(p===a){p=null;break}if(r=p.sibling,r!==null){r.return=p.return,p=r;break}p=p.return}r=p}ds(s,a,l.children,n),a=a.child}return a;case 9:return l=a.type,e=a.pendingProps.children,ln(a,n),l=Ns(l),e=e(l),a.flags|=1,ds(s,a,e,n),a.child;case 14:return e=a.type,l=js(e,a.pendingProps),l=js(e.type,l),sc(s,a,e,l,n);case 15:return mo(s,a,a.type,a.pendingProps,n);case 17:return e=a.type,l=a.pendingProps,l=a.elementType===e?l:js(e,l),Ge(s,a),a.tag=1,ks(e)?(s=!0,tt(a)):s=!1,ln(a,n),io(a,e,l),zl(a,e,l,n),Yl(null,a,e,!0,s,n);case 19:return go(s,a,n);case 22:return ho(s,a,n)}throw Error(T(156,a.tag))};function Lo(s,a){return ri(s,a)}function km(s,a,n,e){this.tag=s,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=e,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ds(s,a,n,e){return new km(s,a,n,e)}function Qr(s){return s=s.prototype,!(!s||!s.isReactComponent)}function ym(s){if(typeof s=="function")return Qr(s)?1:0;if(s!=null){if(s=s.$$typeof,s===fr)return 11;if(s===vr)return 14}return 2}function ga(s,a){var n=s.alternate;return n===null?(n=Ds(s.tag,a,s.key,s.mode),n.elementType=s.elementType,n.type=s.type,n.stateNode=s.stateNode,n.alternate=s,s.alternate=n):(n.pendingProps=a,n.type=s.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=s.flags&14680064,n.childLanes=s.childLanes,n.lanes=s.lanes,n.child=s.child,n.memoizedProps=s.memoizedProps,n.memoizedState=s.memoizedState,n.updateQueue=s.updateQueue,a=s.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=s.sibling,n.index=s.index,n.ref=s.ref,n}function $e(s,a,n,e,l,r){var p=2;if(e=s,typeof s=="function")Qr(s)&&(p=1);else if(typeof s=="string")p=5;else s:switch(s){case Ga:return Ra(n.children,l,r,a);case hr:p=8,l|=8;break;case ml:return s=Ds(12,n,a,l|2),s.elementType=ml,s.lanes=r,s;case hl:return s=Ds(13,n,a,l),s.elementType=hl,s.lanes=r,s;case fl:return s=Ds(19,n,a,l),s.elementType=fl,s.lanes=r,s;case zc:return xt(n,l,r,a);default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case Hc:p=10;break s;case Vc:p=9;break s;case fr:p=11;break s;case vr:p=14;break s;case ta:p=16,e=null;break s}throw Error(T(130,s==null?s:typeof s,""))}return a=Ds(p,n,a,l),a.elementType=s,a.type=e,a.lanes=r,a}function Ra(s,a,n,e){return s=Ds(7,s,e,a),s.lanes=n,s}function xt(s,a,n,e){return s=Ds(22,s,e,a),s.elementType=zc,s.lanes=n,s.stateNode={isHidden:!1},s}function cl(s,a,n){return s=Ds(6,s,null,a),s.lanes=n,s}function il(s,a,n){return a=Ds(4,s.children!==null?s.children:[],s.key,a),a.lanes=n,a.stateNode={containerInfo:s.containerInfo,pendingChildren:null,implementation:s.implementation},a}function Em(s,a,n,e,l){this.tag=a,this.containerInfo=s,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=zt(0),this.expirationTimes=zt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zt(0),this.identifierPrefix=e,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function qr(s,a,n,e,l,r,p,c,i){return s=new Em(s,a,n,c,i),a===1?(a=1,r===!0&&(a|=8)):a=0,r=Ds(3,null,null,a),s.current=r,r.stateNode=s,r.memoizedState={element:e,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lr(r),s}function Tm(s,a,n){var e=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:za,key:e==null?null:""+e,children:s,containerInfo:a,implementation:n}}function jo(s){if(!s)return ya;s=s._reactInternals;s:{if(Ha(s)!==s||s.tag!==1)throw Error(T(170));var a=s;do{switch(a.tag){case 3:a=a.stateNode.context;break s;case 1:if(ks(a.type)){a=a.stateNode.__reactInternalMemoizedMergedChildContext;break s}}a=a.return}while(a!==null);throw Error(T(171))}if(s.tag===1){var n=s.type;if(ks(n))return Li(s,n,a)}return a}function bo(s,a,n,e,l,r,p,c,i){return s=qr(n,e,!0,s,l,r,p,c,i),s.context=jo(null),n=s.current,e=ms(),l=wa(n),r=qs(e,l),r.callback=a??null,fa(n,r,l),s.current.lanes=l,oe(s,l,e),ys(s,e),s}function Dt(s,a,n,e){var l=a.current,r=ms(),p=wa(l);return n=jo(n),a.context===null?a.context=n:a.pendingContext=n,a=qs(r,p),a.payload={element:s},e=e===void 0?null:e,e!==null&&(a.callback=e),s=fa(l,a,p),s!==null&&(Ms(s,l,p,r),He(s,l,p)),p}function wt(s){if(s=s.current,!s.child)return null;switch(s.child.tag){case 5:return s.child.stateNode;default:return s.child.stateNode}}function dc(s,a){if(s=s.memoizedState,s!==null&&s.dehydrated!==null){var n=s.retryLane;s.retryLane=n!==0&&n<a?n:a}}function Kr(s,a){dc(s,a),(s=s.alternate)&&dc(s,a)}function Sm(){return null}var Fo=typeof reportError=="function"?reportError:function(s){console.error(s)};function Jr(s){this._internalRoot=s}Pt.prototype.render=Jr.prototype.render=function(s){var a=this._internalRoot;if(a===null)throw Error(T(409));Dt(s,a,null,null)};Pt.prototype.unmount=Jr.prototype.unmount=function(){var s=this._internalRoot;if(s!==null){this._internalRoot=null;var a=s.containerInfo;Ma(function(){Dt(null,s,null,null)}),a[Js]=null}};function Pt(s){this._internalRoot=s}Pt.prototype.unstable_scheduleHydration=function(s){if(s){var a=mi();s={blockedOn:null,target:s,priority:a};for(var n=0;n<ra.length&&a!==0&&a<ra[n].priority;n++);ra.splice(n,0,s),n===0&&fi(s)}};function sp(s){return!(!s||s.nodeType!==1&&s.nodeType!==9&&s.nodeType!==11)}function Nt(s){return!(!s||s.nodeType!==1&&s.nodeType!==9&&s.nodeType!==11&&(s.nodeType!==8||s.nodeValue!==" react-mount-point-unstable "))}function mc(){}function Am(s,a,n,e,l){if(l){if(typeof e=="function"){var r=e;e=function(){var o=wt(p);r.call(o)}}var p=bo(a,e,s,0,null,!1,!1,"",mc);return s._reactRootContainer=p,s[Js]=p.current,Kn(s.nodeType===8?s.parentNode:s),Ma(),p}for(;l=s.lastChild;)s.removeChild(l);if(typeof e=="function"){var c=e;e=function(){var o=wt(i);c.call(o)}}var i=qr(s,0,!1,null,null,!1,!1,"",mc);return s._reactRootContainer=i,s[Js]=i.current,Kn(s.nodeType===8?s.parentNode:s),Ma(function(){Dt(a,i,n,e)}),i}function Rt(s,a,n,e,l){var r=n._reactRootContainer;if(r){var p=r;if(typeof l=="function"){var c=l;l=function(){var i=wt(p);c.call(i)}}Dt(a,p,s,l)}else p=Am(n,a,s,l,e);return wt(p)}ui=function(s){switch(s.tag){case 3:var a=s.stateNode;if(a.current.memoizedState.isDehydrated){var n=Rn(a.pendingLanes);n!==0&&(kr(a,n|1),ys(a,Q()),!(F&6)&&(hn=Q()+500,Sa()))}break;case 13:Ma(function(){var e=sa(s,1);if(e!==null){var l=ms();Ms(e,s,1,l)}}),Kr(s,1)}};yr=function(s){if(s.tag===13){var a=sa(s,134217728);if(a!==null){var n=ms();Ms(a,s,134217728,n)}Kr(s,134217728)}};di=function(s){if(s.tag===13){var a=wa(s),n=sa(s,a);if(n!==null){var e=ms();Ms(n,s,a,e)}Kr(s,a)}};mi=function(){return B};hi=function(s,a){var n=B;try{return B=s,a()}finally{B=n}};_l=function(s,a,n){switch(a){case"input":if(gl(s,n),a=n.name,n.type==="radio"&&a!=null){for(n=s;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+a)+'][type="radio"]'),a=0;a<n.length;a++){var e=n[a];if(e!==s&&e.form===s.form){var l=St(e);if(!l)throw Error(T(90));Wc(e),gl(e,l)}}}break;case"textarea":$c(s,n);break;case"select":a=n.value,a!=null&&an(s,!!n.multiple,a,!1)}};si=$r;ai=Ma;var _m={usingClientEntryPoint:!1,Events:[de,Za,St,Kc,Jc,$r]},Dn={findFiberByHostInstance:xa,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Cm={bundleType:Dn.bundleType,version:Dn.version,rendererPackageName:Dn.rendererPackageName,rendererConfig:Dn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:na.ReactCurrentDispatcher,findHostInstanceByFiber:function(s){return s=ti(s),s===null?null:s.stateNode},findFiberByHostInstance:Dn.findFiberByHostInstance||Sm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var je=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!je.isDisabled&&je.supportsFiber)try{kt=je.inject(Cm),Ws=je}catch{}}Cs.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_m;Cs.createPortal=function(s,a){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!sp(a))throw Error(T(200));return Tm(s,a,null,n)};Cs.createRoot=function(s,a){if(!sp(s))throw Error(T(299));var n=!1,e="",l=Fo;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(e=a.identifierPrefix),a.onRecoverableError!==void 0&&(l=a.onRecoverableError)),a=qr(s,1,!1,null,null,n,!1,e,l),s[Js]=a.current,Kn(s.nodeType===8?s.parentNode:s),new Jr(a)};Cs.findDOMNode=function(s){if(s==null)return null;if(s.nodeType===1)return s;var a=s._reactInternals;if(a===void 0)throw typeof s.render=="function"?Error(T(188)):(s=Object.keys(s).join(","),Error(T(268,s)));return s=ti(a),s=s===null?null:s.stateNode,s};Cs.flushSync=function(s){return Ma(s)};Cs.hydrate=function(s,a,n){if(!Nt(a))throw Error(T(200));return Rt(null,s,a,!0,n)};Cs.hydrateRoot=function(s,a,n){if(!sp(s))throw Error(T(405));var e=n!=null&&n.hydratedSources||null,l=!1,r="",p=Fo;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(p=n.onRecoverableError)),a=bo(a,null,s,1,n??null,l,!1,r,p),s[Js]=a.current,Kn(s),e)for(s=0;s<e.length;s++)n=e[s],l=n._getVersion,l=l(n._source),a.mutableSourceEagerHydrationData==null?a.mutableSourceEagerHydrationData=[n,l]:a.mutableSourceEagerHydrationData.push(n,l);return new Pt(a)};Cs.render=function(s,a,n){if(!Nt(a))throw Error(T(200));return Rt(null,s,a,!1,n)};Cs.unmountComponentAtNode=function(s){if(!Nt(s))throw Error(T(40));return s._reactRootContainer?(Ma(function(){Rt(null,null,s,!1,function(){s._reactRootContainer=null,s[Js]=null})}),!0):!1};Cs.unstable_batchedUpdates=$r;Cs.unstable_renderSubtreeIntoContainer=function(s,a,n,e){if(!Nt(n))throw Error(T(200));if(s==null||s._reactInternals===void 0)throw Error(T(38));return Rt(s,a,n,!1,e)};Cs.version="18.3.1-next-f1338f8080-20240426";function Bo(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bo)}catch(s){console.error(s)}}Bo(),Fc.exports=Cs;var Om=Fc.exports,hc=Om;ul.createRoot=hc.createRoot,ul.hydrateRoot=hc.hydrateRoot;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function pe(){return pe=Object.assign?Object.assign.bind():function(s){for(var a=1;a<arguments.length;a++){var n=arguments[a];for(var e in n)({}).hasOwnProperty.call(n,e)&&(s[e]=n[e])}return s},pe.apply(null,arguments)}var oa;(function(s){s.Pop="POP",s.Push="PUSH",s.Replace="REPLACE"})(oa||(oa={}));const fc="popstate";function Im(s){s===void 0&&(s={});function a(e,l){let{pathname:r,search:p,hash:c}=e.location;return tr("",{pathname:r,search:p,hash:c},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function n(e,l){return typeof l=="string"?l:Mo(l)}return Dm(a,n,null,s)}function K(s,a){if(s===!1||s===null||typeof s>"u")throw new Error(a)}function ap(s,a){if(!s){typeof console<"u"&&console.warn(a);try{throw new Error(a)}catch{}}}function xm(){return Math.random().toString(36).substr(2,8)}function vc(s,a){return{usr:s.state,key:s.key,idx:a}}function tr(s,a,n,e){return n===void 0&&(n=null),pe({pathname:typeof s=="string"?s:s.pathname,search:"",hash:""},typeof a=="string"?gn(a):a,{state:n,key:a&&a.key||e||xm()})}function Mo(s){let{pathname:a="/",search:n="",hash:e=""}=s;return n&&n!=="?"&&(a+=n.charAt(0)==="?"?n:"?"+n),e&&e!=="#"&&(a+=e.charAt(0)==="#"?e:"#"+e),a}function gn(s){let a={};if(s){let n=s.indexOf("#");n>=0&&(a.hash=s.substr(n),s=s.substr(0,n));let e=s.indexOf("?");e>=0&&(a.search=s.substr(e),s=s.substr(0,e)),s&&(a.pathname=s)}return a}function Dm(s,a,n,e){e===void 0&&(e={});let{window:l=document.defaultView,v5Compat:r=!1}=e,p=l.history,c=oa.Pop,i=null,o=f();o==null&&(o=0,p.replaceState(pe({},p.state,{idx:o}),""));function f(){return(p.state||{idx:null}).idx}function h(){c=oa.Pop;let A=f(),d=A==null?null:A-o;o=A,i&&i({action:c,location:k.location,delta:d})}function v(A,d){c=oa.Push;let u=tr(k.location,A,d);o=f()+1;let m=vc(u,o),y=k.createHref(u);try{p.pushState(m,"",y)}catch(_){if(_ instanceof DOMException&&_.name==="DataCloneError")throw _;l.location.assign(y)}r&&i&&i({action:c,location:k.location,delta:1})}function E(A,d){c=oa.Replace;let u=tr(k.location,A,d);o=f();let m=vc(u,o),y=k.createHref(u);p.replaceState(m,"",y),r&&i&&i({action:c,location:k.location,delta:0})}function g(A){let d=l.location.origin!=="null"?l.location.origin:l.location.href,u=typeof A=="string"?A:Mo(A);return u=u.replace(/ $/,"%20"),K(d,"No window.location.(origin|href) available to create URL for href: "+u),new URL(u,d)}let k={get action(){return c},get location(){return s(l,p)},listen(A){if(i)throw new Error("A history only accepts one active listener");return l.addEventListener(fc,h),i=A,()=>{l.removeEventListener(fc,h),i=null}},createHref(A){return a(l,A)},createURL:g,encodeLocation(A){let d=g(A);return{pathname:d.pathname,search:d.search,hash:d.hash}},push:v,replace:E,go(A){return p.go(A)}};return k}var wc;(function(s){s.data="data",s.deferred="deferred",s.redirect="redirect",s.error="error"})(wc||(wc={}));function Pm(s,a,n){return n===void 0&&(n="/"),Nm(s,a,n)}function Nm(s,a,n,e){let l=typeof a=="string"?gn(a):a,r=Vo(l.pathname||"/",n);if(r==null)return null;let p=Uo(s);Rm(p);let c=null,i=Wm(r);for(let o=0;c==null&&o<p.length;++o)c=Vm(p[o],i);return c}function Uo(s,a,n,e){a===void 0&&(a=[]),n===void 0&&(n=[]),e===void 0&&(e="");let l=(r,p,c)=>{let i={relativePath:c===void 0?r.path||"":c,caseSensitive:r.caseSensitive===!0,childrenIndex:p,route:r};i.relativePath.startsWith("/")&&(K(i.relativePath.startsWith(e),'Absolute route path "'+i.relativePath+'" nested under path '+('"'+e+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),i.relativePath=i.relativePath.slice(e.length));let o=La([e,i.relativePath]),f=n.concat(i);r.children&&r.children.length>0&&(K(r.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+o+'".')),Uo(r.children,a,f,o)),!(r.path==null&&!r.index)&&a.push({path:o,score:Um(o,r.index),routesMeta:f})};return s.forEach((r,p)=>{var c;if(r.path===""||!((c=r.path)!=null&&c.includes("?")))l(r,p);else for(let i of Ho(r.path))l(r,p,i)}),a}function Ho(s){let a=s.split("/");if(a.length===0)return[];let[n,...e]=a,l=n.endsWith("?"),r=n.replace(/\?$/,"");if(e.length===0)return l?[r,""]:[r];let p=Ho(e.join("/")),c=[];return c.push(...p.map(i=>i===""?r:[r,i].join("/"))),l&&c.push(...p),c.map(i=>s.startsWith("/")&&i===""?"/":i)}function Rm(s){s.sort((a,n)=>a.score!==n.score?n.score-a.score:Hm(a.routesMeta.map(e=>e.childrenIndex),n.routesMeta.map(e=>e.childrenIndex)))}const Lm=/^:[\w-]+$/,jm=3,bm=2,Fm=1,Bm=10,Mm=-2,gc=s=>s==="*";function Um(s,a){let n=s.split("/"),e=n.length;return n.some(gc)&&(e+=Mm),a&&(e+=bm),n.filter(l=>!gc(l)).reduce((l,r)=>l+(Lm.test(r)?jm:r===""?Fm:Bm),e)}function Hm(s,a){return s.length===a.length&&s.slice(0,-1).every((e,l)=>e===a[l])?s[s.length-1]-a[a.length-1]:0}function Vm(s,a,n){let{routesMeta:e}=s,l={},r="/",p=[];for(let c=0;c<e.length;++c){let i=e[c],o=c===e.length-1,f=r==="/"?a:a.slice(r.length)||"/",h=zm({path:i.relativePath,caseSensitive:i.caseSensitive,end:o},f),v=i.route;if(!h)return null;Object.assign(l,h.params),p.push({params:l,pathname:La([r,h.pathname]),pathnameBase:Qm(La([r,h.pathnameBase])),route:v}),h.pathnameBase!=="/"&&(r=La([r,h.pathnameBase]))}return p}function zm(s,a){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[n,e]=Gm(s.path,s.caseSensitive,s.end),l=a.match(n);if(!l)return null;let r=l[0],p=r.replace(/(.)\/+$/,"$1"),c=l.slice(1);return{params:e.reduce((o,f,h)=>{let{paramName:v,isOptional:E}=f;if(v==="*"){let k=c[h]||"";p=r.slice(0,r.length-k.length).replace(/(.)\/+$/,"$1")}const g=c[h];return E&&!g?o[v]=void 0:o[v]=(g||"").replace(/%2F/g,"/"),o},{}),pathname:r,pathnameBase:p,pattern:s}}function Gm(s,a,n){a===void 0&&(a=!1),n===void 0&&(n=!0),ap(s==="*"||!s.endsWith("*")||s.endsWith("/*"),'Route path "'+s+'" will be treated as if it were '+('"'+s.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+s.replace(/\*$/,"/*")+'".'));let e=[],l="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(p,c,i)=>(e.push({paramName:c,isOptional:i!=null}),i?"/?([^\\/]+)?":"/([^\\/]+)"));return s.endsWith("*")?(e.push({paramName:"*"}),l+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?l+="\\/*$":s!==""&&s!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,a?void 0:"i"),e]}function Wm(s){try{return s.split("/").map(a=>decodeURIComponent(a).replace(/\//g,"%2F")).join("/")}catch(a){return ap(!1,'The URL path "'+s+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+a+").")),s}}function Vo(s,a){if(a==="/")return s;if(!s.toLowerCase().startsWith(a.toLowerCase()))return null;let n=a.endsWith("/")?a.length-1:a.length,e=s.charAt(n);return e&&e!=="/"?null:s.slice(n)||"/"}const Ym=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,$m=s=>Ym.test(s);function Zm(s,a){a===void 0&&(a="/");let{pathname:n,search:e="",hash:l=""}=typeof s=="string"?gn(s):s,r;if(n)if($m(n))r=n;else{if(n.includes("//")){let p=n;n=Wo(n),ap(!1,"Pathnames cannot have embedded double slashes - normalizing "+(p+" -> "+n))}n.startsWith("/")?r=kc(n.substring(1),"/"):r=kc(n,a)}else r=a;return{pathname:r,search:qm(e),hash:Km(l)}}function kc(s,a){let n=a.replace(/\/+$/,"").split("/");return s.split("/").forEach(l=>{l===".."?n.length>1&&n.pop():l!=="."&&n.push(l)}),n.length>1?n.join("/"):"/"}function ol(s,a,n,e){return"Cannot include a '"+s+"' character in a manually specified "+("`to."+a+"` field ["+JSON.stringify(e)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Xm(s){return s.filter((a,n)=>n===0||a.route.path&&a.route.path.length>0)}function zo(s,a){let n=Xm(s);return a?n.map((e,l)=>l===n.length-1?e.pathname:e.pathnameBase):n.map(e=>e.pathnameBase)}function Go(s,a,n,e){e===void 0&&(e=!1);let l;typeof s=="string"?l=gn(s):(l=pe({},s),K(!l.pathname||!l.pathname.includes("?"),ol("?","pathname","search",l)),K(!l.pathname||!l.pathname.includes("#"),ol("#","pathname","hash",l)),K(!l.search||!l.search.includes("#"),ol("#","search","hash",l)));let r=s===""||l.pathname==="",p=r?"/":l.pathname,c;if(p==null)c=n;else{let h=a.length-1;if(!e&&p.startsWith("..")){let v=p.split("/");for(;v[0]==="..";)v.shift(),h-=1;l.pathname=v.join("/")}c=h>=0?a[h]:"/"}let i=Zm(l,c),o=p&&p!=="/"&&p.endsWith("/"),f=(r||p===".")&&n.endsWith("/");return!i.pathname.endsWith("/")&&(o||f)&&(i.pathname+="/"),i}const Wo=s=>s.replace(/\/\/+/g,"/"),La=s=>Wo(s.join("/")),Qm=s=>s.replace(/\/+$/,"").replace(/^\/*/,"/"),qm=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,Km=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s;function Jm(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}const Yo=["post","put","patch","delete"];new Set(Yo);const sh=["get",...Yo];new Set(sh);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ce(){return ce=Object.assign?Object.assign.bind():function(s){for(var a=1;a<arguments.length;a++){var n=arguments[a];for(var e in n)({}).hasOwnProperty.call(n,e)&&(s[e]=n[e])}return s},ce.apply(null,arguments)}const np=S.createContext(null),ah=S.createContext(null),he=S.createContext(null),Lt=S.createContext(null),Aa=S.createContext({outlet:null,matches:[],isDataRoute:!1}),$o=S.createContext(null);function fe(){return S.useContext(Lt)!=null}function ve(){return fe()||K(!1),S.useContext(Lt).location}function Zo(s){S.useContext(he).static||S.useLayoutEffect(s)}function ep(){let{isDataRoute:s}=S.useContext(Aa);return s?vh():nh()}function nh(){fe()||K(!1);let s=S.useContext(np),{basename:a,future:n,navigator:e}=S.useContext(he),{matches:l}=S.useContext(Aa),{pathname:r}=ve(),p=JSON.stringify(zo(l,n.v7_relativeSplatPath)),c=S.useRef(!1);return Zo(()=>{c.current=!0}),S.useCallback(function(o,f){if(f===void 0&&(f={}),!c.current)return;if(typeof o=="number"){e.go(o);return}let h=Go(o,JSON.parse(p),r,f.relative==="path");s==null&&a!=="/"&&(h.pathname=h.pathname==="/"?a:La([a,h.pathname])),(f.replace?e.replace:e.push)(h,f.state,f)},[a,e,p,r,s])}const eh=S.createContext(null);function th(s){let a=S.useContext(Aa).outlet;return a&&S.createElement(eh.Provider,{value:s},a)}function lh(s,a){return rh(s,a)}function rh(s,a,n,e){fe()||K(!1);let{navigator:l}=S.useContext(he),{matches:r}=S.useContext(Aa),p=r[r.length-1],c=p?p.params:{};p&&p.pathname;let i=p?p.pathnameBase:"/";p&&p.route;let o=ve(),f;if(a){var h;let A=typeof a=="string"?gn(a):a;i==="/"||(h=A.pathname)!=null&&h.startsWith(i)||K(!1),f=A}else f=o;let v=f.pathname||"/",E=v;if(i!=="/"){let A=i.replace(/^\//,"").split("/");E="/"+v.replace(/^\//,"").split("/").slice(A.length).join("/")}let g=Pm(s,{pathname:E}),k=uh(g&&g.map(A=>Object.assign({},A,{params:Object.assign({},c,A.params),pathname:La([i,l.encodeLocation?l.encodeLocation(A.pathname).pathname:A.pathname]),pathnameBase:A.pathnameBase==="/"?i:La([i,l.encodeLocation?l.encodeLocation(A.pathnameBase).pathname:A.pathnameBase])})),r,n,e);return a&&k?S.createElement(Lt.Provider,{value:{location:ce({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:oa.Pop}},k):k}function ph(){let s=fh(),a=Jm(s)?s.status+" "+s.statusText:s instanceof Error?s.message:JSON.stringify(s),n=s instanceof Error?s.stack:null,l={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return S.createElement(S.Fragment,null,S.createElement("h2",null,"Unexpected Application Error!"),S.createElement("h3",{style:{fontStyle:"italic"}},a),n?S.createElement("pre",{style:l},n):null,null)}const ch=S.createElement(ph,null);class ih extends S.Component{constructor(a){super(a),this.state={location:a.location,revalidation:a.revalidation,error:a.error}}static getDerivedStateFromError(a){return{error:a}}static getDerivedStateFromProps(a,n){return n.location!==a.location||n.revalidation!=="idle"&&a.revalidation==="idle"?{error:a.error,location:a.location,revalidation:a.revalidation}:{error:a.error!==void 0?a.error:n.error,location:n.location,revalidation:a.revalidation||n.revalidation}}componentDidCatch(a,n){console.error("React Router caught the following error during render",a,n)}render(){return this.state.error!==void 0?S.createElement(Aa.Provider,{value:this.props.routeContext},S.createElement($o.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function oh(s){let{routeContext:a,match:n,children:e}=s,l=S.useContext(np);return l&&l.static&&l.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=n.route.id),S.createElement(Aa.Provider,{value:a},e)}function uh(s,a,n,e){var l;if(a===void 0&&(a=[]),n===void 0&&(n=null),e===void 0&&(e=null),s==null){var r;if(!n)return null;if(n.errors)s=n.matches;else if((r=e)!=null&&r.v7_partialHydration&&a.length===0&&!n.initialized&&n.matches.length>0)s=n.matches;else return null}let p=s,c=(l=n)==null?void 0:l.errors;if(c!=null){let f=p.findIndex(h=>h.route.id&&(c==null?void 0:c[h.route.id])!==void 0);f>=0||K(!1),p=p.slice(0,Math.min(p.length,f+1))}let i=!1,o=-1;if(n&&e&&e.v7_partialHydration)for(let f=0;f<p.length;f++){let h=p[f];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(o=f),h.route.id){let{loaderData:v,errors:E}=n,g=h.route.loader&&v[h.route.id]===void 0&&(!E||E[h.route.id]===void 0);if(h.route.lazy||g){i=!0,o>=0?p=p.slice(0,o+1):p=[p[0]];break}}}return p.reduceRight((f,h,v)=>{let E,g=!1,k=null,A=null;n&&(E=c&&h.route.id?c[h.route.id]:void 0,k=h.route.errorElement||ch,i&&(o<0&&v===0?(wh("route-fallback"),g=!0,A=null):o===v&&(g=!0,A=h.route.hydrateFallbackElement||null)));let d=a.concat(p.slice(0,v+1)),u=()=>{let m;return E?m=k:g?m=A:h.route.Component?m=S.createElement(h.route.Component,null):h.route.element?m=h.route.element:m=f,S.createElement(oh,{match:h,routeContext:{outlet:f,matches:d,isDataRoute:n!=null},children:m})};return n&&(h.route.ErrorBoundary||h.route.errorElement||v===0)?S.createElement(ih,{location:n.location,revalidation:n.revalidation,component:k,error:E,children:u(),routeContext:{outlet:null,matches:d,isDataRoute:!0}}):u()},null)}var Xo=function(s){return s.UseBlocker="useBlocker",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s}(Xo||{}),Qo=function(s){return s.UseBlocker="useBlocker",s.UseLoaderData="useLoaderData",s.UseActionData="useActionData",s.UseRouteError="useRouteError",s.UseNavigation="useNavigation",s.UseRouteLoaderData="useRouteLoaderData",s.UseMatches="useMatches",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s.UseRouteId="useRouteId",s}(Qo||{});function dh(s){let a=S.useContext(np);return a||K(!1),a}function mh(s){let a=S.useContext(ah);return a||K(!1),a}function hh(s){let a=S.useContext(Aa);return a||K(!1),a}function qo(s){let a=hh(),n=a.matches[a.matches.length-1];return n.route.id||K(!1),n.route.id}function fh(){var s;let a=S.useContext($o),n=mh(),e=qo();return a!==void 0?a:(s=n.errors)==null?void 0:s[e]}function vh(){let{router:s}=dh(Xo.UseNavigateStable),a=qo(Qo.UseNavigateStable),n=S.useRef(!1);return Zo(()=>{n.current=!0}),S.useCallback(function(l,r){r===void 0&&(r={}),n.current&&(typeof l=="number"?s.navigate(l):s.navigate(l,ce({fromRouteId:a},r)))},[s,a])}const yc={};function wh(s,a,n){yc[s]||(yc[s]=!0)}function gh(s,a){s==null||s.v7_startTransition,s==null||s.v7_relativeSplatPath}function kh(s){let{to:a,replace:n,state:e,relative:l}=s;fe()||K(!1);let{future:r,static:p}=S.useContext(he),{matches:c}=S.useContext(Aa),{pathname:i}=ve(),o=ep(),f=Go(a,zo(c,r.v7_relativeSplatPath),i,l==="path"),h=JSON.stringify(f);return S.useEffect(()=>o(JSON.parse(h),{replace:n,state:e,relative:l}),[o,h,l,n,e]),null}function yh(s){return th(s.context)}function Vs(s){K(!1)}function Eh(s){let{basename:a="/",children:n=null,location:e,navigationType:l=oa.Pop,navigator:r,static:p=!1,future:c}=s;fe()&&K(!1);let i=a.replace(/^\/*/,"/"),o=S.useMemo(()=>({basename:i,navigator:r,static:p,future:ce({v7_relativeSplatPath:!1},c)}),[i,c,r,p]);typeof e=="string"&&(e=gn(e));let{pathname:f="/",search:h="",hash:v="",state:E=null,key:g="default"}=e,k=S.useMemo(()=>{let A=Vo(f,i);return A==null?null:{location:{pathname:A,search:h,hash:v,state:E,key:g},navigationType:l}},[i,f,h,v,E,g,l]);return k==null?null:S.createElement(he.Provider,{value:o},S.createElement(Lt.Provider,{children:n,value:k}))}function Th(s){let{children:a,location:n}=s;return lh(lr(a),n)}new Promise(()=>{});function lr(s,a){a===void 0&&(a=[]);let n=[];return S.Children.forEach(s,(e,l)=>{if(!S.isValidElement(e))return;let r=[...a,l];if(e.type===S.Fragment){n.push.apply(n,lr(e.props.children,r));return}e.type!==Vs&&K(!1),!e.props.index||!e.props.children||K(!1);let p={id:e.props.id||r.join("-"),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,loader:e.props.loader,action:e.props.action,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(p.children=lr(e.props.children,r)),n.push(p)}),n}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const Sh="6";try{window.__reactRouterVersion=Sh}catch{}const Ah="startTransition",Ec=vu[Ah];function _h(s){let{basename:a,children:n,future:e,window:l}=s,r=S.useRef();r.current==null&&(r.current=Im({window:l,v5Compat:!0}));let p=r.current,[c,i]=S.useState({action:p.action,location:p.location}),{v7_startTransition:o}=e||{},f=S.useCallback(h=>{o&&Ec?Ec(()=>i(h)):i(h)},[i,o]);return S.useLayoutEffect(()=>p.listen(f),[p,f]),S.useEffect(()=>gh(e),[e]),S.createElement(Eh,{basename:a,children:n,location:c.location,navigationType:c.action,navigator:p,future:e})}var Tc;(function(s){s.UseScrollRestoration="useScrollRestoration",s.UseSubmit="useSubmit",s.UseSubmitFetcher="useSubmitFetcher",s.UseFetcher="useFetcher",s.useViewTransitionState="useViewTransitionState"})(Tc||(Tc={}));var Sc;(function(s){s.UseFetcher="useFetcher",s.UseFetchers="useFetchers",s.UseScrollRestoration="useScrollRestoration"})(Sc||(Sc={}));function Ch({onHamburger:s}){const a=ep(),n=ve(),[e,l]=S.useState(""),[r,p]=S.useState([]),c=S.useRef(null);S.useEffect(()=>{const g=k=>{var A,d;k.key==="/"&&k.target.tagName!=="INPUT"&&(k.preventDefault(),(A=c.current)==null||A.focus()),k.key==="Escape"&&(l(""),p([]),(d=c.current)==null||d.blur())};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[]);const i=g=>{const k=g.target.value;if(l(k),!k.trim()){p([]);return}const d=Array.from(document.querySelectorAll("h2, h3, .nav-chapter-title")).filter(u=>u.textContent.toLowerCase().includes(k.toLowerCase())).slice(0,6).map(u=>{var m;return{text:u.textContent,id:(m=u.closest("[id]"))==null?void 0:m.id}});p(d)},o=g=>{var k;g&&((k=document.getElementById(g))==null||k.scrollIntoView({behavior:"smooth"})),l(""),p([])},[f,h]=S.useState(!1),v=()=>{h(!0),setTimeout(()=>{var g;return(g=c.current)==null?void 0:g.focus()},50)},E=()=>{h(!1),l(""),p([])};return t.jsxs("header",{className:"topbar",children:[t.jsxs("button",{className:"hamburger",id:"hamburger",onClick:s,"aria-label":"Menu",children:[t.jsx("span",{}),t.jsx("span",{}),t.jsx("span",{})]}),t.jsxs("div",{className:`topbar-logo${f?" topbar-logo--hidden":""}`,onClick:()=>a("/"),style:{cursor:"pointer"},children:[t.jsx("span",{children:"SAP"}),t.jsx("span",{className:"topbar-logo-sub",children:"Technical Reference"})]}),t.jsxs("div",{className:`topbar-search${f?" topbar-search--open":""}`,children:[t.jsx("button",{className:"search-trigger","aria-label":"Search",onClick:v,children:"⌕"}),t.jsx("span",{className:"search-icon",children:"⌕"}),t.jsx("input",{ref:c,type:"text",id:"search-input",placeholder:"Search topics… (press /)",autoComplete:"off",value:e,onChange:i,onBlur:()=>{e||E()}}),f&&t.jsx("button",{className:"search-close",onClick:E,"aria-label":"Close search",children:"✕"}),r.length>0&&t.jsx("div",{className:"search-results open",children:r.map((g,k)=>t.jsx("div",{className:"search-result-item",onClick:()=>{o(g.id),E()},children:g.text},k))})]}),t.jsxs("nav",{className:"topbar-modules",children:[t.jsx("button",{className:`module-btn${n.pathname==="/"?" active":""}`,onClick:()=>a("/"),children:"Home"}),rr.map(g=>t.jsx("button",{className:`module-btn${n.pathname===g.path?" active":""}`,style:{"--module-color":g.color},onClick:()=>a(g.path),children:g.label},g.id))]})]})}const Oh={"/abap":[{id:"ch-1",num:"01",title:"Data Types & Variables",module:"ABAP"},{id:"ch-2",num:"02",title:"Internal Tables",module:"ABAP"},{id:"ch-3",num:"03",title:"Control Structures",module:"ABAP"},{id:"ch-4",num:"04",title:"Modularization",module:"ABAP"},{id:"ch-5",num:"05",title:"Object-Oriented ABAP",module:"ABAP"},{id:"ch-6",num:"06",title:"Exception Handling",module:"ABAP"},{id:"ch-7",num:"07",title:"Modern ABAP SQL",module:"ABAP"},{id:"ch-8",num:"08",title:"Performance Optimization",module:"ABAP"},{id:"ch-9",num:"09",title:"Design Patterns",module:"ABAP"},{id:"ch-10",num:"10",title:"ABAP Unit Testing",module:"ABAP"}],"/cds":[{id:"ch-1",num:"01",title:"CDS View Entities",module:"CDS"},{id:"ch-2",num:"02",title:"Associations",module:"CDS"},{id:"ch-3",num:"03",title:"Annotations",module:"CDS"},{id:"ch-4",num:"04",title:"Parameters & Sessions",module:"CDS"},{id:"ch-5",num:"05",title:"Provider Contracts",module:"CDS"},{id:"ch-6",num:"06",title:"Virtual Elements",module:"CDS"},{id:"ch-7",num:"07",title:"CDS Table Functions",module:"CDS"},{id:"ch-8",num:"08",title:"Access Control (DCL)",module:"CDS"},{id:"ch-9",num:"09",title:"Value Helps",module:"CDS"},{id:"ch-10",num:"10",title:"Code Pushdown",module:"CDS"}],"/rap":[{id:"ch-1",num:"01",title:"RAP Overview",module:"RAP"},{id:"ch-2",num:"02",title:"Data Model",module:"RAP"},{id:"ch-3",num:"03",title:"Behavior Definition",module:"RAP"},{id:"ch-4",num:"04",title:"Behavior Implementation",module:"RAP"},{id:"ch-5",num:"05",title:"CRUD Operations",module:"RAP"},{id:"ch-6",num:"06",title:"Entity Manipulation Language",module:"RAP"},{id:"ch-7",num:"07",title:"Actions",module:"RAP"},{id:"ch-8",num:"08",title:"Validations",module:"RAP"},{id:"ch-9",num:"09",title:"Determinations",module:"RAP"},{id:"ch-10",num:"10",title:"Draft Handling",module:"RAP"},{id:"ch-11",num:"11",title:"Feature Control",module:"RAP"},{id:"ch-12",num:"12",title:"Numbering & Authorization",module:"RAP"}],"/odata":[{id:"ch-1",num:"01",title:"Protocol Fundamentals",module:"OData"},{id:"ch-2",num:"02",title:"V2 Architecture",module:"OData"},{id:"ch-3",num:"03",title:"MPC / DPC Classes",module:"OData"},{id:"ch-4",num:"04",title:"V2 CRUD Operations",module:"OData"},{id:"ch-5",num:"05",title:"OData V4 Differences",module:"OData"},{id:"ch-6",num:"06",title:"V4 Query Options",module:"OData"},{id:"ch-7",num:"07",title:"Batch Requests",module:"OData"},{id:"ch-8",num:"08",title:"Error Handling",module:"OData"},{id:"ch-9",num:"09",title:"Service Maintenance",module:"OData"},{id:"ch-10",num:"10",title:"Performance",module:"OData"}],"/fiori":[{id:"ch-1",num:"01",title:"Design Principles",module:"Fiori"},{id:"ch-2",num:"02",title:"Fiori Floorplans",module:"Fiori"},{id:"ch-3",num:"03",title:"@UI Annotations",module:"Fiori"},{id:"ch-4",num:"04",title:"List Report & Object Page",module:"Fiori"},{id:"ch-5",num:"05",title:"Analytical List Page",module:"Fiori"},{id:"ch-6",num:"06",title:"Overview Page & Worklist",module:"Fiori"},{id:"ch-7",num:"07",title:"FE Extensibility",module:"Fiori"},{id:"ch-8",num:"08",title:"Launchpad Admin",module:"Fiori"},{id:"ch-9",num:"09",title:"Fiori Apps Library",module:"Fiori"},{id:"ch-10",num:"10",title:"BTP vs On-Premise",module:"Fiori"}],"/ui5":[{id:"ch-1",num:"01",title:"Architecture Overview",module:"UI5"},{id:"ch-2",num:"02",title:"MVC Pattern",module:"UI5"},{id:"ch-3",num:"03",title:"XML Views",module:"UI5"},{id:"ch-4",num:"04",title:"Controllers",module:"UI5"},{id:"ch-5",num:"05",title:"Data Binding",module:"UI5"},{id:"ch-6",num:"06",title:"OData V4 Model",module:"UI5"},{id:"ch-7",num:"07",title:"Routing & Navigation",module:"UI5"},{id:"ch-8",num:"08",title:"Custom Controls",module:"UI5"},{id:"ch-9",num:"09",title:"Fragments & Dialogs",module:"UI5"},{id:"ch-10",num:"10",title:"Formatters & Types",module:"UI5"},{id:"ch-11",num:"11",title:"i18n & Localization",module:"UI5"},{id:"ch-12",num:"12",title:"QUnit & OPA5 Testing",module:"UI5"}]};function Ih({open:s,onClose:a}){var c;const n=ve(),[e,l]=S.useState("ch-1"),r=Oh[n.pathname]||[];S.useEffect(()=>{const i=document.querySelectorAll("section.chapter[id]"),o=new IntersectionObserver(f=>{f.forEach(h=>{h.isIntersecting&&l(h.target.id)})},{rootMargin:"-60px 0px -70% 0px"});return i.forEach(f=>o.observe(f)),()=>o.disconnect()},[n.pathname]);const p=i=>{var o;(o=document.getElementById(i))==null||o.scrollIntoView({behavior:"smooth"}),a==null||a()};return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:`sidebar-overlay${s?" open":""}`,onClick:a}),t.jsx("aside",{id:"sidebar",className:`sidebar${s?" open":""}`,children:t.jsxs("div",{className:"sidebar-inner",children:[t.jsx("div",{className:"sidebar-label",children:r.length?((c=r[0])==null?void 0:c.module)+" Chapters":"Chapters"}),r.map(i=>t.jsx("div",{className:`nav-chapter${e===i.id?" active":""}`,children:t.jsxs("div",{className:`nav-chapter-head${e===i.id?" active":""}`,tabIndex:0,onClick:()=>p(i.id),onKeyDown:o=>o.key==="Enter"&&p(i.id),children:[t.jsx("span",{className:"nav-chapter-num",children:i.num}),t.jsx("span",{className:"nav-chapter-title",children:i.title}),t.jsx("span",{className:"nav-chapter-arrow",children:"▶"})]})},i.id))]})})]})}function xh(){const[s,a]=S.useState(0);return S.useEffect(()=>{const n=()=>{const e=document.documentElement,l=e.scrollTop/(e.scrollHeight-e.clientHeight)*100;a(Math.min(100,Math.max(0,l)))};return window.addEventListener("scroll",n,{passive:!0}),()=>window.removeEventListener("scroll",n)},[]),t.jsx("div",{id:"progress-bar",style:{width:`${s}%`}})}function Dh(){const[s,a]=S.useState(!1);S.useEffect(()=>{const e=()=>a(window.scrollY>400);return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)},[]);const n=()=>window.scrollTo({top:0,behavior:"smooth"});return s?t.jsx("button",{id:"back-to-top","aria-label":"Back to top",onClick:n,children:"↑"}):null}function Ph(){const[s,a]=S.useState(!1);return t.jsxs(t.Fragment,{children:[t.jsx(xh,{}),t.jsx(Ch,{onHamburger:()=>a(n=>!n)}),t.jsxs("div",{className:"layout",children:[t.jsx(Ih,{open:s,onClose:()=>a(!1)}),t.jsx("main",{className:"main-content",children:t.jsx(yh,{})})]}),t.jsx(Dh,{})]})}const Nh={abap:{icon:"⚙",readEst:"~3.5h read",subtitle:"Core Language",concepts:["Data Types & Inline Declarations","Internal Tables & Table Expressions","OO ABAP: Inheritance, Interfaces, Events","Modern ABAP SQL with CTEs","Unit Testing with CL_ABAP_TESTDOUBLE"]},cds:{icon:"◆",readEst:"~3h read",subtitle:"Core Data Services",concepts:["View Entities vs Classic CDS Views","Associations, Joins & Path Expressions","@UI, @Semantics, @ObjectModel Annotations","AMDP Table Functions & SQLScript","Access Control (DCL) & PFCG Aspects"]},rap:{icon:"▶",readEst:"~4h read",subtitle:"RESTful Application Programming",concepts:["Managed vs Unmanaged Business Objects","BDEF: All Keywords & Feature Control","Determinations, Validations & Actions","Draft Handling & EML Testing","RAP Authorization & Numbering"]},odata:{icon:"◉",readEst:"~3h read",subtitle:"V2 & V4 Services",concepts:["V2 MPC & DPC Classes Deep Dive","OData V4 Advantages & Lambda Operators","$apply Aggregation & Nested $expand","Batch Requests with Content-ID","ETag-based Optimistic Locking"]},fiori:{icon:"✦",readEst:"~2.5h read",subtitle:"Design & Configuration",concepts:["All Floorplans: LROP, ALP, OVP, Worklist","@UI Annotations Complete Reference","Fiori Elements Extensibility","Launchpad Admin: Catalogs, Tiles, Spaces","Fiori on BTP vs On-Premise"]},ui5:{icon:"◻",readEst:"~4h read",subtitle:"OpenUI5 Development",concepts:["MVC Architecture & Component Lifecycle","OData V4 Model: Batch, ETag, Actions","Data Binding: Property, Aggregation, Expression","Custom Controls with Renderer API","OPA5 Testing with Page Object Pattern"]}},Ac=[{mod:"abap",num:"01",label:"ABAP Core"},{mod:"cds",num:"02",label:"CDS + HANA"},{mod:"rap",num:"03",label:"RAP BOs"},{mod:"odata",num:"04",label:"OData"},{mod:"fiori",num:"05",label:"Fiori UX"},{mod:"ui5",num:"06",label:"UI5 Dev"}],Rh=[{code:"SE80",desc:"Object Navigator (ABAP Workbench)"},{code:"SE11",desc:"Data Dictionary (tables, types, domains)"},{code:"SE37",desc:"Function Builder — create/edit FMs"},{code:"SE24",desc:"Class Builder — global ABAP classes"},{code:"SE38",desc:"ABAP Editor — programs & reports"},{code:"ST05",desc:"Performance trace — SQL/RFC analysis"},{code:"SM30",desc:"Table View Maintenance"},{code:"SM50",desc:"Process Overview — active work processes"},{code:"STRUST",desc:"Trust Manager — SSL certificates"},{code:"SMICM",desc:"ICM Monitor — HTTP/HTTPS connections"},{code:"/IWFND/MAINT_SERVICE",desc:"OData service activation (Gateway)"},{code:"/IWBEP/REG_SERVICE",desc:"OData backend service registration"},{code:"/IWFND/ERROR_LOG",desc:"OData Gateway error log"},{code:"/IWFND/GW_CLIENT",desc:"OData service testing client"},{code:"/UI5/APP_INDEX_CALC",desc:"Recalculate SAPUI5 app index (BSP)"},{code:"/UI2/FLPD_CONF",desc:"Fiori Launchpad Designer (customer)"},{code:"SU01",desc:"User Maintenance"},{code:"PFCG",desc:"Role Maintenance — authorization objects"}],Lh=`
  :root {
    --mod-abap:  #F0A500;
    --mod-cds:   #1ABC9C;
    --mod-rap:   #00C8FF;
    --mod-odata: #2ECC71;
    --mod-fiori: #9B59B6;
    --mod-ui5:   #0070F2;
  }
`;function jh(){const s=ep(),a=n=>{var e;return((e=rr.find(l=>l.id===n))==null?void 0:e.color)??"#888"};return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:Lh}),t.jsxs("div",{className:"home-main",children:[t.jsxs("section",{className:"hero",style:{paddingTop:"3rem"},children:[t.jsx("div",{className:"hero-eyebrow",children:"SAP Technical Consultant Series"}),t.jsx("h1",{children:"SAP Technical Consultant — Complete Reference"}),t.jsx("p",{children:"From CDS to RAP, OData to UI5 — everything a senior SAP developer needs in one structured reference. S/4HANA 2023 · BTP ABAP Environment · ABAP 7.58"}),t.jsx("hr",{className:"hero-rule"}),t.jsx("div",{className:"hero-stats",children:[{num:"6",label:"Modules"},{num:"62",label:"Chapters"},{num:"180+",label:"Code Examples"},{num:"~18h",label:"Estimated Read"}].map(({num:n,label:e})=>t.jsxs("div",{style:{textAlign:"left"},children:[t.jsx("div",{style:{fontFamily:"'Space Grotesk', sans-serif",fontSize:"2rem",fontWeight:700},children:n}),t.jsx("div",{style:{fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.06em",opacity:.6},children:e})]},e))})]}),t.jsxs("section",{style:{margin:"3rem 0 2rem"},children:[t.jsx("div",{className:"section-eyebrow",style:{fontFamily:"'JetBrains Mono', monospace",fontSize:"0.72rem",fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",opacity:.55,marginBottom:"0.5rem"},children:"Recommended Learning Path"}),t.jsx("h2",{className:"section-title",style:{border:"none",padding:0,marginBottom:"0.75rem"},children:"ABAP → CDS → RAP → OData → Fiori → UI5"}),t.jsx("p",{style:{marginBottom:"1.5rem"},children:"Follow this sequence to build competency from language fundamentals to full-stack Fiori development."}),t.jsx("div",{className:"learning-path",style:{overflowX:"auto"},children:t.jsx("div",{className:"path-diagram",style:{display:"flex",alignItems:"center",gap:"0.5rem",minWidth:"max-content"},children:Ac.map((n,e)=>{const l=a(n.mod);return t.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[t.jsxs("button",{onClick:()=>s(`/${n.mod}`),style:{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.4rem",padding:"0.5rem"},children:[t.jsx("div",{style:{width:48,height:48,borderRadius:"50%",border:`2px solid ${l}`,color:l,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'JetBrains Mono', monospace",fontWeight:700,fontSize:"0.85rem"},children:n.num}),t.jsx("div",{style:{color:l,fontSize:"0.75rem",fontWeight:600,whiteSpace:"nowrap"},children:n.label})]}),e<Ac.length-1&&t.jsx("span",{style:{color:"var(--text-3, #666)",fontSize:"1.1rem",marginBottom:"1.2rem"},children:"→"})]},n.mod)})})})]}),t.jsxs("section",{style:{margin:"3rem 0"},children:[t.jsx("div",{className:"section-eyebrow",style:{fontFamily:"'JetBrains Mono', monospace",fontSize:"0.72rem",fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",opacity:.55,marginBottom:"0.5rem"},children:"Modules"}),t.jsx("h2",{className:"section-title",children:"Select a Module"}),t.jsx("div",{className:"module-cards-grid",children:rr.map(n=>{const e=Nh[n.id];return e?t.jsxs("div",{className:"module-card",style:{"--mc":n.color},children:[t.jsxs("div",{className:"module-card-header",style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"0.75rem"},children:[t.jsx("div",{className:"module-card-icon",style:{fontSize:"1.5rem"},children:e.icon}),t.jsxs("div",{className:"module-card-meta",style:{textAlign:"right",fontSize:"0.72rem",opacity:.65},children:[t.jsxs("div",{className:"topics",children:[n.chapters," chapters"]}),t.jsx("div",{className:"read-est",children:e.readEst})]})]}),t.jsxs("div",{style:{marginBottom:"0.75rem"},children:[t.jsx("div",{className:"module-card-title",style:{fontWeight:700,fontSize:"1.1rem",marginBottom:"0.1rem"},children:n.label}),t.jsx("div",{className:"module-card-subtitle",style:{color:n.color,fontSize:"0.8rem"},children:e.subtitle})]}),t.jsx("div",{className:"module-card-concepts",style:{marginBottom:"1rem"},children:e.concepts.map(l=>t.jsx("div",{className:"concept-item",style:{fontSize:"0.78rem",padding:"0.2rem 0",borderBottom:"1px solid rgba(128,128,128,0.15)"},children:l},l))}),t.jsx("button",{className:"module-card-link",onClick:()=>s(n.path),style:{background:"none",border:"none",cursor:"pointer",color:n.color,fontWeight:600,fontSize:"0.85rem",padding:0,textAlign:"left"},children:"Open Module →"})]},n.id):null})})]}),t.jsxs("section",{style:{margin:"3rem 0"},children:[t.jsx("div",{className:"section-eyebrow",style:{fontFamily:"'JetBrains Mono', monospace",fontSize:"0.72rem",fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",opacity:.55,marginBottom:"0.5rem"},children:"Quick Reference"}),t.jsx("h2",{className:"section-title",children:"Transaction Codes & Shortcuts"}),t.jsxs("div",{className:"quick-ref-card",style:{background:"var(--bg-surface, #0d1b2e)",border:"1px solid var(--border, rgba(255,255,255,0.08))",borderRadius:"0.75rem",padding:"1.5rem"},children:[t.jsx("h3",{style:{fontSize:"1rem",marginBottom:"1rem",paddingBottom:"0.75rem",borderBottom:"1px solid var(--border, rgba(255,255,255,0.08))"},children:"Transaction Codes"}),t.jsx("pre",{style:{fontFamily:"'JetBrains Mono', 'Fira Code', monospace",fontSize:"0.78rem",lineHeight:1.7,margin:0,whiteSpace:"pre",overflowX:"auto",background:"var(--bg-raised, rgba(0,0,0,0.25))",border:"1px solid var(--border, rgba(255,255,255,0.06))",borderRadius:"0.5rem",padding:"1rem 1.25rem"},children:Rh.map(({code:n,desc:e})=>t.jsxs("span",{style:{display:"block"},children:[t.jsx("span",{style:{color:"var(--accent, #00C8FF)",fontWeight:600,display:"inline-block",minWidth:"26ch"},children:n}),t.jsx("span",{style:{color:"var(--text-2, #a0b4c8)"},children:e})]},n))})]})]})]})]})}function w({lang:s,title:a,tags:n=[],children:e}){const[l,r]=S.useState(!1),p=S.useCallback(()=>{const c=typeof e=="string"?e.replace(/<[^>]+>/g,""):"";navigator.clipboard.writeText(c).then(()=>{r(!0),setTimeout(()=>r(!1),2e3)})},[e]);return t.jsxs("div",{className:"code-wrap",children:[t.jsxs("div",{className:"code-header",children:[t.jsx("span",{className:"code-lang",children:s}),t.jsx("span",{className:"code-title",children:a}),n.map(c=>t.jsx("span",{className:`tag tag-${c.toLowerCase().replace(/\s+/g,"-")}`,children:c},c)),t.jsx("button",{className:"copy-btn",onClick:p,children:l?"✓ Copied!":"Copy"})]}),t.jsx("pre",{dangerouslySetInnerHTML:{__html:e}})]})}function M({tabs:s,children:a}){const[n,e]=S.useState(0),l=Array.isArray(a)?a:[a];return t.jsxs("div",{className:"tab-wrap",children:[t.jsx("div",{className:"tab-nav",children:s.map((r,p)=>t.jsx("button",{className:`tab-btn${n===p?" active":""}`,onClick:()=>e(p),children:r},p))}),t.jsx("div",{className:"tab-body",children:l.map((r,p)=>t.jsx("div",{className:`tab-panel${n===p?" active":""}`,children:r},p))})]})}function bh({title:s,children:a,defaultOpen:n=!1}){const[e,l]=S.useState(n);return t.jsxs("div",{className:`acc-item${e?" open":""}`,children:[t.jsxs("div",{className:"acc-head",onClick:()=>l(r=>!r),children:[t.jsx("span",{children:s}),t.jsx("span",{className:"acc-icon",children:e?"−":"+"})]}),e&&t.jsx("div",{className:"acc-body",children:a})]})}function tp({items:s}){return t.jsx("div",{className:"accordion",children:s.map((a,n)=>t.jsx(bh,{title:a.title,defaultOpen:a.defaultOpen,children:a.content},n))})}const Fh={tip:"💡",warn:"⚠️",danger:"❌",info:"ℹ️"};function j({type:s="tip",title:a,children:n}){return t.jsxs("div",{className:`callout callout-${s}`,children:[t.jsx("div",{className:"callout-icon",children:Fh[s]}),t.jsxs("div",{className:"callout-content",children:[t.jsx("strong",{children:a}),n]})]})}function I({id:s,eyebrow:a,title:n,readTime:e,onMarkRead:l,markedRead:r,children:p}){return t.jsxs("section",{className:"chapter",id:s,children:[t.jsxs("div",{className:"chapter-header",children:[t.jsx("div",{className:"chapter-eyebrow",children:a}),t.jsx("h2",{children:n}),t.jsxs("div",{className:"chapter-meta",children:[t.jsxs("span",{className:"read-time",children:["⏱ ",e]}),t.jsx("button",{className:`mark-read-btn${r?" read":""}`,onClick:l,children:r?"✓ Read":"Mark as read"})]})]}),p]})}function kn({eyebrow:s,title:a,description:n,tags:e=[]}){return t.jsxs("div",{className:"page-hero",children:[t.jsx("div",{className:"page-hero-eyebrow",children:s}),t.jsx("h1",{children:a}),t.jsx("p",{children:n}),t.jsx("div",{className:"page-hero-tags",children:e.map(({label:l,type:r})=>t.jsx("span",{className:`tag tag-${r||"default"}`,children:l},l))})]})}function Ss({headers:s,rows:a}){return t.jsx("div",{className:"compare-table-wrap",children:t.jsxs("table",{className:"compare-table",children:[t.jsx("thead",{children:t.jsx("tr",{children:s.map(n=>t.jsx("th",{children:n},n))})}),t.jsx("tbody",{children:a.map((n,e)=>t.jsx("tr",{children:n.map((l,r)=>t.jsx("td",{className:r===0?"col-feature":"",dangerouslySetInnerHTML:{__html:l}},r))},e))})]})})}function yn(s){const a=`sap-tutorial-read-${s}`,n=()=>{try{return JSON.parse(localStorage.getItem(a)||"{}")}catch{return{}}},[e,l]=S.useState(n),r=S.useCallback(c=>{l(i=>{const o={...i,[c]:!0};return localStorage.setItem(a,JSON.stringify(o)),o})},[a]),p=S.useCallback(c=>({markedRead:!!e[c],onMarkRead:()=>r(c)}),[e,r]);return{readMap:e,markRead:r,getMarkReadProps:p}}function Bh(){const{getMarkReadProps:s}=yn("abap");return S.useEffect(()=>(document.documentElement.style.setProperty("--module-color","var(--gold)"),()=>{document.documentElement.style.removeProperty("--module-color")}),[]),t.jsxs("div",{className:"content-wrap",children:[t.jsx(kn,{eyebrow:"Module 01",title:"ABAP — Basics to Advanced",description:"Modern ABAP from inline declarations to design patterns. Covers ABAP 7.58 features, object-oriented patterns, performance optimization, and unit testing with CL_ABAP_TESTDOUBLE.",tags:[{label:"ABAP 7.58",type:"abap"},{label:"Modern ABAP",type:"new"},{label:"Performance",type:"perf"}]}),t.jsxs(I,{id:"ch-1",eyebrow:"Chapter 01 · ABAP",title:"Data Types & Variables",readTime:"12 min read",...s("ch-1"),children:[t.jsxs("p",{children:["ABAP has a rich static type system. Elementary types map directly to database field types. Generic types like ",t.jsx("code",{children:"ANY"}),", ",t.jsx("code",{children:"DATA"}),", and ",t.jsx("code",{children:"CLIKE"})," allow flexible method signatures. Since ABAP 7.40, inline declarations with ",t.jsx("code",{children:"DATA(...)"})," and ",t.jsx("code",{children:"FINAL(...)"})," eliminate verbose declaration blocks and bring type inference to ABAP."]}),t.jsxs("p",{children:["The ",t.jsx("code",{children:"FINAL"})," keyword (ABAP 7.58) declares an immutable binding — the variable cannot be reassigned after initialization. This is equivalent to ",t.jsx("code",{children:"const"})," in other languages and documents developer intent explicitly. Use it for loop variables, result containers, and any value that should not change."]}),t.jsxs(M,{tabs:["Elementary Types","Inline Declarations","CAST & Field Symbols"],children:[t.jsx(w,{lang:"ABAP",title:"All elementary types",children:`<span class="cmt">-- Numeric types</span>
<span class="kw">DATA</span> <span class="var">lv_int</span>       <span class="kw">TYPE</span> <span class="typ">i</span>.                   <span class="cmt">-- Integer (4 bytes, signed)</span>
<span class="kw">DATA</span> <span class="var">lv_float</span>     <span class="kw">TYPE</span> <span class="typ">f</span>.                   <span class="cmt">-- Floating point (IEEE 754, 8 bytes)</span>
<span class="kw">DATA</span> <span class="var">lv_packed</span>    <span class="kw">TYPE</span> <span class="typ">p</span> <span class="kw">DECIMALS</span> <span class="num">2</span>.         <span class="cmt">-- Packed (BCD) — use for financial</span>
<span class="kw">DATA</span> <span class="var">lv_decfloat</span>  <span class="kw">TYPE</span> <span class="typ">decfloat16</span>.          <span class="cmt">-- IEEE 754 decimal float (modern)</span>

<span class="cmt">-- Character types</span>
<span class="kw">DATA</span> <span class="var">lv_char</span>      <span class="kw">TYPE</span> <span class="typ">c</span> <span class="kw">LENGTH</span> <span class="num">10</span>.         <span class="cmt">-- Fixed-length char (blank-padded)</span>
<span class="kw">DATA</span> <span class="var">lv_numc</span>      <span class="kw">TYPE</span> <span class="typ">n</span> <span class="kw">LENGTH</span> <span class="num">10</span>.         <span class="cmt">-- Numeric text (leading zeros)</span>
<span class="kw">DATA</span> <span class="var">lv_string</span>    <span class="kw">TYPE</span> <span class="typ">string</span>.             <span class="cmt">-- Variable-length string (heap)</span>

<span class="cmt">-- Date / Time</span>
<span class="kw">DATA</span> <span class="var">lv_date</span>      <span class="kw">TYPE</span> <span class="typ">d</span>.                   <span class="cmt">-- Date YYYYMMDD</span>
<span class="kw">DATA</span> <span class="var">lv_time</span>      <span class="kw">TYPE</span> <span class="typ">t</span>.                   <span class="cmt">-- Time HHMMSS</span>
<span class="kw">DATA</span> <span class="var">lv_utclong</span>   <span class="kw">TYPE</span> <span class="typ">utclong</span>.            <span class="cmt">-- UTC timestamp (nanoseconds)</span>

<span class="cmt">-- Binary types</span>
<span class="kw">DATA</span> <span class="var">lv_raw</span>       <span class="kw">TYPE</span> <span class="typ">x</span> <span class="kw">LENGTH</span> <span class="num">16</span>.         <span class="cmt">-- Fixed-length raw bytes</span>
<span class="kw">DATA</span> <span class="var">lv_xstring</span>   <span class="kw">TYPE</span> <span class="typ">xstring</span>.            <span class="cmt">-- Variable-length byte string</span>

<span class="cmt">-- ABAP 7.58: FINAL keyword for immutable binding</span>
<span class="kw">FINAL</span>(<span class="var">lv_order_id</span>) = <span class="str">'0000000001'</span>.           <span class="cmt">-- Cannot be reassigned</span>`}),t.jsx(w,{lang:"ABAP",title:"Inline declarations and FINAL",children:`<span class="cmt">-- DATA(...) infers type from assignment context</span>
<span class="kw">DATA</span>(<span class="var">lv_count</span>) = <span class="num">0</span>.                          <span class="cmt">-- type i</span>
<span class="kw">DATA</span>(<span class="var">lv_order</span>) = <span class="str">'0000000100'</span>.               <span class="cmt">-- type c length 10</span>

<span class="cmt">-- Inline in SELECT result</span>
<span class="kw">SELECT SINGLE</span> kunnr, netwr, waerk
  <span class="kw">FROM</span> vbak <span class="kw">WHERE</span> vbeln = <span class="var">lv_order</span>
  <span class="kw">INTO</span> @<span class="kw">DATA</span>(<span class="var">ls_order</span>).                      <span class="cmt">-- type inferred from SELECT list</span>

<span class="cmt">-- FINAL: type-inferred immutable binding (ABAP 7.58)</span>
<span class="kw">FINAL</span>(<span class="var">lv_net</span>) = <span class="var">ls_order</span>-netwr.             <span class="cmt">-- netwr type, cannot be changed</span>

<span class="cmt">-- Field symbol: pointer semantics (no copy)</span>
<span class="kw">LOOP AT</span> <span class="var">lt_items</span> <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;item&gt;).
  &lt;item&gt;-netwr = &lt;item&gt;-netwr * <span class="num">1</span>.<span class="num">19</span>.        <span class="cmt">-- modifies original table row in-place</span>
<span class="kw">ENDLOOP</span>.

<span class="cmt">-- Read-only field symbol (ABAP 7.54+): safer for iteration</span>
<span class="kw">LOOP AT</span> <span class="var">lt_items</span> <span class="kw">REFERENCE INTO</span> <span class="kw">DATA</span>(<span class="var">lr_item</span>).
  <span class="cmt">-- lr_item is a reference (REF TO), not a pointer</span>
  <span class="kw">WRITE</span> lr_item-&gt;netwr.
<span class="kw">ENDLOOP</span>.`}),t.jsx(w,{lang:"ABAP",title:"CAST operator and type narrowing",children:`<span class="cmt">-- CAST for type widening/narrowing (ABAP 7.40 SP8)</span>
<span class="kw">DATA</span> <span class="var">lo_doc</span>    <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_SALES_DOC</span>.
<span class="kw">DATA</span> <span class="var">lo_order</span>  <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_SALES_ORDER</span>.

<span class="cmt">-- Widening: parent ref = child obj (always safe)</span>
<span class="var">lo_doc</span> = <span class="var">lo_order</span>.

<span class="cmt">-- Narrowing: parent ref → child ref (CAST, may raise CX_SY_MOVE_CAST_ERROR)</span>
<span class="kw">TRY</span>.
  <span class="kw">DATA</span>(<span class="var">lo_order2</span>) = <span class="kw">CAST</span> <span class="cls">ZCL_SALES_ORDER</span>( <span class="var">lo_doc</span> ).
<span class="kw">CATCH</span> <span class="cls">cx_sy_move_cast_error</span>.
  <span class="cmt">-- lo_doc does not reference a ZCL_SALES_ORDER instance</span>
<span class="kw">ENDTRY</span>.

<span class="cmt">-- Check before CAST using IS INSTANCE OF</span>
<span class="kw">IF</span> <span class="var">lo_doc</span> <span class="kw">IS INSTANCE OF</span> <span class="cls">ZCL_SALES_ORDER</span>.
  <span class="kw">DATA</span>(<span class="var">lo_safe</span>) = <span class="kw">CAST</span> <span class="cls">ZCL_SALES_ORDER</span>( <span class="var">lo_doc</span> ). <span class="cmt">-- safe</span>
<span class="kw">ENDIF</span>.`})]}),t.jsx(j,{type:"warn",title:"C type for order numbers is intentional",children:t.jsxs("p",{children:["Using ",t.jsx("code",{children:"TYPE c LENGTH 10"}),` for Sales Order IDs (VBELN), Material numbers (MATNR), and similar keys is correct — they must sort lexicographically and often have leading zeros. Never convert them to integer for "convenience" — you'll lose leading zeros and break ABAP table keys.`]})}),t.jsx(j,{type:"tip",title:"Prefer FINAL over DATA for non-reassigned variables",children:t.jsxs("p",{children:["Use ",t.jsx("code",{children:"FINAL(var) = ..."})," wherever a variable is set once and never changed. It documents intent, helps the optimizer, and ATC rule ABAP_READABILITY_7 flags unnecessary DATA declarations that are only written once."]})})]}),t.jsxs(I,{id:"ch-2",eyebrow:"Chapter 02 · ABAP",title:"Internal Tables",readTime:"16 min read",...s("ch-2"),children:[t.jsxs("p",{children:["Internal tables are ABAP's in-memory collections. The three table kinds have different performance characteristics: ",t.jsx("strong",{children:"STANDARD"})," tables allow duplicates and use linear search for unsorted access; ",t.jsx("strong",{children:"SORTED"})," tables maintain sort order and use binary search; ",t.jsx("strong",{children:"HASHED"})," tables use a hash map for O(1) key access but cannot be sorted or accessed by index."]}),t.jsxs("p",{children:["Modern ABAP (7.40+) provides powerful functional operators: ",t.jsx("code",{children:"REDUCE"})," for fold/aggregate, ",t.jsx("code",{children:"FILTER"})," for conditional selection, and ",t.jsx("code",{children:"CORRESPONDING"})," for structure mapping with ",t.jsx("code",{children:"MAPPING"})," and ",t.jsx("code",{children:"EXCEPT"}),". Table expressions (",t.jsx("code",{children:"itab[ col = val ]"}),") replace READ TABLE for inline access."]}),t.jsx(Ss,{headers:["Kind","Key Access","Insert","Duplicates","Best For"],rows:[["STANDARD","Linear O(n)","O(1) append",'<span class="col-yes">Allowed</span>',"Small tables, sequential processing"],["SORTED","Binary O(log n)","O(log n)","Optional","Range reads, sorted output needed"],["HASHED","O(1) hash","O(1) avg",'<span class="col-no">Never</span>',"Large lookup tables, dedup collections"]]}),t.jsxs(M,{tabs:["Table Kinds","Table Expressions","REDUCE / FILTER","CORRESPONDING"],children:[t.jsx(w,{lang:"ABAP",title:"Standard, Sorted, Hashed table definitions",children:`<span class="kw">TYPES</span>:
  <span class="kw">BEGIN OF</span> <span class="typ">ty_order</span>,
    vbeln <span class="kw">TYPE</span> vbeln,
    kunnr <span class="kw">TYPE</span> kunnr,
    netwr <span class="kw">TYPE</span> netwr,
  <span class="kw">END OF</span> <span class="typ">ty_order</span>.

<span class="cmt">-- STANDARD: append-oriented, EMPTY KEY avoids unnecessary key overhead</span>
<span class="kw">DATA</span> <span class="var">lt_std</span>     <span class="kw">TYPE STANDARD TABLE OF</span> <span class="typ">ty_order</span> <span class="kw">WITH EMPTY KEY</span>.

<span class="cmt">-- SORTED: binary search on kunnr, UNIQUE means no two rows same kunnr</span>
<span class="kw">DATA</span> <span class="var">lt_sorted</span>  <span class="kw">TYPE SORTED TABLE OF</span> <span class="typ">ty_order</span>
  <span class="kw">WITH NON-UNIQUE KEY</span> kunnr.

<span class="cmt">-- HASHED: O(1) access by vbeln, UNIQUE key required</span>
<span class="kw">DATA</span> <span class="var">lt_hashed</span>  <span class="kw">TYPE HASHED TABLE OF</span> <span class="typ">ty_order</span>
  <span class="kw">WITH UNIQUE KEY</span> vbeln.

<span class="cmt">-- Adding a secondary key to standard table for multi-key access</span>
<span class="kw">DATA</span> <span class="var">lt_multi</span> <span class="kw">TYPE STANDARD TABLE OF</span> <span class="typ">ty_order</span>
  <span class="kw">WITH NON-UNIQUE SORTED KEY</span> by_customer <span class="kw">COMPONENTS</span> kunnr.`}),t.jsx(w,{lang:"ABAP",title:"Table expressions and MODIFY/DELETE",children:`<span class="cmt">-- Table expression: access single row by column value</span>
<span class="kw">DATA</span>(<span class="var">ls_order</span>) = <span class="var">lt_hashed</span>[ vbeln = <span class="str">'0000000100'</span> ].
<span class="cmt">-- Throws CX_SY_ITAB_LINE_NOT_FOUND if not found</span>

<span class="cmt">-- Safe access: VALUE #( OPTIONAL )</span>
<span class="kw">DATA</span>(<span class="var">ls_safe</span>) = <span class="kw">VALUE</span> <span class="typ">ty_order</span>( <span class="var">lt_hashed</span>[
  <span class="kw">KEY</span> <span class="kw">PRIMARY_KEY</span> vbeln = <span class="str">'0000000999'</span> ] <span class="kw">OPTIONAL</span> ).
<span class="cmt">-- Returns initial structure if not found (no exception)</span>

<span class="cmt">-- Conditional with DEFAULT</span>
<span class="kw">DATA</span>(<span class="var">lv_net</span>) = <span class="kw">VALUE</span> netwr( <span class="var">lt_hashed</span>[ vbeln = <span class="str">'0000000100'</span> ]-netwr
  <span class="kw">DEFAULT</span> <span class="num">0</span> ).

<span class="cmt">-- MODIFY with table expression (no READ + MODIFY loop)</span>
<span class="var">lt_hashed</span>[ vbeln = <span class="str">'0000000100'</span> ]-netwr = <span class="num">5000</span>.<span class="num">00</span>.

<span class="cmt">-- DELETE with condition (functional, no LOOP needed)</span>
<span class="kw">DELETE</span> <span class="var">lt_std</span> <span class="kw">WHERE</span> netwr &lt; <span class="num">100</span>.`}),t.jsx(w,{lang:"ABAP",title:"REDUCE and FILTER functional operators",children:`<span class="cmt">-- REDUCE: fold table to a single value (like Array.reduce)</span>
<span class="kw">DATA</span>(<span class="var">lv_total</span>) = <span class="kw">REDUCE</span> netwr(
  <span class="kw">INIT</span> sum = <span class="kw">CONV</span> netwr( <span class="num">0</span> )
  <span class="kw">FOR</span> <span class="var">order</span> <span class="kw">IN</span> <span class="var">lt_std</span>
    <span class="kw">WHERE</span> ( kunnr = <span class="str">'0000001000'</span> )
  <span class="kw">NEXT</span> sum = sum + <span class="var">order</span>-netwr ).

<span class="cmt">-- REDUCE: count matching rows</span>
<span class="kw">DATA</span>(<span class="var">lv_count</span>) = <span class="kw">REDUCE</span> <span class="typ">i</span>(
  <span class="kw">INIT</span> n = <span class="num">0</span>
  <span class="kw">FOR</span> <span class="var">order</span> <span class="kw">IN</span> <span class="var">lt_std</span> <span class="kw">WHERE</span> ( netwr &gt; <span class="num">1000</span> )
  <span class="kw">NEXT</span> n = n + <span class="num">1</span> ).

<span class="cmt">-- FILTER: return a subset table (does not modify original)</span>
<span class="kw">DATA</span>(<span class="var">lt_big_orders</span>) = <span class="kw">FILTER</span> #( <span class="var">lt_sorted</span>
  <span class="kw">WHERE</span> netwr &gt; <span class="num">5000</span> ).

<span class="cmt">-- FILTER with IN operator (ABAP 7.57+)</span>
<span class="kw">DATA</span> <span class="var">lt_cust_keys</span> <span class="kw">TYPE SORTED TABLE OF</span> kunnr <span class="kw">WITH UNIQUE KEY</span> table_line.
<span class="kw">INSERT</span> <span class="str">'0000001000'</span> <span class="kw">INTO TABLE</span> <span class="var">lt_cust_keys</span>.
<span class="kw">INSERT</span> <span class="str">'0000002000'</span> <span class="kw">INTO TABLE</span> <span class="var">lt_cust_keys</span>.
<span class="kw">DATA</span>(<span class="var">lt_filtered</span>) = <span class="kw">FILTER</span> #( <span class="var">lt_std</span>
  <span class="kw">IN</span> <span class="var">lt_cust_keys</span> <span class="kw">WHERE</span> kunnr = table_line ).`}),t.jsx(w,{lang:"ABAP",title:"CORRESPONDING with MAPPING and EXCEPT",children:`<span class="kw">TYPES</span>:
  <span class="kw">BEGIN OF</span> <span class="typ">ty_src</span>,
    sales_order   <span class="kw">TYPE</span> vbeln,
    customer      <span class="kw">TYPE</span> kunnr,
    net_amount    <span class="kw">TYPE</span> netwr,
    currency      <span class="kw">TYPE</span> waerk,
  <span class="kw">END OF</span> <span class="typ">ty_src</span>,
  <span class="kw">BEGIN OF</span> <span class="typ">ty_dest</span>,
    order_id      <span class="kw">TYPE</span> vbeln,
    sold_to_party <span class="kw">TYPE</span> kunnr,
    net_amount    <span class="kw">TYPE</span> netwr,
    <span class="cmt">-- no currency field</span>
  <span class="kw">END OF</span> <span class="typ">ty_dest</span>.

<span class="kw">DATA</span> <span class="var">ls_src</span>  <span class="kw">TYPE</span> <span class="typ">ty_src</span>.
<span class="kw">DATA</span> <span class="var">ls_dest</span> <span class="kw">TYPE</span> <span class="typ">ty_dest</span>.

<span class="cmt">-- MAPPING: explicit field name mapping (src_field → dest_field)</span>
<span class="var">ls_dest</span> = <span class="kw">CORRESPONDING</span> #( <span class="var">ls_src</span>
  <span class="kw">MAPPING</span>
    order_id      = sales_order
    sold_to_party = customer ).

<span class="cmt">-- EXCEPT: copy all same-name fields EXCEPT listed ones</span>
<span class="var">ls_dest</span> = <span class="kw">CORRESPONDING</span> #( <span class="var">ls_src</span>
  <span class="kw">EXCEPT</span> currency ).   <span class="cmt">-- 'currency' not in dest, skip silently</span>

<span class="cmt">-- For tables: CORRESPONDING with table operator</span>
<span class="kw">DATA</span>(<span class="var">lt_dest</span>) = <span class="kw">CORRESPONDING</span> <span class="kw">STANDARD TABLE OF</span> <span class="typ">ty_dest</span>( <span class="var">lt_src</span>
  <span class="kw">MAPPING</span> order_id = sales_order sold_to_party = customer ).`})]}),t.jsx(j,{type:"danger",title:"FOR ALL ENTRIES with empty driver table",children:t.jsxs("p",{children:["If the driver table is empty, FOR ALL ENTRIES returns ALL rows from the database — not zero rows as many developers expect. Always guard with: ",t.jsx("code",{children:"IF lt_keys IS NOT INITIAL. SELECT ... FOR ALL ENTRIES IN @lt_keys ... ENDIF."})]})})]}),t.jsxs(I,{id:"ch-3",eyebrow:"Chapter 03 · ABAP",title:"Control Structures",readTime:"10 min read",...s("ch-3"),children:[t.jsxs("p",{children:["Modern ABAP provides inline conditional expressions — ",t.jsx("code",{children:"SWITCH"})," and ",t.jsx("code",{children:"COND"})," — that eliminate multi-line IF/CASE blocks where a single value is needed. ",t.jsx("code",{children:"LOOP AT ... GROUP BY"})," is a powerful pattern for processing groups without manual sorting and key-change detection."]}),t.jsxs(M,{tabs:["SWITCH / COND","LOOP GROUP BY","CASE TYPE OF"],children:[t.jsx(w,{lang:"ABAP",title:"SWITCH and COND inline conditionals",children:`<span class="cmt">-- SWITCH: value-based selection (like CASE returning a value)</span>
<span class="kw">DATA</span>(<span class="var">lv_status_text</span>) = <span class="kw">SWITCH</span> <span class="typ">string</span>( <span class="var">ls_order</span>-auart
  <span class="kw">WHEN</span> <span class="str">'OR'</span>  <span class="kw">THEN</span> <span class="str">'Standard Order'</span>
  <span class="kw">WHEN</span> <span class="str">'RO'</span>  <span class="kw">THEN</span> <span class="str">'Rush Order'</span>
  <span class="kw">WHEN</span> <span class="str">'CR'</span>  <span class="kw">THEN</span> <span class="str">'Credit Memo'</span>
  <span class="kw">ELSE</span>           <span class="str">'Unknown'</span> ).

<span class="cmt">-- COND: boolean conditions (like IF-ELSEIF returning a value)</span>
<span class="kw">DATA</span>(<span class="var">lv_discount</span>) = <span class="kw">COND</span> <span class="typ">p</span>( <span class="kw">DECIMALS</span> <span class="num">2</span>
  <span class="kw">WHEN</span> <span class="var">ls_order</span>-kzazu = <span class="str">'X'</span> <span class="kw">THEN</span> <span class="num">10</span>   <span class="cmt">-- rush: 10%</span>
  <span class="kw">WHEN</span> <span class="var">ls_customer</span>-bonus &gt; <span class="num">5</span>  <span class="kw">THEN</span> <span class="num">5</span>    <span class="cmt">-- loyal: 5%</span>
  <span class="kw">ELSE</span>                               <span class="num">0</span> ).

<span class="cmt">-- Nested SWITCH inside VALUE: build complex structure inline</span>
<span class="kw">DATA</span>(<span class="var">ls_result</span>) = <span class="kw">VALUE</span> <span class="typ">ty_result</span>(
  order_id   = <span class="var">ls_order</span>-vbeln
  criticality = <span class="kw">SWITCH</span> <span class="typ">i</span>( <span class="var">ls_order</span>-faksk
    <span class="kw">WHEN</span> <span class="str">' '</span> <span class="kw">THEN</span> <span class="num">3</span>    <span class="cmt">-- green: no block</span>
    <span class="kw">WHEN</span> <span class="str">'A'</span> <span class="kw">THEN</span> <span class="num">2</span>    <span class="cmt">-- warning: billing block</span>
    <span class="kw">ELSE</span>          <span class="num">1</span> )  <span class="cmt">-- red: credit block</span>
  net_amount = <span class="var">ls_order</span>-netwr ).`}),t.jsx(w,{lang:"ABAP",title:"LOOP AT ... GROUP BY",children:`<span class="cmt">-- GROUP BY: groups rows sharing same key without explicit sort/detect</span>
<span class="kw">LOOP AT</span> <span class="var">lt_items</span> <span class="kw">INTO</span> <span class="kw">DATA</span>(<span class="var">ls_group</span>)
  <span class="kw">GROUP BY</span> ( customer = <span class="var">ls_group</span>-kunnr  <span class="cmt">-- group key</span>
             count    = <span class="kw">GROUP SIZE</span>        <span class="cmt">-- rows in group</span>
             index    = <span class="kw">GROUP INDEX</span> )     <span class="cmt">-- group sequence number</span>
  <span class="kw">ASCENDING</span>
  <span class="kw">WITHOUT MEMBERS</span>.                        <span class="cmt">-- skip MEMBERS table (faster)</span>

  <span class="kw">DATA</span>(<span class="var">lv_group_total</span>) = <span class="kw">REDUCE</span> netwr(
    <span class="kw">INIT</span> sum = <span class="kw">CONV</span> netwr( <span class="num">0</span> )
    <span class="kw">FOR</span> <span class="var">member</span> <span class="kw">IN</span> <span class="kw">GROUP</span> <span class="var">ls_group</span>
    <span class="kw">NEXT</span> sum = sum + <span class="var">member</span>-netwr ).

  <span class="kw">WRITE</span>: / <span class="str">'Customer:'</span>, <span class="var">ls_group</span>-customer,
           <span class="str">'Orders:'</span>,   <span class="var">ls_group</span>-count,
           <span class="str">'Total:'</span>,    <span class="var">lv_group_total</span>.
<span class="kw">ENDLOOP</span>.`}),t.jsx(w,{lang:"ABAP",title:"CASE TYPE OF — runtime type check",children:`<span class="kw">DATA</span> <span class="var">lo_doc</span> <span class="kw">TYPE REF TO</span> <span class="cls">ZIF_DOCUMENT</span>.  <span class="cmt">-- interface reference</span>

<span class="cmt">-- CASE TYPE OF: polymorphic dispatch without CAST</span>
<span class="kw">CASE TYPE OF</span> <span class="var">lo_doc</span>.
  <span class="kw">WHEN TYPE</span> <span class="cls">ZCL_SALES_ORDER</span> <span class="kw">INTO DATA</span>(<span class="var">lo_order</span>).
    <span class="cmt">-- lo_order is typed as ZCL_SALES_ORDER here</span>
    lo_order-&gt;<span class="meth">confirm</span>( ).
  <span class="kw">WHEN TYPE</span> <span class="cls">ZCL_CREDIT_MEMO</span> <span class="kw">INTO DATA</span>(<span class="var">lo_credit</span>).
    lo_credit-&gt;<span class="meth">post</span>( ).
  <span class="kw">WHEN OTHERS</span>.
    <span class="kw">RAISE EXCEPTION</span> <span class="kw">NEW</span> <span class="cls">cx_sy_move_cast_error</span>( ).
<span class="kw">ENDCASE</span>.`})]})]}),t.jsxs(I,{id:"ch-4",eyebrow:"Chapter 04 · ABAP",title:"Modularization",readTime:"12 min read",...s("ch-4"),children:[t.jsx("p",{children:"Function modules remain the standard for RFC-enabled remote calls and BAPIs. For new development, global ABAP classes are preferred over function groups. Method chaining with a fluent interface reduces temporary variable noise and produces readable, composable code."}),t.jsx(w,{lang:"ABAP",title:"Function module with all parameter types",tags:["FM"],children:`<span class="kw">FUNCTION</span> <span class="meth">Z_GET_SALES_ORDER</span>.
<span class="cmt">*"----------------------------------------------------------------------</span>
<span class="cmt">*"*"Local Interface:</span>
<span class="cmt">*"  IMPORTING</span>
<span class="cmt">*"     VALUE(IV_VBELN)  TYPE  VBELN</span>
<span class="cmt">*"     VALUE(IV_LANGU)  TYPE  SPRAS DEFAULT SY-LANGU</span>
<span class="cmt">*"  EXPORTING</span>
<span class="cmt">*"     VALUE(ES_HEADER) TYPE  VBAK</span>
<span class="cmt">*"  CHANGING</span>
<span class="cmt">*"     REFERENCE(CT_ITEMS)  TYPE  VBAP_T</span>
<span class="cmt">*"  TABLES</span>
<span class="cmt">*"     IT_FILTERS STRUCTURE  RSDSSELOPT OPTIONAL</span>
<span class="cmt">*"  EXCEPTIONS</span>
<span class="cmt">*"     NOT_FOUND</span>
<span class="cmt">*"     INVALID_INPUT</span>
<span class="cmt">*"----------------------------------------------------------------------</span>
  <span class="kw">SELECT SINGLE</span> * <span class="kw">FROM</span> vbak <span class="kw">WHERE</span> vbeln = iv_vbeln
    <span class="kw">INTO</span> es_header.
  <span class="kw">IF</span> sy-subrc &lt;&gt; <span class="num">0</span>.
    <span class="kw">RAISE</span> not_found.
  <span class="kw">ENDIF</span>.
  <span class="kw">SELECT</span> * <span class="kw">FROM</span> vbap <span class="kw">WHERE</span> vbeln = iv_vbeln
    <span class="kw">APPENDING TABLE</span> ct_items.
<span class="kw">ENDFUNCTION</span>.`}),t.jsx(w,{lang:"ABAP",title:"Fluent method chaining",tags:["OOP"],children:`<span class="kw">CLASS</span> <span class="cls">ZCL_ORDER_BUILDER</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">set_customer</span>  <span class="kw">IMPORTING</span> iv_kunnr <span class="kw">TYPE</span> kunnr
                  <span class="kw">RETURNING VALUE</span>(ro_self) <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_ORDER_BUILDER</span>,
    <span class="meth">set_org</span>       <span class="kw">IMPORTING</span> iv_vkorg <span class="kw">TYPE</span> vkorg
                  <span class="kw">RETURNING VALUE</span>(ro_self) <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_ORDER_BUILDER</span>,
    <span class="meth">add_item</span>      <span class="kw">IMPORTING</span> iv_matnr <span class="kw">TYPE</span> matnr iv_qty <span class="kw">TYPE</span> kwmeng
                  <span class="kw">RETURNING VALUE</span>(ro_self) <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_ORDER_BUILDER</span>,
    <span class="meth">build</span>         <span class="kw">RETURNING VALUE</span>(rs_order) <span class="kw">TYPE</span> ty_order.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Usage: fluent chain reads left-to-right like a sentence</span>
<span class="kw">DATA</span>(<span class="var">ls_order</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_ORDER_BUILDER</span>( )
  -&gt;<span class="meth">set_customer</span>( <span class="str">'0000001000'</span> )
  -&gt;<span class="meth">set_org</span>( <span class="str">'1000'</span> )
  -&gt;<span class="meth">add_item</span>( iv_matnr = <span class="str">'MAT-001'</span> iv_qty = <span class="num">5</span> )
  -&gt;<span class="meth">add_item</span>( iv_matnr = <span class="str">'MAT-002'</span> iv_qty = <span class="num">2</span> )
  -&gt;<span class="meth">build</span>( ).`})]}),t.jsxs(I,{id:"ch-5",eyebrow:"Chapter 05 · ABAP",title:"Object-Oriented ABAP",readTime:"20 min read",...s("ch-5"),children:[t.jsx("p",{children:"ABAP's OO model is class-based with single inheritance and multiple interface implementation. Abstract classes define partial implementations; final classes prevent inheritance. Interfaces provide the multiple-inheritance equivalent and are the foundation for testable, mockable code."}),t.jsxs(M,{tabs:["Class Hierarchy","Events","RTTI"],children:[t.jsx(w,{lang:"ABAP",title:"Interface + inheritance hierarchy",children:`<span class="cmt">-- Interface: the public contract</span>
<span class="kw">INTERFACE</span> <span class="cls">ZIF_DOCUMENT</span> <span class="kw">PUBLIC</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">get_id</span>       <span class="kw">RETURNING VALUE</span>(rv_id)   <span class="kw">TYPE</span> string,
    <span class="meth">get_status</span>   <span class="kw">RETURNING VALUE</span>(rv_status) <span class="kw">TYPE</span> char1,
    <span class="meth">process</span>      <span class="kw">RAISING</span> <span class="cls">ZCX_DOC_ERROR</span>.
<span class="kw">ENDINTERFACE</span>.

<span class="cmt">-- Abstract base class: partial implementation</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_SALES_DOC</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC ABSTRACT</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">INTERFACES</span> <span class="cls">ZIF_DOCUMENT</span>.
  <span class="kw">ALIASES</span>:
    <span class="meth">get_id</span>   <span class="kw">FOR</span> <span class="cls">ZIF_DOCUMENT~get_id</span>,
    <span class="meth">process</span> <span class="kw">FOR</span> <span class="cls">ZIF_DOCUMENT~process</span>.
<span class="kw">PROTECTED SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mv_id</span>     <span class="kw">TYPE</span> vbeln.
  <span class="kw">DATA</span> <span class="var">mv_status</span> <span class="kw">TYPE</span> char1.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Concrete subclass</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_SALES_ORDER</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">ZCL_SALES_DOC</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">constructor</span>  <span class="kw">IMPORTING</span> iv_vbeln <span class="kw">TYPE</span> vbeln,
    <span class="kw">OVERRIDING</span> <span class="cls">ZIF_DOCUMENT~process</span>,
    <span class="meth">confirm</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">ZCL_SALES_ORDER</span> <span class="kw">IMPLEMENTATION</span>.
  <span class="kw">METHOD</span> <span class="meth">constructor</span>.
    <span class="kw">super</span>-&gt;<span class="meth">constructor</span>( ).  <span class="cmt">-- always call super constructor</span>
    mv_id = iv_vbeln.
  <span class="kw">ENDMETHOD</span>.
  <span class="kw">METHOD</span> <span class="cls">ZIF_DOCUMENT~process</span>.
    <span class="cmt">-- Release to delivery</span>
    mv_status = <span class="str">'P'</span>.
  <span class="kw">ENDMETHOD</span>.
  <span class="kw">METHOD</span> <span class="meth">confirm</span>. mv_status = <span class="str">'C'</span>. <span class="kw">ENDMETHOD</span>.
<span class="kw">ENDCLASS</span>.`}),t.jsx(w,{lang:"ABAP",title:"ABAP Events: EVENTS, RAISE EVENT, SET HANDLER",children:`<span class="cmt">-- Publisher class: declares and raises the event</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_ORDER_PROCESSOR</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">EVENTS</span>:
    order_accepted
      <span class="kw">EXPORTING VALUE</span>(ev_order_id) <span class="kw">TYPE</span> vbeln,
    order_rejected
      <span class="kw">EXPORTING VALUE</span>(ev_order_id) <span class="kw">TYPE</span> vbeln
               <span class="kw">VALUE</span>(ev_reason)   <span class="kw">TYPE</span> string.
  <span class="kw">METHODS</span>: <span class="meth">accept_order</span> <span class="kw">IMPORTING</span> iv_vbeln <span class="kw">TYPE</span> vbeln.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">accept_order</span>.
  <span class="cmt">-- business logic...</span>
  <span class="kw">RAISE EVENT</span> order_accepted <span class="kw">EXPORTING</span> ev_order_id = iv_vbeln.
<span class="kw">ENDMETHOD</span>.

<span class="cmt">-- Subscriber class: handles the event</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_AUDIT_LOG</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">METHODS</span>: <span class="meth">on_order_accepted</span>
    <span class="kw">FOR EVENT</span> order_accepted <span class="kw">OF</span> <span class="cls">ZCL_ORDER_PROCESSOR</span>
    <span class="kw">IMPORTING</span> ev_order_id.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Wiring the event handler at runtime</span>
<span class="kw">DATA</span>(<span class="var">lo_proc</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_ORDER_PROCESSOR</span>( ).
<span class="kw">DATA</span>(<span class="var">lo_log</span>)  = <span class="kw">NEW</span> <span class="cls">ZCL_AUDIT_LOG</span>( ).
<span class="kw">SET HANDLER</span> <span class="var">lo_log</span>-&gt;<span class="meth">on_order_accepted</span> <span class="kw">FOR</span> <span class="var">lo_proc</span>.`}),t.jsx(w,{lang:"ABAP",title:"RTTI — Runtime Type Information",children:`<span class="kw">DATA</span> <span class="var">lo_obj</span>  <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_SALES_ORDER</span>.
<span class="kw">DATA</span> <span class="var">lo_any</span>  <span class="kw">TYPE REF TO</span> <span class="typ">object</span>.
<span class="var">lo_any</span> = <span class="var">lo_obj</span>.

<span class="cmt">-- Get class descriptor from object reference</span>
<span class="kw">DATA</span>(<span class="var">lo_cdesc</span>) = <span class="kw">CAST</span> <span class="cls">cl_abap_classdescr</span>(
  <span class="cls">cl_abap_typedescr</span>=&gt;<span class="meth">describe_by_object_ref</span>( <span class="var">lo_any</span> ) ).

<span class="kw">WRITE</span> lo_cdesc-&gt;absolute_name.  <span class="cmt">-- CLASS=ZCL_SALES_ORDER</span>

<span class="cmt">-- Get all methods of the class at runtime</span>
<span class="kw">DATA</span>(<span class="var">lt_methods</span>) = lo_cdesc-&gt;methods.
<span class="kw">LOOP AT</span> <span class="var">lt_methods</span> <span class="kw">INTO DATA</span>(<span class="var">ls_meth</span>).
  <span class="kw">WRITE</span>: / ls_meth-name, ls_meth-visibility.
<span class="kw">ENDLOOP</span>.

<span class="cmt">-- Get type descriptor for a field</span>
<span class="kw">DATA</span> <span class="var">lv_amount</span> <span class="kw">TYPE</span> netwr.
<span class="kw">DATA</span>(<span class="var">lo_tdesc</span>) = <span class="cls">cl_abap_typedescr</span>=&gt;<span class="meth">describe_by_data</span>( <span class="var">lv_amount</span> ).
<span class="kw">WRITE</span> lo_tdesc-&gt;type_kind.  <span class="cmt">-- 'P' for packed</span>`})]})]}),t.jsxs(I,{id:"ch-6",eyebrow:"Chapter 06 · ABAP",title:"Exception Handling",readTime:"12 min read",...s("ch-6"),children:[t.jsxs("p",{children:["Class-based exceptions supersede classic ABAP exceptions. They use the CX_ROOT hierarchy: ",t.jsx("code",{children:"CX_STATIC_CHECK"})," for exceptions that callers must handle, ",t.jsx("code",{children:"CX_DYNAMIC_CHECK"})," for exceptions that may be raised at runtime, and ",t.jsx("code",{children:"CX_NO_CHECK"})," for system-level exceptions that can propagate anywhere. The ",t.jsx("code",{children:"CLEANUP"})," block runs regardless of how the TRY block exits — use it for resource cleanup."]}),t.jsx(w,{lang:"ABAP",title:"Custom exception class + TRY-CATCH-CLEANUP",tags:["Exceptions"],children:`<span class="cmt">-- Custom exception class (static check: callers must declare RAISING)</span>
<span class="kw">CLASS</span> <span class="cls">ZCX_SALES_ERROR</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">cx_static_check</span>
  <span class="kw">FINAL</span> <span class="kw">CREATE PUBLIC</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">INTERFACES</span> <span class="cls">if_t100_message</span>.
  <span class="kw">CONSTANTS</span>:
    <span class="kw">BEGIN OF</span> order_not_found,
      msgid <span class="kw">TYPE</span> symsgid  <span class="kw">VALUE</span> <span class="str">'ZSALES'</span>,
      msgno <span class="kw">TYPE</span> symsgno  <span class="kw">VALUE</span> <span class="str">'001'</span>,
      attr1 <span class="kw">TYPE</span> scx_attrname <span class="kw">VALUE</span> <span class="str">'MV_ORDER_ID'</span>,
      attr2 <span class="kw">TYPE</span> scx_attrname <span class="kw">VALUE</span> <span class="str">''</span>,
    <span class="kw">END OF</span> order_not_found.
  <span class="kw">DATA</span> <span class="var">mv_order_id</span> <span class="kw">TYPE</span> vbeln.
  <span class="kw">METHODS</span> <span class="meth">constructor</span>
    <span class="kw">IMPORTING</span>
      textid    <span class="kw">LIKE</span> <span class="cls">if_t100_message</span>~t100key <span class="kw">OPTIONAL</span>
      previous  <span class="kw">LIKE</span> previous                 <span class="kw">OPTIONAL</span>
      iv_order_id <span class="kw">TYPE</span> vbeln                  <span class="kw">OPTIONAL</span>.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Full TRY-CATCH with multiple catches and CLEANUP</span>
<span class="kw">DATA</span>(<span class="var">lo_conn</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_DB_CONN</span>( ).
<span class="kw">TRY</span>.
  lo_conn-&gt;<span class="meth">open</span>( ).

  <span class="kw">DATA</span>(<span class="var">ls_order</span>) = <span class="cls">ZCL_ORDER_DAO</span>=&gt;<span class="meth">read</span>( iv_vbeln = <span class="str">'0000000100'</span> ).
  <span class="var">ls_order</span>-status = <span class="str">'C'</span>.
  <span class="cls">ZCL_ORDER_DAO</span>=&gt;<span class="meth">save</span>( ls_order ).

<span class="kw">CATCH</span> <span class="cls">ZCX_SALES_ERROR</span> <span class="kw">INTO DATA</span>(<span class="var">lx_sales</span>).
  <span class="kw">WRITE</span>: / <span class="str">'Sales error:'</span>, lx_sales-&gt;<span class="meth">get_text</span>( ).
  <span class="cmt">-- RETRY: re-execute the TRY block from the start</span>
  <span class="cmt">-- RAISE EXCEPTION lx_sales. -- re-raise to caller</span>

<span class="kw">CATCH</span> <span class="cls">cx_sy_open_sql_error</span> <span class="kw">INTO DATA</span>(<span class="var">lx_db</span>).
  <span class="kw">WRITE</span>: / <span class="str">'DB error:'</span>, lx_db-&gt;<span class="meth">get_text</span>( ).

<span class="kw">CATCH</span> <span class="cls">cx_root</span> <span class="kw">INTO DATA</span>(<span class="var">lx_any</span>).
  <span class="kw">WRITE</span>: / <span class="str">'Unexpected:'</span>, lx_any-&gt;<span class="meth">get_text</span>( ).

<span class="kw">CLEANUP</span>.
  <span class="cmt">-- Runs whether exception was caught or re-raised</span>
  lo_conn-&gt;<span class="meth">close</span>( ).
<span class="kw">ENDTRY</span>.

<span class="cmt">-- Modern shorthand (ABAP 7.52): RAISE EXCEPTION NEW</span>
<span class="kw">RAISE EXCEPTION</span> <span class="kw">NEW</span> <span class="cls">ZCX_SALES_ERROR</span>(
  textid      = <span class="cls">ZCX_SALES_ERROR</span>=&gt;order_not_found
  iv_order_id = <span class="str">'0000000100'</span> ).`})]}),t.jsxs(I,{id:"ch-7",eyebrow:"Chapter 07 · ABAP",title:"Modern ABAP SQL",readTime:"16 min read",...s("ch-7"),children:[t.jsxs("p",{children:["ABAP SQL (formerly Open SQL) has gained powerful features since ABAP 7.40: inline result declarations, Common Table Expressions (CTEs) with ",t.jsx("code",{children:"WITH...AS"}),", explicit JOIN syntax, subqueries, and DML operations that accept internal tables. These eliminate the need for many helper loops and temporary structures."]}),t.jsxs(M,{tabs:["CTE (WITH)","FOR ALL ENTRIES","DML / UPSERT"],children:[t.jsx(w,{lang:"ABAP",title:"Common Table Expression — WITH...AS",children:`<span class="cmt">-- CTE: define named subquery, reuse in main SELECT</span>
<span class="kw">WITH</span>
  +<span class="var">open_orders</span> <span class="kw">AS</span> (
    <span class="kw">SELECT</span> vbeln, kunnr, netwr, waerk, vkorg
      <span class="kw">FROM</span> vbak
      <span class="kw">WHERE</span> faksk = <span class="str">' '</span>        <span class="cmt">-- no billing block</span>
        <span class="kw">AND</span>   gbstk &lt;&gt; <span class="str">'C'</span>   <span class="cmt">-- not fully closed</span>
  ),
  +<span class="var">order_totals</span> <span class="kw">AS</span> (
    <span class="kw">SELECT</span> kunnr, vkorg,
           <span class="kw">SUM</span>( netwr ) <span class="kw">AS</span> total_revenue,
           <span class="kw">COUNT</span>( * )   <span class="kw">AS</span> order_count
      <span class="kw">FROM</span> +<span class="var">open_orders</span>                <span class="cmt">-- reference first CTE</span>
      <span class="kw">GROUP BY</span> kunnr, vkorg
  )
<span class="kw">SELECT</span> t~kunnr, k~name1 <span class="kw">AS</span> customer_name,
       t~total_revenue, t~order_count,
       t~vkorg
  <span class="kw">FROM</span> +<span class="var">order_totals</span> <span class="kw">AS</span> t
  <span class="kw">INNER JOIN</span> kna1 <span class="kw">AS</span> k <span class="kw">ON</span> t~kunnr = k~kunnr
  <span class="kw">WHERE</span> t~total_revenue &gt; <span class="num">100000</span>
  <span class="kw">ORDER BY</span> t~total_revenue <span class="kw">DESCENDING</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_top_customers</span>).`}),t.jsx(w,{lang:"ABAP",title:"FOR ALL ENTRIES with mandatory empty-check guard",children:`<span class="cmt">-- Safe FOR ALL ENTRIES pattern</span>
<span class="kw">SELECT</span> vbeln, kunnr, audat, netwr
  <span class="kw">FROM</span> vbak
  <span class="kw">WHERE</span> vkorg = <span class="str">'1000'</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_orders</span>).

<span class="cmt">-- MANDATORY GUARD: check driver table before FAE</span>
<span class="kw">IF</span> <span class="var">lt_orders</span> <span class="kw">IS NOT INITIAL</span>.
  <span class="kw">SELECT</span> vbeln, posnr, matnr, kwmeng, netwr
    <span class="kw">FROM</span> vbap
    <span class="kw">FOR ALL ENTRIES IN</span> @<span class="var">lt_orders</span>
    <span class="kw">WHERE</span> vbeln = @<span class="var">lt_orders</span>-vbeln
    <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_items</span>).
<span class="kw">ENDIF</span>.
<span class="cmt">-- If lt_orders were empty, FAE would return ALL vbap rows!</span>

<span class="cmt">-- Better alternative (ABAP 7.55+): subquery with IN</span>
<span class="kw">SELECT</span> vbeln, posnr, matnr, kwmeng, netwr
  <span class="kw">FROM</span> vbap
  <span class="kw">WHERE</span> vbeln <span class="kw">IN</span> ( <span class="kw">SELECT</span> vbeln <span class="kw">FROM</span> vbak <span class="kw">WHERE</span> vkorg = <span class="str">'1000'</span> )
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_items2</span>).   <span class="cmt">-- no empty-table issue</span>`}),t.jsx(w,{lang:"ABAP",title:"DML with internal tables + UPSERT",children:`<span class="cmt">-- INSERT from internal table (modern: no FROM TABLE needed in ABAP 7.54+)</span>
<span class="kw">INSERT</span> zsalesorder <span class="kw">FROM TABLE</span> @<span class="var">lt_new_orders</span>
  <span class="kw">ACCEPTING DUPLICATE KEYS</span>.

<span class="cmt">-- UPDATE specific fields via internal table</span>
<span class="kw">UPDATE</span> zsalesorder
  <span class="kw">SET</span> ( status, last_changed_at ) = ( <span class="str">'C'</span>, @sy-datum )
  <span class="kw">WHERE</span> sales_order <span class="kw">IN</span> @<span class="var">lt_order_ids</span>.

<span class="cmt">-- MODIFY (UPSERT): insert-or-update, key determines which</span>
<span class="kw">MODIFY</span> zsalesorder <span class="kw">FROM TABLE</span> @<span class="var">lt_orders</span>.

<span class="cmt">-- UPSERT statement (ABAP 7.56+, S/4HANA only)</span>
<span class="kw">UPSERT</span> zsalesorder <span class="kw">FROM TABLE</span> @<span class="var">lt_upsert_data</span>.`})]}),t.jsx(j,{type:"warn",title:"Never use SELECT * in production",children:t.jsxs("p",{children:["Always specify the field list: ",t.jsx("code",{children:"SELECT vbeln, kunnr, netwr FROM vbak ..."}),". ",t.jsx("code",{children:"SELECT *"})," transfers all columns across the network and memory-maps all fields, including those you don't use. On wide tables (VBAK has 200+ columns), this is a significant performance hit. ATC rule DB_SEL_FIELD catches SELECT * usage."]})})]}),t.jsxs(I,{id:"ch-8",eyebrow:"Chapter 08 · ABAP",title:"Performance Optimization",readTime:"14 min read",...s("ch-8"),children:[t.jsx("p",{children:"ABAP performance bottlenecks fall into two categories: database access patterns (N+1 queries, SELECT *) and in-memory processing (linear searches on large tables). Use ST05 (SQL trace) to identify expensive database operations and SM50 (process overview) to catch runaway loops."}),t.jsxs(M,{tabs:["❌ N+1 Problem","✅ JOIN Solution","Table Search Patterns"],children:[t.jsx(w,{lang:"ABAP",title:"Anti-pattern: SELECT inside LOOP (N+1)",children:`<span class="cmt">-- BAD: 1 SELECT per order = N database round-trips</span>
<span class="kw">SELECT</span> vbeln, kunnr <span class="kw">FROM</span> vbak
  <span class="kw">WHERE</span> vkorg = <span class="str">'1000'</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_orders</span>).

<span class="kw">LOOP AT</span> <span class="var">lt_orders</span> <span class="kw">INTO DATA</span>(<span class="var">ls_order</span>).
  <span class="cmt">-- 1 SELECT per loop iteration → if 10,000 orders: 10,000 DB calls!</span>
  <span class="kw">SELECT SINGLE</span> name1 <span class="kw">FROM</span> kna1
    <span class="kw">WHERE</span> kunnr = @<span class="var">ls_order</span>-kunnr
    <span class="kw">INTO</span> @<span class="kw">DATA</span>(<span class="var">lv_name</span>).
  <span class="kw">WRITE</span>: / <span class="var">ls_order</span>-vbeln, <span class="var">lv_name</span>.
<span class="kw">ENDLOOP</span>.`}),t.jsx(w,{lang:"ABAP",title:"Best practice: single JOIN, 1 DB round-trip",children:`<span class="cmt">-- GOOD: 1 JOIN reads everything needed in one database call</span>
<span class="kw">SELECT</span> h~vbeln, h~kunnr, k~name1 <span class="kw">AS</span> customer_name
  <span class="kw">FROM</span> vbak <span class="kw">AS</span> h
  <span class="kw">INNER JOIN</span> kna1 <span class="kw">AS</span> k <span class="kw">ON</span> h~kunnr = k~kunnr
  <span class="kw">WHERE</span> h~vkorg = <span class="str">'1000'</span>
  <span class="kw">ORDER BY</span> h~vbeln
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_result</span>).

<span class="kw">LOOP AT</span> <span class="var">lt_result</span> <span class="kw">INTO DATA</span>(<span class="var">ls_row</span>).
  <span class="kw">WRITE</span>: / <span class="var">ls_row</span>-vbeln, <span class="var">ls_row</span>-customer_name.
<span class="kw">ENDLOOP</span>.`}),t.jsx(w,{lang:"ABAP",title:"BINARY SEARCH vs HASHED table",children:`<span class="cmt">-- Option A: SORTED table + BINARY SEARCH (for already-sorted data)</span>
<span class="kw">DATA</span> <span class="var">lt_sorted_kna1</span> <span class="kw">TYPE SORTED TABLE OF</span> kna1
  <span class="kw">WITH UNIQUE KEY</span> kunnr.
<span class="kw">SELECT</span> * <span class="kw">FROM</span> kna1 <span class="kw">INTO TABLE</span> @<span class="var">lt_sorted_kna1</span>.  <span class="cmt">-- auto-sorted on insert</span>

<span class="kw">READ TABLE</span> <span class="var">lt_sorted_kna1</span> <span class="kw">WITH KEY</span> kunnr = <span class="str">'0000001000'</span>
  <span class="kw">INTO DATA</span>(<span class="var">ls_kna1</span>).     <span class="cmt">-- automatic binary search on SORTED table</span>

<span class="cmt">-- Option B: HASHED table (O(1), best for frequent single-key lookups)</span>
<span class="kw">DATA</span> <span class="var">lt_hash_kna1</span> <span class="kw">TYPE HASHED TABLE OF kna1</span>
  <span class="kw">WITH UNIQUE KEY</span> kunnr.
<span class="kw">SELECT</span> * <span class="kw">FROM</span> kna1 <span class="kw">INTO TABLE</span> @<span class="var">lt_hash_kna1</span>.

<span class="kw">READ TABLE</span> <span class="var">lt_hash_kna1</span> <span class="kw">WITH TABLE KEY</span> kunnr = <span class="str">'0000001000'</span>
  <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;kna1&gt;).  <span class="cmt">-- hash lookup, O(1)</span>`})]}),t.jsx(j,{type:"tip",title:"ST05 — SQL Performance Trace",children:t.jsx("p",{children:'Transaction ST05 (SQL Trace) captures every database statement with duration, rows fetched, and the calling ABAP stack. Activate before running the transaction, deactivate after, then analyze. Look for: (1) statements inside loops (red flag), (2) missing WHERE conditions (full table scans), (3) "Rows fetched" much larger than "Rows used" (over-fetching).'})})]}),t.jsxs(I,{id:"ch-9",eyebrow:"Chapter 09 · ABAP",title:"Design Patterns in ABAP",readTime:"14 min read",...s("ch-9"),children:[t.jsx("p",{children:"OO design patterns translate directly to ABAP. The Factory and Strategy patterns are especially valuable: they separate object creation from usage and make business algorithms interchangeable at runtime. Dependency injection — passing dependencies through the constructor — is essential for writing testable code."}),t.jsx(w,{lang:"ABAP",title:"Factory + Strategy Pattern",tags:["Design Pattern"],children:`<span class="cmt">-- Strategy interface</span>
<span class="kw">INTERFACE</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span> <span class="kw">PUBLIC</span>.
  <span class="kw">METHODS</span>: <span class="meth">calculate</span>
    <span class="kw">IMPORTING</span> iv_base_price  <span class="kw">TYPE</span> netwr
    <span class="kw">RETURNING VALUE</span>(rv_discount) <span class="kw">TYPE</span> netwr.
<span class="kw">ENDINTERFACE</span>.

<span class="cmt">-- Strategy A: percentage</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_PCTS_DISCOUNT</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">INTERFACES</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.
  <span class="kw">METHODS</span> <span class="meth">constructor</span> <span class="kw">IMPORTING</span> iv_pct <span class="kw">TYPE</span> <span class="typ">p</span> <span class="kw">DECIMALS</span> <span class="num">2</span>.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mv_pct</span> <span class="kw">TYPE</span> <span class="typ">p</span> <span class="kw">DECIMALS</span> <span class="num">2</span>.
<span class="kw">ENDCLASS</span>.
<span class="kw">METHOD</span> <span class="cls">ZIF_DISCOUNT_STRATEGY~calculate</span>.
  rv_discount = iv_base_price * <span class="var">mv_pct</span> / <span class="num">100</span>.
<span class="kw">ENDMETHOD</span>.

<span class="cmt">-- Strategy B: fixed amount</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_FIXED_DISCOUNT</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">INTERFACES</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.
  <span class="kw">METHODS</span> <span class="meth">constructor</span> <span class="kw">IMPORTING</span> iv_amount <span class="kw">TYPE</span> netwr.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mv_amount</span> <span class="kw">TYPE</span> netwr.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Factory: creates the right strategy based on customer tier</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_DISCOUNT_FACTORY</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">CLASS-METHODS</span> <span class="meth">create</span>
    <span class="kw">IMPORTING</span> iv_customer_tier <span class="kw">TYPE</span> char1
    <span class="kw">RETURNING VALUE</span>(ro_strategy) <span class="kw">TYPE REF TO</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS-METHOD</span> <span class="meth">create</span>.
  ro_strategy = <span class="kw">SWITCH</span> <span class="typ">object</span>( iv_customer_tier
    <span class="kw">WHEN</span> <span class="str">'A'</span> <span class="kw">THEN</span> <span class="kw">CAST</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>( <span class="kw">NEW</span> <span class="cls">ZCL_PCTS_DISCOUNT</span>( <span class="num">15</span> ) )
    <span class="kw">WHEN</span> <span class="str">'B'</span> <span class="kw">THEN</span> <span class="kw">CAST</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>( <span class="kw">NEW</span> <span class="cls">ZCL_PCTS_DISCOUNT</span>( <span class="num">5</span>  ) )
    <span class="kw">ELSE</span>           <span class="kw">CAST</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>( <span class="kw">NEW</span> <span class="cls">ZCL_FIXED_DISCOUNT</span>( <span class="num">0</span>  ) ) ).
<span class="kw">ENDMETHOD</span>.

<span class="cmt">-- Usage: inject strategy via constructor (Dependency Injection)</span>
<span class="kw">DATA</span>(<span class="var">lo_strategy</span>) = <span class="cls">ZCL_DISCOUNT_FACTORY</span>=&gt;<span class="meth">create</span>( <span class="str">'A'</span> ).
<span class="kw">DATA</span>(<span class="var">lv_discount</span>)  = lo_strategy-&gt;<span class="meth">calculate</span>( <span class="num">1000</span> ).  <span class="cmt">-- 150</span>`})]}),t.jsxs(I,{id:"ch-10",eyebrow:"Chapter 10 · ABAP",title:"ABAP Unit Testing",readTime:"16 min read",...s("ch-10"),children:[t.jsxs("p",{children:["ABAP Unit tests live in the same development package as production code, defined in local test classes with the ",t.jsx("code",{children:"FOR TESTING"})," addition. The ",t.jsx("code",{children:"CL_ABAP_TESTDOUBLE"})," framework generates test doubles for interfaces at runtime — no hand-written mock classes needed. This enables full isolation of the unit under test from database and external system calls."]}),t.jsxs(M,{tabs:["Test Class Structure","Test Double / Mock","Full Example"],children:[t.jsx(w,{lang:"ABAP",title:"Test class anatomy",children:`<span class="cmt">-- Test class: local to the program, not transported separately</span>
<span class="kw">CLASS</span> <span class="cls">lcl_discount_test</span> <span class="kw">DEFINITION FINAL FOR TESTING</span>
  <span class="kw">RISK LEVEL</span>   <span class="var">HARMLESS</span>     <span class="cmt">-- HARMLESS | DANGEROUS | CRITICAL</span>
  <span class="kw">DURATION</span>     <span class="var">SHORT</span>.       <span class="cmt">-- SHORT | MEDIUM | LONG</span>
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mo_factory</span> <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_DISCOUNT_FACTORY</span>.
  <span class="kw">DATA</span> <span class="var">mo_strategy</span> <span class="kw">TYPE REF TO</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.

  <span class="kw">METHODS</span>:
    <span class="meth">setup</span>,                                   <span class="cmt">-- runs before each test method</span>
    <span class="meth">teardown</span>,                                <span class="cmt">-- runs after each test method</span>
    <span class="meth">test_tier_a_discount</span>   <span class="kw">FOR TESTING</span>,
    <span class="meth">test_tier_b_discount</span>   <span class="kw">FOR TESTING</span>,
    <span class="meth">test_no_discount</span>       <span class="kw">FOR TESTING</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">setup</span>.
  <span class="var">mo_factory</span> = <span class="kw">NEW</span> <span class="cls">ZCL_DISCOUNT_FACTORY</span>( ).
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">teardown</span>.
  <span class="kw">CLEAR</span>: <span class="var">mo_factory</span>, <span class="var">mo_strategy</span>.
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">test_tier_a_discount</span>.
  <span class="var">mo_strategy</span> = <span class="cls">ZCL_DISCOUNT_FACTORY</span>=&gt;<span class="meth">create</span>( <span class="str">'A'</span> ).
  <span class="kw">DATA</span>(<span class="var">lv_disc</span>) = <span class="var">mo_strategy</span>-&gt;<span class="meth">calculate</span>( <span class="num">1000</span> ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = <span class="var">lv_disc</span>   exp = <span class="num">150</span>
    msg = <span class="str">'Tier A should give 15% discount on 1000'</span> ).
<span class="kw">ENDMETHOD</span>.`}),t.jsx(w,{lang:"ABAP",title:"CL_ABAP_TESTDOUBLE framework",children:`<span class="cmt">-- CL_ABAP_TESTDOUBLE creates a mock for any interface at runtime</span>
<span class="kw">CLASS</span> <span class="cls">lcl_processor_test</span> <span class="kw">DEFINITION FINAL FOR TESTING</span>
  <span class="kw">RISK LEVEL HARMLESS DURATION SHORT</span>.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mo_discount_mock</span> <span class="kw">TYPE REF TO</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.
  <span class="kw">DATA</span> <span class="var">mo_processor</span>    <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_ORDER_PROCESSOR</span>.
  <span class="kw">METHODS</span>: <span class="meth">setup</span>, <span class="meth">test_process_applies_discount</span> <span class="kw">FOR TESTING</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">setup</span>.
  <span class="cmt">-- Create mock for the discount interface</span>
  <span class="var">mo_discount_mock</span> = <span class="kw">CAST</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>(
    <span class="cls">cl_abap_testdouble</span>=&gt;<span class="meth">create</span>( <span class="str">'ZIF_DISCOUNT_STRATEGY'</span> ) ).

  <span class="cmt">-- Configure mock: when calculate(1000) is called, return 100</span>
  <span class="cls">cl_abap_testdouble</span>=&gt;<span class="meth">configure_call</span>( <span class="var">mo_discount_mock</span> )
    -&gt;<span class="meth">returning</span>( <span class="kw">VALUE</span> netwr( <span class="num">100</span> ) ).
  <span class="var">mo_discount_mock</span>-&gt;<span class="meth">calculate</span>( <span class="num">1000</span> ).   <span class="cmt">-- "record" the configured call</span>

  <span class="cmt">-- Inject mock into the class under test (constructor injection)</span>
  <span class="var">mo_processor</span> = <span class="kw">NEW</span> <span class="cls">ZCL_ORDER_PROCESSOR</span>( io_discount = <span class="var">mo_discount_mock</span> ).
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">test_process_applies_discount</span>.
  <span class="kw">DATA</span>(<span class="var">lv_final</span>) = <span class="var">mo_processor</span>-&gt;<span class="meth">apply_discount</span>( <span class="num">1000</span> ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = <span class="var">lv_final</span>   exp = <span class="num">900</span>    <span class="cmt">-- 1000 - 100 discount</span>
    msg = <span class="str">'Processor should subtract mock discount'</span> ).
  <span class="cmt">-- Verify mock was actually called</span>
  <span class="cls">cl_abap_testdouble</span>=&gt;<span class="meth">verify_expectations</span>( <span class="var">mo_discount_mock</span> ).
<span class="kw">ENDMETHOD</span>.`}),t.jsx(w,{lang:"ABAP",title:"Full test class with assert helpers",children:`<span class="kw">METHOD</span> <span class="meth">test_calculate_no_discount</span>.
  <span class="kw">DATA</span>(<span class="var">lo_fixed</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_FIXED_DISCOUNT</span>( <span class="num">0</span> ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = lo_fixed-&gt;<span class="meth">calculate</span>( <span class="num">500</span> )
    exp = <span class="num">0</span> ).
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">test_exception_on_neg_price</span>.
  <span class="kw">TRY</span>.
    <span class="kw">DATA</span>(<span class="var">lo_p</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_PCTS_DISCOUNT</span>( <span class="num">10</span> ).
    lo_p-&gt;<span class="meth">calculate</span>( -<span class="num">100</span> ).           <span class="cmt">-- should raise exception</span>
    <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">fail</span>(
      msg = <span class="str">'Expected ZCX_SALES_ERROR but none raised'</span> ).
  <span class="kw">CATCH</span> <span class="cls">ZCX_SALES_ERROR</span>.
    <span class="cmt">-- expected — test passes</span>
  <span class="kw">ENDTRY</span>.
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">test_table_result</span>.
  <span class="kw">DATA</span> <span class="var">lt_prices</span> <span class="kw">TYPE STANDARD TABLE OF</span> netwr <span class="kw">WITH EMPTY KEY</span>.
  <span class="var">lt_prices</span> = <span class="kw">VALUE</span> #( ( <span class="num">100</span> ) ( <span class="num">200</span> ) ( <span class="num">300</span> ) ).
  <span class="kw">DATA</span>(<span class="var">lo_strat</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_PCTS_DISCOUNT</span>( <span class="num">10</span> ).
  <span class="kw">DATA</span>(<span class="var">lt_disc</span>) = <span class="kw">VALUE</span> #(
    <span class="kw">FOR</span> p <span class="kw">IN</span> <span class="var">lt_prices</span> ( lo_strat-&gt;<span class="meth">calculate</span>( p ) ) ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = lt_disc[ <span class="num">1</span> ]  exp = <span class="num">10</span> ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = lt_disc[ <span class="num">3</span> ]  exp = <span class="num">30</span> ).
<span class="kw">ENDMETHOD</span>.`})]}),t.jsx(j,{type:"tip",title:"RISK LEVEL and DURATION",children:t.jsxs("p",{children:["Use ",t.jsx("code",{children:"RISK LEVEL HARMLESS"})," for pure unit tests with no DB modifications. ",t.jsx("code",{children:"RISK LEVEL DANGEROUS"})," for tests that create DB content. ",t.jsx("code",{children:"DURATION SHORT"})," for tests under 1 second — ATC enforces this limit and fails the test if exceeded. Keep each test method focused: one behavior, one assertion."]})})]})]})}function Mh(){const{getMarkReadProps:s}=yn("cds");return S.useEffect(()=>(document.documentElement.style.setProperty("--module-color","var(--teal)"),()=>{document.documentElement.style.removeProperty("--module-color")}),[]),t.jsxs(t.Fragment,{children:[t.jsx(kn,{eyebrow:"Module 02",title:"CDS Views & ABAP on HANA",description:"Core Data Services is the declarative data modeling layer of ABAP on HANA. From simple view entities to AMDP table functions — the complete reference for S/4HANA development.",tags:[{label:"CDS",type:"cds"},{label:"View Entity",type:"new"},{label:"AMDP",type:"adv"}]}),t.jsxs(I,{id:"ch-1",eyebrow:"Chapter 01 · CDS",title:"CDS Basics & DDL Syntax",readTime:"12 min read",...s("ch-1"),children:[t.jsx("p",{children:"CDS (Core Data Services) is SAP's approach to defining semantically rich data models directly in the database layer. DDL (Data Definition Language) files contain the view definition, annotations, and associations. The compiler translates them into an SQL view in the database and a CDS-specific metadata layer used by OData, Fiori Elements, and RAP."}),t.jsxs("p",{children:["There are two main syntaxes: the classic ",t.jsx("code",{children:"DEFINE VIEW"})," (pre-7.50) and the modern ",t.jsx("code",{children:"DEFINE VIEW ENTITY"}),". For all new development — especially RAP and Fiori Elements — always use ",t.jsx("code",{children:"DEFINE VIEW ENTITY"}),". The entity variant has stricter key handling, proper nullability semantics, and is the only form that supports provider contracts and RAP compositions."]}),t.jsxs(M,{tabs:["Classic DEFINE VIEW","DEFINE VIEW ENTITY","AS PROJECTION ON"],children:[t.jsx(w,{lang:"ABAP-CDS",title:"Classic DEFINE VIEW",children:`<span class="ann">@AbapCatalog.sqlViewName</span>: <span class="str">'ZSALESORDV'</span>
<span class="ann">@AbapCatalog.compiler.compareFilter</span>: <span class="kw">true</span>
<span class="ann">@AbapCatalog.preserveKey</span>: <span class="kw">true</span>
<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order View (Classic)'</span>
<span class="kw">define view</span> <span class="cls">ZI_SalesOrder_Classic</span>
  <span class="kw">as select from</span> <span class="cls">vbak</span> <span class="kw">as</span> Header
  <span class="kw">inner join</span> <span class="cls">vbap</span> <span class="kw">as</span> Item
    <span class="kw">on</span> Header.vbeln = Item.vbeln
{
  <span class="kw">key</span> Header.vbeln  <span class="kw">as</span> SalesOrder,
  <span class="kw">key</span> Item.posnr    <span class="kw">as</span> SalesOrderItem,
      Header.kunnr  <span class="kw">as</span> SoldToParty,
      Header.audat  <span class="kw">as</span> OrderDate,
      Item.matnr    <span class="kw">as</span> Material,
      Item.kwmeng   <span class="kw">as</span> OrderQuantity,
      Item.vrkme    <span class="kw">as</span> OrderQuantityUnit,
      <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'TransactionCurrency'</span>
      Item.netwr    <span class="kw">as</span> NetAmount,
      Item.waerk    <span class="kw">as</span> TransactionCurrency
}`}),t.jsx(w,{lang:"ABAP-CDS",title:"Modern DEFINE VIEW ENTITY",children:`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#CHECK</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order'</span>
<span class="kw">define view entity</span> <span class="cls">ZI_SalesOrder</span>
  <span class="kw">as select from</span> <span class="cls">vbak</span> <span class="kw">as</span> Header
  <span class="kw">association</span> [<span class="num">0</span>..*] <span class="kw">to</span> <span class="cls">ZI_SalesOrderItem</span> <span class="kw">as</span> _Item
    <span class="kw">on</span> $projection.SalesOrder = _Item.SalesOrder
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">I_Customer</span> <span class="kw">as</span> _Customer
    <span class="kw">on</span> $projection.SoldToParty = _Customer.Customer
{
  <span class="kw">key</span> Header.vbeln   <span class="kw">as</span> SalesOrder,
      Header.kunnr   <span class="kw">as</span> SoldToParty,
      Header.audat   <span class="kw">as</span> OrderDate,
      Header.vkorg   <span class="kw">as</span> SalesOrganization,
      Header.vtweg   <span class="kw">as</span> DistributionChannel,
      <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'DocumentCurrency'</span>
      Header.netwr   <span class="kw">as</span> NetAmount,
      Header.waerk   <span class="kw">as</span> DocumentCurrency,
      _Item,
      _Customer
}`}),t.jsx(w,{lang:"ABAP-CDS",title:"Projection View (Consumption Layer)",children:`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order Projection'</span>
<span class="ann">@Metadata.allowExtensions</span>: <span class="kw">true</span>
<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrder</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">key</span> SalesOrder,
      SoldToParty,
      OrderDate,
      SalesOrganization,
      NetAmount,
      DocumentCurrency,
      <span class="cmt">-- Redirect association to consumption-layer item</span>
      _Item : redirected to composition child <span class="cls">ZC_SalesOrderItem</span>,
      _Customer
}
<span class="cmt">-- No SQL logic in projection — only annotation and association redirection</span>`})]}),t.jsx(Ss,{headers:["Feature","Classic DEFINE VIEW","DEFINE VIEW ENTITY"],rows:[["@AbapCatalog.sqlViewName","Required","Not allowed"],["Key handling","Flexible (can omit)","Strict — must match DB key"],["Nullability","Always nullable","Based on source table nullability"],["RAP compatibility",'<span class="col-no">Not supported</span>','<span class="col-yes">Required</span>'],["Provider contract",'<span class="col-no">Not supported</span>','<span class="col-yes">Supported</span>'],["AS PROJECTION ON",'<span class="col-no">Not supported</span>','<span class="col-yes">Supported</span>'],["ABAP Cloud (BTP)",'<span class="col-no">Restricted</span>','<span class="col-yes">Recommended</span>']]}),t.jsx(j,{type:"info",title:"DEFINE VIEW ENTITY is mandatory in ABAP Cloud",children:t.jsxs("p",{children:["In BTP ABAP Environment, the classic ",t.jsx("code",{children:"DEFINE VIEW"})," syntax is restricted. For all new S/4HANA development, use ",t.jsx("code",{children:"DEFINE VIEW ENTITY"}),". The entity syntax is more expressive, integrates fully with RAP, and generates better HANA execution plans due to stricter type information."]})})]}),t.jsxs(I,{id:"ch-2",eyebrow:"Chapter 02 · CDS",title:"Associations & Joins",readTime:"14 min read",...s("ch-2"),children:[t.jsx("p",{children:"Associations define potential joins that are evaluated lazily — the JOIN is only executed when the association is navigated via a path expression or explicitly expanded in an OData call. Joins inside the CDS view body are always-eager: they execute on every query regardless of which fields are selected."}),t.jsxs("p",{children:["Cardinality matters: ",t.jsx("code",{children:"[0..1]"})," is optional-to-one (LEFT OUTER JOIN semantics), ",t.jsx("code",{children:"[1..1]"})," is mandatory-to-one (INNER JOIN semantics, the framework may optimize), and ",t.jsx("code",{children:"[0..*]"})," is one-to-many. Always define the cardinality explicitly — the framework uses it for query optimization and Fiori UI rendering."]}),t.jsx(w,{lang:"ABAP-CDS",title:"Three-level association chain",tags:["Associations"],children:`<span class="kw">define view entity</span> <span class="cls">ZI_SalesOrderItem</span>
  <span class="kw">as select from</span> <span class="cls">vbap</span>
  <span class="kw">association to parent</span> <span class="cls">ZI_SalesOrder</span> <span class="kw">as</span> _SalesOrder
    <span class="kw">on</span> $projection.SalesOrder = _SalesOrder.SalesOrder
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">I_Material</span> <span class="kw">as</span> _Material
    <span class="kw">on</span> $projection.Material = _Material.Material
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">I_Plant</span>  <span class="kw">as</span> _Plant
    <span class="kw">on</span> $projection.Plant = _Plant.Plant
{
  <span class="kw">key</span> vbeln  <span class="kw">as</span> SalesOrder,
  <span class="kw">key</span> posnr  <span class="kw">as</span> SalesOrderItem,
      matnr  <span class="kw">as</span> Material,
      werks  <span class="kw">as</span> Plant,
      kwmeng <span class="kw">as</span> OrderQuantity,
      vrkme  <span class="kw">as</span> OrderQuantityUnit,
      <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'TransactionCurrency'</span>
      netwr  <span class="kw">as</span> NetAmount,
      waerk  <span class="kw">as</span> TransactionCurrency,
      <span class="cmt">-- Path expression: navigates _Material then reads MaterialGroup</span>
      _Material.MaterialGroup,
      _SalesOrder,
      _Material,
      _Plant
}

<span class="cmt">-- In ABAP: READ ENTITIES ... BY \\_Material uses the association</span>
<span class="cmt">-- In OData: $expand=_Material($select=MaterialGroup)</span>
<span class="cmt">-- Three-level path: _SalesOrder._Customer.CustomerName</span>`}),t.jsx(w,{lang:"ABAP-CDS",title:"Redirected association in projection",tags:["Projection"],children:`<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrderItem</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrderItem</span>
{
  <span class="kw">key</span> SalesOrder,
  <span class="kw">key</span> SalesOrderItem,
      Material,
      Plant,
      OrderQuantity,
      OrderQuantityUnit,
      NetAmount,
      TransactionCurrency,
      <span class="cmt">-- Redirect: point to consumption-layer views (not interface)</span>
      _SalesOrder : <span class="kw">redirected to parent</span>  <span class="cls">ZC_SalesOrder</span>,
      _Material   : <span class="kw">redirected to</span>         <span class="cls">ZC_Material</span>,
      _Plant      : <span class="kw">redirected to</span>         <span class="cls">ZC_Plant</span>
}`}),t.jsx(j,{type:"tip",title:"Association vs JOIN — when to use each",children:t.jsxs("p",{children:["Use a ",t.jsx("strong",{children:"join"})," when you always need fields from both tables (e.g., always show customer name alongside the order). Use an ",t.jsx("strong",{children:"association"})," when the related data is only sometimes needed (e.g., material details shown only on the item detail page, not in the list). Associations reduce unnecessary database reads in list scenarios."]})})]}),t.jsxs(I,{id:"ch-3",eyebrow:"Chapter 03 · CDS",title:"Annotations Overview",readTime:"18 min read",...s("ch-3"),children:[t.jsxs("p",{children:["CDS annotations enrich the data model with semantic information consumed by higher layers — OData, Fiori Elements, RAP, and ABAP itself. They follow a hierarchical dot-notation namespace (e.g., ",t.jsx("code",{children:"@Semantics.amount.currencyCode"}),"). Annotations can be placed at view level, field level, or parameter level."]}),t.jsx(tp,{items:[{title:t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"tag tag-cds",children:"@AbapCatalog"})," Storage & Buffering"]}),defaultOpen:!0,content:t.jsx(w,{lang:"ABAP-CDS",title:"@AbapCatalog annotations",children:`<span class="ann">@AbapCatalog.viewEnhancementCategory</span>: [<span class="ann">#PROJECTION_LIST</span>]
<span class="cmt">-- buffering.status: #SWITCHED_OFF (default), #ACTIVE, #GENERIC, #SINGLE_ENTRY</span>
<span class="ann">@AbapCatalog.buffering</span>: {
  <span class="ann">status</span>: <span class="ann">#ACTIVE</span>,
  <span class="ann">type</span>: <span class="ann">#FULL</span>        <span class="cmt">-- Full buffering: entire table in memory</span>
}
<span class="cmt">-- Use #GENERIC for large tables (buffer key prefix ranges)</span>
<span class="cmt">-- Use #SINGLE_ENTRY for lookup tables accessed by exact key</span>
<span class="ann">@AbapCatalog.clientHandling.type</span>: <span class="ann">#CLIENT_DEPENDENT</span>`})},{title:t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"tag tag-cds",children:"@Semantics"})," Data Semantics"]}),defaultOpen:!1,content:t.jsx(w,{lang:"ABAP-CDS",title:"@Semantics key annotations",children:`<span class="cmt">-- Currency/Quantity pairing (mandatory for analytics and Fiori Elements)</span>
<span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'TransactionCurrency'</span>
NetAmount        : abap.curr(15,2);

<span class="ann">@Semantics.quantity.unitOfMeasure</span>: <span class="str">'OrderQuantityUnit'</span>
OrderQuantity    : abap.quan(13,3);

<span class="cmt">-- Timestamps and user tracking</span>
<span class="ann">@Semantics.systemDateTime.createdAt</span>:     <span class="kw">true</span>  CreatedAt    : abap.utclong;
<span class="ann">@Semantics.systemDateTime.lastChangedAt</span>: <span class="kw">true</span>  LastChangedAt: abap.utclong;
<span class="ann">@Semantics.user.createdBy</span>:               <span class="kw">true</span>  CreatedBy    : syuname;
<span class="ann">@Semantics.user.lastChangedBy</span>:           <span class="kw">true</span>  LastChangedBy: syuname;

<span class="cmt">-- UUID for draft-enabled entities</span>
<span class="ann">@Semantics.systemUuid</span>: <span class="kw">true</span>
TravelUUID : sysuuid_x16;

<span class="cmt">-- Text: marks a field as the human-readable description of the key</span>
<span class="ann">@Semantics.text</span>: <span class="kw">true</span>
MaterialDescription : abap.char(40);`})},{title:t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"tag tag-cds",children:"@ObjectModel"})," Usage & Behavior"]}),defaultOpen:!1,content:t.jsx(w,{lang:"ABAP-CDS",title:"@ObjectModel annotations",children:`<span class="cmt">-- usageType: DATA_STRUCTURE, VIRTUAL_ELEMENT, EXTENSION, LANGUAGE_DEPENDENT_TEXT</span>
<span class="ann">@ObjectModel.usageType</span>: {
  <span class="ann">sizeCategory</span>: <span class="ann">#L</span>,            <span class="cmt">-- #S, #M, #L, #XL, #XXL</span>
  <span class="ann">dataClass</span>: <span class="ann">#TRANSACTIONAL</span>,    <span class="cmt">-- #MASTER, #TRANSACTIONAL, #CUSTOMIZING</span>
  <span class="ann">serviceQuality</span>: <span class="ann">#A</span>            <span class="cmt">-- #A=realtime, #B=near-rt, #C=offline</span>
}
<span class="ann">@ObjectModel.compositionRoot</span>: <span class="kw">true</span>   <span class="cmt">-- marks root of a BO tree</span>
<span class="ann">@ObjectModel.transactionalProcessingEnabled</span>: <span class="kw">true</span>
<span class="ann">@ObjectModel.virtualElement</span>: <span class="kw">true</span>    <span class="cmt">-- field computed in ABAP, not DB</span>
<span class="ann">@ObjectModel.invocationMethod</span>: <span class="str">'ZCL_SALESORDER_VE'</span>`})},{title:t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"tag tag-cds",children:"@Search"})," Full-text Search"]}),defaultOpen:!1,content:t.jsx(w,{lang:"ABAP-CDS",title:"@Search annotations",children:`<span class="ann">@Search.searchable</span>: <span class="kw">true</span>   <span class="cmt">-- enable $search on this view</span>

<span class="cmt">-- Individual field search settings</span>
<span class="ann">@Search.defaultSearchElement</span>: <span class="kw">true</span>
<span class="ann">@Search.fuzzinessThreshold</span>: <span class="num">0.8</span>  <span class="cmt">-- 0.0 = strict, 1.0 = very fuzzy</span>
MaterialDescription : abap.char(40);

<span class="ann">@Search.ranking</span>: <span class="ann">#HIGH</span>   <span class="cmt">-- boost this field in search ranking</span>
Material : abap.char(18);`})}]}),t.jsx(w,{lang:"ABAP-CDS",title:"Fully annotated projection view",tags:["Full Example"],children:`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order (UI Projection)'</span>
<span class="ann">@Metadata.allowExtensions</span>: <span class="kw">true</span>
<span class="ann">@ObjectModel.usageType</span>: { <span class="ann">sizeCategory</span>: <span class="ann">#L</span>, <span class="ann">dataClass</span>: <span class="ann">#TRANSACTIONAL</span>, <span class="ann">serviceQuality</span>: <span class="ann">#A</span> }
<span class="ann">@Search.searchable</span>: <span class="kw">true</span>
<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrder</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrder</span>
{
      <span class="ann">@Search.defaultSearchElement</span>: <span class="kw">true</span>
      <span class="ann">@UI.selectionField</span>: [{ <span class="ann">position</span>: <span class="num">10</span> }]
      <span class="ann">@UI.lineItem</span>: [{ <span class="ann">position</span>: <span class="num">10</span>, <span class="ann">label</span>: <span class="str">'Sales Order'</span> }]
  <span class="kw">key</span> SalesOrder,
      <span class="ann">@UI.selectionField</span>: [{ <span class="ann">position</span>: <span class="num">20</span> }]
      <span class="ann">@UI.lineItem</span>: [{ <span class="ann">position</span>: <span class="num">20</span> }]
      SoldToParty,
      <span class="ann">@UI.lineItem</span>: [{ <span class="ann">position</span>: <span class="num">30</span>, <span class="ann">label</span>: <span class="str">'Order Date'</span> }]
      OrderDate,
      <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'DocumentCurrency'</span>
      <span class="ann">@UI.lineItem</span>: [{ <span class="ann">position</span>: <span class="num">40</span>, <span class="ann">label</span>: <span class="str">'Net Amount'</span> }]
      NetAmount,
      DocumentCurrency,
      _Item : <span class="kw">redirected to composition child</span> <span class="cls">ZC_SalesOrderItem</span>,
      _Customer
}`})]}),t.jsxs(I,{id:"ch-4",eyebrow:"Chapter 04 · CDS",title:"Input Parameters & Session Variables",readTime:"10 min read",...s("ch-4"),children:[t.jsxs("p",{children:["CDS view entities can declare input parameters that are passed at query time. Parameters behave like bind variables — they appear in the WHERE clause or CASE expressions. Session variables provide context values from the ABAP session: current user, client, system date, and language. Both are accessed with the ",t.jsx("code",{children:"$"})," prefix syntax."]}),t.jsx(w,{lang:"ABAP-CDS",title:"Parameterized view with CASE and session variables",tags:["Parameters"],children:`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales by Company Code and Fiscal Year'</span>
<span class="kw">define view entity</span> <span class="cls">ZI_SalesByCompany</span>
  <span class="kw">with parameters</span>
    P_CompanyCode : bukrs,        <span class="cmt">-- mandatory parameter</span>
    P_FiscalYear  : gjahr         <span class="cmt">-- mandatory parameter</span>
  <span class="kw">as select from</span> <span class="cls">bkpf</span>
{
  <span class="kw">key</span> belnr   <span class="kw">as</span> AccountingDocument,
      bukrs   <span class="kw">as</span> CompanyCode,
      gjahr   <span class="kw">as</span> FiscalYear,
      blart   <span class="kw">as</span> AccountingDocumentType,
      budat   <span class="kw">as</span> PostingDate,
      <span class="cmt">-- Session variable: current system date</span>
      $session.system_date <span class="kw">as</span> SystemDate,
      <span class="cmt">-- Session variable: current user</span>
      $session.user        <span class="kw">as</span> CreatedByUser,
      <span class="cmt">-- CASE with parameter comparison</span>
      <span class="kw">case</span> blart
        <span class="kw">when</span> <span class="str">'SA'</span> <span class="kw">then</span> <span class="str">'Customer Invoice'</span>
        <span class="kw">when</span> <span class="str">'RE'</span> <span class="kw">then</span> <span class="str">'Vendor Invoice'</span>
        <span class="kw">when</span> <span class="str">'AB'</span> <span class="kw">then</span> <span class="str">'Accounting Document'</span>
        <span class="kw">else</span>           <span class="str">'Other'</span>
      <span class="kw">end</span>              <span class="kw">as</span> DocumentTypeText
}
<span class="kw">where</span>
      bukrs = $parameters.P_CompanyCode
  <span class="kw">and</span> gjahr = $parameters.P_FiscalYear`}),t.jsx(j,{type:"warn",title:"Parameters are query-time only",children:t.jsxs("p",{children:["CDS parameters cannot be defaulted — every call must supply all declared parameters. OData automatically adds them as function parameters. In ABAP: ",t.jsx("code",{children:"SELECT FROM ZI_SalesByCompany( P_CompanyCode = '1000', P_FiscalYear = '2024' ) FIELDS ..."})]})})]}),t.jsxs(I,{id:"ch-5",eyebrow:"Chapter 05 · CDS",title:"CDS View Entities vs Classic CDS",readTime:"12 min read",...s("ch-5"),children:[t.jsxs("p",{children:["The provider contract tells the runtime how a CDS view entity will be used, enabling targeted optimizations. ",t.jsx("code",{children:"transactional_query"})," is used for RAP business objects — it optimizes for single-record access patterns. ",t.jsx("code",{children:"analytical_query"})," is used for aggregation-heavy views — it leverages HANA column store capabilities. Omitting the contract (",t.jsx("code",{children:"none"}),") leaves the choice to the runtime."]}),t.jsx(w,{lang:"ABAP-CDS",title:"Root View Entity with provider contract",tags:["Root Entity"],children:`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#CHECK</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order (Interface, Transactional)'</span>
<span class="kw">define root view entity</span> <span class="cls">ZI_SalesOrder</span>
  <span class="kw">provider contract</span> transactional_query
  <span class="kw">as select from</span> <span class="cls">zsalesorder</span>
  <span class="kw">composition</span> [<span class="num">0</span>..*] <span class="kw">of</span> <span class="cls">ZI_SalesOrderItem</span> <span class="kw">as</span> _Item
{
  <span class="kw">key</span> SalesOrderID,
      CustomerID,
      OrderDate,
      TotalNetAmount,
      TransactionCurrency,
      OverallStatus,
      <span class="ann">@Semantics.systemDateTime.lastChangedAt</span>: <span class="kw">true</span>
      LastChangedAt,
      _Item
}`}),t.jsx(w,{lang:"ABAP-CDS",title:"EXTEND VIEW ENTITY",tags:["Extension"],children:`<span class="cmt">-- Add custom fields to a standard SAP view entity</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Extension for I_SalesOrder'</span>
<span class="kw">extend view entity</span> <span class="cls">I_SalesOrder</span> <span class="kw">with</span>
{
  <span class="cmt">-- Join to custom Z-table for additional attributes</span>
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">ZI_CustomAttribute</span> <span class="kw">as</span> _CustomAttribute
    <span class="kw">on</span> $projection.SalesOrder = _CustomAttribute.SalesOrder
}`}),t.jsx(Ss,{headers:["Provider Contract","Optimized For","RAP Support","Draft Support","Best Used With"],rows:[["transactional_query","Key-based single-record reads",'<span class="col-yes">Yes (required)</span>','<span class="col-yes">Yes</span>',"RAP Business Objects, LROP"],["analytical_query","Aggregation, GROUP BY, SUM",'<span class="col-no">No</span>','<span class="col-no">No</span>',"Analytical List Page, Embedded Analytics"],["none","General purpose","Limited","Limited","Simple read-only OData, value helps"]]})]}),t.jsxs(I,{id:"ch-6",eyebrow:"Chapter 06 · CDS",title:"Virtual Elements & Calculated Fields",readTime:"11 min read",...s("ch-6"),children:[t.jsx("p",{children:"Virtual elements are CDS fields that are not stored in the database and cannot be expressed in SQL — their values are computed by an ABAP class at query time. Use them for logic that depends on complex ABAP algorithms, pricing function modules, or external system calls. Unlike calculated fields (CASE/arithmetic in the CDS DDL), virtual elements execute ABAP code per row."}),t.jsx(w,{lang:"ABAP-CDS",title:"Virtual element declaration",tags:["Virtual Element"],children:`<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrder</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">key</span> SalesOrder,
      OverallStatus,
      NetAmount,
      <span class="cmt">-- Calculated field (DB-level CASE, always evaluated)</span>
      <span class="kw">case</span> OverallStatus
        <span class="kw">when</span> <span class="str">'A'</span> <span class="kw">then</span> <span class="num">3</span>  <span class="cmt">-- Positive (green)</span>
        <span class="kw">when</span> <span class="str">'R'</span> <span class="kw">then</span> <span class="num">1</span>  <span class="cmt">-- Critical (red)</span>
        <span class="kw">else</span>         <span class="num">2</span>  <span class="cmt">-- Warning (yellow)</span>
      <span class="kw">end</span>             <span class="kw">as</span> StatusCriticality,
      <span class="cmt">-- Virtual element: computed in ABAP by ZCL_SO_VE class</span>
      <span class="ann">@ObjectModel.virtualElement</span>: <span class="kw">true</span>
      <span class="ann">@ObjectModel.invocationMethod</span>: <span class="str">'ZCL_SO_VE-&gt;GET_DELIVERY_STATUS'</span>
      <span class="kw">cast</span>( <span class="kw">null</span> <span class="kw">as</span> abap.char(<span class="num">20</span>) ) <span class="kw">as</span> DeliveryStatusText
}`}),t.jsx(w,{lang:"ABAP",title:"Virtual element implementation class",tags:["ABAP Class"],children:`<span class="kw">CLASS</span> <span class="cls">ZCL_SO_VE</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>
  <span class="kw">INTERFACES</span> <span class="cls">if_sadl_exit_calc_element_read</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">ALIASES</span>:
    <span class="meth">calculate</span> <span class="kw">FOR</span> <span class="cls">if_sadl_exit_calc_element_read~calculate</span>,
    <span class="meth">get_calc_element_props</span> <span class="kw">FOR</span>
      <span class="cls">if_sadl_exit_calc_element_read~get_calc_element_props</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">calculate</span>.
  <span class="cmt">-- in_calculation_fields = fields from CDS view needed as input</span>
  <span class="cmt">-- out_calculated_data   = table of result rows to populate</span>
  <span class="kw">DATA</span> <span class="var">lt_input</span> <span class="kw">TYPE STANDARD TABLE OF</span> <span class="cls">ZC_SALESORDER</span>.
  lt_input = <span class="kw">CORRESPONDING</span> #( in_calculation_fields ).

  out_calculated_data = <span class="kw">VALUE</span> #(
    <span class="kw">FOR</span> <span class="var">ls_order</span> <span class="kw">IN</span> <span class="var">lt_input</span>
    ( SalesOrder         = <span class="var">ls_order</span>-SalesOrder
      DeliveryStatusText = <span class="kw">SWITCH</span> #( <span class="var">ls_order</span>-OverallStatus
        <span class="kw">WHEN</span> <span class="str">'A'</span> <span class="kw">THEN</span> <span class="str">'Confirmed'</span>
        <span class="kw">WHEN</span> <span class="str">'R'</span> <span class="kw">THEN</span> <span class="str">'Rejected'</span>
        <span class="kw">ELSE</span>          <span class="str">'Open'</span> ) ) ).
<span class="kw">ENDMETHOD</span>.`}),t.jsx(j,{type:"info",title:"Virtual vs Calculated",children:t.jsx("p",{children:"Calculated fields (CASE, arithmetic, string functions) execute entirely in HANA — they're fast. Virtual elements execute ABAP code per request — use them only for logic that genuinely cannot be expressed in SQL. Always profile virtual element performance with ST12 before deploying to production."})})]}),t.jsxs(I,{id:"ch-7",eyebrow:"Chapter 07 · CDS",title:"CDS Table Functions (AMDP)",readTime:"16 min read",...s("ch-7"),children:[t.jsx("p",{children:"CDS Table Functions let you write SQLScript (SAP HANA's procedural SQL) inside ABAP and expose the result as a CDS view. They use the AMDP (ABAP Managed Database Procedures) framework. The CDS DDL declares the signature (parameters and return structure), and the implementation method contains the SQLScript body marked with AMDP-specific ABAP syntax."}),t.jsxs(M,{tabs:["CDS Table Function DDL","AMDP Implementation"],children:[t.jsx(w,{lang:"ABAP-CDS",title:"DEFINE TABLE FUNCTION",children:`<span class="ann">@EndUserText.label</span>: <span class="str">'Top Customers by Revenue'</span>
<span class="ann">@ClientHandling.type</span>: <span class="ann">#CLIENT_DEPENDENT</span>
<span class="kw">define table function</span> <span class="cls">ZTF_TOP_CUSTOMERS</span>
  <span class="kw">with parameters</span>
    @Environment.systemField: #CLIENT
    P_Client      : abap.clnt,
    P_SalesOrg    : vkorg,
    P_TopN        : abap.int4
  <span class="kw">returns</span>
  {
    client         : abap.clnt;
    CustomerID     : kunnr;
    CustomerName   : name1_gp;
    TotalRevenue   : abap.curr(15,2);
    Currency       : waers;
    RevenueRank    : abap.int4;
  }
  <span class="kw">implemented by method</span>
    <span class="cls">ZCL_TOP_CUSTOMERS_TF</span>=&gt;<span class="meth">get_top_customers</span>;`}),t.jsx(w,{lang:"ABAP",title:"AMDP implementation with window function",children:`<span class="kw">CLASS</span> <span class="cls">ZCL_TOP_CUSTOMERS_TF</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>
  <span class="kw">INTERFACES</span>: <span class="cls">if_amdp_marker_hdb</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">CLASS-METHODS</span> <span class="meth">get_top_customers</span>
    <span class="kw">FOR TABLE FUNCTION</span> <span class="cls">ZTF_TOP_CUSTOMERS</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">ZCL_TOP_CUSTOMERS_TF</span> <span class="kw">IMPLEMENTATION</span>.
  <span class="kw">METHOD</span> <span class="meth">get_top_customers</span>
    <span class="kw">BY DATABASE FUNCTION FOR HDB</span>
    <span class="kw">LANGUAGE SQLSCRIPT</span>
    <span class="kw">OPTIONS READ-ONLY</span>
    <span class="kw">USING</span> vbak vbap kna1.

    <span class="cmt">-- SQLScript tabular variable</span>
    LT_REVENUE = SELECT
        h.mandt    AS client,
        h.kunnr    AS customerid,
        k.name1    AS customername,
        SUM(p.netwr) AS totalrevenue,
        h.waerk    AS currency
      FROM vbak AS h
      INNER JOIN vbap AS p ON h.mandt = p.mandt AND h.vbeln = p.vbeln
      LEFT  JOIN kna1 AS k ON h.mandt = k.mandt AND h.kunnr = k.kunnr
      WHERE h.mandt  = :p_client
        AND h.vkorg  = :p_salesorg
      GROUP BY h.mandt, h.kunnr, k.name1, h.waerk;

    <span class="cmt">-- Window function: RANK() OVER PARTITION for ranking within currency</span>
    RETURN SELECT
        client, customerid, customername, totalrevenue, currency,
        RANK() OVER (PARTITION BY currency ORDER BY totalrevenue DESC)
          AS revenuerank
      FROM :LT_REVENUE
      WHERE RANK() OVER (PARTITION BY currency ORDER BY totalrevenue DESC)
            &lt;= :p_topn
      ORDER BY currency, revenuerank;
  <span class="kw">ENDMETHOD</span>.
<span class="kw">ENDCLASS</span>.`})]}),t.jsx(j,{type:"warn",title:"HANA-only restriction",children:t.jsx("p",{children:"AMDP procedures are HDB-specific. They will NOT run on non-HANA databases (e.g., MaxDB in development). Wrap AMDP calls in a capability check or provide a pure ABAP fallback for non-HANA systems. In S/4HANA Cloud and BTP, HANA is always the database so this restriction rarely applies in practice."})})]}),t.jsxs(I,{id:"ch-8",eyebrow:"Chapter 08 · CDS",title:"Access Control (DCL)",readTime:"12 min read",...s("ch-8"),children:[t.jsxs("p",{children:["DCL (Data Control Language) files define access control conditions for CDS views. When a view has ",t.jsx("code",{children:"@AccessControl.authorizationCheck: #CHECK"})," and a matching DCL role, the framework automatically appends the WHERE conditions from the DCL to every query. This is transparent to the caller — the restriction is enforced at the data layer, not the application layer."]}),t.jsxs(M,{tabs:["Basic DCL","PFCG Aspect","User-based"],children:[t.jsx(w,{lang:"ABAP-CDS",title:"Basic DCL — company code restriction",children:`<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order Access Control'</span>
<span class="ann">@MappingRole</span>: <span class="kw">true</span>
<span class="kw">define role</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">grant select on</span> <span class="cls">ZI_SalesOrder</span>
    <span class="kw">where</span> (SalesOrganization) = aspect pfcg_auth( <span class="cls">V_VBAK_VKO</span>,
                                                     <span class="cls">VKORG</span>,
                                                     <span class="str">'03'</span> );
}`}),t.jsx(w,{lang:"ABAP-CDS",title:"PFCG aspect with multiple auth objects",children:`<span class="kw">define role</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">grant select on</span> <span class="cls">ZI_SalesOrder</span>
    <span class="kw">where</span>
      <span class="cmt">-- Check sales org authorization (V_VBAK_VKO, activity '03' = display)</span>
      (SalesOrganization) = <span class="kw">aspect</span> <span class="meth">pfcg_auth</span>( <span class="cls">V_VBAK_VKO</span>, <span class="cls">VKORG</span>, <span class="str">'03'</span> )
      <span class="kw">and</span>
      <span class="cmt">-- Check distribution channel authorization</span>
      (DistributionChannel) = <span class="kw">aspect</span> <span class="meth">pfcg_auth</span>( <span class="cls">V_VBAK_VKO</span>, <span class="cls">VTWEG</span>, <span class="str">'03'</span> );
}
<span class="cmt">-- Both conditions must be met: user needs auth for BOTH vkorg AND vtweg</span>`}),t.jsx(w,{lang:"ABAP-CDS",title:"User-based restriction",children:`<span class="kw">define role</span> <span class="cls">ZI_MyOrders</span>
{
  <span class="kw">grant select on</span> <span class="cls">ZI_SalesOrder</span>
    <span class="kw">where</span>
      <span class="cmt">-- $session.user is automatically set by the framework</span>
      CreatedByUser = <span class="kw">aspect</span> <span class="meth">user</span>;
      <span class="cmt">-- Equivalent to: where CreatedByUser = $session.user</span>
      <span class="cmt">-- Users only see their own sales orders</span>
}`})]}),t.jsx(j,{type:"danger",title:"Never use #NOT_REQUIRED in production",children:t.jsxs("p",{children:["Setting ",t.jsx("code",{children:"@AccessControl.authorizationCheck: #NOT_REQUIRED"})," means no DCL is evaluated — every user who can access the OData service sees ALL data. This is acceptable only during development. Before transport to quality/production, always add a DCL role or use ",t.jsx("code",{children:"#CHECK"}),"."]})})]}),t.jsxs(I,{id:"ch-9",eyebrow:"Chapter 09 · CDS",title:"CDS-based Value Helps",readTime:"10 min read",...s("ch-9"),children:[t.jsxs("p",{children:["CDS-based value helps are declared via ",t.jsx("code",{children:"@Consumption.valueHelpDefinition"})," annotations on the field in a projection view. The Fiori Elements runtime automatically generates the value help dialog, filter bar, and table based on the referenced CDS view — no additional F4 coding needed."]}),t.jsx(w,{lang:"ABAP-CDS",title:"Value help with additionalBinding",tags:["Value Help"],children:`<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrder</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">key</span> SalesOrder,
  <span class="cmt">-- Value help: search for currency code, automatically populate field</span>
      <span class="ann">@Consumption.valueHelpDefinition</span>: [{
        <span class="ann">entity</span>: {
          <span class="ann">name</span>: <span class="str">'I_CurrencyStdVH'</span>,        <span class="cmt">-- SAP standard currency VH view</span>
          <span class="ann">element</span>: <span class="str">'Currency'</span>             <span class="cmt">-- field in VH view that maps to local field</span>
        },
        <span class="ann">useForValidation</span>: <span class="kw">true</span>           <span class="cmt">-- validate entered value against VH</span>
      }]
      DocumentCurrency,
  <span class="cmt">-- Collective value help: multiple VH sources for SalesOrg</span>
      <span class="ann">@Consumption.valueHelpDefinition</span>: [
        {
          <span class="ann">entity</span>: { <span class="ann">name</span>: <span class="str">'I_SalesOrganizationStdVH'</span>, <span class="ann">element</span>: <span class="str">'SalesOrganization'</span> },
          <span class="ann">additionalBinding</span>: [
            <span class="cmt">-- When user selects a SalesOrg, also fill DistributionChannel</span>
            { <span class="ann">localElement</span>: <span class="str">'DistributionChannel'</span>,
              <span class="ann">element</span>: <span class="str">'DistributionChannel'</span> }
          ]
        }
      ]
      SalesOrganization,
      DistributionChannel,
      NetAmount
}`}),t.jsx(j,{type:"tip",title:"useForValidation",children:t.jsxs("p",{children:["Setting ",t.jsx("code",{children:"useForValidation: true"})," means Fiori Elements validates the user's typed value against the value help source view. If the value doesn't exist in the VH view, an error is shown before submit. This provides declarative input validation without writing any ABAP validation code."]})})]}),t.jsxs(I,{id:"ch-10",eyebrow:"Chapter 10 · CDS",title:"HANA-specific Optimizations",readTime:"14 min read",...s("ch-10"),children:[t.jsxs("p",{children:["The core principle of ABAP on HANA is ",t.jsx("em",{children:"code pushdown"}),": move computation from the ABAP application server to the HANA database engine. HANA's columnar storage and parallel execution are orders of magnitude faster for aggregations, joins, and analytical queries than equivalent ABAP loops. Every SELECT in a loop, every LOOP AT with aggregation, and every multi-step data preparation in ABAP is a pushdown candidate."]}),t.jsxs(M,{tabs:["Before (ABAP loop)","After (CDS pushdown)","Window Functions"],children:[t.jsx(w,{lang:"ABAP",title:"Anti-pattern: aggregate in ABAP",children:`<span class="cmt">-- BAD: Select all orders then aggregate in ABAP memory</span>
<span class="kw">SELECT</span> vbeln, kunnr, netwr, waerk
  <span class="kw">FROM</span> vbak
  <span class="kw">WHERE</span> vkorg = <span class="str">'1000'</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_orders</span>).                <span class="cmt">-- millions of rows transferred</span>

<span class="kw">DATA</span> <span class="var">lt_summary</span> <span class="kw">TYPE SORTED TABLE OF</span> <span class="typ">ty_summary</span>
  <span class="kw">WITH UNIQUE KEY</span> kunnr.

<span class="kw">LOOP AT</span> <span class="var">lt_orders</span> <span class="kw">INTO DATA</span>(<span class="var">ls_order</span>).          <span class="cmt">-- ABAP loop per row</span>
  <span class="kw">READ TABLE</span> <span class="var">lt_summary</span> <span class="kw">WITH KEY</span> kunnr = <span class="var">ls_order</span>-kunnr
    <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;sum&gt;).
  <span class="kw">IF</span> sy-subrc = <span class="num">0</span>.
    &lt;sum&gt;-total_revenue = &lt;sum&gt;-total_revenue + <span class="var">ls_order</span>-netwr.
  <span class="kw">ELSE</span>.
    <span class="kw">APPEND VALUE</span> #( kunnr = <span class="var">ls_order</span>-kunnr
                     total_revenue = <span class="var">ls_order</span>-netwr ) <span class="kw">TO</span> <span class="var">lt_summary</span>.
  <span class="kw">ENDIF</span>.
<span class="kw">ENDLOOP</span>.     <span class="cmt">-- Network + CPU + memory: extremely slow</span>`}),t.jsx(w,{lang:"ABAP-CDS",title:"Best practice: aggregate in CDS",children:`<span class="cmt">-- CDS view: aggregation at HANA layer, only summary rows transferred</span>
<span class="kw">define view entity</span> <span class="cls">ZI_CustomerRevenue</span>
  <span class="kw">as select from</span> <span class="cls">vbak</span>
{
  <span class="kw">key</span> kunnr              <span class="kw">as</span> CustomerID,
      <span class="kw">sum</span>(netwr)         <span class="kw">as</span> TotalRevenue,
      waerk              <span class="kw">as</span> Currency,
      <span class="kw">count</span>(*)           <span class="kw">as</span> OrderCount
}
<span class="kw">where</span> vkorg = <span class="str">'1000'</span>
<span class="kw">group by</span> kunnr, waerk

<span class="cmt">-- ABAP: one SELECT, HANA returns only aggregated rows</span>
<span class="kw">SELECT</span> CustomerID, TotalRevenue, OrderCount
  <span class="kw">FROM</span> ZI_CustomerRevenue
  <span class="kw">ORDER BY</span> TotalRevenue <span class="kw">DESCENDING</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_summary</span>).   <span class="cmt">-- Only summary rows from HANA</span>`}),t.jsx(w,{lang:"ABAP",title:"AMDP with RANK() window function",children:`<span class="kw">METHOD</span> <span class="meth">rank_customers_by_region</span>
  <span class="kw">BY DATABASE PROCEDURE FOR HDB</span>
  <span class="kw">LANGUAGE SQLSCRIPT</span>
  <span class="kw">OPTIONS READ-ONLY</span>
  <span class="kw">USING</span> vbak vbap kna1.

  LT_REVENUE = SELECT
    h.kunnr AS customer_id,
    k.regio AS region,
    SUM(p.netwr) AS revenue
  FROM vbak h
  JOIN vbap p ON h.mandt = p.mandt AND h.vbeln = p.vbeln
  JOIN kna1 k ON h.mandt = k.mandt AND h.kunnr = k.kunnr
  WHERE h.mandt = :p_client
  GROUP BY h.kunnr, k.regio;

  <span class="cmt">-- RANK partitioned by region — ranks customers within their region</span>
  RETURN SELECT
    customer_id, region, revenue,
    RANK()   OVER (PARTITION BY region ORDER BY revenue DESC) AS rank_in_region,
    PERCENT_RANK() OVER (PARTITION BY region ORDER BY revenue DESC) AS pct_rank,
    SUM(revenue) OVER (PARTITION BY region) AS region_total
  FROM :LT_REVENUE
  ORDER BY region, rank_in_region;
<span class="kw">ENDMETHOD</span>.`})]}),t.jsx(j,{type:"tip",title:"The pushdown rule",children:t.jsx("p",{children:`If you're writing a LOOP AT after a SELECT, ask: "could HANA compute this?" For aggregation (SUM/COUNT/AVG), ranking (RANK/ROW_NUMBER), filtering, joining, or string manipulation — the answer is almost always yes. Push it to CDS or AMDP. Keep ABAP for business logic that requires object-oriented patterns, FM calls, or external system interaction.`})})]})]})}function Uh(){const{getMarkReadProps:s}=yn("rap");return S.useEffect(()=>(document.documentElement.style.setProperty("--module-color","var(--accent)"),()=>{document.documentElement.style.removeProperty("--module-color")}),[]),t.jsxs("div",{className:"content-wrap",children:[t.jsx(kn,{eyebrow:"Module 03",title:"RAP — RESTful Application Programming",description:"The modern SAP programming model for building transactional business applications on S/4HANA and BTP. From BDEF to EML, draft to authorization.",tags:[{label:"RAP",type:"rap"},{label:"S/4HANA 2023",type:"new"},{label:"Advanced",type:"adv"},{label:"CDS",type:"cds"}]}),t.jsxs(I,{id:"ch-1",eyebrow:"Chapter 01 · RAP",title:"RAP Architecture Overview",readTime:"10 min read",...s("ch-1"),children:[t.jsx("p",{children:"RAP (RESTful ABAP Programming Model) is SAP's strategic programming model for building transactional and query-based applications. It replaces the classic BOPF and Web Dynpro approach with a layered architecture grounded in CDS View Entities and OData V4."}),t.jsx("p",{children:"The RAP stack operates in layers: a CDS data model defines the shape of business objects, a Behavior Definition (BDEF) declares what operations are permitted, a Behavior Implementation class provides the business logic, and a Service Definition + Binding exposes the BO as an OData service. Each layer has a single responsibility and can be tested independently."}),t.jsxs("div",{className:"timeline",children:[t.jsxs("div",{className:"tl-item",children:[t.jsx("div",{className:"tl-dot",children:"1"}),t.jsxs("div",{className:"tl-body",children:[t.jsx("h4",{children:"CDS View Entity"}),t.jsx("p",{children:"Data model — defines fields, associations, and composition hierarchy. The schema of the business object."})]})]}),t.jsxs("div",{className:"tl-item",children:[t.jsx("div",{className:"tl-dot",children:"2"}),t.jsxs("div",{className:"tl-body",children:[t.jsx("h4",{children:"Behavior Definition (BDEF)"}),t.jsx("p",{children:"Declares operations (create/update/delete/actions), feature controls, numbering, draft, authorization, and lock strategy."})]})]}),t.jsxs("div",{className:"tl-item",children:[t.jsx("div",{className:"tl-dot",children:"3"}),t.jsxs("div",{className:"tl-body",children:[t.jsx("h4",{children:"Behavior Implementation Class"}),t.jsx("p",{children:"ABAP class implementing handler and saver methods. Contains actual business logic for validations, determinations, and actions."})]})]}),t.jsxs("div",{className:"tl-item",children:[t.jsx("div",{className:"tl-dot",children:"4"}),t.jsxs("div",{className:"tl-body",children:[t.jsx("h4",{children:"Service Definition"}),t.jsx("p",{children:"Lists which CDS entities to expose in the OData service."})]})]}),t.jsxs("div",{className:"tl-item",children:[t.jsx("div",{className:"tl-dot",children:"5"}),t.jsxs("div",{className:"tl-body",children:[t.jsx("h4",{children:"Service Binding"}),t.jsx("p",{children:"Binds the service to a protocol (OData V2 / V4) and usage type (UI, API). Generates the OData endpoint."})]})]})]}),t.jsx(j,{type:"info",title:"BTP ABAP Environment",children:t.jsx("p",{children:"In BTP ABAP Environment, RAP is the ONLY supported programming model for transactional apps. Classic BAPIs, function modules, and direct database access are blocked by ABAP Cloud restrictions. Use EML (Entity Manipulation Language) for all BO access."})}),t.jsx(Ss,{headers:["BO Type","Persistence","CRUD","Use Case"],rows:[["Managed","Automatic (table mapping)","Framework-provided","Standard transactional apps"],["Unmanaged","Developer-implemented","Full custom logic","Complex save sequences, legacy integration"],["Abstract Entity","None","n/a","Action parameters, function results"],["Query Entity","Read-only","GET only","Reporting, search-only scenarios"]]}),t.jsx(w,{lang:"ABAP-CDS",title:"Service Definition",tags:["Service Def"],children:`<span class="ann">@EndUserText.label</span>: <span class="str">'Travel Service'</span>
<span class="kw">DEFINE SERVICE</span> <span class="cls">ZSD_TRAVELSERVICE</span>
  <span class="kw">EXPOSING</span>
    <span class="cls">ZC_Travel</span>       <span class="kw">AS</span> Travel,
    <span class="cls">ZC_Booking</span>      <span class="kw">AS</span> Booking,
    <span class="cls">ZC_BookingSupplement</span> <span class="kw">AS</span> BookingSupplement,
    <span class="cls">ZD_RejectTravel</span>  <span class="kw">AS</span> RejectTravel; <span class="cmt">-- abstract entity (action param)</span>`}),t.jsx(w,{lang:"ABAP-CDS",title:"Service Binding (OData V4 UI)",tags:["Service Binding"],children:`<span class="ann">@EndUserText.label</span>: <span class="str">'Travel UI V4'</span>
<span class="kw">DEFINE SERVICE BINDING</span> <span class="cls">ZUI_TRAVEL_O4</span>
  <span class="kw">USING</span> <span class="cls">ZSD_TRAVELSERVICE</span>
  <span class="kw">WITH UI;</span>
<span class="cmt">-- Protocol: OData V4, Usage Type: UI (generates /sap/opu/odata4/...)</span>
<span class="cmt">-- For pure API access use: WITH ODATA V4 API</span>`})]}),t.jsxs(I,{id:"ch-2",eyebrow:"Chapter 02 · RAP",title:"Business Object Structure",readTime:"12 min read",...s("ch-2"),children:[t.jsx("p",{children:"A RAP Business Object is a tree of CDS View Entities connected by compositions. The root entity is the top-level node (e.g., Travel), and child entities (e.g., Booking) hang off it via composition associations. The composition defines the transactional boundary — all nodes share one lock, one draft group, and one save sequence."}),t.jsx(w,{lang:"ABAP-CDS",title:"Root Entity — ZI_Travel (ZTRAVEL table)",tags:["Root"],children:`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Travel'</span>
<span class="kw">define root view entity</span> <span class="cls">ZI_Travel</span>
  <span class="kw">as select from</span> <span class="cls">ztravel</span>
  <span class="kw">composition</span> [<span class="num">0</span>..*] <span class="kw">of</span> <span class="cls">ZI_Booking</span>          <span class="kw">as</span> _Booking
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">ZI_Agency</span>            <span class="kw">as</span> _Agency
    <span class="kw">on</span> $projection.<span class="var">AgencyID</span> = _Agency.<span class="var">AgencyID</span>
{
  <span class="kw">key</span>  <span class="var">travel_id</span>     <span class="kw">as</span> TravelID,
       <span class="var">agency_id</span>     <span class="kw">as</span> AgencyID,
       <span class="var">customer_id</span>   <span class="kw">as</span> CustomerID,
       <span class="var">begin_date</span>    <span class="kw">as</span> BeginDate,
       <span class="var">end_date</span>      <span class="kw">as</span> EndDate,
       <span class="var">total_price</span>   <span class="kw">as</span> TotalPrice,
       <span class="var">currency_code</span> <span class="kw">as</span> CurrencyCode,
       <span class="var">status</span>        <span class="kw">as</span> OverallStatus,
       <span class="var">description</span>   <span class="kw">as</span> Description,
       <span class="ann">@Semantics.systemDateTime.lastChangedAt</span>: <span class="kw">true</span>
       <span class="var">last_changed_at</span> <span class="kw">as</span> LastChangedAt,
       <span class="ann">@Semantics.systemDateTime.createdAt</span>: <span class="kw">true</span>
       <span class="var">created_at</span>    <span class="kw">as</span> CreatedAt,
       _Booking,
       _Agency
}`}),t.jsx(w,{lang:"ABAP-CDS",title:"Child Entity — ZI_Booking (ZBOOKING table)",tags:["Child"],children:`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Booking'</span>
<span class="kw">define view entity</span> <span class="cls">ZI_Booking</span>
  <span class="kw">as select from</span> <span class="cls">zbooking</span>
  <span class="kw">association to parent</span> <span class="cls">ZI_Travel</span>             <span class="kw">as</span> _Travel
    <span class="kw">on</span> $projection.<span class="var">TravelID</span> = _Travel.<span class="var">TravelID</span>
  <span class="kw">composition</span> [<span class="num">0</span>..*] <span class="kw">of</span> <span class="cls">ZI_BookingSupplement</span> <span class="kw">as</span> _BookingSupplement
{
  <span class="kw">key</span> <span class="var">travel_id</span>        <span class="kw">as</span> TravelID,
  <span class="kw">key</span> <span class="var">booking_id</span>       <span class="kw">as</span> BookingID,
      <span class="var">booking_date</span>     <span class="kw">as</span> BookingDate,
      <span class="var">customer_id</span>      <span class="kw">as</span> CustomerID,
      <span class="var">carrier_id</span>       <span class="kw">as</span> CarrierID,
      <span class="var">connection_id</span>    <span class="kw">as</span> ConnectionID,
      <span class="var">flight_price</span>     <span class="kw">as</span> FlightPrice,
      <span class="var">currency_code</span>    <span class="kw">as</span> CurrencyCode,
      <span class="ann">@Semantics.systemDateTime.lastChangedAt</span>: <span class="kw">true</span>
      <span class="var">last_changed_at</span>  <span class="kw">as</span> LastChangedAt,
      _Travel,
      _BookingSupplement
}`}),t.jsx(j,{type:"tip",title:"Design the composition hierarchy carefully",children:t.jsx("p",{children:"All nodes in one BO share one lock and one save sequence. A very deep hierarchy means every operation locks the entire tree. Keep composition trees shallow — 2–3 levels is typical. Use associations (not compositions) for reference data like Agency or Customer."})})]}),t.jsxs(I,{id:"ch-3",eyebrow:"Chapter 03 · RAP",title:"Managed vs Unmanaged BOs",readTime:"10 min read",...s("ch-3"),children:[t.jsxs("p",{children:["In a ",t.jsx("strong",{children:"Managed BO"}),", the RAP runtime handles all CRUD operations automatically. You map each entity to a persistent database table and the framework generates the SQL for create, update, and delete. You only write business logic in handlers and save is handled by the ",t.jsx("code",{children:"additional save"})," extension point if needed."]}),t.jsxs("p",{children:["In an ",t.jsx("strong",{children:"Unmanaged BO"}),", you implement the entire save sequence yourself — including the ",t.jsx("code",{children:"save_modified"})," method that writes to the database. Use this when legacy function modules, complex multi-table writes, or external system calls are part of the save. The tradeoff is more boilerplate for full control."]}),t.jsx(w,{lang:"ABAP-CDS",title:"Managed BDEF",tags:["Managed"],children:`<span class="kw">managed</span>; <span class="cmt">-- framework handles CRUD persistence</span>
<span class="kw">with additional save</span>; <span class="cmt">-- optional: inject custom save logic</span>
<span class="kw">implementation in class</span> <span class="cls">ZBP_TRAVEL</span> <span class="kw">unique</span>;

<span class="kw">define behavior for</span> <span class="cls">ZI_Travel</span> <span class="kw">alias</span> Travel
<span class="kw">persistent table</span> <span class="var">ztravel</span>
<span class="kw">lock master</span>
<span class="kw">authorization master</span> ( <span class="kw">instance</span> )
<span class="kw">etag master</span> LastChangedAt
{
  <span class="kw">create</span>; <span class="kw">update</span>; <span class="kw">delete</span>;
  <span class="cmt">-- associations, actions, etc. declared here</span>
}`}),t.jsx(w,{lang:"ABAP",title:"Unmanaged save_modified",tags:["Unmanaged"],children:`<span class="kw">CLASS</span> <span class="cls">ZBP_TRAVEL_SAVER</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span> <span class="kw">FINAL</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">cl_abap_behavior_saver</span>.
<span class="kw">PROTECTED SECTION</span>.
  <span class="kw">METHODS</span>: <span class="meth">save_modified</span> <span class="kw">REDEFINITION</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">ZBP_TRAVEL_SAVER</span> <span class="kw">IMPLEMENTATION</span>.
  <span class="kw">METHOD</span> <span class="meth">save_modified</span>.
    <span class="cmt">-- Handle creates</span>
    <span class="kw">IF</span> create-travel <span class="kw">IS NOT INITIAL</span>.
      <span class="kw">INSERT</span> ztravel <span class="kw">FROM TABLE</span> (
        <span class="kw">VALUE</span> #( <span class="kw">FOR</span> <span class="var">entity</span> <span class="kw">IN</span> create-travel
          ( travel_id     = <span class="var">entity</span>-TravelID
            agency_id     = <span class="var">entity</span>-AgencyID
            customer_id   = <span class="var">entity</span>-CustomerID
            begin_date    = <span class="var">entity</span>-BeginDate
            end_date      = <span class="var">entity</span>-EndDate
            total_price   = <span class="var">entity</span>-TotalPrice
            currency_code = <span class="var">entity</span>-CurrencyCode
            status        = <span class="var">entity</span>-OverallStatus ) ) ).
    <span class="kw">ENDIF</span>.
    <span class="cmt">-- Handle updates</span>
    <span class="kw">IF</span> update-travel <span class="kw">IS NOT INITIAL</span>.
      <span class="kw">MODIFY</span> ztravel <span class="kw">FROM TABLE</span> (
        <span class="kw">VALUE</span> #( <span class="kw">FOR</span> <span class="var">entity</span> <span class="kw">IN</span> update-travel
          ( travel_id   = <span class="var">entity</span>-TravelID
            total_price = <span class="var">entity</span>-TotalPrice ) ) ).
    <span class="kw">ENDIF</span>.
    <span class="cmt">-- Handle deletes</span>
    <span class="kw">IF</span> delete-travel <span class="kw">IS NOT INITIAL</span>.
      <span class="kw">DELETE</span> ztravel <span class="kw">FROM TABLE</span> (
        <span class="kw">VALUE</span> #( <span class="kw">FOR</span> <span class="var">entity</span> <span class="kw">IN</span> delete-travel
          ( travel_id = <span class="var">entity</span>-TravelID ) ) ).
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDMETHOD</span>.
<span class="kw">ENDCLASS</span>.`})]}),t.jsxs(I,{id:"ch-4",eyebrow:"Chapter 04 · RAP",title:"Behavior Definition (BDEF) Deep Dive",readTime:"15 min read",...s("ch-4"),children:[t.jsxs("p",{children:["The Behavior Definition is the contract for a RAP Business Object. It declares every operation, control, and structural property. The BDEF has two flavors: the ",t.jsx("em",{children:"interface behavior"})," on the base CDS entity (ZI_) which declares the full implementation, and the ",t.jsx("em",{children:"projection behavior"})," on the consumption CDS entity (ZC_) which re-exposes a subset of operations to the Fiori UI or OData service."]}),t.jsx(w,{lang:"ABAP-CDS",title:"Complete BDEF — ZI_Travel (Root)",tags:["BDEF","Full"],children:`<span class="kw">managed</span>;
<span class="kw">implementation in class</span> <span class="cls">ZBP_TRAVEL</span> <span class="kw">unique</span>;

<span class="kw">define behavior for</span> <span class="cls">ZI_Travel</span> <span class="kw">alias</span> Travel
<span class="kw">persistent table</span> <span class="var">ztravel</span>
<span class="kw">draft table</span>      <span class="var">ztravel_d</span>
<span class="kw">lock master</span>
<span class="kw">total etag</span> LocalLastChangedAt
<span class="kw">authorization master</span> ( <span class="kw">global</span> )
<span class="kw">etag master</span> LastChangedAt
{
  <span class="cmt">-- Standard operations</span>
  <span class="kw">create</span>;
  <span class="kw">update</span>;
  <span class="kw">delete</span>;

  <span class="cmt">-- Draft handling</span>
  <span class="kw">draft action</span> Edit;
  <span class="kw">draft action</span> Activate <span class="kw">optimistick lock</span> LastChangedAt;
  <span class="kw">draft action</span> Discard;
  <span class="kw">draft action</span> Resume;
  <span class="kw">draft determine action</span> Prepare;

  <span class="cmt">-- Field controls</span>
  <span class="kw">field</span> ( <span class="kw">readonly</span> ) TravelID;
  <span class="kw">field</span> ( <span class="kw">readonly : update, mandatory : create</span> ) AgencyID, CustomerID;
  <span class="kw">field</span> ( <span class="kw">features</span> : instance ) OverallStatus;

  <span class="cmt">-- Numbering</span>
  <span class="kw">numbering</span> : <span class="kw">managed</span>;  <span class="cmt">-- auto UUID for TravelID</span>

  <span class="cmt">-- Associations (compositions)</span>
  <span class="kw">association</span> _Booking { <span class="kw">create</span>; <span class="kw">with draft</span>; }

  <span class="cmt">-- Business actions</span>
  <span class="kw">action</span> acceptTravel     <span class="kw">result</span> [<span class="num">1</span>] $<span class="kw">self</span>;
  <span class="kw">action</span> rejectTravel     <span class="kw">parameter</span> <span class="cls">ZD_RejectTravel</span> <span class="kw">result</span> [<span class="num">1</span>] $<span class="kw">self</span>;

  <span class="cmt">-- Determinations</span>
  <span class="kw">determination</span> setInitialStatus  <span class="kw">on modify</span> { <span class="kw">create</span>; }
  <span class="kw">determination</span> calculateTotalPrice <span class="kw">on modify</span> { <span class="kw">field</span> BookingFee, FlightPrice; }

  <span class="cmt">-- Validations</span>
  <span class="kw">validation</span> validateDates      <span class="kw">on save</span> { <span class="kw">create</span>; <span class="kw">update</span>; <span class="kw">field</span> BeginDate, EndDate; }
  <span class="kw">validation</span> validateAgency     <span class="kw">on save</span> { <span class="kw">create</span>; <span class="kw">update</span>; <span class="kw">field</span> AgencyID; }

  <span class="cmt">-- Feature control</span>
  <span class="kw">features</span> : <span class="kw">instance</span>;
}`}),t.jsx(w,{lang:"ABAP-CDS",title:"Projection BDEF — ZC_Travel",tags:["Projection"],children:`<span class="kw">projection</span>;
<span class="kw">strict</span> ( <span class="num">2</span> ); <span class="cmt">-- enforce strict mode</span>

<span class="kw">define behavior for</span> <span class="cls">ZC_Travel</span> <span class="kw">alias</span> Travel
{
  <span class="kw">use create</span>;
  <span class="kw">use update</span>;
  <span class="kw">use delete</span>;

  <span class="kw">use draft action</span> Edit;
  <span class="kw">use draft action</span> Activate;
  <span class="kw">use draft action</span> Discard;
  <span class="kw">use draft action</span> Resume;
  <span class="kw">use draft determine action</span> Prepare;

  <span class="kw">use action</span> acceptTravel;
  <span class="kw">use action</span> rejectTravel;

  <span class="kw">use association</span> _Booking { <span class="kw">create</span>; <span class="kw">with draft</span>; }
}`}),t.jsx(j,{type:"warn",title:"etag master field type",children:t.jsxs("p",{children:["The ",t.jsx("code",{children:"etag master"})," field must be of type ",t.jsx("code",{children:"abap.utclong"})," or a timestamp type. Using a counter integer is possible but loses automatic conflict detection when two users edit simultaneously. Always use ",t.jsx("code",{children:"@Semantics.systemDateTime.lastChangedAt"})," on the etag field in the CDS view."]})})]}),t.jsxs(I,{id:"ch-5",eyebrow:"Chapter 05 · RAP",title:"Behavior Implementation",readTime:"18 min read",...s("ch-5"),children:[t.jsxs("p",{children:["The Behavior Implementation class is a standard ABAP class that inherits from ",t.jsx("code",{children:"cl_abap_behavior_handler"}),". Method signatures are strictly defined by the framework — the FOR CREATE, FOR UPDATE, and FOR DELETE methods receive typed tables of entity data and must populate the ",t.jsx("code",{children:"mapped"}),", ",t.jsx("code",{children:"failed"}),", and ",t.jsx("code",{children:"reported"})," response structures."]}),t.jsxs("p",{children:["The ",t.jsx("code",{children:"%tky"})," (transactional key) is the primary identifier within a handler — it includes both the entity key and the draft indicator. Use ",t.jsx("code",{children:"%tky"})," when addressing instances within EML statements inside handlers to correctly handle both active and draft records."]}),t.jsxs(M,{tabs:["FOR CREATE","FOR UPDATE","FOR READ"],children:[t.jsx(w,{lang:"ABAP",title:"FOR CREATE handler",children:`<span class="kw">CLASS</span> <span class="cls">ZBP_TRAVEL</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span> <span class="kw">ABSTRACT</span> <span class="kw">FINAL</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">cl_abap_behavior_handler</span>.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">create_travel</span>
      <span class="kw">FOR CREATE</span> Travel
        <span class="kw">IMPORTING</span> entities <span class="kw">FOR CREATE</span> Travel.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">create_travel</span>.
  <span class="kw">DATA</span> <span class="var">lt_create</span> <span class="kw">TYPE TABLE FOR CREATE</span> <span class="cls">ZI_Travel</span>.

  <span class="kw">LOOP AT</span> entities <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;entity&gt;).
    <span class="cmt">-- Set initial status if not provided</span>
    <span class="kw">IF</span> &lt;entity&gt;-OverallStatus <span class="kw">IS INITIAL</span>.
      &lt;entity&gt;-OverallStatus = <span class="str">'O'</span>. <span class="cmt">-- Open</span>
    <span class="kw">ENDIF</span>.

    <span class="cmt">-- Validate mandatory fields</span>
    <span class="kw">IF</span> &lt;entity&gt;-AgencyID <span class="kw">IS INITIAL</span>.
      <span class="kw">APPEND VALUE</span> #(
        %cid      = &lt;entity&gt;-%cid
        %key      = &lt;entity&gt;-%key
        %create   = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
      <span class="kw">APPEND VALUE</span> #(
        %cid      = &lt;entity&gt;-%cid
        %key      = &lt;entity&gt;-%key
        %msg      = <span class="kw">new_message_with_text</span>(
                      severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
                      text     = <span class="str">'Agency ID is required'</span> )
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="kw">CONTINUE</span>.
    <span class="kw">ENDIF</span>.

    <span class="cmt">-- Passed validation — add to create table</span>
    <span class="kw">APPEND VALUE</span> #(
      %cid = &lt;entity&gt;-%cid
      %key = &lt;entity&gt;-%key
    ) <span class="kw">TO</span> <span class="var">mapped</span>-travel.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}),t.jsx(w,{lang:"ABAP",title:"FOR UPDATE handler",children:`<span class="kw">METHOD</span> <span class="meth">update_travel</span>.
  <span class="kw">LOOP AT</span> entities <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;entity&gt;).
    <span class="cmt">-- %control contains which fields were actually sent</span>
    <span class="kw">IF</span> &lt;entity&gt;-%control-BeginDate = <span class="kw">if_abap_behv</span>=&gt;mk-on <span class="kw">AND</span>
       &lt;entity&gt;-%control-EndDate   = <span class="kw">if_abap_behv</span>=&gt;mk-on.
      <span class="cmt">-- Both date fields changed — cross-validate</span>
      <span class="kw">IF</span> &lt;entity&gt;-BeginDate &gt; &lt;entity&gt;-EndDate.
        <span class="kw">APPEND VALUE</span> #(
          %tky = &lt;entity&gt;-%tky
          %msg = <span class="kw">new_message_with_text</span>(
            severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
            text = <span class="str">'Begin date must not exceed end date'</span> )
        ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
        <span class="kw">APPEND VALUE</span> #( %tky = &lt;entity&gt;-%tky ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
        <span class="kw">CONTINUE</span>.
      <span class="kw">ENDIF</span>.
    <span class="kw">ENDIF</span>.

    <span class="kw">APPEND VALUE</span> #( %tky = &lt;entity&gt;-%tky ) <span class="kw">TO</span> <span class="var">mapped</span>-travel.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}),t.jsx(w,{lang:"ABAP",title:"FOR READ handler (unmanaged)",children:`<span class="kw">METHOD</span> <span class="meth">read_travel</span>.
  <span class="kw">SELECT</span> travel_id, agency_id, customer_id, begin_date, end_date,
         total_price, currency_code, status, last_changed_at
    <span class="kw">FROM</span> ztravel
    <span class="kw">FOR ALL ENTRIES IN</span> @keys
    <span class="kw">WHERE</span> travel_id = @keys-TravelID
    <span class="kw">INTO CORRESPONDING FIELDS OF TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_db</span>).

  <span class="kw">LOOP AT</span> keys <span class="kw">INTO DATA</span>(<span class="var">lv_key</span>).
    <span class="kw">READ TABLE</span> <span class="var">lt_db</span>
      <span class="kw">WITH KEY</span> travel_id = <span class="var">lv_key</span>-TravelID
      <span class="kw">INTO DATA</span>(<span class="var">ls_db</span>).
    <span class="kw">IF</span> sy-subrc = <span class="num">0</span>.
      <span class="kw">APPEND VALUE</span> #(
        TravelID      = <span class="var">ls_db</span>-travel_id
        AgencyID      = <span class="var">ls_db</span>-agency_id
        OverallStatus = <span class="var">ls_db</span>-status
        LastChangedAt = <span class="var">ls_db</span>-last_changed_at
      ) <span class="kw">TO</span> result.
    <span class="kw">ELSE</span>.
      <span class="kw">APPEND VALUE</span> #(
        %key = <span class="var">lv_key</span>-%key
        %read = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`})]}),t.jsx(j,{type:"info",title:"%tky vs %key",children:t.jsxs("p",{children:[t.jsx("code",{children:"%tky"})," (transactional key) includes the draft indicator flag alongside the entity key. Within handler methods, always use ",t.jsx("code",{children:"%tky"})," when referencing instances in EML — using ",t.jsx("code",{children:"%key"})," alone may miss draft records and cause incorrect behavior in draft-enabled BOs."]})})]}),t.jsxs(I,{id:"ch-6",eyebrow:"Chapter 06 · RAP",title:"Determinations & Validations",readTime:"14 min read",...s("ch-6"),children:[t.jsxs("p",{children:["Validations check business rules and report errors — they never modify data. They run ",t.jsx("code",{children:"on save"})," and append entries to ",t.jsx("code",{children:"failed"})," and ",t.jsx("code",{children:"reported"}),". Determinations compute derived data — they run ",t.jsx("code",{children:"on modify"})," (field-triggered or operation-triggered) and use MODIFY ENTITIES IN LOCAL MODE to update fields on the current BO."]}),t.jsxs(M,{tabs:["MODIFY EML","READ EML","Test Class"],children:[t.jsx(w,{lang:"ABAP",title:"EML MODIFY — Create Travel",children:`<span class="kw">DATA</span> <span class="var">lt_create</span> <span class="kw">TYPE TABLE FOR CREATE</span> <span class="cls">ZI_Travel</span>\\Travel.

<span class="kw">APPEND VALUE</span> #(
  <span class="cmt">-- %cid is a client-side correlation ID, not the DB key</span>
  %cid          = <span class="str">'CID_001'</span>
  AgencyID      = <span class="str">'070006'</span>
  CustomerID    = <span class="str">'000001'</span>
  BeginDate     = <span class="str">'20250101'</span>
  EndDate       = <span class="str">'20250115'</span>
  TotalPrice    = <span class="str">'0.00'</span>
  CurrencyCode  = <span class="str">'EUR'</span>
  Description   = <span class="str">'Test travel from EML'</span>
  %control = <span class="kw">VALUE</span> #(
    AgencyID     = <span class="kw">if_abap_behv</span>=&gt;mk-on
    CustomerID   = <span class="kw">if_abap_behv</span>=&gt;mk-on
    BeginDate    = <span class="kw">if_abap_behv</span>=&gt;mk-on
    EndDate      = <span class="kw">if_abap_behv</span>=&gt;mk-on
    Description  = <span class="kw">if_abap_behv</span>=&gt;mk-on )
) <span class="kw">TO</span> <span class="var">lt_create</span>.

<span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span>
  <span class="kw">ENTITY</span> Travel <span class="kw">CREATE FIELDS</span> (
    AgencyID CustomerID BeginDate EndDate Description )
    <span class="kw">WITH</span> <span class="var">lt_create</span>
  <span class="kw">MAPPED</span>   <span class="kw">DATA</span>(<span class="var">mapped</span>)
  <span class="kw">FAILED</span>   <span class="kw">DATA</span>(<span class="var">failed</span>)
  <span class="kw">REPORTED DATA</span>(<span class="var">reported</span>).

<span class="kw">COMMIT ENTITIES</span>
  <span class="kw">BEGIN RESPONSE OF</span> <span class="cls">ZI_Travel</span>
    <span class="kw">FAILED</span>   <span class="kw">DATA</span>(<span class="var">failed_commit</span>)
    <span class="kw">REPORTED DATA</span>(<span class="var">reported_commit</span>).

<span class="kw">IF</span> mapped-travel <span class="kw">IS NOT INITIAL</span>.
  <span class="kw">DATA</span>(<span class="var">lv_new_id</span>) = mapped-travel[ <span class="num">1</span> ]-TravelID.
  <span class="cmt">-- new TravelID assigned by framework</span>
<span class="kw">ENDIF</span>.`}),t.jsx(w,{lang:"ABAP",title:"EML READ — Read with expand",children:`<span class="kw">DATA</span> <span class="var">lt_keys</span> <span class="kw">TYPE TABLE FOR READ IMPORT</span> <span class="cls">ZI_Travel</span>\\Travel.
<span class="kw">APPEND VALUE</span> #( TravelID = <span class="str">'00000001'</span> ) <span class="kw">TO</span> <span class="var">lt_keys</span>.

<span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
  <span class="kw">ENTITY</span> Travel
    <span class="kw">ALL FIELDS</span>
    <span class="kw">WITH CORRESPONDING</span> #( <span class="var">lt_keys</span> )
  <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>)
  <span class="kw">BY</span> \\_Booking
    <span class="kw">ALL FIELDS</span>
    <span class="kw">WITH CORRESPONDING</span> #( <span class="var">lt_keys</span> )
  <span class="kw">RESULT DATA</span>(<span class="var">lt_bookings</span>)
  <span class="kw">FAILED DATA</span>(<span class="var">failed</span>).

<span class="kw">LOOP AT</span> <span class="var">lt_travel</span> <span class="kw">INTO DATA</span>(<span class="var">ls_travel</span>).
  <span class="cmt">-- Access booking children for this travel</span>
  <span class="kw">LOOP AT</span> <span class="var">lt_bookings</span> <span class="kw">INTO DATA</span>(<span class="var">ls_booking</span>)
    <span class="kw">WHERE</span> TravelID = <span class="var">ls_travel</span>-TravelID.
    <span class="cmt">-- Process booking...</span>
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDLOOP</span>.`}),t.jsx(w,{lang:"ABAP",title:"RAP BO Test Class",children:`<span class="kw">CLASS</span> <span class="cls">ltcl_travel_test</span> <span class="kw">DEFINITION FINAL FOR TESTING</span>
  <span class="kw">RISK LEVEL</span> <span class="var">HARMLESS</span>
  <span class="kw">DURATION</span>   <span class="var">SHORT</span>.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">CLASS-DATA</span>: <span class="var">environment</span> <span class="kw">TYPE REF TO</span> <span class="cls">if_botd_txbufdep_bo_test_env</span>.
  <span class="kw">CLASS-METHODS</span>:
    <span class="meth">class_setup</span>,
    <span class="meth">class_teardown</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">setup</span>,
    <span class="meth">test_accept_travel</span> <span class="kw">FOR TESTING</span>,
    <span class="meth">test_validate_dates</span> <span class="kw">FOR TESTING</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">ltcl_travel_test</span> <span class="kw">IMPLEMENTATION</span>.
  <span class="kw">METHOD</span> <span class="meth">class_setup</span>.
    <span class="var">environment</span> = <span class="cls">cl_botd_txbufdep_bo_test_env</span>=&gt;<span class="meth">create_instance</span>(
      <span class="var">i_for_entity</span> = <span class="str">'ZI_TRAVEL'</span> ).
  <span class="kw">ENDMETHOD</span>.

  <span class="kw">METHOD</span> <span class="meth">setup</span>.
    <span class="var">environment</span>-&gt;<span class="meth">clear_doubles</span>( ).
  <span class="kw">ENDMETHOD</span>.

  <span class="kw">METHOD</span> <span class="meth">test_accept_travel</span>.
    <span class="cmt">-- Arrange: create a travel in status Open</span>
    <span class="kw">DATA</span> <span class="var">lt_create</span> <span class="kw">TYPE TABLE FOR CREATE</span> <span class="cls">ZI_Travel</span>\\Travel.
    <span class="kw">APPEND VALUE</span> #(
      %cid = <span class="str">'CID_001'</span>   OverallStatus = <span class="str">'O'</span>
      AgencyID = <span class="str">'070006'</span> CustomerID = <span class="str">'000001'</span>
      BeginDate = <span class="str">'20250101'</span> EndDate = <span class="str">'20250115'</span>
      %control = <span class="kw">VALUE</span> #(
        OverallStatus = <span class="kw">if_abap_behv</span>=&gt;mk-on
        AgencyID = <span class="kw">if_abap_behv</span>=&gt;mk-on
        CustomerID = <span class="kw">if_abap_behv</span>=&gt;mk-on
        BeginDate = <span class="kw">if_abap_behv</span>=&gt;mk-on
        EndDate = <span class="kw">if_abap_behv</span>=&gt;mk-on )
    ) <span class="kw">TO</span> <span class="var">lt_create</span>.

    <span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
      <span class="kw">ENTITY</span> Travel <span class="kw">CREATE FIELDS</span> (
        OverallStatus AgencyID CustomerID BeginDate EndDate )
        <span class="kw">WITH</span> <span class="var">lt_create</span>
      <span class="kw">MAPPED DATA</span>(<span class="var">mapped</span>).
    <span class="kw">ASSERT</span> mapped-travel <span class="kw">IS NOT INITIAL</span>.

    <span class="cmt">-- Act: call acceptTravel action</span>
    <span class="kw">DATA</span> <span class="var">lt_keys</span> <span class="kw">TYPE TABLE FOR ACTION IMPORT</span> <span class="cls">ZI_Travel</span>\\Travel~acceptTravel.
    <span class="kw">APPEND VALUE</span> #( %tky = mapped-travel[ <span class="num">1</span> ]-%tky ) <span class="kw">TO</span> <span class="var">lt_keys</span>.

    <span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
      <span class="kw">ENTITY</span> Travel <span class="kw">EXECUTE</span> acceptTravel <span class="kw">FROM</span> <span class="var">lt_keys</span>
      <span class="kw">RESULT DATA</span>(<span class="var">lt_result</span>)
      <span class="kw">FAILED DATA</span>(<span class="var">failed</span>).

    <span class="cmt">-- Assert</span>
    <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_initial</span>( act = failed-travel ).
    <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
      exp = <span class="str">'A'</span>  act = <span class="var">lt_result</span>[ <span class="num">1</span> ]-%param-OverallStatus ).
  <span class="kw">ENDMETHOD</span>.

  <span class="kw">METHOD</span> <span class="meth">class_teardown</span>.
    <span class="var">environment</span>-&gt;<span class="meth">destroy</span>( ).
  <span class="kw">ENDMETHOD</span>.
<span class="kw">ENDCLASS</span>.`})]}),t.jsx(j,{type:"tip",title:"IN LOCAL MODE",children:t.jsx("p",{children:"IN LOCAL MODE bypasses authorization checks, draft handling, and determination/validation re-triggering. Use it in unit tests and inside handler methods (determinations calling MODIFY). Never use it in integration tests — those need real authorization to test end-to-end behavior."})})]}),t.jsxs(I,{id:"ch-7",eyebrow:"Chapter 07 · RAP",title:"Actions & Functions",readTime:"12 min read",...s("ch-7"),children:[t.jsx("p",{children:"Actions change state — they can modify the BO, trigger side effects, or invoke external systems. Functions are read-only and return computed data. Both are declared in the BDEF and implemented in the handler class."}),t.jsx(w,{lang:"ABAP-CDS",title:"BDEF action declarations",tags:["BDEF","Action"],children:`<span class="cmt">-- In the interface BDEF (ZI_Travel)</span>
  <span class="kw">action</span> acceptTravel  <span class="kw">result</span> [<span class="num">1</span>] $<span class="kw">self</span>;
  <span class="kw">action</span> rejectTravel  <span class="kw">parameter</span> <span class="cls">ZD_RejectTravel</span> <span class="kw">result</span> [<span class="num">1</span>] $<span class="kw">self</span>;

<span class="cmt">-- Abstract entity for action parameter (ZD_RejectTravel)</span>
<span class="kw">define abstract entity</span> <span class="cls">ZD_RejectTravel</span>
{
  <span class="var">Reason</span> : <span class="typ">abap.char( 100 )</span>;
}

<span class="cmt">-- In projection BDEF (ZC_Travel) re-expose actions</span>
  <span class="kw">use action</span> acceptTravel;
  <span class="kw">use action</span> rejectTravel;`}),t.jsx(w,{lang:"ABAP",title:"acceptTravel action implementation",tags:["Action"],children:`<span class="kw">METHOD</span> <span class="meth">acceptTravel</span>.
  <span class="cmt">-- Read current status to validate transition</span>
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">FIELDS</span> ( OverallStatus )
    <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>).

  <span class="kw">DATA</span> <span class="var">lt_update</span> <span class="kw">TYPE TABLE FOR UPDATE</span> <span class="cls">ZI_Travel</span>\\Travel.

  <span class="kw">LOOP AT</span> <span class="var">lt_travel</span> <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;travel&gt;).
    <span class="kw">CASE</span> &lt;travel&gt;-OverallStatus.
      <span class="kw">WHEN</span> <span class="str">'A'</span>. <span class="cmt">-- Already accepted</span>
        <span class="kw">APPEND VALUE</span> #(
          %tky = &lt;travel&gt;-%tky
          %msg = <span class="kw">new_message_with_text</span>(
            severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-warning
            text     = <span class="str">'Travel is already accepted'</span> )
        ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="kw">WHEN</span> <span class="str">'X'</span>. <span class="cmt">-- Rejected — cannot accept</span>
        <span class="kw">APPEND VALUE</span> #(
          %tky = &lt;travel&gt;-%tky
          %msg = <span class="kw">new_message_with_text</span>(
            severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
            text     = <span class="str">'Rejected travel cannot be accepted'</span> )
        ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
        <span class="kw">APPEND VALUE</span> #( %tky = &lt;travel&gt;-%tky ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
      <span class="kw">WHEN OTHERS</span>.
        <span class="kw">APPEND VALUE</span> #(
          %tky              = &lt;travel&gt;-%tky
          OverallStatus     = <span class="str">'A'</span>
          %control-OverallStatus = <span class="kw">if_abap_behv</span>=&gt;mk-on
        ) <span class="kw">TO</span> <span class="var">lt_update</span>.
    <span class="kw">ENDCASE</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">UPDATE FIELDS</span> ( OverallStatus ) <span class="kw">WITH</span> <span class="var">lt_update</span>
    <span class="kw">FAILED DATA</span>(<span class="var">failed_modify</span>)
    <span class="kw">REPORTED DATA</span>(<span class="var">reported_modify</span>).

  failed   = <span class="kw">CORRESPONDING</span> #( <span class="kw">DEEP</span> failed_modify   ).
  reported = <span class="kw">CORRESPONDING</span> #( <span class="kw">DEEP</span> reported_modify ).

  <span class="cmt">-- Return the updated records as action result</span>
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">ALL FIELDS WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_result</span>).

  result = <span class="kw">VALUE</span> #( <span class="kw">FOR</span> r <span class="kw">IN</span> <span class="var">lt_result</span>
    ( %tky   = r-%tky
      %param = r ) ).
<span class="kw">ENDMETHOD</span>.`})]}),t.jsxs(I,{id:"ch-8",eyebrow:"Chapter 08 · RAP",title:"Validations",readTime:"12 min read",...s("ch-8"),children:[t.jsxs("p",{children:["Validations check business rules and report errors — they never modify data. They run ",t.jsx("code",{children:"on save"})," and append entries to ",t.jsx("code",{children:"failed"})," and ",t.jsx("code",{children:"reported"}),". The ",t.jsx("code",{children:"failed"})," structure signals that an instance has an error. The ",t.jsx("code",{children:"reported"})," structure carries the user-facing messages with field-level highlighting via ",t.jsx("code",{children:"%element"}),"."]}),t.jsx(w,{lang:"ABAP",title:"Validation — validateDates (FAILED/REPORTED structures)",tags:["Validation"],children:`<span class="kw">METHOD</span> <span class="meth">validateDates</span>.
  <span class="cmt">-- Read current values for all affected instances</span>
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel
      <span class="kw">FIELDS</span> ( BeginDate EndDate )
      <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>)
    <span class="kw">FAILED DATA</span>(<span class="var">failed_read</span>).

  <span class="kw">LOOP AT</span> <span class="var">lt_travel</span> <span class="kw">INTO DATA</span>(<span class="var">ls_travel</span>).
    <span class="kw">DATA</span> <span class="var">lv_invalid</span> <span class="kw">TYPE</span> abap_boolean <span class="kw">VALUE</span> abap_false.

    <span class="kw">IF</span> <span class="var">ls_travel</span>-BeginDate <span class="kw">IS INITIAL</span>.
      <span class="kw">APPEND VALUE</span> #(
        %tky = <span class="var">ls_travel</span>-%tky
        %msg = <span class="kw">new_message_with_text</span>(
          severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
          text = <span class="str">'Begin date is required'</span> )
        %element-BeginDate = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="var">lv_invalid</span> = abap_true.
    <span class="kw">ELSEIF</span> <span class="var">ls_travel</span>-EndDate <span class="kw">IS NOT INITIAL</span> <span class="kw">AND</span>
           <span class="var">ls_travel</span>-BeginDate &gt; <span class="var">ls_travel</span>-EndDate.
      <span class="kw">APPEND VALUE</span> #(
        %tky = <span class="var">ls_travel</span>-%tky
        %msg = <span class="kw">new_message_with_text</span>(
          severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
          text = <span class="str">'Begin date must not exceed end date'</span> )
        %element-BeginDate = <span class="kw">if_abap_behv</span>=&gt;mk-on
        %element-EndDate   = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="var">lv_invalid</span> = abap_true.
    <span class="kw">ENDIF</span>.

    <span class="kw">IF</span> <span class="var">lv_invalid</span> = abap_true.
      <span class="kw">APPEND VALUE</span> #( %tky = <span class="var">ls_travel</span>-%tky ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}),t.jsx(w,{lang:"ABAP",title:"Validation — validateAgency",tags:["Validation"],children:`<span class="kw">METHOD</span> <span class="meth">validateAgency</span>.
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">FIELDS</span> ( AgencyID )
    <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>).

  <span class="kw">LOOP AT</span> <span class="var">lt_travel</span> <span class="kw">INTO DATA</span>(<span class="var">ls_travel</span>).
    <span class="kw">SELECT SINGLE</span> agency_id <span class="kw">FROM</span> zagency
      <span class="kw">WHERE</span> agency_id = @<span class="var">ls_travel</span>-AgencyID
      <span class="kw">INTO</span> @<span class="kw">DATA</span>(<span class="var">lv_agency</span>).

    <span class="kw">IF</span> sy-subrc &lt;&gt; <span class="num">0</span>.
      <span class="kw">APPEND VALUE</span> #(
        %tky = <span class="var">ls_travel</span>-%tky
        %msg = <span class="kw">new_message_with_text</span>(
          severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
          text = <span class="str">'Agency does not exist'</span> )
        %element-AgencyID = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="kw">APPEND VALUE</span> #( %tky = <span class="var">ls_travel</span>-%tky ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}),t.jsx(j,{type:"danger",title:"Never modify data in a validation",children:t.jsxs("p",{children:["Validations must ONLY append to ",t.jsx("code",{children:"failed"})," and ",t.jsx("code",{children:"reported"}),". Any MODIFY ENTITIES call inside a validation method is an architecture violation. It will cause unpredictable behavior because validations may run multiple times, and the framework does not guarantee isolation between validation runs."]})})]}),t.jsxs(I,{id:"ch-9",eyebrow:"Chapter 09 · RAP",title:"Determinations",readTime:"12 min read",...s("ch-9"),children:[t.jsxs("p",{children:["Determinations compute derived data — they run ",t.jsx("code",{children:"on modify"})," (field-triggered or operation-triggered) and use MODIFY ENTITIES IN LOCAL MODE to update fields on the current BO. Unlike validations, they are allowed to write back to the BO because they are part of the transactional buffer phase before save."]}),t.jsx(w,{lang:"ABAP-CDS",title:"BDEF determination declarations (on save)",tags:["BDEF","Determination"],children:`<span class="cmt">-- In the BDEF (on modify = runs during field change)</span>
  <span class="kw">determination</span> setInitialStatus    <span class="kw">on modify</span> { <span class="kw">create</span>; }
  <span class="kw">determination</span> calculateTotalPrice <span class="kw">on modify</span> { <span class="kw">field</span> BookingFee, FlightPrice; }

<span class="cmt">-- On save determination (runs during save sequence)</span>
  <span class="kw">determination</span> setStatusOnSave     <span class="kw">on save</span>   { <span class="kw">create</span>; <span class="kw">update</span>; }`}),t.jsx(w,{lang:"ABAP",title:"Determination — calculateTotalPrice (on save)",tags:["Determination"],children:`<span class="kw">METHOD</span> <span class="meth">calculateTotalPrice</span>.
  <span class="cmt">-- Read bookings for all affected travel instances</span>
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">BY</span> \\_Booking
      <span class="kw">ALL FIELDS</span>
      <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_bookings</span>).

  <span class="cmt">-- Aggregate total per TravelID</span>
  <span class="kw">DATA</span> <span class="var">lt_updates</span> <span class="kw">TYPE TABLE FOR UPDATE</span> <span class="cls">ZI_Travel</span>\\Travel.

  <span class="kw">LOOP AT</span> keys <span class="kw">INTO DATA</span>(<span class="var">ls_key</span>).
    <span class="kw">DATA</span>(<span class="var">lv_total</span>) = <span class="kw">REDUCE</span> curr15_2
      ( <span class="kw">INIT</span> total = <span class="kw">CONV</span> curr15_2( <span class="num">0</span> )
        <span class="kw">FOR</span> booking <span class="kw">IN</span> <span class="var">lt_bookings</span>
          <span class="kw">WHERE</span> ( TravelID = <span class="var">ls_key</span>-TravelID )
        <span class="kw">NEXT</span> total = total + booking-FlightPrice ).

    <span class="kw">APPEND VALUE</span> #(
      %tky            = <span class="var">ls_key</span>-%tky
      TotalPrice      = <span class="var">lv_total</span>
      %control-TotalPrice = <span class="kw">if_abap_behv</span>=&gt;mk-on
    ) <span class="kw">TO</span> <span class="var">lt_updates</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="cmt">-- Modify the BO in local mode (no authorization, no validation re-trigger)</span>
  <span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel
      <span class="kw">UPDATE FIELDS</span> ( TotalPrice )
      <span class="kw">WITH</span> <span class="var">lt_updates</span>
    <span class="kw">REPORTED DATA</span>(<span class="var">reported_modify</span>).

  reported = <span class="kw">CORRESPONDING</span> #( <span class="kw">DEEP</span> reported_modify ).
<span class="kw">ENDMETHOD</span>.`}),t.jsx(j,{type:"info",title:"on modify vs on save",children:t.jsxs("p",{children:[t.jsx("code",{children:"on modify"})," determinations fire in the transactional buffer as soon as the triggering field or operation occurs — they run before save. ",t.jsx("code",{children:"on save"})," determinations run during the save sequence after all ",t.jsx("code",{children:"on modify"})," determinations have completed. Use ",t.jsx("code",{children:"on save"})," for computations that depend on the final state of all fields."]})})]}),t.jsxs(I,{id:"ch-10",eyebrow:"Chapter 10 · RAP",title:"Draft Handling",readTime:"14 min read",...s("ch-10"),children:[t.jsx("p",{children:'Draft allows users to save work-in-progress without committing to the active database. The RAP framework stores draft records in a separate draft table alongside the active table. The Fiori UI shows a "Draft" badge and allows users to resume editing across sessions.'}),t.jsx("p",{children:"To enable draft, add a draft table to the BO (mirroring the active table plus additional administrative fields), declare draft in the BDEF, and add draft action annotations to the projection CDS view for the Fiori UI."}),t.jsx(w,{lang:"ABAP",title:"Draft Table ZTRAVEL_D definition",tags:["Draft Table"],children:`<span class="ann">@EndUserText.label</span>: <span class="str">'Travel Draft Table'</span>
<span class="ann">@AbapCatalog.enhancement.category</span>: <span class="ann">#NOT_EXTENSIBLE</span>
<span class="kw">define table</span> <span class="cls">ztravel_d</span> {
  <span class="cmt">-- Draft admin fields (required by framework)</span>
  <span class="kw">key</span> <span class="var">mandt</span>                             : <span class="typ">mandt</span> <span class="kw">not null</span>;
  <span class="kw">key</span> <span class="var">draftentityoperationcode</span>           : <span class="typ">abap.int1</span> <span class="kw">not null</span>;
  <span class="kw">key</span> <span class="var">draftentityuuid</span>                   : <span class="typ">sysuuid_x16</span> <span class="kw">not null</span>;
      <span class="var">draftentitycreationdatetime</span>         : <span class="typ">timestampl</span>;
      <span class="var">draftentitylastchangeddatetime</span>      : <span class="typ">timestampl</span>;
      <span class="var">draftadministrativedatauuid</span>         : <span class="typ">sysuuid_x16</span>;
      <span class="var">locallastchangedat</span>                  : <span class="typ">utclong</span>;
  <span class="cmt">-- Business fields (mirror of ztravel)</span>
      <span class="var">travel_id</span>     : <span class="typ">ztravelid</span>;
      <span class="var">agency_id</span>     : <span class="typ">zagencyid</span>;
      <span class="var">customer_id</span>   : <span class="typ">zcustomerid</span>;
      <span class="var">begin_date</span>    : <span class="typ">s_date</span>;
      <span class="var">end_date</span>      : <span class="typ">s_date</span>;
      <span class="var">total_price</span>   : <span class="typ">ztotalprice</span>;
      <span class="var">currency_code</span> : <span class="typ">waers</span>;
      <span class="var">status</span>        : <span class="typ">ztravelstatus</span>;
      <span class="var">description</span>   : <span class="typ">zdescription</span>;
}`}),t.jsx(w,{lang:"ABAP-CDS",title:"BDEF draft keywords",tags:["BDEF","Draft"],children:`<span class="kw">managed</span>;
<span class="kw">implementation in class</span> <span class="cls">ZBP_TRAVEL</span> <span class="kw">unique</span>;

<span class="kw">define behavior for</span> <span class="cls">ZI_Travel</span> <span class="kw">alias</span> Travel
<span class="kw">persistent table</span> <span class="var">ztravel</span>
<span class="kw">draft table</span>      <span class="var">ztravel_d</span>   <span class="cmt">-- enable draft for this node</span>
<span class="kw">lock master</span>
<span class="kw">total etag</span> LocalLastChangedAt
<span class="kw">etag master</span> LastChangedAt
{
  <span class="kw">create</span>; <span class="kw">update</span>; <span class="kw">delete</span>;

  <span class="cmt">-- Draft lifecycle actions (auto-implemented by framework)</span>
  <span class="kw">draft action</span> Edit;
  <span class="kw">draft action</span> Activate <span class="kw">optimistick lock</span> LastChangedAt;
  <span class="kw">draft action</span> Discard;
  <span class="kw">draft action</span> Resume;
  <span class="kw">draft determine action</span> Prepare;   <span class="cmt">-- triggers validations without saving</span>

  <span class="kw">association</span> _Booking { <span class="kw">create</span>; <span class="kw">with draft</span>; }  <span class="cmt">-- draft cascades to child</span>
}`}),t.jsx(j,{type:"info",title:"Draft lifecycle",children:t.jsxs("p",{children:["Draft is created when the user opens a record for editing. The ",t.jsx("strong",{children:"Prepare"})," action runs all validations without saving to activate. ",t.jsx("strong",{children:"Activate"})," copies draft to the active table. ",t.jsx("strong",{children:"Discard"})," deletes the draft. Drafts expire after 30 days by default (configurable in SFW5). The draft lock prevents other users from concurrently editing the same record."]})})]}),t.jsxs(I,{id:"ch-11",eyebrow:"Chapter 11 · RAP",title:"Side Effects & Feature Control",readTime:"11 min read",...s("ch-11"),children:[t.jsx("p",{children:'Side effects tell the Fiori UI which fields to refresh after an action or field change. Without side effects, the UI shows stale data until the user refreshes manually. Feature control dynamically enables or disables operations and fields per BO instance — for example, hiding the "Accept" button for already-accepted travels.'}),t.jsx(w,{lang:"ABAP-CDS",title:"@Consumption.sideEffects annotation",tags:["Side Effects"],children:`<span class="cmt">-- On projection CDS view ZC_Travel</span>
<span class="ann">@Consumption.sideEffects</span>: [{
  <span class="ann">sourceProperties</span>: [<span class="str">'BeginDate'</span>, <span class="str">'EndDate'</span>],
  <span class="ann">targetProperties</span>: [<span class="str">'TotalPrice'</span>]
},{
  <span class="ann">sourceProperties</span>: [<span class="str">'AgencyID'</span>],
  <span class="ann">targetEntities</span>: [<span class="str">'_Agency'</span>]
}]
<span class="kw">define view entity</span> <span class="cls">ZC_Travel</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_Travel</span>
{ ... }`}),t.jsx(w,{lang:"ABAP",title:"get_instance_features implementation (if_abap_behv=>fc-o-enabled/disabled)",tags:["Feature Control"],children:`<span class="kw">METHOD</span> <span class="meth">get_instance_features</span>.
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">FIELDS</span> ( OverallStatus )
    <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>).

  result = <span class="kw">VALUE</span> #( <span class="kw">FOR</span> <span class="var">ls_travel</span> <span class="kw">IN</span> <span class="var">lt_travel</span>
    ( %tky                   = <span class="var">ls_travel</span>-%tky
      <span class="cmt">-- Accept: only enabled when status is Open (O)</span>
      %action-acceptTravel   = <span class="kw">COND</span> #(
        <span class="kw">WHEN</span> <span class="var">ls_travel</span>-OverallStatus = <span class="str">'O'</span>
          <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;fc-o-enabled
          <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;fc-o-disabled )
      <span class="cmt">-- Reject: only enabled when not already rejected or accepted</span>
      %action-rejectTravel   = <span class="kw">COND</span> #(
        <span class="kw">WHEN</span> <span class="var">ls_travel</span>-OverallStatus = <span class="str">'O'</span>
          <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;fc-o-enabled
          <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;fc-o-disabled )
      <span class="cmt">-- OverallStatus field: readonly once accepted/rejected</span>
      %field-OverallStatus   = <span class="kw">COND</span> #(
        <span class="kw">WHEN</span> <span class="var">ls_travel</span>-OverallStatus = <span class="str">'O'</span>
          <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;fc-f-unrestricted
          <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;fc-f-read_only ) ) ).
<span class="kw">ENDMETHOD</span>.`})]}),t.jsxs(I,{id:"ch-12",eyebrow:"Chapter 12 · RAP",title:"Numbering & Authorization",readTime:"10 min read",...s("ch-12"),children:[t.jsxs("p",{children:["RAP provides four numbering strategies. ",t.jsx("strong",{children:"Managed UUID"})," is the simplest — the framework auto-generates a UUID key. ",t.jsx("strong",{children:"Managed sequence"})," uses a DB sequence. ",t.jsx("strong",{children:"Early numbering"})," assigns a human-readable key (e.g., from a number range) before the DB write, in the ",t.jsx("code",{children:"earlynumbering_create"})," method. ",t.jsx("strong",{children:"Late numbering"})," assigns the key during the SAVE phase in the ",t.jsx("code",{children:"adjust_numbers"})," method of the saver class."]}),t.jsxs("p",{children:["RAP supports two authorization modes: ",t.jsx("strong",{children:"global authorization"})," (checks whether the current user may perform an operation type at all) and ",t.jsx("strong",{children:"instance authorization"})," (checks per-record). The authorization master is defined on the root BO and propagated to dependent nodes."]}),t.jsx(w,{lang:"ABAP",title:"Early numbering — earlynumbering_create",tags:["Numbering"],children:`<span class="kw">METHOD</span> <span class="meth">earlynumbering_create</span>.
  <span class="kw">DATA</span> <span class="var">lv_travel_id</span> <span class="kw">TYPE</span> ztravelid.

  <span class="kw">LOOP AT</span> entities <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;entity&gt;).
    <span class="cmt">-- Call number range object /SCMTMS/TU</span>
    <span class="kw">CALL FUNCTION</span> <span class="str">'NUMBER_GET_NEXT'</span>
      <span class="kw">EXPORTING</span>
        <span class="var">nr_range_nr</span> = <span class="str">'01'</span>
        <span class="var">object</span>      = <span class="str">'ZTRAVEL'</span>
      <span class="kw">IMPORTING</span>
        <span class="var">number</span>      = <span class="var">lv_travel_id</span>
      <span class="kw">EXCEPTIONS</span>
        <span class="var">interval_not_found</span> = <span class="num">1</span>
        <span class="var">number_range_not_intern</span> = <span class="num">2</span>
        <span class="var">OTHERS</span> = <span class="num">3</span>.

    <span class="kw">IF</span> sy-subrc &lt;&gt; <span class="num">0</span>.
      <span class="kw">APPEND VALUE</span> #(
        %cid = &lt;entity&gt;-%cid
        %msg = <span class="kw">new_message_with_text</span>(
          severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
          text = <span class="str">'Failed to get number for TravelID'</span> )
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="kw">APPEND VALUE</span> #( %cid = &lt;entity&gt;-%cid ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
      <span class="kw">CONTINUE</span>.
    <span class="kw">ENDIF</span>.

    &lt;entity&gt;-%key-TravelID = <span class="var">lv_travel_id</span>.

    <span class="kw">APPEND VALUE</span> #(
      %cid = &lt;entity&gt;-%cid
      %key = &lt;entity&gt;-%key
    ) <span class="kw">TO</span> <span class="var">mapped</span>-travel.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}),t.jsx(w,{lang:"ABAP",title:"Late numbering — adjust_numbers in saver",tags:["Late Numbering"],children:`<span class="kw">CLASS</span> <span class="cls">ZBP_TRAVEL_SAVER</span> <span class="kw">DEFINITION</span> <span class="kw">INHERITING FROM</span> <span class="cls">cl_abap_behavior_saver</span>.
<span class="kw">PROTECTED SECTION</span>.
  <span class="kw">METHODS</span> adjust_numbers <span class="kw">REDEFINITION</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">adjust_numbers</span>.
  <span class="kw">DATA</span> <span class="var">lv_number</span> <span class="kw">TYPE</span> ztravelid.

  <span class="kw">LOOP AT</span> mapped-travel <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;mapped&gt;).
    <span class="kw">CALL FUNCTION</span> <span class="str">'NUMBER_GET_NEXT'</span>
      <span class="kw">EXPORTING</span> <span class="var">nr_range_nr</span> = <span class="str">'01'</span>  <span class="var">object</span> = <span class="str">'ZTRAVEL'</span>
      <span class="kw">IMPORTING</span> <span class="var">number</span>      = <span class="var">lv_number</span>
      <span class="kw">EXCEPTIONS</span> <span class="kw">OTHERS</span> = <span class="num">4</span>.

    <span class="kw">IF</span> sy-subrc = <span class="num">0</span>.
      &lt;mapped&gt;-%key-TravelID = <span class="var">lv_number</span>.
      <span class="cmt">-- Also update the %pid (preliminary ID) -&gt; real key mapping</span>
      mapped-travel = <span class="kw">VALUE</span> #(
        <span class="kw">BASE</span> mapped-travel
        ( %cid = &lt;mapped&gt;-%cid
          %pid = &lt;mapped&gt;-%pid
          %key = &lt;mapped&gt;-%key ) ).
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}),t.jsx(w,{lang:"ABAP",title:"Global authorization check",tags:["Auth"],children:`<span class="kw">METHOD</span> <span class="meth">get_global_authorizations</span>.
  <span class="cmt">-- Check if user is allowed to create travels at all</span>
  <span class="kw">AUTHORITY-CHECK OBJECT</span> <span class="str">'S_TRVL_BKS'</span>
    <span class="kw">ID</span> <span class="str">'TRVL_ACT'</span> <span class="kw">FIELD</span> <span class="str">'CREATE'</span>
    <span class="kw">ID</span> <span class="str">'ACTVT'</span>    <span class="kw">FIELD</span> <span class="str">'01'</span>.

  result-%global-%action-create = <span class="kw">COND</span> #(
    <span class="kw">WHEN</span> sy-subrc = <span class="num">0</span>
      <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;auth-allowed
      <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;auth-unauthorized ).

  <span class="kw">AUTHORITY-CHECK OBJECT</span> <span class="str">'S_TRVL_BKS'</span>
    <span class="kw">ID</span> <span class="str">'TRVL_ACT'</span> <span class="kw">FIELD</span> <span class="str">'DELETE'</span>
    <span class="kw">ID</span> <span class="str">'ACTVT'</span>    <span class="kw">FIELD</span> <span class="str">'06'</span>.

  result-%global-%action-delete = <span class="kw">COND</span> #(
    <span class="kw">WHEN</span> sy-subrc = <span class="num">0</span>
      <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;auth-allowed
      <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;auth-unauthorized ).
<span class="kw">ENDMETHOD</span>.`}),t.jsx(j,{type:"warn",title:"AUTHORITY-CHECK in BTP ABAP Environment",children:t.jsxs("p",{children:["In BTP ABAP Environment (ABAP Cloud), the classic ",t.jsx("code",{children:"AUTHORITY-CHECK"})," statement is not available. Use the ",t.jsx("code",{children:"cl_abap_authority_check"})," class or the released authorization APIs instead. The classic statement is restricted in ABAP Cloud to prevent bypassing the controlled authorization model."]})}),t.jsx(j,{type:"tip",title:"Managed UUID is simplest",children:t.jsxs("p",{children:["For most RAP scenarios, use ",t.jsx("code",{children:"numbering:managed"})," in the BDEF and declare the key as ",t.jsx("code",{children:"uuid"})," type in the CDS view. The framework assigns a UUID automatically. Reserve early/late numbering for cases where a human-readable sequential key from a number range object is a hard business requirement."]})})]})]})}function Hh(){const{getMarkReadProps:s}=yn("odata");return S.useEffect(()=>(document.documentElement.style.setProperty("--module-color","var(--green)"),()=>{document.documentElement.style.removeProperty("--module-color")}),[]),t.jsxs("div",{className:"content-wrap",children:[t.jsx(kn,{module:"OData Services",title:"OData V2 & V4 Services",description:"Master the OData protocol from $metadata to batch requests, V4 query capabilities, and performance optimization techniques for SAP Gateway services.",tags:["OData","V4","Gateway","CRUD"],stats:[{label:"Chapters",value:"10"},{label:"Read time",value:"~3.5h"},{label:"Level",value:"Intermediate"}]}),t.jsxs(I,{id:"ch-1",num:"01",title:"Protocol Fundamentals",readTime:"18 min",tags:["OData"],...s("ch-1"),children:[t.jsxs("p",{children:["OData (Open Data Protocol) is an OASIS standard that applies REST principles to data access. Built on HTTP, OData defines a uniform way to expose and consume structured data: every resource has a URL, HTTP verbs carry semantic meaning, and a machine-readable ",t.jsx("code",{children:"$metadata"})," document describes the complete data model. SAP's application layer (Gateway, RAP) generates OData services that Fiori applications and external systems consume."]}),t.jsxs("p",{children:["The ",t.jsx("strong",{children:"service document"})," sits at the root URL and lists all available EntitySets. The ",t.jsx("strong",{children:"$metadata document"})," at ",t.jsx("code",{children:"/$metadata"})," is an XML EDMX document that describes EntityTypes, their properties and key fields, NavigationProperties, Associations, FunctionImports, and ActionImports."]}),t.jsx("h3",{children:"$metadata Document Structure"}),t.jsx(w,{lang:"XML",title:"$metadata Document Structure",tags:["OData"],children:`<span class="cmt">&lt;!-- GET /sap/opu/odata/sap/ZSALES_SRV/$metadata --&gt;</span>
<span class="kw">&lt;edmx:Edmx</span> <span class="var">Version</span>=<span class="str">"1.0"</span> <span class="var">xmlns:edmx</span>=<span class="str">"http://schemas.microsoft.com/ado/2007/06/edmx"</span>
            <span class="var">xmlns:m</span>=<span class="str">"http://schemas.microsoft.com/ado/2007/08/dataservices/metadata"</span>
            <span class="var">xmlns:sap</span>=<span class="str">"http://www.sap.com/Protocols/SAPData"</span><span class="kw">&gt;</span>
  <span class="kw">&lt;edmx:DataServices</span> <span class="var">m:DataServiceVersion</span>=<span class="str">"2.0"</span><span class="kw">&gt;</span>
    <span class="kw">&lt;Schema</span> <span class="var">Namespace</span>=<span class="str">"ZSALES_SRV"</span>
            <span class="var">xmlns</span>=<span class="str">"http://schemas.microsoft.com/ado/2008/09/edm"</span><span class="kw">&gt;</span>

      <span class="cmt">&lt;!-- Entity Type Definition --&gt;</span>
      <span class="kw">&lt;EntityType</span> <span class="var">Name</span>=<span class="str">"SalesOrderType"</span> <span class="var">sap:content-version</span>=<span class="str">"1"</span><span class="kw">&gt;</span>
        <span class="kw">&lt;Key&gt;</span>
          <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;/Key&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span>   <span class="var">Type</span>=<span class="str">"Edm.String"</span>  <span class="var">Nullable</span>=<span class="str">"false"</span>
                   <span class="var">MaxLength</span>=<span class="str">"10"</span> <span class="var">sap:label</span>=<span class="str">"Sales Order"</span> <span class="var">sap:key-fields</span>=<span class="str">"true"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"CustomerName"</span>  <span class="var">Type</span>=<span class="str">"Edm.String"</span>  <span class="var">MaxLength</span>=<span class="str">"80"</span>
                   <span class="var">sap:label</span>=<span class="str">"Customer"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"NetAmount"</span>     <span class="var">Type</span>=<span class="str">"Edm.Decimal"</span> <span class="var">Precision</span>=<span class="str">"15"</span> <span class="var">Scale</span>=<span class="str">"2"</span>
                   <span class="var">sap:label</span>=<span class="str">"Net Amount"</span> <span class="var">sap:unit</span>=<span class="str">"CurrencyCode"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"CurrencyCode"</span>  <span class="var">Type</span>=<span class="str">"Edm.String"</span>  <span class="var">MaxLength</span>=<span class="str">"5"</span>
                   <span class="var">sap:label</span>=<span class="str">"Currency"</span> <span class="var">sap:semantics</span>=<span class="str">"currency-code"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"OrderDate"</span>     <span class="var">Type</span>=<span class="str">"Edm.DateTime"</span>
                   <span class="var">sap:label</span>=<span class="str">"Order Date"</span> <span class="var">sap:display-format</span>=<span class="str">"Date"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"LifecycleStatus"</span> <span class="var">Type</span>=<span class="str">"Edm.String"</span> <span class="var">MaxLength</span>=<span class="str">"1"</span>
                   <span class="var">sap:label</span>=<span class="str">"Status"</span><span class="kw">/&gt;</span>
        <span class="cmt">&lt;!-- Navigation to Items (1:N) --&gt;</span>
        <span class="kw">&lt;NavigationProperty</span> <span class="var">Name</span>=<span class="str">"SalesOrderItemSet"</span>
          <span class="var">Relationship</span>=<span class="str">"ZSALES_SRV.SalesOrder_to_Items"</span>
          <span class="var">FromRole</span>=<span class="str">"FromRole_SalesOrder_to_Items"</span>
          <span class="var">ToRole</span>=<span class="str">"ToRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
      <span class="kw">&lt;/EntityType&gt;</span>

      <span class="kw">&lt;EntityType</span> <span class="var">Name</span>=<span class="str">"SalesOrderItemType"</span><span class="kw">&gt;</span>
        <span class="kw">&lt;Key&gt;</span>
          <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span><span class="kw">/&gt;</span>
          <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"ItemNumber"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;/Key&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span> <span class="var">Type</span>=<span class="str">"Edm.String"</span> <span class="var">Nullable</span>=<span class="str">"false"</span> <span class="var">MaxLength</span>=<span class="str">"10"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"ItemNumber"</span>   <span class="var">Type</span>=<span class="str">"Edm.String"</span> <span class="var">Nullable</span>=<span class="str">"false"</span> <span class="var">MaxLength</span>=<span class="str">"6"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"Material"</span>    <span class="var">Type</span>=<span class="str">"Edm.String"</span> <span class="var">MaxLength</span>=<span class="str">"40"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"Quantity"</span>    <span class="var">Type</span>=<span class="str">"Edm.Decimal"</span> <span class="var">Precision</span>=<span class="str">"13"</span> <span class="var">Scale</span>=<span class="str">"3"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"NetAmount"</span>   <span class="var">Type</span>=<span class="str">"Edm.Decimal"</span> <span class="var">Precision</span>=<span class="str">"15"</span> <span class="var">Scale</span>=<span class="str">"2"</span><span class="kw">/&gt;</span>
      <span class="kw">&lt;/EntityType&gt;</span>

      <span class="cmt">&lt;!-- Association: 1 SalesOrder : N Items --&gt;</span>
      <span class="kw">&lt;Association</span> <span class="var">Name</span>=<span class="str">"SalesOrder_to_Items"</span><span class="kw">&gt;</span>
        <span class="kw">&lt;End</span> <span class="var">Type</span>=<span class="str">"ZSALES_SRV.SalesOrderType"</span>     <span class="var">Multiplicity</span>=<span class="str">"1"</span>
             <span class="var">Role</span>=<span class="str">"FromRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;End</span> <span class="var">Type</span>=<span class="str">"ZSALES_SRV.SalesOrderItemType"</span>  <span class="var">Multiplicity</span>=<span class="str">"*"</span>
             <span class="var">Role</span>=<span class="str">"ToRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;ReferentialConstraint&gt;</span>
          <span class="kw">&lt;Principal</span> <span class="var">Role</span>=<span class="str">"FromRole_SalesOrder_to_Items"</span><span class="kw">&gt;</span>
            <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span><span class="kw">/&gt;</span>
          <span class="kw">&lt;/Principal&gt;</span>
          <span class="kw">&lt;Dependent</span> <span class="var">Role</span>=<span class="str">"ToRole_SalesOrder_to_Items"</span><span class="kw">&gt;</span>
            <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span><span class="kw">/&gt;</span>
          <span class="kw">&lt;/Dependent&gt;</span>
        <span class="kw">&lt;/ReferentialConstraint&gt;</span>
      <span class="kw">&lt;/Association&gt;</span>

      <span class="cmt">&lt;!-- Entity Container (EntitySets) --&gt;</span>
      <span class="kw">&lt;EntityContainer</span> <span class="var">Name</span>=<span class="str">"ZSALES_SRV_Entities"</span> <span class="var">m:IsDefaultEntityContainer</span>=<span class="str">"true"</span><span class="kw">&gt;</span>
        <span class="kw">&lt;EntitySet</span> <span class="var">Name</span>=<span class="str">"SalesOrderSet"</span>     <span class="var">EntityType</span>=<span class="str">"ZSALES_SRV.SalesOrderType"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;EntitySet</span> <span class="var">Name</span>=<span class="str">"SalesOrderItemSet"</span> <span class="var">EntityType</span>=<span class="str">"ZSALES_SRV.SalesOrderItemType"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;AssociationSet</span> <span class="var">Name</span>=<span class="str">"SalesOrder_to_Items_AssocSet"</span>
                        <span class="var">Association</span>=<span class="str">"ZSALES_SRV.SalesOrder_to_Items"</span><span class="kw">&gt;</span>
          <span class="kw">&lt;End</span> <span class="var">EntitySet</span>=<span class="str">"SalesOrderSet"</span>     <span class="var">Role</span>=<span class="str">"FromRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
          <span class="kw">&lt;End</span> <span class="var">EntitySet</span>=<span class="str">"SalesOrderItemSet"</span> <span class="var">Role</span>=<span class="str">"ToRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;/AssociationSet&gt;</span>
      <span class="kw">&lt;/EntityContainer&gt;</span>
    <span class="kw">&lt;/Schema&gt;</span>
  <span class="kw">&lt;/edmx:DataServices&gt;</span>
<span class="kw">&lt;/edmx:Edmx&gt;</span>`}),t.jsx("h3",{children:"HTTP Verb to OData Operation Mapping"}),t.jsx(Ss,{headers:["HTTP Verb","OData Operation","DPC Method Called","Notes"],rows:[["GET","Read (collection or single)","GET_ENTITYSET / GET_ENTITY","Safe, idempotent. Use $filter, $top, $skip, $expand."],["POST","Create new entity","CREATE_ENTITY","Returns 201 Created with Location header."],["PATCH","Partial update (merge)","UPDATE_ENTITY","Only changed fields sent. Preferred for V2 updates."],["PUT","Full replace","UPDATE_ENTITY","All fields required. Replaces entire entity."],["DELETE","Delete entity","DELETE_ENTITY","Returns 204 No Content on success."]]}),t.jsx("h3",{children:"Service Document"}),t.jsx(w,{lang:"JSON",title:"Service Document ($format=json)",tags:["OData"],children:`<span class="cmt">// GET /sap/opu/odata/sap/ZSALES_SRV/?$format=json</span>
{
  <span class="str">"d"</span>: {
    <span class="str">"EntitySets"</span>: [
      <span class="str">"SalesOrderSet"</span>,
      <span class="str">"SalesOrderItemSet"</span>,
      <span class="str">"BusinessPartnerSet"</span>,
      <span class="str">"ProductSet"</span>
    ]
  }
}`}),t.jsx("h3",{children:"OData V2 vs V4 Feature Comparison"}),t.jsx(Ss,{headers:["Feature","V2","V4"],rows:[["Protocol base","OData 2.0 (MS AtomPub extension)","OData 4.0 / 4.01 OASIS standard"],["Default format","Atom XML (JSON via $format)","JSON (application/json)"],["Delta queries","Not supported","Native — $deltatoken"],["Lambda operators","Not supported","any() / all() on collections"],["Containment nav","Not supported","Full containment navigation"],["$apply aggregation","Not supported","Full aggregation extension"],["Action/Function imports","FunctionImport only","Actions (side effects) + Functions (safe)"],["Type system","EDM 2.0 (EDMX 1.0)","CSDL 4.0 with richer primitives"],["Batch format","Multipart MIME","Multipart MIME + JSON batch"],["Open types","Not supported","OpenType=true allows dynamic props"]]})]}),t.jsxs(I,{id:"ch-2",num:"02",title:"V2 Architecture & Setup",readTime:"20 min",tags:["OData"],...s("ch-2"),children:[t.jsxs("p",{children:["SAP's OData V2 runtime is the ",t.jsx("strong",{children:"/IWBEP/"})," (Internet Web Business Enablement Platform) framework. When a client calls a Gateway URL, the request travels through ICF, reaches the Gateway handler, which dispatches to the service by looking up the ",t.jsx("strong",{children:"Service Registry"})," (/IWFND/MAINT_SERVICE). From there, the framework instantiates the ",t.jsx("strong",{children:"Model Provider Class (MPC)"})," to validate $metadata and the ",t.jsx("strong",{children:"Data Provider Class (DPC)"})," to execute the data operation."]}),t.jsxs("p",{children:["The code generation wizard in transaction ",t.jsx("strong",{children:"SEGW"})," produces two pairs of classes: ",t.jsx("code",{children:"ZCL_ZXXX_MPC"})," / ",t.jsx("code",{children:"ZCL_ZXXX_MPC_EXT"})," (model) and ",t.jsx("code",{children:"ZCL_ZXXX_DPC"})," / ",t.jsx("code",{children:"ZCL_ZXXX_DPC_EXT"})," (data). You always work in the ",t.jsx("code",{children:"_EXT"})," variants — SEGW regenerates the base classes."]}),t.jsx("h3",{children:"MPC Extension Class"}),t.jsx(w,{lang:"ABAP",title:"MPC Extension Class",tags:["OData"],children:`<span class="cmt">"***********************************************
" Class: ZCL_ZMY_SERVICE_MPC_EXT
" Generated by SEGW — override DEFINE here
"***********************************************</span>
<span class="kw">CLASS</span> <span class="cls">zcl_zmy_service_mpc_ext</span> <span class="kw">DEFINITION</span>
  <span class="kw">PUBLIC</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">zcl_zmy_service_mpc</span>
  <span class="kw">FINAL</span>
  <span class="kw">CREATE PUBLIC</span>.

  <span class="kw">PUBLIC SECTION</span>.
    <span class="kw">METHODS</span> <span class="meth">define</span>
      <span class="kw">REDEFINITION</span>.

<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">zcl_zmy_service_mpc_ext</span> <span class="kw">IMPLEMENTATION</span>.

  <span class="kw">METHOD</span> <span class="meth">define</span>.
    <span class="cmt">" First call the base class — builds all auto-generated entities</span>
    <span class="kw">CALL METHOD</span> <span class="kw">super</span>=&gt;<span class="meth">define</span>.

    <span class="cmt">" Add a custom complex type for address</span>
    <span class="kw">DATA</span>: <span class="var">lo_complex_type</span> <span class="kw">TYPE REF TO</span> <span class="typ">/iwbep/if_mgw_odata_complex_type</span>.
    <span class="var">lo_complex_type</span> = <span class="var">model</span>-&gt;<span class="meth">create_complex_type</span>(
                         <span class="var">iv_name</span> = <span class="str">'AddressType'</span> ).
    <span class="var">lo_complex_type</span>-&gt;<span class="meth">create_property</span>(
      <span class="var">iv_property_name</span> = <span class="str">'Street'</span>
      <span class="var">iv_edm_type</span>      = <span class="str">'String'</span>
      <span class="var">iv_max_length</span>    = <span class="str">'60'</span> ).
    <span class="var">lo_complex_type</span>-&gt;<span class="meth">create_property</span>(
      <span class="var">iv_property_name</span> = <span class="str">'City'</span>
      <span class="var">iv_edm_type</span>      = <span class="str">'String'</span>
      <span class="var">iv_max_length</span>    = <span class="str">'40'</span> ).

    <span class="cmt">" Add a function import for order confirmation</span>
    <span class="kw">DATA</span>: <span class="var">lo_func_import</span> <span class="kw">TYPE REF TO</span> <span class="typ">/iwbep/if_mgw_odata_func_import</span>.
    <span class="var">lo_func_import</span> = <span class="var">model</span>-&gt;<span class="meth">create_function_import</span>(
                       <span class="var">iv_name</span>       = <span class="str">'ConfirmSalesOrder'</span>
                       <span class="var">iv_http_method</span> = <span class="str">'POST'</span> ).
    <span class="var">lo_func_import</span>-&gt;<span class="meth">create_parameter</span>(
      <span class="var">iv_parameter_name</span> = <span class="str">'SalesOrderId'</span>
      <span class="var">iv_edm_type</span>       = <span class="str">'String'</span>
      <span class="var">iv_nullable</span>       = <span class="kw">abap_false</span> ).
    <span class="var">lo_func_import</span>-&gt;<span class="meth">set_return_type</span>(
      <span class="var">iv_return_type_name</span> = <span class="str">'SalesOrderType'</span>
      <span class="var">iv_is_collection</span>    = <span class="kw">abap_false</span> ).

  <span class="kw">ENDMETHOD</span>.

<span class="kw">ENDCLASS</span>.`}),t.jsx("h3",{children:"ICF Node Path Structure"}),t.jsx(w,{lang:"HTTP",title:"ICF Node Paths",tags:["OData"],children:`<span class="cmt"># V2 OData service endpoint pattern</span>
<span class="kw">GET</span> /sap/opu/odata/sap/<span class="var">{SERVICE_TECHNICAL_NAME}</span>/

<span class="cmt"># Concrete examples</span>
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet(<span class="str">'0000001234'</span>)
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/$metadata
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/

<span class="cmt"># ICF node hierarchy (transaction SICF)</span>
<span class="cmt"># default_host &gt; sap &gt; opu &gt; odata &gt; sap &gt; {SERVICE_NAME}</span>

<span class="cmt"># Gateway Hub system endpoint (separate from backend)</span>
<span class="kw">GET</span> https://<span class="var">gateway-host</span>.corp.example.com/sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet
   Host: <span class="var">gateway-host</span>.corp.example.com
   Accept: application/json
   sap-client: 100

<span class="cmt"># V4 endpoint pattern (RAP-generated)</span>
<span class="kw">GET</span> /sap/opu/odata4/sap/<span class="var">{SERVICE_BINDING_NAME}</span>/srvd_a2x/sap/<span class="var">{SERVICE_DEF}</span>/0001/
<span class="kw">GET</span> /sap/opu/odata4/sap/zsalesorder_api_o4/srvd_a2x/sap/zsalesorder/0001/SalesOrder`}),t.jsx("h3",{children:"Service Registration Sequence"}),t.jsx("div",{className:"tl-items",children:[["Step 1 — Create Service in SEGW","Open transaction SEGW, create project, define EntityTypes/EntitySets, generate MPC and DPC classes. This produces _BASE and _EXT pairs."],["Step 2 — Implement DPC_EXT methods","In SE80 or ADT, open ZCL_ZXXX_DPC_EXT and redefine the methods needed (SALESORDERSET_GET_ENTITYSET, etc.). Activate the class."],["Step 3 — Publish Service locally (/IWBEP/)",'Back in SEGW, click "Publish Local" or use transaction /IWBEP/REG_SERVICE. Registers the service in the backend service catalog.'],["Step 4 — Activate on Gateway Hub (/IWFND/)","In /IWFND/MAINT_SERVICE, add the service from backend. Assign a System Alias pointing to the backend RFC destination."],["Step 5 — Test with /IWFND/GW_CLIENT","Use transaction /IWFND/GW_CLIENT to issue test HTTP requests directly on the Gateway system. Verify $metadata, GET collection, POST, error handling."]].map(([N,us])=>t.jsxs("div",{className:"tl-item",children:[t.jsx("div",{className:"tl-item-title",children:N}),t.jsx("div",{className:"tl-item-desc",children:us})]},N))}),t.jsxs(j,{type:"info",title:"MPC Extension Pattern",children:["The MPC_EXT approach lets you override only what you need without losing SAP's generated baseline. Never edit MPC_BASE directly — regeneration overwrites your changes. Always implement custom model additions in the DEFINE method of MPC_EXT, calling ",t.jsx("code",{children:"super->define( )"})," first to load the auto-generated entities."]})]}),t.jsxs(I,{id:"ch-3",num:"03",title:"MPC & DPC Deep Dive",readTime:"25 min",tags:["OData"],...s("ch-3"),children:[t.jsxs("p",{children:["The Data Provider Class (DPC) is the heart of your OData service implementation. The framework calls specific methods on DPC_EXT based on the HTTP method and the target EntitySet. The method naming convention is ",t.jsx("strong",{children:"strictly enforced"}),": ",t.jsx("code",{children:"<ENTITYSETNAME>_<OPERATION>"}),". For ",t.jsx("code",{children:"SalesOrderSet"})," and GET collection, the method is ",t.jsx("code",{children:"SALESORDERSET_GET_ENTITYSET"}),"."]}),t.jsxs("p",{children:["The ",t.jsx("code",{children:"io_tech_request_context"})," parameter gives access to the raw request context: HTTP headers (including CSRF token and If-Match), URI parameters, and request body. This is essential when implementing ETags, checking request content, or accessing custom headers."]}),t.jsx("h3",{children:"DPC GET_ENTITYSET Implementation"}),t.jsx(w,{lang:"ABAP",title:"DPC GET_ENTITYSET Implementation",tags:["OData"],children:`<span class="kw">METHOD</span> <span class="meth">salesorderset_get_entityset</span>.
<span class="cmt">"* Method:  SALESORDERSET_GET_ENTITYSET
"* Handles: GET /SalesOrderSet?$filter=...&amp;$top=...&amp;$skip=...&amp;$orderby=...
"* Called by /IWBEP/ framework automatically</span>

  <span class="kw">DATA</span>: <span class="var">lt_sales_orders</span>  <span class="kw">TYPE TABLE OF</span> <span class="typ">zsales_order_s</span>,
        <span class="var">ls_entity</span>        <span class="kw">TYPE</span>          <span class="typ">zsalesordertype</span>,
        <span class="var">lv_top</span>           <span class="kw">TYPE</span>          <span class="typ">i</span>,
        <span class="var">lv_skip</span>          <span class="kw">TYPE</span>          <span class="typ">i</span>.

  <span class="cmt">" --- $top and $skip (paging) ---</span>
  <span class="kw">IF</span> <span class="var">io_tech_request_context</span>-&gt;<span class="meth">has_paging</span>( ) = <span class="kw">abap_true</span>.
    <span class="var">lv_top</span>  = <span class="var">io_tech_request_context</span>-&gt;<span class="meth">get_top</span>( ).
    <span class="var">lv_skip</span> = <span class="var">io_tech_request_context</span>-&gt;<span class="meth">get_skip</span>( ).
  <span class="kw">ENDIF</span>.

  <span class="cmt">" --- Filter processing ---</span>
  <span class="kw">DATA</span>: <span class="var">ls_filter_select_options</span> <span class="kw">LIKE LINE OF</span> <span class="var">it_filter_select_options</span>,
        <span class="var">lv_so_id_low</span>  <span class="kw">TYPE</span> <span class="typ">vbeln</span>,
        <span class="var">lv_so_id_high</span> <span class="kw">TYPE</span> <span class="typ">vbeln</span>.

  <span class="kw">LOOP AT</span> <span class="var">it_filter_select_options</span> <span class="kw">INTO</span> <span class="var">ls_filter_select_options</span>
           <span class="kw">WHERE</span> <span class="var">name</span> = <span class="str">'SALESORDERID'</span>.
    <span class="kw">LOOP AT</span> <span class="var">ls_filter_select_options</span>-<span class="var">select_options</span> <span class="kw">INTO DATA</span>(<span class="var">ls_range</span>).
      <span class="kw">IF</span> <span class="var">ls_range</span>-<span class="var">option</span> = <span class="str">'BT'</span>.
        <span class="var">lv_so_id_low</span>  = <span class="var">ls_range</span>-<span class="var">low</span>.
        <span class="var">lv_so_id_high</span> = <span class="var">ls_range</span>-<span class="var">high</span>.
      <span class="kw">ELSEIF</span> <span class="var">ls_range</span>-<span class="var">option</span> = <span class="str">'EQ'</span>.
        <span class="var">lv_so_id_low</span>  = <span class="var">ls_range</span>-<span class="var">low</span>.
        <span class="var">lv_so_id_high</span> = <span class="var">ls_range</span>-<span class="var">low</span>.
      <span class="kw">ENDIF</span>.
    <span class="kw">ENDLOOP</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">SELECT</span> <span class="var">vbeln</span> <span class="var">kunnr</span> <span class="var">netwr</span> <span class="var">waerk</span> <span class="var">erdat</span>
    <span class="kw">FROM</span> <span class="typ">vbak</span>
    <span class="kw">INTO CORRESPONDING FIELDS OF TABLE</span> <span class="var">lt_sales_orders</span>
    <span class="kw">WHERE</span> <span class="var">vbeln</span> <span class="kw">BETWEEN</span> <span class="var">lv_so_id_low</span> <span class="kw">AND</span> <span class="var">lv_so_id_high</span>
      <span class="kw">AND</span>  <span class="var">auart</span> = <span class="str">'ZOR'</span>
    <span class="kw">ORDER BY</span> <span class="var">erdat</span> <span class="kw">DESCENDING</span>.

  <span class="cmt">" Map to OData entity structure</span>
  <span class="kw">LOOP AT</span> <span class="var">lt_sales_orders</span> <span class="kw">INTO DATA</span>(<span class="var">ls_so</span>).
    <span class="kw">CLEAR</span> <span class="var">ls_entity</span>.
    <span class="var">ls_entity</span>-<span class="var">salesorderid</span> = <span class="var">ls_so</span>-<span class="var">vbeln</span>.
    <span class="var">ls_entity</span>-<span class="var">customername</span> = <span class="var">ls_so</span>-<span class="var">kunnr</span>.
    <span class="var">ls_entity</span>-<span class="var">netamount</span>    = <span class="var">ls_so</span>-<span class="var">netwr</span>.
    <span class="var">ls_entity</span>-<span class="var">currencycode</span> = <span class="var">ls_so</span>-<span class="var">waerk</span>.
    <span class="var">ls_entity</span>-<span class="var">orderdate</span>    = <span class="var">ls_so</span>-<span class="var">erdat</span>.
    <span class="kw">APPEND</span> <span class="var">ls_entity</span> <span class="kw">TO</span> <span class="var">et_entityset</span>.
  <span class="kw">ENDLOOP</span>.

<span class="kw">ENDMETHOD</span>.`}),t.jsx("h3",{children:"DPC CREATE_ENTITY Implementation"}),t.jsx(w,{lang:"ABAP",title:"DPC CREATE_ENTITY Implementation",tags:["OData"],children:`<span class="kw">METHOD</span> <span class="meth">salesorderset_create_entity</span>.
<span class="cmt">"* Method:  SALESORDERSET_CREATE_ENTITY
"* Handles: POST /SalesOrderSet
"* Returns 201 Created + Location header on success</span>

  <span class="kw">DATA</span>: <span class="var">ls_entity</span>     <span class="kw">TYPE</span> <span class="typ">zsalesordertype</span>,
        <span class="var">ls_create_in</span>  <span class="kw">TYPE</span> <span class="typ">zsalesordertype</span>,
        <span class="var">ls_bapi_hdr</span>   <span class="kw">TYPE</span> <span class="typ">bapiorders01</span>,
        <span class="var">lt_return</span>     <span class="kw">TYPE TABLE OF</span> <span class="typ">bapiret2</span>,
        <span class="var">lv_vbeln</span>      <span class="kw">TYPE</span> <span class="typ">vbeln_va</span>.

  <span class="var">io_data_provider</span>-&gt;<span class="meth">read_entry_data</span>(
    <span class="kw">IMPORTING</span> <span class="var">es_data</span> = <span class="var">ls_create_in</span> ).

  <span class="kw">IF</span> <span class="var">ls_create_in</span>-<span class="var">customername</span> <span class="kw">IS INITIAL</span>.
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">textid</span>  = <span class="cls">/iwbep/cx_mgw_busi_exception</span>=&gt;<span class="var">business_error</span>
        <span class="var">message</span> = <span class="str">'Customer name is mandatory'</span>.
  <span class="kw">ENDIF</span>.

  <span class="var">ls_bapi_hdr</span>-<span class="var">doc_type</span>   = <span class="str">'ZOR'</span>.
  <span class="var">ls_bapi_hdr</span>-<span class="var">sales_org</span>  = <span class="str">'1000'</span>.
  <span class="var">ls_bapi_hdr</span>-<span class="var">distr_chan</span> = <span class="str">'10'</span>.
  <span class="var">ls_bapi_hdr</span>-<span class="var">division</span>   = <span class="str">'00'</span>.
  <span class="var">ls_bapi_hdr</span>-<span class="var">currency</span>   = <span class="var">ls_create_in</span>-<span class="var">currencycode</span>.

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_SALESORDER_CREATEFROMDAT2'</span>
    <span class="kw">EXPORTING</span>  <span class="var">order_header_in</span> = <span class="var">ls_bapi_hdr</span>
    <span class="kw">IMPORTING</span>  <span class="var">salesdocument</span>   = <span class="var">lv_vbeln</span>
    <span class="kw">TABLES</span>     <span class="var">return</span>           = <span class="var">lt_return</span>.

  <span class="kw">IF</span> <span class="kw">line_exists</span>( <span class="var">lt_return</span>[ <span class="var">type</span> = <span class="str">'E'</span> ] ) <span class="kw">OR</span>
     <span class="kw">line_exists</span>( <span class="var">lt_return</span>[ <span class="var">type</span> = <span class="str">'A'</span> ] ).
    <span class="kw">CALL METHOD</span> <span class="var">mo_context</span>-&gt;<span class="meth">get_message_container</span>( )
      -&gt;<span class="meth">add_messages_from_bapi</span>(
         <span class="var">it_bapi_messages</span>  = <span class="var">lt_return</span>
         <span class="var">iv_error_category</span> = <span class="str">/iwbep/if_message_container=&gt;gc_category_business</span> ).
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">message_container</span> = <span class="var">mo_context</span>-&gt;<span class="meth">get_message_container</span>( ).
  <span class="kw">ENDIF</span>.

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_TRANSACTION_COMMIT'</span>
    <span class="kw">EXPORTING</span> <span class="var">wait</span> = <span class="kw">abap_true</span>.

  <span class="var">er_entity</span>-<span class="var">salesorderid</span> = <span class="var">lv_vbeln</span>.
  <span class="var">er_entity</span>-<span class="var">customername</span> = <span class="var">ls_create_in</span>-<span class="var">customername</span>.

<span class="kw">ENDMETHOD</span>.`}),t.jsxs(j,{type:"warn",title:"Method Naming Convention",children:["The method naming convention is strictly enforced. ",t.jsx("code",{children:"ZSALESORDERSET_GET_ENTITYSET"})," must match exactly the EntitySet name (case-sensitive). A single character mismatch means the DPC method is never called — the framework returns an empty result silently."]})]}),t.jsxs(I,{id:"ch-4",num:"04",title:"V2 CRUD Implementation",readTime:"22 min",tags:["OData"],...s("ch-4"),children:[t.jsxs("p",{children:["A complete CRUD implementation in OData V2 covers GET_ENTITYSET (collection read), GET_ENTITY (single record read), CREATE_ENTITY, UPDATE_ENTITY, and DELETE_ENTITY. Filters arrive in ",t.jsx("code",{children:"IT_FILTER_SELECT_OPTIONS"})," as a table of ranges. Sort fields arrive in ",t.jsx("code",{children:"IT_ORDER"}),". Expand navigation names arrive in ",t.jsx("code",{children:"IT_EXPAND_SELECT"}),"."]}),t.jsxs("p",{children:["CSRF (Cross-Site Request Forgery) protection is mandatory for all state-changing requests (POST, PATCH, PUT, DELETE). The client first fetches the token via ",t.jsx("code",{children:"GET"})," with header ",t.jsx("code",{children:"x-csrf-token: Fetch"}),". Subsequent mutating requests must include this token."]}),t.jsxs("p",{children:["ETags and the ",t.jsx("code",{children:"If-Match"})," header enable optimistic locking: the server returns an ETag with each GET, and the client must send it back on PATCH/PUT. If the resource was modified between the GET and the update, the server returns 412 Precondition Failed."]}),t.jsx("h3",{children:"Filter Processing in GET_ENTITYSET"}),t.jsx(w,{lang:"ABAP",title:"Filter Processing in GET_ENTITYSET",tags:["OData"],children:`<span class="kw">METHOD</span> <span class="meth">salesorderset_get_entityset</span>.
<span class="cmt">"* Demonstrates full filter, sort, paging, expand handling</span>

  <span class="kw">DATA</span>: <span class="var">lt_vbak</span>     <span class="kw">TYPE TABLE OF</span> <span class="typ">vbak</span>,
        <span class="var">lt_range_id</span> <span class="kw">TYPE</span>  <span class="typ">/iwbep/t_cod_select_options</span>,
        <span class="var">lt_range_dt</span> <span class="kw">TYPE</span>  <span class="typ">/iwbep/t_cod_select_options</span>,
        <span class="var">ls_range</span>    <span class="kw">TYPE</span>  <span class="typ">/iwbep/s_cod_select_option</span>,
        <span class="var">ls_so</span>       <span class="kw">LIKE LINE OF</span> <span class="var">et_entityset</span>.

  <span class="kw">LOOP AT</span> <span class="var">it_filter_select_options</span> <span class="kw">INTO DATA</span>(<span class="var">ls_fso</span>)
       <span class="kw">WHERE</span> <span class="var">name</span> = <span class="str">'SALESORDERID'</span>.
    <span class="var">lt_range_id</span> = <span class="var">ls_fso</span>-<span class="var">select_options</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">LOOP AT</span> <span class="var">it_filter_select_options</span> <span class="kw">INTO</span> <span class="var">ls_fso</span>
       <span class="kw">WHERE</span> <span class="var">name</span> = <span class="str">'ORDERDATE'</span>.
    <span class="var">lt_range_dt</span> = <span class="var">ls_fso</span>-<span class="var">select_options</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">DATA</span>: <span class="var">lr_vbeln</span> <span class="kw">TYPE RANGE OF</span> <span class="typ">vbeln</span>,
        <span class="var">lr_erdat</span> <span class="kw">TYPE RANGE OF</span> <span class="typ">erdat</span>.

  <span class="kw">LOOP AT</span> <span class="var">lt_range_id</span> <span class="kw">INTO</span> <span class="var">ls_range</span>.
    <span class="kw">APPEND VALUE</span> #( <span class="var">sign</span> = <span class="var">ls_range</span>-<span class="var">sign</span> <span class="var">option</span> = <span class="var">ls_range</span>-<span class="var">option</span>
                    <span class="var">low</span>  = <span class="var">ls_range</span>-<span class="var">low</span>  <span class="var">high</span>   = <span class="var">ls_range</span>-<span class="var">high</span> )
      <span class="kw">TO</span> <span class="var">lr_vbeln</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">LOOP AT</span> <span class="var">lt_range_dt</span> <span class="kw">INTO</span> <span class="var">ls_range</span>.
    <span class="kw">APPEND VALUE</span> #( <span class="var">sign</span> = <span class="var">ls_range</span>-<span class="var">sign</span> <span class="var">option</span> = <span class="var">ls_range</span>-<span class="var">option</span>
                    <span class="var">low</span>  = <span class="var">ls_range</span>-<span class="var">low</span>  <span class="var">high</span>   = <span class="var">ls_range</span>-<span class="var">high</span> )
      <span class="kw">TO</span> <span class="var">lr_erdat</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">SELECT</span> <span class="var">vbeln</span> <span class="var">kunnr</span> <span class="var">netwr</span> <span class="var">waerk</span> <span class="var">erdat</span> <span class="var">gbstk</span>
    <span class="kw">FROM</span> <span class="typ">vbak</span>
    <span class="kw">INTO CORRESPONDING FIELDS OF TABLE</span> <span class="var">lt_vbak</span>
    <span class="kw">WHERE</span> <span class="var">vbeln</span> <span class="kw">IN</span> <span class="var">lr_vbeln</span>
      <span class="kw">AND</span>  <span class="var">erdat</span> <span class="kw">IN</span> <span class="var">lr_erdat</span>
      <span class="kw">AND</span>  <span class="var">auart</span> = <span class="str">'ZOR'</span>.

  <span class="cmt">" Handle $orderby (sort)</span>
  <span class="kw">IF</span> <span class="kw">line_exists</span>( <span class="var">it_order</span>[ <span class="num">1</span> ] ).
    <span class="kw">DATA</span>(<span class="var">lv_sort_field</span>) = <span class="var">it_order</span>[ <span class="num">1</span> ]-<span class="var">name</span>.
    <span class="kw">IF</span> <span class="var">lv_sort_field</span> = <span class="str">'NetAmount'</span>.
      <span class="kw">IF</span> <span class="var">it_order</span>[ <span class="num">1</span> ]-<span class="var">order</span> = <span class="str">'desc'</span>.
        <span class="kw">SORT</span> <span class="var">lt_vbak</span> <span class="kw">BY</span> <span class="var">netwr</span> <span class="kw">DESCENDING</span>.
      <span class="kw">ELSE</span>.
        <span class="kw">SORT</span> <span class="var">lt_vbak</span> <span class="kw">BY</span> <span class="var">netwr</span>.
      <span class="kw">ENDIF</span>.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDIF</span>.

  <span class="kw">LOOP AT</span> <span class="var">lt_vbak</span> <span class="kw">INTO DATA</span>(<span class="var">ls_vbak</span>).
    <span class="kw">CLEAR</span> <span class="var">ls_so</span>.
    <span class="var">ls_so</span>-<span class="var">salesorderid</span>   = <span class="var">ls_vbak</span>-<span class="var">vbeln</span>.
    <span class="var">ls_so</span>-<span class="var">customername</span>   = <span class="var">ls_vbak</span>-<span class="var">kunnr</span>.
    <span class="var">ls_so</span>-<span class="var">netamount</span>      = <span class="var">ls_vbak</span>-<span class="var">netwr</span>.
    <span class="var">ls_so</span>-<span class="var">currencycode</span>   = <span class="var">ls_vbak</span>-<span class="var">waerk</span>.
    <span class="var">ls_so</span>-<span class="var">orderdate</span>      = <span class="var">ls_vbak</span>-<span class="var">erdat</span>.
    <span class="var">ls_so</span>-<span class="var">lifecyclestatus</span> = <span class="var">ls_vbak</span>-<span class="var">gbstk</span>.
    <span class="kw">APPEND</span> <span class="var">ls_so</span> <span class="kw">TO</span> <span class="var">et_entityset</span>.
  <span class="kw">ENDLOOP</span>.

<span class="kw">ENDMETHOD</span>.`}),t.jsx("h3",{children:"UPDATE_ENTITY with Optimistic Locking"}),t.jsx(w,{lang:"ABAP",title:"UPDATE_ENTITY with Optimistic Locking",tags:["OData"],children:`<span class="kw">METHOD</span> <span class="meth">salesorderset_update_entity</span>.
<span class="cmt">"* Handles: PATCH /SalesOrderSet('0000001234')
"* Client sends: If-Match: W/"datetime'2024-03-15T08%3A30%3A00'"</span>

  <span class="kw">DATA</span>: <span class="var">ls_entity</span>   <span class="kw">LIKE</span> <span class="var">er_entity</span>,
        <span class="var">lv_etag_in</span>  <span class="kw">TYPE</span> <span class="typ">string</span>,
        <span class="var">lv_etag_cur</span> <span class="kw">TYPE</span> <span class="typ">string</span>,
        <span class="var">ls_vbak</span>     <span class="kw">TYPE</span> <span class="typ">vbak</span>.

  <span class="kw">DATA</span>(<span class="var">lv_so_id</span>) = <span class="var">it_key_tab</span>[ <span class="var">name</span> = <span class="str">'SalesOrderId'</span> ]-<span class="var">value</span>.

  <span class="var">lv_etag_in</span> = <span class="var">io_tech_request_context</span>-&gt;<span class="meth">get_request_header</span>(
                  <span class="var">iv_name</span> = <span class="str">'if-match'</span> ).

  <span class="kw">SELECT SINGLE</span> <span class="var">vbeln</span> <span class="var">aedat</span> <span class="var">aezet</span>
    <span class="kw">FROM</span> <span class="typ">vbak</span>
    <span class="kw">INTO CORRESPONDING FIELDS OF</span> <span class="var">ls_vbak</span>
    <span class="kw">WHERE</span> <span class="var">vbeln</span> = <span class="var">lv_so_id</span>.

  <span class="kw">IF</span> <span class="var">sy-subrc</span> &lt;&gt; <span class="num">0</span>.
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span> <span class="var">message</span> = <span class="str">'Sales order not found'</span>.
  <span class="kw">ENDIF</span>.

  <span class="var">lv_etag_cur</span> = |W/"datetime'{ <span class="var">ls_vbak</span>-<span class="var">aedat</span> }T{ <span class="var">ls_vbak</span>-<span class="var">aezet</span> }'"| .

  <span class="kw">IF</span> <span class="var">lv_etag_in</span> &lt;&gt; <span class="str">'*'</span>
     <span class="kw">AND</span> <span class="var">lv_etag_in</span> &lt;&gt; <span class="var">lv_etag_cur</span>.
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_tech_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">textid</span>  = <span class="cls">/iwbep/cx_mgw_tech_exception</span>=&gt;<span class="var">precondition_failed</span>
        <span class="var">message</span> = <span class="str">'ETag mismatch — record was modified by another user'</span>.
  <span class="kw">ENDIF</span>.

  <span class="var">io_data_provider</span>-&gt;<span class="meth">read_entry_data</span>(
    <span class="kw">IMPORTING</span> <span class="var">es_data</span> = <span class="var">ls_entity</span> ).

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_TRANSACTION_COMMIT'</span>
    <span class="kw">EXPORTING</span> <span class="var">wait</span> = <span class="kw">abap_true</span>.

  <span class="var">er_entity</span> = <span class="var">ls_entity</span>.

<span class="kw">ENDMETHOD</span>.`}),t.jsx(j,{type:"tip",title:"Always Implement GET_ENTITY Too",children:"Always implement GET_ENTITY in addition to GET_ENTITYSET. Many Fiori apps load individual records via direct key access after navigating from a list — if GET_ENTITY is missing, they'll get a 405 Method Not Allowed."})]}),t.jsxs(I,{id:"ch-5",num:"05",title:"V4 Differences & Advantages",readTime:"20 min",tags:["OData","V4"],...s("ch-5"),children:[t.jsxs("p",{children:["OData V4 is the OASIS-standardized successor, officially published in 2014 and now the foundation for all new SAP services. In the SAP BTP/S4HANA context, the RAP framework generates V4 services automatically from annotated CDS views and behavior definitions — you do not write MPC/DPC classes. The service is exposed as a ",t.jsx("strong",{children:"Service Binding"})," of type ",t.jsx("code",{children:"OData V4 - UI"})," or ",t.jsx("code",{children:"OData V4 - Web API"}),"."]}),t.jsxs("p",{children:["Key advantages of V4 over V2 include: native ",t.jsx("strong",{children:"delta queries"})," (",t.jsx("code",{children:"$deltatoken"}),"), ",t.jsx("strong",{children:"lambda operators"})," (",t.jsx("code",{children:"any()"})," and ",t.jsx("code",{children:"all()"}),") for filtering on collection properties, ",t.jsx("strong",{children:"$apply"})," for server-side aggregation, ",t.jsx("strong",{children:"containment navigation"}),", and a richer ",t.jsx("strong",{children:"type system"}),"."]}),t.jsx("h3",{children:"Lambda Operators in $filter"}),t.jsx(w,{lang:"HTTP",title:"Lambda Operators in $filter",tags:["OData","V4"],children:`<span class="cmt"># any() — at least one item satisfies the condition</span>
<span class="kw">GET</span> /SalesOrderSet?$filter=SalesOrderItemSet/any(item:item/Material eq 'PUMP-001')
    &amp;$expand=SalesOrderItemSet($filter=Material eq 'PUMP-001')
    &amp;$select=SalesOrderId,CustomerName,NetAmount

<span class="cmt"># all() — every item satisfies the condition</span>
<span class="kw">GET</span> /SalesOrderSet?$filter=SalesOrderItemSet/all(item:item/NetAmount gt 500)

<span class="cmt"># Nested lambda with multiple conditions</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=LifecycleStatus eq 'N'
    and SalesOrderItemSet/any(i:i/Material eq 'PUMP-001'
                               and i/Quantity gt 10)

<span class="cmt"># Lambda on complex type collection</span>
<span class="kw">GET</span> /BusinessPartnerSet
  ?$filter=Addresses/any(a:a/Country eq 'DE' and a/PostalCode ge '70000')`}),t.jsx("h3",{children:"$apply Aggregation"}),t.jsx(w,{lang:"HTTP",title:"$apply Aggregation",tags:["OData","V4"],children:`<span class="cmt"># Group sales by customer, sum net amount, count orders</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$apply=groupby(
    (CustomerName,CurrencyCode),
    aggregate(
      NetAmount with sum as TotalNet,
      $count as OrderCount
    )
  )

<span class="cmt"># Filter before grouping (more efficient — pushed to DB)</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$apply=filter(LifecycleStatus eq 'C')
    /groupby(
      (CustomerName),
      aggregate(NetAmount with sum as TotalNet)
    )
    /orderby(TotalNet desc)
    /top(10)

<span class="cmt"># Average quantity per material across all orders</span>
<span class="kw">GET</span> /SalesOrderItemSet
  ?$apply=groupby(
    (Material),
    aggregate(Quantity with average as AvgQty,
              NetAmount with max as MaxAmount)
  )`}),t.jsx("h3",{children:"Action Import Invocation"}),t.jsx(w,{lang:"HTTP",title:"Action Import Invocation",tags:["OData","V4"],children:`<span class="cmt"># V4 Action (has side effects — uses POST)
# Bound action: called on a specific entity instance</span>
<span class="kw">POST</span> /SalesOrderSet('0000001234')/com.sap.gateway.srvd_a2x.zsales.v0001.ConfirmOrder
Content-Type: application/json
Accept: application/json

{
  "ConfirmationDate": "2025-06-01"
}

<span class="cmt"># Unbound action import (called at service root)</span>
<span class="kw">POST</span> /SubmitBulkOrders
Content-Type: application/json

{
  "CustomerIds": ["CUST001","CUST002","CUST003"],
  "SalesOrg": "1000",
  "SubmissionDate": "2025-06-01"
}

<span class="cmt"># V4 Function (no side effects — uses GET)
# Functions use parentheses for parameters in URL</span>
<span class="kw">GET</span> /SalesOrderSet('0000001234')/com.sap.gateway.srvd_a2x.zsales.v0001.GetPdfLink()

<span class="cmt"># Unbound function with parameters</span>
<span class="kw">GET</span> /CalculateShippingCost(Weight=25.5,DestinationCountry='US',Carrier='DHL')`}),t.jsx("h3",{children:"OData V2 vs V4 — Key Differences"}),t.jsx(Ss,{headers:["Aspect","V2 Behavior","V4 Behavior"],rows:[["Response envelope",'{ "d": { "results": [...] } }','{ "value": [...] }'],["Count in response","__count in body","@odata.count in body"],["Navigation links","__deferred object","@odata.navigationLink"],["ETags","Custom implementation in DPC","Framework-managed via @odata.etag"],["Dates","/Date(1711454400000)/","ISO 8601: 2024-03-26T08:00:00Z"],["Null handling","Empty strings for null","Proper JSON null"],["Collection of primitives","Not supported","Fully supported"],["Annotations in response","Limited SAP extensions","Rich @Common, @UI vocabulary"],["SAP generation tool","SEGW (transaction)","ADT / Eclipse (RAP behavior)"],["Async operations","Not standard","Prefer via respond-async header"]]})]}),t.jsxs(I,{id:"ch-6",num:"06",title:"V4 Query Capabilities",readTime:"18 min",tags:["OData","V4"],...s("ch-6"),children:[t.jsxs("p",{children:["OData V4 vastly expands querying power compared to V2. The ",t.jsx("strong",{children:"$filter"})," system operator now supports the ",t.jsx("code",{children:"in"})," operator (SQL-style value lists), ",t.jsx("code",{children:"contains()"}),", ",t.jsx("code",{children:"startswith()"}),", ",t.jsx("code",{children:"endswith()"}),", ",t.jsx("code",{children:"matchesPattern()"})," (regex), and lambda operators for navigating into collections. The ",t.jsx("strong",{children:"$expand"})," system query option supports nested inline options."]}),t.jsxs("p",{children:[t.jsx("strong",{children:"$compute"})," introduces computed properties inline without touching the service definition. ",t.jsx("strong",{children:"$search"})," delegates free-text search to the service implementation, which in SAP RAP routes to HANA full-text search or CONTAINS predicates."]}),t.jsx("h3",{children:"Complex $filter Expression"}),t.jsx(w,{lang:"HTTP",title:"Complex $filter Expression",tags:["OData","V4"],children:`<span class="cmt"># 'in' operator (value list) — V4 only</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=LifecycleStatus in ('N','P','X')
    and CurrencyCode in ('USD','EUR','GBP')

<span class="cmt"># String functions</span>
<span class="kw">GET</span> /BusinessPartnerSet
  ?$filter=contains(tolower(CompanyName),'acme')
    or startswith(CustomerName,'Smith')

<span class="cmt"># Date arithmetic</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=OrderDate ge 2025-01-01
    and OrderDate lt now()

<span class="cmt"># Nested not + combined conditions</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=not (LifecycleStatus eq 'C')
    and (NetAmount gt 10000 or Priority eq 'HIGH')
    and SalesOrderItemSet/any(i:i/Material eq 'PUMP-001')

<span class="cmt"># matchesPattern (regex — V4.01)</span>
<span class="kw">GET</span> /ProductSet
  ?$filter=matchesPattern(ProductId,'^PUMP-[0-9]{3}$')`}),t.jsx("h3",{children:"Nested $expand with Inline Options"}),t.jsx(w,{lang:"HTTP",title:"Nested $expand with Inline Options",tags:["OData","V4"],children:`<span class="cmt"># Expand items with their own filter + select + top</span>
<span class="kw">GET</span> /SalesOrderSet('0000001234')
  ?$expand=SalesOrderItemSet(
    $filter=NetAmount gt 100;
    $select=ItemNumber,Material,Quantity,NetAmount;
    $top=20;
    $orderby=NetAmount desc;
    $expand=Product(
      $select=ProductId,ProductName,Category
    )
  )
  &amp;$select=SalesOrderId,CustomerName,NetAmount,CurrencyCode,OrderDate

<span class="cmt"># Multiple expansions in one request</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=LifecycleStatus eq 'N'
  &amp;$expand=SalesOrderItemSet($select=Material,Quantity),
           BusinessPartner($select=CompanyName,Country)
  &amp;$select=SalesOrderId,NetAmount
  &amp;$top=50
  &amp;$count=true

<span class="cmt"># Deep nested expand (3 levels)</span>
<span class="kw">GET</span> /SalesOrderSet('0000001234')
  ?$expand=SalesOrderItemSet(
    $expand=Product(
      $expand=ProductCategory($select=CategoryName)
    )
  )`}),t.jsx("h3",{children:"$apply Transformation Pipeline"}),t.jsx(w,{lang:"HTTP",title:"$apply Transformation Pipeline",tags:["OData","V4"],children:`<span class="cmt"># Full pipeline: filter → group → compute → order → top</span>
<span class="kw">GET</span> /SalesOrderItemSet
  ?$apply=filter(SalesOrder/LifecycleStatus eq 'C'
             and SalesOrder/OrderDate ge 2025-01-01)
    /groupby(
      (SalesOrder/CustomerName, Material),
      aggregate(
        NetAmount  with sum   as TotalRevenue,
        Quantity   with sum   as TotalQty,
        $count             as ItemCount
      )
    )
    /compute(TotalRevenue div TotalQty as AvgUnitPrice)
    /filter(TotalRevenue gt 50000)
    /orderby(TotalRevenue desc)
    /top(20)

<span class="cmt"># Response shape</span>
{
  <span class="str">"@odata.context"</span>: <span class="str">"$metadata#SalesOrderItemSet(CustomerName,Material,...)"</span>,
  <span class="str">"@odata.count"</span>: <span class="num">20</span>,
  <span class="str">"value"</span>: [
    {
      <span class="str">"CustomerName"</span>: <span class="str">"Acme Corp"</span>,
      <span class="str">"Material"</span>:     <span class="str">"PUMP-001"</span>,
      <span class="str">"TotalRevenue"</span>: <span class="num">284500.00</span>,
      <span class="str">"TotalQty"</span>:     <span class="num">142</span>,
      <span class="str">"ItemCount"</span>:    <span class="num">38</span>,
      <span class="str">"AvgUnitPrice"</span>: <span class="num">2003.52</span>
    }
  ]
}`}),t.jsx(j,{type:"tip",title:"$apply Pipeline Order Matters",children:"The $apply transformation pipeline executes left to right. Put $filter first to reduce the data set before grouping — this pushes the filter to HANA before aggregation, which can dramatically reduce memory and CPU usage for large entity sets."})]}),t.jsxs(I,{id:"ch-7",num:"07",title:"Batch Requests & Change Sets",readTime:"16 min",tags:["OData"],...s("ch-7"),children:[t.jsxs("p",{children:["The ",t.jsx("strong",{children:"$batch"})," endpoint lets you combine multiple OData requests into a single HTTP call, reducing round trips and enabling transactional grouping. In V2, the batch body uses multipart MIME format. In V4, both multipart MIME and a new JSON batch format are supported."]}),t.jsxs("p",{children:["Within a batch, ",t.jsx("strong",{children:"change sets"})," group mutating requests that must all succeed or all fail — they behave like a single database transaction. If any request in a change set fails, all requests in that change set are rolled back."]}),t.jsxs("p",{children:[t.jsx("strong",{children:"Content-ID referencing"})," lets a later request in the same batch reference the resource created by an earlier request using ",t.jsx("code",{children:"$<ContentID>"})," in the URL — eliminating the need to know the new entity's key before the batch executes."]}),t.jsx("h3",{children:"V2 Multipart Batch Request"}),t.jsx(w,{lang:"HTTP",title:"V2 Multipart Batch Request",tags:["OData"],children:`<span class="kw">POST</span> /sap/opu/odata/sap/ZSALES_SRV/$batch
Content-Type: multipart/mixed; boundary=batch_36522ad7-fc75-4b56-8c71-56071383e77c
Accept: multipart/mixed

--batch_36522ad7-fc75-4b56-8c71-56071383e77c
Content-Type: multipart/mixed; boundary=changeset_77162ffa-a983-4b5c-bd36-73e5d2de5c12

--changeset_77162ffa-a983-4b5c-bd36-73e5d2de5c12
Content-Type: application/http
Content-Transfer-Encoding: binary
Content-ID: 1

POST SalesOrderSet HTTP/1.1
Accept: application/json
Content-Type: application/json

{
  "CustomerName": "Acme Corp",
  "NetAmount": "15000.00",
  "CurrencyCode": "EUR"
}

--changeset_77162ffa-a983-4b5c-bd36-73e5d2de5c12
Content-Type: application/http
Content-Transfer-Encoding: binary
Content-ID: 2

PATCH SalesOrderSet('0000001111') HTTP/1.1
Accept: application/json
Content-Type: application/json
If-Match: W/"datetime'2024-01-15T12%3A00%3A00'"

{
  "LifecycleStatus": "P"
}

--changeset_77162ffa-a983-4b5c-bd36-73e5d2de5c12--

--batch_36522ad7-fc75-4b56-8c71-56071383e77c
Content-Type: application/http
Content-Transfer-Encoding: binary

GET SalesOrderSet?$top=5&amp;$orderby=OrderDate desc HTTP/1.1
Accept: application/json

--batch_36522ad7-fc75-4b56-8c71-56071383e77c--`}),t.jsx("h3",{children:"V4 JSON Batch Request"}),t.jsx(w,{lang:"JSON",title:"V4 JSON Batch Request",tags:["OData","V4"],children:`<span class="cmt">// POST /sap/opu/odata4/sap/zsales_api_o4/srvd_a2x/sap/zsales/0001/$batch
// Content-Type: application/json
// OData-MaxVersion: 4.01</span>

{
  <span class="str">"requests"</span>: [
    {
      <span class="str">"id"</span>:      <span class="str">"r1"</span>,
      <span class="str">"method"</span>: <span class="str">"POST"</span>,
      <span class="str">"url"</span>:    <span class="str">"SalesOrder"</span>,
      <span class="str">"headers"</span>: { <span class="str">"content-type"</span>: <span class="str">"application/json"</span> },
      <span class="str">"body"</span>: {
        <span class="str">"SalesOrderType"</span>:      <span class="str">"ZOR"</span>,
        <span class="str">"SalesOrganization"</span>:   <span class="str">"1000"</span>,
        <span class="str">"DistributionChannel"</span>:  <span class="str">"10"</span>,
        <span class="str">"OrganizationDivision"</span>: <span class="str">"00"</span>
      },
      <span class="str">"atomicityGroup"</span>: <span class="str">"txn1"</span>
    },
    {
      <span class="str">"id"</span>:      <span class="str">"r2"</span>,
      <span class="str">"method"</span>: <span class="str">"PATCH"</span>,
      <span class="str">"url"</span>:    <span class="str">"SalesOrder('0000001111')"</span>,
      <span class="str">"headers"</span>: {
        <span class="str">"content-type"</span>: <span class="str">"application/json"</span>,
        <span class="str">"if-match"</span>: <span class="str">"W/"2025-03-01T08:00:00Z""</span>
      },
      <span class="str">"body"</span>: { <span class="str">"OverallSDProcessStatus"</span>: <span class="str">"P"</span> },
      <span class="str">"atomicityGroup"</span>: <span class="str">"txn1"</span>
    },
    {
      <span class="str">"id"</span>:      <span class="str">"r3"</span>,
      <span class="str">"method"</span>: <span class="str">"GET"</span>,
      <span class="str">"url"</span>:    <span class="str">"SalesOrder?$top=5&amp;$select=SalesOrder,NetAmount&amp;$orderby=CreationDate desc"</span>
    }
  ]
}`}),t.jsx("h3",{children:"V4 Content-ID Reference"}),t.jsx(w,{lang:"JSON",title:"V4 Content-ID Reference",tags:["OData","V4"],children:`<span class="cmt">// Create a SalesOrder and immediately add an item using $r1 reference.
// The item request does not need to know the new order's key in advance.</span>
{
  <span class="str">"requests"</span>: [
    {
      <span class="str">"id"</span>:      <span class="str">"r1"</span>,
      <span class="str">"method"</span>: <span class="str">"POST"</span>,
      <span class="str">"url"</span>:    <span class="str">"SalesOrder"</span>,
      <span class="str">"headers"</span>: { <span class="str">"content-type"</span>: <span class="str">"application/json"</span> },
      <span class="str">"body"</span>: {
        <span class="str">"SalesOrderType"</span>:    <span class="str">"ZOR"</span>,
        <span class="str">"SalesOrganization"</span>: <span class="str">"1000"</span>,
        <span class="str">"SoldToParty"</span>:       <span class="str">"CUST001"</span>
      },
      <span class="str">"atomicityGroup"</span>: <span class="str">"txn1"</span>
    },
    {
      <span class="str">"id"</span>:      <span class="str">"r2"</span>,
      <span class="str">"method"</span>: <span class="str">"POST"</span>,
      <span class="str">"url"</span>:    <span class="str">"$r1/SalesOrderItem"</span>,
      <span class="str">"headers"</span>: { <span class="str">"content-type"</span>: <span class="str">"application/json"</span> },
      <span class="str">"body"</span>: {
        <span class="str">"SalesOrderItem"</span>:       <span class="str">"000010"</span>,
        <span class="str">"Material"</span>:             <span class="str">"PUMP-001"</span>,
        <span class="str">"RequestedQuantity"</span>:    <span class="num">5</span>,
        <span class="str">"RequestedQuantityUnit"</span>: <span class="str">"EA"</span>
      },
      <span class="str">"atomicityGroup"</span>: <span class="str">"txn1"</span>
    }
  ]
}`}),t.jsx(j,{type:"warn",title:"Changeset Atomicity Scope",children:"A single failed request inside a $batch changeset rolls back ALL requests in that changeset, but NOT requests in other changesets or outside of changesets. Structure your changesets to match your transactional boundaries — don't bundle unrelated mutations into the same changeset."})]}),t.jsxs(I,{id:"ch-8",num:"08",title:"Error Handling & Response Codes",readTime:"15 min",tags:["OData"],...s("ch-8"),children:[t.jsxs("p",{children:["OData defines a standard error response structure so clients can reliably parse errors from any service. In V2, errors arrive as ",t.jsx("code",{children:'{ "error": { "code": "...", "message": { "lang": "en", "value": "..." } } }'}),". In V4, the structure is flatter with a ",t.jsx("code",{children:"details"})," array for multiple messages."]}),t.jsxs("p",{children:["In DPC, you raise business exceptions using ",t.jsx("code",{children:"/IWBEP/CX_MGW_BUSI_EXCEPTION"})," (business logic errors, 4xx) and technical exceptions using ",t.jsx("code",{children:"/IWBEP/CX_MGW_TECH_EXCEPTION"})," (framework/system errors, 5xx). Use the message container API to attach multiple messages before raising."]}),t.jsx("h3",{children:"V2 Error Response Structure"}),t.jsx(w,{lang:"JSON",title:"V2 Error Response Structure",tags:["OData"],children:`<span class="cmt">// HTTP 400 Bad Request
// Content-Type: application/json;charset=utf-8</span>
{
  <span class="str">"error"</span>: {
    <span class="str">"code"</span>: <span class="str">"SY/530"</span>,
    <span class="str">"message"</span>: {
      <span class="str">"lang"</span>:  <span class="str">"en"</span>,
      <span class="str">"value"</span>: <span class="str">"Sales order 0000001234 cannot be changed: status is Completed"</span>
    },
    <span class="str">"innererror"</span>: {
      <span class="str">"application"</span>: {
        <span class="str">"component_id"</span>:    <span class="str">"SD-SLS"</span>,
        <span class="str">"service_id"</span>:     <span class="str">"ZSALES_SRV"</span>,
        <span class="str">"service_version"</span>: <span class="str">"0001"</span>
      },
      <span class="str">"transactionid"</span>: <span class="str">"C4A3B8FD0E1C2D9A"</span>,
      <span class="str">"timestamp"</span>:     <span class="str">"20250601103042.1234567"</span>,
      <span class="str">"errordetails"</span>: [
        {
          <span class="str">"code"</span>:       <span class="str">"V1/601"</span>,
          <span class="str">"message"</span>:   <span class="str">"Sales order 0000001234: Overall status is Completed"</span>,
          <span class="str">"propertyref"</span>: <span class="str">"LifecycleStatus"</span>,
          <span class="str">"severity"</span>:   <span class="str">"error"</span>
        }
      ]
    }
  }
}`}),t.jsx("h3",{children:"V4 Error Response Structure"}),t.jsx(w,{lang:"JSON",title:"V4 Error Response Structure",tags:["OData","V4"],children:`<span class="cmt">// HTTP 422 Unprocessable Entity (V4 business error)
// Content-Type: application/json;odata.metadata=minimal</span>
{
  <span class="str">"error"</span>: {
    <span class="str">"code"</span>:    <span class="str">"ZSALES/001"</span>,
    <span class="str">"message"</span>: <span class="str">"Sales order cannot be confirmed: open delivery still pending"</span>,
    <span class="str">"target"</span>:  <span class="str">"OverallSDProcessStatus"</span>,
    <span class="str">"details"</span>: [
      {
        <span class="str">"code"</span>:    <span class="str">"ZSALES/002"</span>,
        <span class="str">"message"</span>: <span class="str">"Delivery 0080001234 has not been goods-issued"</span>,
        <span class="str">"target"</span>:  <span class="str">"SalesOrderItem/DeliveryStatus"</span>
      },
      {
        <span class="str">"code"</span>:    <span class="str">"ZSALES/003"</span>,
        <span class="str">"message"</span>: <span class="str">"Billing block is set on item 000010"</span>,
        <span class="str">"target"</span>:  <span class="str">"SalesOrderItem(SalesOrderItem='000010')/BillingBlockReason"</span>
      }
    ],
    <span class="str">"@SAP.Common.ExceptionCategory"</span>: <span class="str">"BusinessError"</span>,
    <span class="str">"@SAP.Common.TransactionId"</span>:     <span class="str">"A1B2C3D4E5F60718"</span>,
    <span class="str">"@SAP.Common.NumericSeverity"</span>:   <span class="num">4</span>
  }
}`}),t.jsx("h3",{children:"Raising Business Exceptions in DPC"}),t.jsx(w,{lang:"ABAP",title:"Raising Business Exceptions in DPC",tags:["OData"],children:`<span class="kw">METHOD</span> <span class="meth">salesorderset_update_entity</span>.

  <span class="kw">DATA</span>: <span class="var">lo_msg_cont</span>  <span class="kw">TYPE REF TO</span> <span class="typ">/iwbep/if_message_container</span>,
        <span class="var">ls_entity</span>   <span class="kw">LIKE</span> <span class="var">er_entity</span>,
        <span class="var">lt_return</span>   <span class="kw">TYPE TABLE OF</span> <span class="typ">bapiret2</span>.

  <span class="var">lo_msg_cont</span> = <span class="var">mo_context</span>-&gt;<span class="meth">get_message_container</span>( ).

  <span class="var">io_data_provider</span>-&gt;<span class="meth">read_entry_data</span>(
    <span class="kw">IMPORTING</span> <span class="var">es_data</span> = <span class="var">ls_entity</span> ).

  <span class="kw">IF</span> <span class="var">ls_entity</span>-<span class="var">lifecyclestatus</span> = <span class="str">'C'</span>.
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">textid</span>          = <span class="cls">/iwbep/cx_mgw_busi_exception</span>=&gt;<span class="var">business_error</span>
        <span class="var">message</span>         = <span class="str">'Cannot update a completed sales order'</span>
        <span class="var">http_status_code</span> = <span class="cls">/iwbep/cx_mgw_busi_exception</span>=&gt;<span class="var">gcs_http_status_codes-bad_request</span>.
  <span class="kw">ENDIF</span>.

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_SALESORDER_CHANGE'</span>
    <span class="kw">EXPORTING</span>  <span class="var">salesdocument</span> = <span class="var">ls_entity</span>-<span class="var">salesorderid</span>
    <span class="kw">TABLES</span>     <span class="var">return</span>         = <span class="var">lt_return</span>.

  <span class="kw">IF</span> <span class="kw">line_exists</span>( <span class="var">lt_return</span>[ <span class="var">type</span> = <span class="str">'E'</span> ] ) <span class="kw">OR</span>
     <span class="kw">line_exists</span>( <span class="var">lt_return</span>[ <span class="var">type</span> = <span class="str">'A'</span> ] ).
    <span class="var">lo_msg_cont</span>-&gt;<span class="meth">add_messages_from_bapi</span>(
      <span class="var">it_bapi_messages</span>  = <span class="var">lt_return</span>
      <span class="var">iv_error_category</span> = <span class="cls">/iwbep/if_message_container</span>=&gt;<span class="var">gc_category_business</span> ).
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">message_container</span> = <span class="var">lo_msg_cont</span>.
  <span class="kw">ENDIF</span>.

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_TRANSACTION_COMMIT'</span> <span class="kw">EXPORTING</span> <span class="var">wait</span> = <span class="kw">abap_true</span>.
  <span class="var">er_entity</span> = <span class="var">ls_entity</span>.

<span class="kw">ENDMETHOD</span>.`}),t.jsx("h3",{children:"HTTP Status Code Reference"}),t.jsx(Ss,{headers:["Status","Meaning","SAP Usage"],rows:[["200 OK","Success with body","GET (entity/collection), PATCH with return, FunctionImport"],["201 Created","Resource created","POST (CREATE_ENTITY). Location header contains new entity URL."],["204 No Content","Success without body","DELETE, PATCH/PUT when no return body needed"],["400 Bad Request","Malformed request","Invalid query syntax, missing mandatory parameter, business validation"],["401 Unauthorized","Authentication required","Missing or invalid credentials. SAP returns WWW-Authenticate header."],["403 Forbidden","Authenticated but no access","Missing CSRF token, missing authorization object, locked object"],["404 Not Found","Entity does not exist","GET/PATCH/DELETE on non-existent key"],["409 Conflict","State conflict","SAP lock (enqueue) conflict, duplicate key on POST"],["412 Precondition Failed","ETag mismatch","If-Match header does not match current ETag on PATCH/PUT/DELETE"],["422 Unprocessable Entity","Business error","V4 preferred code for business validation failures"],["500 Internal Server Error","Unexpected server fault","Uncaught ABAP exception, technical framework error. Check /IWFND/ERROR_LOG."]]})]}),t.jsxs(I,{id:"ch-9",num:"09",title:"Service Maintenance (IWFND)",readTime:"14 min",tags:["OData"],...s("ch-9"),children:[t.jsxs("p",{children:["The ",t.jsx("strong",{children:"/IWFND/"})," namespace provides the Gateway administration toolset. On the Gateway Hub system, these transactions let you activate services, configure system aliases, read error logs, test calls, and manage metadata caching. Understanding these tools is essential for any SAP OData development or support role."]}),t.jsx(tp,{items:[{title:"Service Activation Steps",body:t.jsx("div",{className:"tl-items",children:[["1. Open /IWFND/MAINT_SERVICE","Transaction on the Gateway Hub system. For S/4HANA embedded gateway, this may run on the same system as the backend."],['2. Click "Add Service"',"Enter the backend System Alias and service technical name. The tool connects to the backend via RFC and retrieves the service metadata."],["3. Assign System Alias","Select or create a System Alias that points to the backend RFC destination where the DPC class resides."],["4. Activate ICF Node","The ICF node under /sap/opu/odata/sap/ must be active. Check in SICF — right-click the node and activate if inactive."],["5. Verify via $metadata call","Test the activated service by calling /$metadata in a browser or /IWFND/GW_CLIENT. A valid EDMX response confirms everything is wired up."]].map(([N,us])=>t.jsxs("div",{className:"tl-item",children:[t.jsx("div",{className:"tl-item-title",children:N}),t.jsx("div",{className:"tl-item-desc",children:us})]},N))})},{title:"System Alias Configuration",body:t.jsxs(t.Fragment,{children:[t.jsxs("p",{children:["A ",t.jsx("strong",{children:"System Alias"})," maps a logical name (e.g., ",t.jsx("code",{children:"SAPES6"}),") to a Gateway destination. Each OData service on the Gateway Hub references one System Alias. To configure:"]}),t.jsxs("ol",{style:{paddingLeft:"1.5rem",color:"var(--text-2)",fontSize:"var(--text-sm)",lineHeight:"2"},children:[t.jsxs("li",{children:["Open ",t.jsx("strong",{children:"/IWFND/MAINT_SERVICE"})," → Configuration → Connection Settings"]}),t.jsx("li",{children:"Create a new alias: enter RFC destination pointing to the ABAP backend"}),t.jsx("li",{children:'Set type to "Backend" for embedded or "RFC" for Hub deployment'}),t.jsx("li",{children:"Test the connection using the built-in ping function"}),t.jsx("li",{children:"Assign the alias to all services that should run on that backend system"})]}),t.jsxs("p",{children:["In ",t.jsx("strong",{children:"S/4HANA Cloud"}),", system aliases are pre-configured and managed through SAP BTP communication arrangements."]})]})},{title:"Error Log Reading Guide",body:t.jsxs(t.Fragment,{children:[t.jsxs("p",{children:["Transaction ",t.jsx("strong",{children:"/IWFND/ERROR_LOG"})," captures all OData errors at the Gateway layer. Each entry includes the full request URL, HTTP status, transaction ID, and the full ABAP call stack."]}),t.jsx("p",{children:t.jsx("strong",{children:"Key columns to check:"})}),t.jsxs("ul",{style:{paddingLeft:"1.5rem",color:"var(--text-2)",fontSize:"var(--text-sm)",lineHeight:"2"},children:[t.jsxs("li",{children:[t.jsx("strong",{children:"Service"})," — identifies which OData service triggered the error"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Error Category"})," — Technical (500), Business (4xx), Authorization (401/403)"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Transaction ID"})," — match with the client-side error response ",t.jsx("code",{children:"transactionid"})]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Time Stamp"})," — UTC. Correlate with frontend browser network tab timing."]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Request Path"})," — full URL with query options; helps reproduce the issue"]})]})]})},{title:"GW_CLIENT Usage Tips",body:t.jsxs(t.Fragment,{children:[t.jsxs("p",{children:["Transaction ",t.jsx("strong",{children:"/IWFND/GW_CLIENT"})," is an HTTP client built into the Gateway system. It lets you issue any OData request without leaving the SAP GUI. Essential for testing during development."]}),t.jsxs("ul",{style:{paddingLeft:"1.5rem",color:"var(--text-2)",fontSize:"var(--text-sm)",lineHeight:"2"},children:[t.jsxs("li",{children:["Always test ",t.jsx("code",{children:"/$metadata"})," first — a valid EDMX response confirms the service is registered"]}),t.jsxs("li",{children:["For POST/PATCH/PUT, first call ",t.jsx("code",{children:"GET /"})," with ",t.jsx("code",{children:"x-csrf-token: Fetch"})," header, then copy the token"]}),t.jsx("li",{children:'Use "Add URI Option" buttons to construct $filter / $expand / $select without typos'}),t.jsx("li",{children:'Check the "HTTP Response" and "HTTP Log" tabs'}),t.jsx("li",{children:'Use "Execute + Trace" to get a performance trace with timing breakdown per layer'})]})]})},{title:"OAuth2 Configuration Overview",body:t.jsxs(t.Fragment,{children:[t.jsxs("p",{children:["SAP Gateway supports OAuth 2.0 for securing OData services. The configuration uses transaction ",t.jsx("strong",{children:"/IWFND/OAUTH_ADMIN"}),". The typical flow is the OAuth 2.0 Authorization Code Grant for browser-based Fiori apps."]}),t.jsxs("ol",{style:{paddingLeft:"1.5rem",color:"var(--text-2)",fontSize:"var(--text-sm)",lineHeight:"2"},children:[t.jsxs("li",{children:["Create an OAuth 2.0 Client in ",t.jsx("strong",{children:"SOAUTH2"})," — assign scope(s) matching your OData service technical names"]}),t.jsxs("li",{children:["Activate the OAuth handler in SICF under ",t.jsx("code",{children:"/sap/bc/sec/oauth2/"})]}),t.jsxs("li",{children:["In ",t.jsx("strong",{children:"/IWFND/OAUTH_ADMIN"}),", create a scope entry for each service"]}),t.jsx("li",{children:"Assign the scope to your OAuth client in SOAUTH2"}),t.jsx("li",{children:"Configure the Fiori app to use the OAuth token endpoint"})]}),t.jsxs("p",{children:["For ",t.jsx("strong",{children:"SAP BTP"})," scenarios, OAuth is managed through Communication Arrangements and the SAP Authorization and Trust Management service (xsuaa)."]})]})}]}),t.jsx("h3",{children:"ICF Node Path Patterns"}),t.jsx(w,{lang:"HTTP",title:"ICF Node Path Patterns",tags:["OData"],children:`<span class="cmt"># V2 OData services — /IWBEP/ framework</span>
/sap/opu/odata/sap/{SERVICE_TECHNICAL_NAME}/

<span class="cmt"># Examples</span>
/sap/opu/odata/sap/ZSALES_SRV/
/sap/opu/odata/sap/API_SALES_ORDER_SRV/     <span class="cmt"># SAP standard</span>
/sap/opu/odata/sap/ZGWSAMPLE_BASIC/

<span class="cmt"># V4 OData services — RAP / /IWOVG/ framework</span>
/sap/opu/odata4/sap/{BINDING_NAME}/srvd_a2x/sap/{SERVICE_DEF}/0001/

<span class="cmt"># Examples</span>
/sap/opu/odata4/sap/zsalesorder_api_o4/srvd_a2x/sap/zsalesorder/0001/
/sap/opu/odata4/sap/api_sales_order_srv_0/srvd_a2x/sap/sd_salesorder/0001/

<span class="cmt"># OAuth2 endpoints (SICF)</span>
/sap/bc/sec/oauth2/token     <span class="cmt"># token endpoint</span>
/sap/bc/sec/oauth2/authorize <span class="cmt"># authorization endpoint</span>

<span class="cmt"># Gateway ping (health check)</span>
/sap/public/ping`}),t.jsx("h3",{children:"Metadata Cache Invalidation"}),t.jsx(w,{lang:"ABAP",title:"Metadata Cache Invalidation",tags:["OData"],children:`<span class="cmt">"* V2: Invalidate metadata cache for a specific service</span>

<span class="kw">DATA</span>: <span class="var">lo_cache_manager</span>  <span class="kw">TYPE REF TO</span> <span class="typ">/iwfnd/if_mgw_cache_manager</span>,
      <span class="var">lv_service_id</span>      <span class="kw">TYPE</span>          <span class="typ">/iwfnd/med_serv_regst_id</span>,
      <span class="var">lv_service_version</span> <span class="kw">TYPE</span>          <span class="typ">/iwfnd/med_serv_version</span>.

<span class="var">lv_service_id</span>      = <span class="str">'ZSALES_SRV'</span>.
<span class="var">lv_service_version</span> = <span class="str">'0001'</span>.

<span class="kw">TRY</span>.
  <span class="kw">CALL METHOD</span> <span class="cls">/iwfnd/cl_mgw_cache_manager</span>=&gt;<span class="meth">get_instance</span>
    <span class="kw">RECEIVING</span> <span class="var">ro_instance</span> = <span class="var">lo_cache_manager</span>.

  <span class="var">lo_cache_manager</span>-&gt;<span class="meth">invalidate_metadata_cache</span>(
    <span class="kw">EXPORTING</span>
      <span class="var">iv_service_id</span>      = <span class="var">lv_service_id</span>
      <span class="var">iv_service_version</span> = <span class="var">lv_service_version</span> ).

  <span class="kw">WRITE</span>: / <span class="str">'Metadata cache invalidated for'</span>, <span class="var">lv_service_id</span>.

<span class="kw">CATCH</span> <span class="cls">/iwfnd/cx_mgw_cache_exception</span> <span class="kw">INTO DATA</span>(<span class="var">lx_cache</span>).
  <span class="kw">WRITE</span>: / <span class="str">'Cache invalidation failed:'</span>, <span class="var">lx_cache</span>-&gt;<span class="meth">get_text</span>( ).
<span class="kw">ENDTRY</span>.`})]}),t.jsxs(I,{id:"ch-10",num:"10",title:"Performance & Caching",readTime:"16 min",tags:["OData","V4"],...s("ch-10"),children:[t.jsxs("p",{children:["OData performance optimization operates at multiple layers: the ",t.jsx("strong",{children:"query layer"})," (what you ask for), the ",t.jsx("strong",{children:"transport layer"})," (how much you transfer), and the ",t.jsx("strong",{children:"caching layer"})," (whether you need to fetch at all). Poor query design — unbounded GETs, over-expanded navigations, fetching all properties when only two are needed — is the most common cause of slow Fiori apps."]}),t.jsxs("p",{children:[t.jsx("strong",{children:"Server-side paging"})," is critical for large entity sets. V2 supports ",t.jsx("code",{children:"$skiptoken"})," in the response's ",t.jsx("code",{children:"__next"})," link; the server encodes the last-seen key position so subsequent pages use a keyset (cursor) approach instead of DB-level OFFSET."]}),t.jsxs("p",{children:[t.jsx("strong",{children:"ETags"})," and ",t.jsx("code",{children:"If-None-Match"})," enable conditional GET — the client sends the cached ETag, and the server returns 304 Not Modified (no body transfer) if the resource hasn't changed."]}),t.jsx("h3",{children:"ETag Conditional GET"}),t.jsx(w,{lang:"HTTP",title:"ETag Conditional GET",tags:["OData"],children:`<span class="cmt"># First request — no cached ETag</span>
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet('0000001234')
Accept: application/json

<span class="cmt"># Response: 200 OK</span>
HTTP/1.1 200 OK
Content-Type: application/json
ETag: W/"datetime'2025-03-15T08%3A30%3A00'"
Cache-Control: no-cache

{ "d": { "SalesOrderId": "0000001234", "CustomerName": "Acme Corp",
         "NetAmount": "15000.00", "CurrencyCode": "EUR" } }

<span class="cmt"># Subsequent request — client sends cached ETag</span>
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet('0000001234')
If-None-Match: W/"datetime'2025-03-15T08%3A30%3A00'"

<span class="cmt"># If unchanged — 304, no body transferred (saves bandwidth)</span>
HTTP/1.1 304 Not Modified
ETag: W/"datetime'2025-03-15T08%3A30%3A00'"

<span class="cmt"># If changed — 200 with new body and new ETag</span>
HTTP/1.1 200 OK
ETag: W/"datetime'2025-05-20T14%3A15%3A00'"
Content-Type: application/json`}),t.jsx("h3",{children:"Optimistic Locking with If-Match"}),t.jsx(w,{lang:"HTTP",title:"Optimistic Locking with If-Match",tags:["OData"],children:`<span class="cmt"># Step 1: GET the entity — receive ETag</span>
<span class="kw">GET</span> /SalesOrderSet('0000001234')
<span class="cmt"># Response ETag</span>
ETag: W/"datetime'2025-03-15T08%3A30%3A00'"

<span class="cmt"># Step 2: PATCH with If-Match — ETag matches current</span>
<span class="kw">PATCH</span> /SalesOrderSet('0000001234')
Content-Type: application/json
If-Match: W/"datetime'2025-03-15T08%3A30%3A00'"

{ "LifecycleStatus": "P" }

<span class="cmt"># Response: 200 OK — update succeeded</span>
HTTP/1.1 200 OK
ETag: W/"datetime'2025-05-20T09%3A00%3A00'"

<span class="cmt"># Concurrent user modified the record — ETag stale</span>
<span class="kw">PATCH</span> /SalesOrderSet('0000001234')
If-Match: W/"datetime'2025-03-15T08%3A30%3A00'"    <span class="cmt"># stale</span>

{ "LifecycleStatus": "C" }

<span class="cmt"># Response: 412 Precondition Failed</span>
HTTP/1.1 412 Precondition Failed
{
  "error": {
    "code": "/IWBEP/CM_V4_RUNTIME;004",
    "message": { "value": "ETag mismatch — record was modified by another session" }
  }
}`}),t.jsx("h3",{children:"$select Payload Optimization"}),t.jsx(w,{lang:"HTTP",title:"$select Payload Optimization",tags:["OData"],children:`<span class="cmt"># BEFORE — fetches all 40 properties</span>
<span class="kw">GET</span> /SalesOrderSet?$top=100

<span class="cmt"># AFTER — only the columns needed for the list view</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$select=SalesOrderId,CustomerName,NetAmount,CurrencyCode,LifecycleStatus
  &amp;$top=100
  &amp;$count=true

<span class="cmt"># Server-side paging with skiptoken (cursor-based, efficient)</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$select=SalesOrderId,CustomerName,NetAmount
  &amp;$top=50
  &amp;$orderby=SalesOrderId

<span class="cmt"># Response includes __next link with skiptoken</span>
{
  "d": {
    "results": [ ... ],
    "__next": "/SalesOrderSet?$select=SalesOrderId,...&amp;$skiptoken='0000000050'"
  }
}

<span class="cmt"># Next page — use skiptoken (encodes last seen key, no OFFSET)</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$select=SalesOrderId,CustomerName,NetAmount
  &amp;$top=50
  &amp;$skiptoken='0000000050'

<span class="cmt"># Compression headers (reduce wire transfer size ~70%)</span>
<span class="kw">GET</span> /SalesOrderSet?$select=SalesOrderId,NetAmount&amp;$top=200
Accept-Encoding: gzip, deflate`}),t.jsxs(j,{type:"tip",title:"Use skiptoken, Not $skip, for Large Sets",children:["Implement skiptoken-based server paging for large entity sets. ",t.jsx("code",{children:"$skip=N"})," requires the DB to count and skip N rows — expensive for large N on HANA with wide tables. Cursor-based skiptoken encodes the last-seen key and uses a WHERE clause (",t.jsx("code",{children:"WHERE vbeln > '0000000050'"}),"), which leverages the primary key index and runs in constant time regardless of page number."]})]})]})}function Vh(){const{getMarkReadProps:s}=yn("fiori");S.useEffect(()=>(document.documentElement.style.setProperty("--module-color","var(--purple)"),()=>{document.documentElement.style.removeProperty("--module-color")}),[]);const a=`<span class="ann">@UI.selectionField</span>: [{ position: 10 }]  <span class="cmt">// Show in filter bar, first field</span>
<span class="var">SalesOrder</span>,

<span class="ann">@UI.selectionField</span>: [{ position: 20 }]
<span class="var">SoldToParty</span>,

<span class="ann">@UI.selectionField</span>: [{ position: 30 }]
<span class="var">OverallStatus</span>,

<span class="ann">@UI.lineItem</span>: [
  { position: 10, label: <span class="str">'Sales Order'</span>, importance: #HIGH },
  { type: #FOR_ACTION, dataAction: <span class="str">'confirm'</span>,  <span class="cmt">// Toolbar action button</span>
    label: <span class="str">'Confirm'</span>, position: 100 }
]
<span class="var">SalesOrder</span>,

<span class="ann">@UI.lineItem</span>: [{ position: 20, label: <span class="str">'Customer'</span>, importance: #MEDIUM }]
<span class="var">SoldToPartyName</span>,

<span class="ann">@UI.lineItem</span>: [{ position: 30, label: <span class="str">'Net Amount'</span> }]
<span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'Currency'</span>
<span class="var">NetAmount</span>,

<span class="ann">@UI.lineItem</span>: [
  { position: 40, label: <span class="str">'Status'</span>,
    criticality: <span class="str">'OverallStatusCriticality'</span>,  <span class="cmt">// field providing color</span>
    criticalityRepresentation: #WITH_ICON }
]
<span class="var">OverallStatus</span>,

<span class="ann">@UI.lineItem</span>: [{ position: 50, label: <span class="str">'Order Date'</span> }]
<span class="var">OrderDate</span>`,n=`<span class="cmt">-- Header identification (drives the Object Page title bar)</span>
<span class="ann">@UI.headerInfo</span>: {
  typeName:       <span class="str">'Sales Order'</span>,
  typeNamePlural: <span class="str">'Sales Orders'</span>,
  title:   { type: #FIELD_GROUP_REFERENCE, value: <span class="str">'Title'</span> },
  description: { value: <span class="str">'SoldToPartyName'</span> }
}

<span class="cmt">-- Facets: sections on the Object Page</span>
<span class="ann">@UI.facets</span>: [
  { id: <span class="str">'GeneralInfo'</span>, type: #COLLECTION_FACET,
    label: <span class="str">'General Information'</span>, position: 10 },
  { id: <span class="str">'GI_Header'</span>, type: #REFERENCE_FACET,
    parentId: <span class="str">'GeneralInfo'</span>,
    label: <span class="str">'Order Header'</span>,  position: 10,
    targetQualifier: <span class="str">'OrderHeader'</span>,
    targetElement: <span class="str">'@UI.fieldGroup'</span> },
  { id: <span class="str">'Items'</span>, type: #REFERENCE_FACET,
    label: <span class="str">'Order Items'</span>,  position: 20,
    targetQualifier: <span class="str">'OrderItems'</span>,
    targetElement: <span class="str">'@UI.lineItem'</span> }
]

<span class="cmt">-- FieldGroup: columns within a facet section</span>
<span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'OrderHeader'</span>, position: 10 }]
<span class="var">SalesOrder</span>,

<span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'OrderHeader'</span>, position: 20 }]
<span class="var">OrderDate</span>,

<span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'OrderHeader'</span>, position: 30 }]
<span class="var">NetAmount</span>`,e=`<span class="cmt">-- Criticality values: 0=Neutral, 1=Red, 2=Orange, 3=Green</span>
<span class="cmt">-- Define a virtual or calculated field for criticality</span>
<span class="ann">@UI.hidden</span>: true
<span class="var">OverallStatusCriticality</span>  <span class="kw">as</span> OverallStatusCriticality,

<span class="cmt">-- OR use @UI.criticality with a fixed mapping</span>
<span class="ann">@UI.lineItem</span>: [{
  position: 40,
  criticality: <span class="str">'OverallStatusCriticality'</span>,
  criticalityRepresentation: <span class="str">'#WITH_ICON'</span>
}]
<span class="var">OverallStatus</span>

<span class="cmt">-- Criticality calculation in CDS using CASE</span>
<span class="kw">case</span> OverallStatus
  <span class="kw">when</span> <span class="str">'A'</span> <span class="kw">then</span> <span class="num">3</span>   <span class="cmt">-- A = Accepted → green</span>
  <span class="kw">when</span> <span class="str">'E'</span> <span class="kw">then</span> <span class="num">1</span>   <span class="cmt">-- E = Error → red</span>
  <span class="kw">when</span> <span class="str">'P'</span> <span class="kw">then</span> <span class="num">2</span>   <span class="cmt">-- P = Pending → orange</span>
  <span class="kw">else</span> <span class="num">0</span>
<span class="kw">end</span> <span class="kw">as</span> OverallStatusCriticality`,l=`<span class="cmt">-- Hidden: field in OData but not rendered (use for technical fields)</span>
<span class="ann">@UI.hidden</span>: true
<span class="var">IsActiveEntity</span>,

<span class="cmt">-- Mandatory based on a condition (dynamic)</span>
<span class="ann">@UI.fieldMandatoryExpression</span>: <span class="str">'IS_MANDATORY'</span>
<span class="var">DeliveryDate</span>,

<span class="cmt">-- Importance: affects responsive hiding on small screens</span>
<span class="cmt">-- #HIGH: always visible  #MEDIUM: tablet+  #LOW: desktop only</span>
<span class="ann">@UI.lineItem</span>: [{ position: 10, importance: #HIGH  }] <span class="var">SalesOrder</span>,
<span class="ann">@UI.lineItem</span>: [{ position: 20, importance: #MEDIUM }] <span class="var">CustomerName</span>,
<span class="ann">@UI.lineItem</span>: [{ position: 30, importance: #LOW   }] <span class="var">PurchaseOrder</span>,

<span class="cmt">-- textArrangement: control how text/code shown together</span>
<span class="ann">@UI.textArrangement</span>: #TEXT_FIRST
<span class="ann">@ObjectModel.text.element</span>: [<span class="str">'OverallStatusText'</span>]
<span class="var">OverallStatus</span>`,r=`{
  <span class="str">"sap.app"</span>: {
    <span class="str">"id"</span>: <span class="str">"com.myco.salesorders"</span>,
    <span class="str">"type"</span>: <span class="str">"application"</span>,
    <span class="str">"dataSources"</span>: {
      <span class="str">"mainService"</span>: {
        <span class="str">"uri"</span>: <span class="str">"/sap/opu/odata4/sap/z_sales_order_srv/srvd/sap/z_sales_order/0001/"</span>,
        <span class="str">"type"</span>: <span class="str">"OData"</span>,
        <span class="str">"settings"</span>: { <span class="str">"odataVersion"</span>: <span class="str">"4.0"</span> }
      }
    }
  },
  <span class="str">"sap.ui5"</span>: {
    <span class="str">"dependencies"</span>: {
      <span class="str">"libs"</span>: {
        <span class="str">"sap.fe.templates"</span>: {}
      }
    },
    <span class="str">"routing"</span>: {
      <span class="str">"routes"</span>: [
        { <span class="str">"name"</span>: <span class="str">"SalesOrderList"</span>,  <span class="str">"pattern"</span>: <span class="str">""</span>,
          <span class="str">"target"</span>: <span class="str">"SalesOrderList"</span> },
        { <span class="str">"name"</span>: <span class="str">"SalesOrderDetails"</span>, <span class="str">"pattern"</span>: <span class="str">"SalesOrderSet({key})"</span>,
          <span class="str">"target"</span>: <span class="str">"SalesOrderDetails"</span> }
      ],
      <span class="str">"targets"</span>: {
        <span class="str">"SalesOrderList"</span>: {
          <span class="str">"type"</span>: <span class="str">"Component"</span>,
          <span class="str">"id"</span>: <span class="str">"SalesOrderList"</span>,
          <span class="str">"name"</span>: <span class="str">"sap.fe.templates.ListReport"</span>,
          <span class="str">"options"</span>: {
            <span class="str">"settings"</span>: {
              <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>,
              <span class="str">"initialLoad"</span>: <span class="str">"Enabled"</span>
            }
          }
        },
        <span class="str">"SalesOrderDetails"</span>: {
          <span class="str">"type"</span>: <span class="str">"Component"</span>,
          <span class="str">"id"</span>: <span class="str">"SalesOrderDetails"</span>,
          <span class="str">"name"</span>: <span class="str">"sap.fe.templates.ObjectPage"</span>,
          <span class="str">"options"</span>: {
            <span class="str">"settings"</span>: {
              <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>
            }
          }
        }
      }
    }
  }
}`,p=`<span class="ann">@UI.headerInfo</span>: {
  typeName: <span class="str">'Sales Order'</span>, typeNamePlural: <span class="str">'Sales Orders'</span>,
  title: { type: #STANDARD, value: <span class="str">'SalesOrder'</span> },
  description: { value: <span class="str">'SoldToPartyName'</span> }
}

<span class="ann">@UI.presentationVariant</span>: [{
  sortOrder: [{ by: <span class="str">'OrderDate'</span>, direction: #DESC }],
  visualizations: [{ type: #AS_LINEITEM }]
}]

<span class="kw">define</span> <span class="kw">root</span> view <span class="kw">entity</span> <span class="cls">ZI_SALES_ORDER</span> ... {
  <span class="ann">@UI.selectionField</span>: [{ position: 10 }]
  <span class="ann">@UI.lineItem</span>: [{ position: 10, label: <span class="str">'Order'</span>, importance: #HIGH }]
  <span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'Header'</span>, position: 10 }]
  key SalesOrder,

  <span class="ann">@UI.selectionField</span>: [{ position: 20 }]
  <span class="ann">@UI.lineItem</span>: [{ position: 20, label: <span class="str">'Customer'</span> }]
  <span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'Header'</span>, position: 20 }]
  SoldToPartyName,

  <span class="ann">@UI.lineItem</span>: [{ position: 30, label: <span class="str">'Amount'</span> }]
  <span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'Header'</span>, position: 30 }]
  <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'Currency'</span>
  NetAmount,

  <span class="ann">@UI.selectionField</span>: [{ position: 30 }]
  <span class="ann">@UI.lineItem</span>: [{ position: 40, criticality: <span class="str">'StatusCriticality'</span> }]
  OverallStatus

  <span class="ann">@UI.facets</span>: [{
    id: <span class="str">'GeneralInfo'</span>, type: #COLLECTION_FACET, label: <span class="str">'General'</span>, position: 10
  },{
    id: <span class="str">'GI_Header'</span>, parentId: <span class="str">'GeneralInfo'</span>,
    type: #REFERENCE_FACET, targetQualifier: <span class="str">'Header'</span>,
    label: <span class="str">'Order Details'</span>, position: 10
  }]
}`,c=`<span class="cmt">// Add to sap.ui5 → routing → config</span>
{
  <span class="str">"routerClass"</span>: <span class="str">"sap.f.routing.Router"</span>,
  <span class="str">"controlId"</span>: <span class="str">"appControl"</span>,
  <span class="str">"controlAggregation"</span>: <span class="str">"beginColumnPages"</span>
}

<span class="cmt">// SalesOrderList target: add layoutData</span>
<span class="str">"SalesOrderList"</span>: {
  <span class="str">"controlAggregation"</span>: <span class="str">"beginColumnPages"</span>,
  <span class="str">"options"</span>: {
    <span class="str">"settings"</span>: {
      <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>,
      <span class="str">"defaultLayoutType"</span>: <span class="str">"OneColumn"</span>,
      <span class="str">"maxColumnsCount"</span>: <span class="str">"2"</span>
    }
  }
}

<span class="cmt">// SalesOrderDetails target: mid column</span>
<span class="str">"SalesOrderDetails"</span>: {
  <span class="str">"controlAggregation"</span>: <span class="str">"midColumnPages"</span>,
  <span class="str">"options"</span>: {
    <span class="str">"settings"</span>: {
      <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>
    }
  }
}`,i=`<span class="ann">@Analytics.query</span>: true           <span class="cmt">-- Enables analytical query protocol</span>

<span class="ann">@UI.chart</span>: [{
  qualifier: <span class="str">'SalesChart'</span>,
  title: <span class="str">'Revenue by Sales Org'</span>,
  chartType: <span class="str">'#COLUMN'</span>,
  dimensions: [{ value: <span class="str">'SalesOrganization'</span> }],
  measures: [{ value: <span class="str">'TotalRevenue'</span> }]
}]

<span class="ann">@UI.presentationVariant</span>: [{
  qualifier: <span class="str">'Default'</span>,
  sortOrder: [{ by: <span class="str">'TotalRevenue'</span>, direction: #DESC }],
  visualizations: [
    { type: #AS_CHART, qualifier: <span class="str">'SalesChart'</span> },
    { type: #AS_LINEITEM }                        <span class="cmt">-- Shows table below chart</span>
  ]
}]

<span class="ann">@UI.KPI</span>: [{
  qualifier: <span class="str">'TotalRevKPI'</span>,
  dataPoint: { title: <span class="str">'Total Revenue'</span>, value: <span class="str">'TotalRevenue'</span> },
  detail: {
    chart: { qualifier: <span class="str">'SalesChart'</span> }
  }
}]

<span class="cmt">-- Dimension: grouping dimension for chart</span>
<span class="ann">@Analytics.dimension</span>: true
SalesOrganization,

<span class="cmt">-- Measure: aggregated numeric value</span>
<span class="ann">@Analytics.measure</span>: true
<span class="ann">@Aggregation.default</span>: #SUM
<span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'Currency'</span>
TotalRevenue`,o=`<span class="str">"sap.ovp"</span>: {
  <span class="str">"globalFilterModel"</span>: <span class="str">"mainService"</span>,
  <span class="str">"globalFilterEntityType"</span>: <span class="str">"SalesOrderType"</span>,
  <span class="str">"cards"</span>: {
    <span class="str">"card001"</span>: {
      <span class="str">"model"</span>: <span class="str">"mainService"</span>,
      <span class="str">"template"</span>: <span class="str">"sap.ovp.cards.list"</span>,
      <span class="str">"settings"</span>: {
        <span class="str">"title"</span>: <span class="str">"Open Sales Orders"</span>,
        <span class="str">"subTitle"</span>: <span class="str">"Highest Value First"</span>,
        <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>,
        <span class="str">"sortBy"</span>: <span class="str">"NetAmount"</span>,
        <span class="str">"sortOrder"</span>: <span class="str">"descending"</span>,
        <span class="str">"annotationPath"</span>: <span class="str">"com.sap.vocabularies.UI.v1.LineItem"</span>,
        <span class="str">"listFlavor"</span>: <span class="str">"bar"</span>
      }
    },
    <span class="str">"card002"</span>: {
      <span class="str">"model"</span>: <span class="str">"mainService"</span>,
      <span class="str">"template"</span>: <span class="str">"sap.ovp.cards.charts.analytical"</span>,
      <span class="str">"settings"</span>: {
        <span class="str">"title"</span>: <span class="str">"Revenue by Month"</span>,
        <span class="str">"entitySet"</span>: <span class="str">"SalesKPISet"</span>,
        <span class="str">"chartAnnotationPath"</span>:
          <span class="str">"com.sap.vocabularies.UI.v1.Chart#RevenueChart"</span>
      }
    }
  }
}`,f=`<span class="str">"targets"</span>: {
  <span class="str">"ApprovalWorklist"</span>: {
    <span class="str">"type"</span>: <span class="str">"Component"</span>,
    <span class="str">"id"</span>: <span class="str">"ApprovalWorklist"</span>,
    <span class="str">"name"</span>: <span class="str">"sap.fe.templates.ListReport"</span>,
    <span class="str">"options"</span>: {
      <span class="str">"settings"</span>: {
        <span class="str">"entitySet"</span>: <span class="str">"ApprovalItemSet"</span>,
        <span class="str">"isWorklist"</span>: <span class="str">"true"</span>,
        <span class="str">"initialLoad"</span>: <span class="str">"Enabled"</span>,
        <span class="str">"liveMode"</span>: <span class="str">"true"</span>
      }
    }
  }
}

<span class="cmt">// Worklist CDS: @UI.lineItem only (no @UI.selectionField — no filter bar)</span>`,h=`<span class="cmt">&lt;!-- ext/CustomSection.fragment.xml --&gt;</span>
&lt;<span class="kw">core:FragmentDefinition</span>
  xmlns:core=<span class="str">"sap.ui.core"</span>
  xmlns=<span class="str">"sap.m"</span>
  xmlns:macros=<span class="str">"sap.fe.macros"</span>&gt;

  &lt;<span class="kw">VBox</span> class=<span class="str">"sapUiSmallMargin"</span>&gt;
    &lt;<span class="kw">Title</span> text=<span class="str">"Delivery Information"</span> /&gt;

    <span class="cmt">&lt;!-- macros:Field: renders a CDS field with full annotation support --&gt;</span>
    &lt;<span class="kw">macros:Field</span>
      metaPath=<span class="str">"DeliveryDate"</span>
      id=<span class="str">"deliveryDateField"</span> /&gt;

    &lt;<span class="kw">Button</span>
      text=<span class="str">"Check Stock"</span>
      press=<span class="str">".extension.com.myco.salesorders.CustomSectionController.onCheckStock"</span> /&gt;
  &lt;/<span class="kw">VBox</span>&gt;
&lt;/<span class="kw">core:FragmentDefinition</span>&gt;`,v=`<span class="cmt">// ext/CustomSectionController.controller.js</span>
<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/core/mvc/ControllerExtension"</span>,
  <span class="str">"sap/ui/core/mvc/OverrideExecution"</span>
], <span class="kw">function</span>(ControllerExtension, OverrideExecution) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> ControllerExtension.extend(
    <span class="str">"com.myco.salesorders.CustomSectionController"</span>, {
    metadata: {
      methods: {
        onCheckStock: { public: <span class="kw">true</span>, final: <span class="kw">false</span> }
      }
    },

    onCheckStock: <span class="kw">function</span>(oEvent) {
      <span class="kw">const</span> oContext = <span class="kw">this</span>.base.getExtensionAPI().getSelectedContexts()[<span class="num">0</span>];
      <span class="kw">const</span> sSalesOrder = oContext.getProperty(<span class="str">"SalesOrder"</span>);
      <span class="cmt">// Call backend action or navigate</span>
      <span class="kw">this</span>.base.getExtensionAPI().invokeAction(
        <span class="str">"com.sap.namespace.SalesOrderService.checkStock"</span>,
        { contexts: oContext }
      );
    }
  });
});`,E=`<span class="str">"SalesOrderList"</span>: {
  <span class="str">"options"</span>: {
    <span class="str">"settings"</span>: {
      <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>,
      <span class="str">"controlConfiguration"</span>: {
        <span class="str">"@com.sap.vocabularies.UI.v1.LineItem"</span>: {
          <span class="str">"columns"</span>: {
            <span class="str">"CustomStatusColumn"</span>: {
              <span class="str">"header"</span>: <span class="str">"Custom Status"</span>,
              <span class="str">"width"</span>: <span class="str">"12rem"</span>,
              <span class="str">"position"</span>: {
                <span class="str">"placement"</span>: <span class="str">"After"</span>,
                <span class="str">"anchor"</span>: <span class="str">"DataField::OverallStatus"</span>
              },
              <span class="str">"template"</span>:
                <span class="str">"com.myco.salesorders.ext.fragment.CustomStatusCell"</span>
            }
          }
        }
      }
    }
  }
}`,g=`<span class="cmt">Launchpad tile setup — on-premise S/4HANA:</span>

<span class="num">1</span>. Register app in SICF:
   - ICF path: /sap/bc/ui5_ui5/sap/&lt;app_id&gt;/
   - Activate the service node

<span class="num">2</span>. Create Catalog in /UI2/FLPD_CONF (Fiori Launchpad Designer):
   - Catalog ID: Z_SALES_CATALOG
   - Add App → Select app from ABAP repo

<span class="num">3</span>. Create Tile in the catalog:
   - Type: SAP Fiori app (URL pattern)
   - Semantic Object: SalesOrder
   - Action: manage
   - Title / Subtitle / Icon (SAP-icon://sales-order)

<span class="num">4</span>. Create Target Mapping:
   - Semantic Object: SalesOrder
   - Action: manage
   - Application Type: SAPUI5
   - Application ID: com.myco.salesorders

<span class="num">5</span>. Assign catalog to role via PFCG:
   - Role: Z_SALES_ROLE
   - Launchpad tab → Add catalog → Z_SALES_CATALOG
   - Assign group (Home page section)

<span class="num">6</span>. Transport:
   - Export via workbench request
   - /UI2/FLPD_CONF tiles use content transport`,k=`<span class="kw">sap.ui.define</span>([<span class="str">"sap/ushell/Container"</span>], <span class="kw">function</span>() {
  <span class="str">"use strict"</span>;

  <span class="cmt">// Navigate to app by semantic object + action</span>
  <span class="kw">sap.ushell.Container</span>.getServiceAsync(<span class="str">"CrossApplicationNavigation"</span>)
    .then(<span class="kw">function</span>(oCrossNav) {

      <span class="cmt">// 1. Navigate to another app</span>
      oCrossNav.toExternal({
        target: {
          semanticObject: <span class="str">"SalesOrder"</span>,
          action: <span class="str">"manage"</span>
        },
        params: {
          <span class="str">"SalesOrder"</span>: <span class="str">"0000000100"</span>
        }
      });

      <span class="cmt">// 2. Check if intent is supported before navigating</span>
      oCrossNav.isIntentSupported([<span class="str">"#SalesOrder-manage"</span>])
        .then(<span class="kw">function</span>(oResult) {
          <span class="kw">if</span> (oResult[<span class="str">"#SalesOrder-manage"</span>].supported) {
            oCrossNav.toExternal({ target: {
              semanticObject: <span class="str">"SalesOrder"</span>, action: <span class="str">"manage"</span>
            }});
          }
        });

      <span class="cmt">// 3. Back navigation to Launchpad</span>
      oCrossNav.toExternal({ target: { shellHash: <span class="str">"#Shell-home"</span> } });
    });
});`,A=`<span class="str">/UI2/FLPD_CONF</span>    — Fiori Launchpad Designer (on-premise)
<span class="str">/UI2/FLP</span>           — Open Fiori Launchpad directly
<span class="str">/UI5/APP_INDEX_CALC</span> — Rebuild app index (ABAP Front-End Server)
<span class="str">/UI5/UI5_REPOSITORY_LOAD</span> — Deploy UI5 app from file system
<span class="str">SICF</span>               — Configure and activate HTTP services
<span class="str">SU01</span>               — User maintenance (roles/authorizations)
<span class="str">PFCG</span>               — Role maintenance (Fiori catalogs/groups)
<span class="str">SPRO</span>               — Configuration (Fiori Launchpad settings)
<span class="str">/IWFND/MAINT_SERVICE</span> — OData service maintenance (activate SAP services)
<span class="str">/IWFND/GW_CLIENT</span>   — OData test client (debug requests/responses)
<span class="str">/IWFND/ERROR_LOG</span>   — OData Gateway error log
<span class="str">STRUST</span>             — SSL trust manager (for HTTPS destinations)
<span class="str">SMICM</span>             — ICM monitoring (HTTP/S configuration)`,d=`ID: com.myco.salesorders
_schema-version: <span class="str">"3.1"</span>
version: 1.0.0

modules:
  - name: com.myco.salesorders-app
    type: html5
    path: .
    build-parameters:
      build-result: dist
      builder: custom
      commands:
        - npm install
        - npm run build:cf
      supported-platforms: []

  - name: com.myco.salesorders-dest-content
    type: com.sap.application.content
    requires:
      - name: com.myco.salesorders-dest-srv
        parameters:
          content-target: true
    parameters:
      content:
        instance:
          destinations:
            - Name: S4HANA_System
              Authentication: OAuth2SAMLBearerAssertion
              tokenServiceURL: https://&lt;tenant&gt;.authentication.eu10.hana.ondemand.com/oauth/token
              URL: https://&lt;s4hana-host&gt;.hana.ondemand.com

resources:
  - name: com.myco.salesorders-dest-srv
    type: org.cloudfoundry.managed-service
    parameters:
      service: destination
      service-plan: lite
  - name: com.myco.salesorders-html5-host
    type: org.cloudfoundry.managed-service
    parameters:
      service: html5-apps-repo
      service-plan: app-host`,u=`<span class="cmt">BTP Destination for S/4HANA On-Premise (via Cloud Connector):</span>

Name:             S4HANA_DEV
Type:             HTTP
URL:              http://s4hana-backend:8000
ProxyType:        OnPremise            <span class="cmt">← routes through Cloud Connector</span>
Authentication:   PrincipalPropagation  <span class="cmt">← passes logged-in BTP user to S/4</span>
WebIDEEnabled:    true
WebIDEUsage:      odata_gen,odata_abap,dev_abap

<span class="cmt">Additional properties:</span>
sap-client:       100
sap-language:     EN

<span class="cmt">For S/4HANA Cloud Public Edition (direct, no Cloud Connector):</span>
Type:             HTTP
URL:              https://&lt;tenant&gt;.s4hana.cloud.sap
Authentication:   OAuth2SAMLBearerAssertion
tokenServiceURL:  https://&lt;tenant&gt;.authentication.eu10.hana.ondemand.com/oauth/token
clientId:         &lt;from BTP XSUAA instance&gt;`,m=`{
  <span class="str">"welcomeFile"</span>: <span class="str">"/index.html"</span>,
  <span class="str">"authenticationMethod"</span>: <span class="str">"route"</span>,
  <span class="str">"routes"</span>: [
    {
      <span class="str">"source"</span>: <span class="str">"^/sap/opu/odata/(.*)"</span>,
      <span class="str">"target"</span>: <span class="str">"/sap/opu/odata/$1"</span>,
      <span class="str">"destination"</span>: <span class="str">"S4HANA_DEV"</span>,
      <span class="str">"authenticationType"</span>: <span class="str">"xsuaa"</span>
    },
    {
      <span class="str">"source"</span>: <span class="str">"^/sap/bc/lrep/(.*)"</span>,
      <span class="str">"target"</span>: <span class="str">"/sap/bc/lrep/$1"</span>,
      <span class="str">"destination"</span>: <span class="str">"S4HANA_DEV"</span>
    },
    {
      <span class="str">"source"</span>: <span class="str">"^(.*)$"</span>,
      <span class="str">"target"</span>: <span class="str">"$1"</span>,
      <span class="str">"service"</span>: <span class="str">"html5-apps-repo-rt"</span>,
      <span class="str">"authenticationType"</span>: <span class="str">"xsuaa"</span>
    }
  ]
}`,y=[{title:"How to find the right app",content:t.jsxs("ol",{children:[t.jsxs("li",{children:["Open ",t.jsx("strong",{children:"fiori.sap.com"})," (SAP Fiori Apps Reference Library)"]}),t.jsxs("li",{children:["Filter by: ",t.jsx("em",{children:"Line of Business"})," (e.g. Sales), ",t.jsx("em",{children:"Business Role"})," (e.g. Internal Sales Representative), or ",t.jsx("em",{children:"SAP Product"})," (S/4HANA Cloud)"]}),t.jsxs("li",{children:["Click the app tile → ",t.jsx("em",{children:"Implementation Information"})," tab"]}),t.jsxs("li",{children:["Note the ",t.jsx("strong",{children:"App ID"})," (e.g. F0716), ",t.jsx("strong",{children:"OData Service"})," (e.g. API_SALES_ORDER_SRV), and ",t.jsx("strong",{children:"Backend Component"})," (SAP_APPL)"]}),t.jsxs("li",{children:["The ",t.jsx("em",{children:"Feature / Enhancement"})," tab shows release-specific new features"]})]})},{title:"App types in the library",content:t.jsx(Ss,{headers:["Type","Description","Extensible?"],rows:[["Fiori Elements","Annotation-driven, generated from CDS",'<span class="col-yes">Yes (extension points)</span>'],["SAPUI5 (Freestyle)","Hand-coded XML views + controllers",'<span class="col-yes">Yes (SAP Extensibility Framework)</span>'],["Web Dynpro ABAP","Legacy — rendered in iFrame within FLP",'<span class="col-no">Limited</span>'],["SAP GUI for HTML","Classic transactions wrapped in FLP tile",'<span class="col-no">No</span>']]})},{title:"SAP Build Apps / Build Work Zone",content:t.jsxs("p",{children:[t.jsx("strong",{children:"SAP Build Apps"})," (formerly AppGyver) is a no-code/low-code tool for building mobile and web apps on BTP. It generates SAPUI5 artifacts and can consume OData services. ",t.jsx("strong",{children:"SAP Build Work Zone"})," is the BTP-based Fiori Launchpad service — it replaces on-premise FLP configuration with a guided site-builder UI and supports both SAP Fiori apps and third-party content cards."]})}];return t.jsxs(t.Fragment,{children:[t.jsx(kn,{eyebrow:"Module 05",title:"SAP Fiori",description:"End-to-end guide to SAP Fiori: design principles, Fiori Elements floorplans, @UI annotations for annotation-driven UIs, extensibility, Fiori Launchpad administration, and BTP vs on-premise deployment.",tags:[{label:"Fiori Elements",type:"fiori"},{label:"S/4HANA 2023",type:"new"},{label:"Fiori 2024",type:"perf"}]}),t.jsxs(I,{id:"ch-1",eyebrow:"Chapter 01 · Fiori",title:"SAP Fiori Design Principles",readTime:"10 min read",...s("ch-1"),children:[t.jsxs("p",{children:["SAP Fiori is a design system and application framework built on five core principles: ",t.jsx("strong",{children:"role-based"})," (show only what's relevant per role), ",t.jsx("strong",{children:"responsive"})," (adapts to phone/tablet/desktop), ",t.jsx("strong",{children:"simple"})," (minimize clicks for key tasks), ",t.jsx("strong",{children:"coherent"})," (consistent UX across all SAP products), and ",t.jsx("strong",{children:"delightful"})," (add value, reduce friction). These principles guide both pre-built SAP apps and custom development."]}),t.jsx("p",{children:"SAP Fiori 3 (the current design language) introduced the SAP Quartz theme and expanded to enterprise-scale layouts. Fiori 2024 guidelines extend horizon theming and dark mode support. All design assets live in the SAP Fiori Design Guidelines and the Fiori Design Stencils."}),t.jsx(Ss,{headers:["Generation","Theme","Key Feature","SAPUI5 Version"],rows:[["Fiori 1","Blue Crystal","Original 3-tier tile launchpad","1.26+"],["Fiori 2","Belize","Shell bar, side navigation","1.44+"],["Fiori 3","Quartz (Horizon)","Unified shell, dark mode, BTP","1.76+"]]}),t.jsx(j,{type:"tip",title:"Fiori for iOS / Android",children:t.jsx("p",{children:"SAP Fiori for iOS and Android provide native guidelines and pre-built components aligned with SAP Fiori principles. Custom mobile apps using MDK (Mobile Development Kit) follow these guidelines automatically. Web apps must implement them explicitly through SAPUI5 responsive controls."})})]}),t.jsxs(I,{id:"ch-2",eyebrow:"Chapter 02 · Fiori",title:"Fiori Floorplans",readTime:"14 min read",...s("ch-2"),children:[t.jsxs("p",{children:["A ",t.jsx("strong",{children:"floorplan"})," is an established layout template for a specific type of user interaction. Choosing the right floorplan before annotating your CDS views is critical — the floorplan determines which annotations are required and how the generated UI is structured. Fiori Elements reads the annotations and instantiates the matching floorplan pattern automatically."]}),t.jsx(Ss,{headers:["Floorplan","Use Case","Key Annotations","Typical Entity"],rows:[["List Report (LR)","Search + list navigation to detail","@UI.selectionField, @UI.lineItem","Root entity with key"],["Object Page (OP)","Detail view / edit of single record","@UI.facets, @UI.fieldGroup","Root or child entity"],["Analytical List Page (ALP)","KPI + list hybrid analysis","@UI.chart, @UI.presentationVariant","Aggregate/cube entity"],["Overview Page (OVP)","Role-based dashboard with cards","Card manifest config","Multiple entities"],["Worklist","Process queue (no filter bar)","@UI.lineItem","Work items (task, alert)"],["Flexible Column Layout (FCL)","LR + OP side-by-side","Manifest routing config","LR+OP combined"]]}),t.jsx(j,{type:"info",title:"Fiori Elements vs custom SAPUI5",children:t.jsx("p",{children:"Fiori Elements generates the entire UI from annotations — zero custom XML views or controllers needed for standard scenarios. Custom SAPUI5 gives full control but requires maintaining all UI code manually. SAP recommends Fiori Elements for all transactional and analytical apps and custom SAPUI5 only for highly specialized interactions not covered by any floorplan."})})]}),t.jsxs(I,{id:"ch-3",eyebrow:"Chapter 03 · Fiori",title:"@UI Annotations",readTime:"20 min read",...s("ch-3"),children:[t.jsxs("p",{children:["@UI annotations instruct Fiori Elements on how to render fields. They are defined in CDS views and propagated through the OData metadata to the frontend. The key distinction: ",t.jsx("code",{children:"@UI.lineItem"})," controls the list/table column, ",t.jsx("code",{children:"@UI.selectionField"})," controls filter bar fields, ",t.jsx("code",{children:"@UI.facets"})," and ",t.jsx("code",{children:"@UI.fieldGroup"})," control the Object Page layout."]}),t.jsxs(M,{tabs:["List Report","Object Page","Criticality","Hidden / Mandatory"],children:[t.jsx(w,{lang:"CDS",title:"List Report annotations — filter bar + table columns",children:a}),t.jsx(w,{lang:"CDS",title:"Object Page — headerInfo, facets, fieldGroups",children:n}),t.jsx(w,{lang:"CDS",title:"Criticality — driving color coding",children:e}),t.jsx(w,{lang:"CDS",title:"@UI.hidden, @UI.fieldMandatoryExpression, @UI.importance",children:l})]}),t.jsx(j,{type:"warn",title:"Position gaps for future fields",children:t.jsx("p",{children:"Always use position gaps (10, 20, 30) not consecutive integers (1, 2, 3). When you later add a field at position 15, you can insert it without renumbering all existing positions. Renumbering positions in production breaks upgrade delta comparisons."})})]}),t.jsxs(I,{id:"ch-4",eyebrow:"Chapter 04 · Fiori",title:"List Report & Object Page (LROP)",readTime:"18 min read",...s("ch-4"),children:[t.jsx("p",{children:'The List Report + Object Page (LROP) floorplan is the most widely used Fiori Elements pattern for transactional business data. The List Report provides a search and filter interface; the Object Page shows the full record with editable sections. Together they implement the standard enterprise "list navigation" UX pattern in under 100 lines of CDS annotations.'}),t.jsxs(M,{tabs:["app manifest","CDS annotations","Flexible Column"],children:[t.jsx(w,{lang:"JSON",title:"manifest.json — LROP routing configuration",children:r}),t.jsx(w,{lang:"CDS",title:"Minimal LROP annotation set",children:p}),t.jsx(w,{lang:"JSON",title:"Flexible Column Layout manifest changes",children:c})]})]}),t.jsxs(I,{id:"ch-5",eyebrow:"Chapter 05 · Fiori",title:"Analytical List Page (ALP)",readTime:"14 min read",...s("ch-5"),children:[t.jsxs("p",{children:["The Analytical List Page (ALP) combines a KPI header, an interactive chart, and a table into a single view. The chart and table are synchronized — filtering in the chart updates the table and vice versa. ALP requires the underlying OData service to expose analytical capabilities (typically via a CDS Consumption View with ",t.jsx("code",{children:"@Analytics.query: true"}),")."]}),t.jsx(w,{lang:"CDS",title:"ALP annotations — chart + KPI + presentation variant",tags:["ALP"],children:i}),t.jsx(j,{type:"info",title:"ALP requires an analytical service",children:t.jsxs("p",{children:["ALP does not work with standard transactional entities. The underlying CDS view must be annotated with ",t.jsx("code",{children:"@Analytics.query: true"}),", and the OData service must be exposed via the SADL analytics framework (Analytical Engine). Standard CRUD services will silently omit the chart and KPI sections."]})})]}),t.jsxs(I,{id:"ch-6",eyebrow:"Chapter 06 · Fiori",title:"Overview Page & Worklist",readTime:"12 min read",...s("ch-6"),children:[t.jsxs("p",{children:["The ",t.jsx("strong",{children:"Overview Page (OVP)"})," is a role-specific dashboard composed of multiple heterogeneous cards — each card connects to a different data source and can show lists, KPIs, charts, or tables. Cards are configured entirely in the manifest. The ",t.jsx("strong",{children:"Worklist"})," floorplan is similar to a List Report but without a filter bar, designed for users who process a predefined list of items (approvals, alerts, work items)."]}),t.jsxs(M,{tabs:["OVP Cards","Worklist"],children:[t.jsx(w,{lang:"JSON",title:"Overview Page — card configuration in manifest.json",children:o}),t.jsx(w,{lang:"JSON",title:"Worklist manifest routing",children:f})]})]}),t.jsxs(I,{id:"ch-7",eyebrow:"Chapter 07 · Fiori",title:"Fiori Elements Extensibility",readTime:"16 min read",...s("ch-7"),children:[t.jsxs("p",{children:["Fiori Elements V4 (OData V4, sap.fe.templates) provides ",t.jsx("strong",{children:"Extension Points"})," for adding custom sections, columns, actions, and header facets without modifying standard template code. Extensibility is key/code-clean: custom code lives in extension files referenced from the manifest and does not touch the SAP template components."]}),t.jsxs(M,{tabs:["Custom Section","Custom Controller","Custom Column"],children:[t.jsx(w,{lang:"XML",title:"Custom Section fragment (ObjectPage)",children:h}),t.jsx(w,{lang:"JavaScript",title:"Extension controller",children:v}),t.jsx(w,{lang:"JSON",title:"Custom Column in manifest.json",children:E})]})]}),t.jsxs(I,{id:"ch-8",eyebrow:"Chapter 08 · Fiori",title:"Launchpad Administration",readTime:"14 min read",...s("ch-8"),children:[t.jsx("p",{children:"The SAP Fiori Launchpad (FLP) is the entry point for all Fiori apps. Launchpad configuration involves: registering apps in SICF, creating tiles and catalogs, assigning them to groups and roles via PFCG, and configuring target mappings (intent navigation). On BTP, FLP configuration happens via the Site Service in the HTML5 Repository."}),t.jsxs(M,{tabs:["Tile Configuration","Intent Navigation","Key Transactions"],children:[t.jsx(w,{lang:"Text",title:"Fiori Launchpad tile setup checklist",children:g}),t.jsx(w,{lang:"JavaScript",title:"Intent-based navigation in SAPUI5",children:k}),t.jsx(w,{lang:"Text",title:"Key transactions for Fiori administration",children:A})]})]}),t.jsxs(I,{id:"ch-9",eyebrow:"Chapter 09 · Fiori",title:"SAP Fiori Apps Library",readTime:"10 min read",...s("ch-9"),children:[t.jsx("p",{children:"The SAP Fiori Apps Library (apps.sap.com/fiori-apps-library) is the catalog of all delivered SAP Fiori apps. Each app entry contains: business role, OData service name, required backend component, SAPUI5 version, activation steps, and the implementation type (Fiori Elements, SAPUI5, Web Dynpro). Consultants use it to check app availability before custom development."}),t.jsx(tp,{items:y})]}),t.jsxs(I,{id:"ch-10",eyebrow:"Chapter 10 · Fiori",title:"BTP vs On-Premise Deployment",readTime:"16 min read",...s("ch-10"),children:[t.jsx("p",{children:"Custom Fiori apps can be deployed to the ABAP Front-End Server (on-premise) or to SAP BTP Cloud Foundry (via HTML5 Application Repository). The deployment target affects where SICF services are hosted, how OData connections are configured (destinations vs ABAP gateway), and which transport mechanism is used (workbench vs MTA)."}),t.jsx(Ss,{headers:["Aspect","On-Premise (ABAP FES)","BTP (HTML5 Repo / CF)"],rows:[["App Storage","ABAP BSP repository (MIME Objects)","HTML5 Application Repository service"],["OData Access","Direct via ABAP Gateway (/sap/opu/odata)","Destination service → Cloud Connector"],["Launchpad","/UI2/FLPD_CONF + PFCG","SAP Build Work Zone (Site Service)"],["Transport","ABAP workbench transport requests","CI/CD pipeline, MTA, cf deploy"],["Authentication","SAP NetWeaver SSO / X.509","XSUAA (OAuth2), SAP IAS"],["URL pattern","/sap/bc/ui5_ui5/sap/&lt;app_id&gt;","https://&lt;subdomain&gt;.launchpad.cfapps...."]]}),t.jsxs(M,{tabs:["BTP Deployment","Destination Config","xs-app.json"],children:[t.jsx(w,{lang:"YAML",title:"mta.yaml — BTP Fiori app deployment descriptor",children:d}),t.jsx(w,{lang:"Text",title:"BTP Destination configuration",children:u}),t.jsx(w,{lang:"JSON",title:"xs-app.json — route mapping for BTP app",children:m})]}),t.jsx(j,{type:"info",title:"Cloud Connector for on-premise connectivity",children:t.jsx("p",{children:"The SAP Cloud Connector (SCC) is a local agent installed in the on-premise network that creates a secure tunnel to BTP. BTP apps access on-premise systems only via SCC. The SCC manages access control lists (ACLs) per system. Both systems must have matching NTP time and the SCC must be registered in the BTP subaccount under Connectivity → Cloud Connectors."})})]})]})}function zh(){const{getMarkReadProps:s}=yn("ui5");return S.useEffect(()=>(document.documentElement.style.setProperty("--module-color","var(--sap-blue)"),()=>{document.documentElement.style.removeProperty("--module-color")}),[]),t.jsxs(t.Fragment,{children:[t.jsx(kn,{eyebrow:"Module 06",title:"SAPUI5 / OpenUI5",description:"Complete SAPUI5 development guide: MVC architecture, XML views, OData V4 model, client-side routing, custom control development, fragments, data types, i18n, and automated testing with QUnit and OPA5.",tags:[{label:"SAPUI5 1.120+",type:"ui5"},{label:"OData V4",type:"new"},{label:"OPA5 Testing",type:"perf"}]}),t.jsxs(I,{id:"ch-1",eyebrow:"Chapter 01 · UI5",title:"Architecture Overview",readTime:"10 min read",...s("ch-1"),children:[t.jsxs("p",{children:["SAPUI5 is SAP's enterprise JavaScript framework. It shares its core with the open-source ",t.jsx("strong",{children:"OpenUI5"})," project but adds SAP-specific controls, themes, and OData tooling. The framework follows an AMD (Asynchronous Module Definition) module system via its own loader, with the programming model based on ",t.jsx("code",{children:"sap.ui.define"})," and ",t.jsx("code",{children:"sap.ui.require"}),"."]}),t.jsxs("p",{children:["The core layers are: ",t.jsx("strong",{children:"sap.ui.core"})," (MVC, data binding, types), ",t.jsx("strong",{children:"sap.m"})," (mobile-first controls — the primary library), ",t.jsx("strong",{children:"sap.ui.table"})," (analytical tables), ",t.jsx("strong",{children:"sap.ui.unified"}),", and ",t.jsx("strong",{children:"sap.fe"})," (Fiori Elements building blocks, V4 only). Applications load only the libraries they need — unused libraries are not bundled."]}),t.jsx(Ss,{headers:["Layer","Library","Key Controls"],rows:[["Core","sap.ui.core","MVC, Models, Formatters, Types, i18n"],["Mobile-first","sap.m","Button, List, Table, Input, Dialog, Page, App"],["Layout","sap.f","FlexibleColumnLayout, DynamicPage, Avatar"],["Analytical","sap.ui.table","Table, TreeTable, AnalyticalTable"],["Charts","sap.viz","VizFrame, FlattenedDataset"],["FE macros","sap.fe.macros","Field, Table, FilterBar (V4 only)"]]}),t.jsx(w,{lang:"HTML",title:"index.html — bootstrap configuration",children:`&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;meta charset=<span class="str">"UTF-8"</span>&gt;
  &lt;title&gt;My SAPUI5 App&lt;/title&gt;
  &lt;script id=<span class="str">"sap-ui-bootstrap"</span>
    src=<span class="str">"resources/sap-ui-core.js"</span>
    data-sap-ui-theme=<span class="str">"sap_horizon"</span>
    data-sap-ui-libs=<span class="str">"sap.m,sap.ui.core"</span>
    data-sap-ui-resourceroots=<span class="str">'{"com.myco.salesorders": "./"}'</span>
    data-sap-ui-compatVersion=<span class="str">"edge"</span>
    data-sap-ui-async=<span class="str">"true"</span>
    data-sap-ui-oninit=<span class="str">"module:sap/ui/core/ComponentSupport"</span>&gt;
  &lt;/script&gt;
&lt;/head&gt;
&lt;body class=<span class="str">"sapUiBody"</span>&gt;
  &lt;div data-sap-ui-component
    data-name=<span class="str">"com.myco.salesorders"</span>
    data-id=<span class="str">"container"</span>
    data-settings=<span class="str">'{"id": "salesorders"}'</span>&gt;
  &lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;`})]}),t.jsxs(I,{id:"ch-2",eyebrow:"Chapter 02 · UI5",title:"MVC Pattern",readTime:"12 min read",...s("ch-2"),children:[t.jsxs("p",{children:["SAPUI5 uses Model-View-Controller (MVC) strictly. ",t.jsx("strong",{children:"Models"})," hold data (ODataModel, JSONModel, ResourceModel). ",t.jsx("strong",{children:"Views"})," declare the UI structure (XML preferred). ",t.jsx("strong",{children:"Controllers"})," contain event handlers and business logic. The component (Component.js) is the application root — it initializes models and the router."]}),t.jsx(w,{lang:"JavaScript",title:"Component.js — app root",children:`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/core/UIComponent"</span>,
  <span class="str">"sap/ui/model/json/JSONModel"</span>
], <span class="kw">function</span>(UIComponent, JSONModel) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> UIComponent.extend(<span class="str">"com.myco.salesorders.Component"</span>, {
    metadata: {
      manifest: <span class="str">"json"</span>
    },
    init: <span class="kw">function</span>() {
      UIComponent.prototype.init.apply(<span class="kw">this</span>, arguments);
      <span class="kw">var</span> oAppModel = <span class="kw">new</span> JSONModel({ busy: <span class="kw">false</span>, delay: <span class="num">0</span> });
      <span class="kw">this</span>.setModel(oAppModel, <span class="str">"appView"</span>);
      <span class="kw">this</span>.getRouter().initialize();
    }
  });
});`}),t.jsx(j,{type:"tip",title:"manifest.json is the single source of truth",children:t.jsx("p",{children:"All app metadata (data sources, models, routing, dependencies) should be in manifest.json. The Component.js should only contain runtime initialization logic. Keeping metadata in manifest.json enables tools like the SAP Fiori Tools extension to inspect and modify app configuration without parsing JavaScript."})})]}),t.jsxs(I,{id:"ch-3",eyebrow:"Chapter 03 · UI5",title:"XML Views",readTime:"14 min read",...s("ch-3"),children:[t.jsxs("p",{children:["XML views are the recommended view format in SAPUI5. Each control is an XML element in a library namespace. Properties are XML attributes. Aggregations can be expressed as child elements. Event handlers are strings referencing controller methods. The XML view file name must match the route target name and be placed in the ",t.jsx("code",{children:"view/"})," folder."]}),t.jsxs(M,{tabs:["List View","Form / Object","Responsive Table"],children:[t.jsx(w,{lang:"XML",title:"SalesOrderList.view.xml",children:`&lt;<span class="kw">mvc:View</span>
  controllerName=<span class="str">"com.myco.salesorders.controller.SalesOrderList"</span>
  xmlns:mvc=<span class="str">"sap.ui.core.mvc"</span>
  xmlns=<span class="str">"sap.m"</span>
  xmlns:f=<span class="str">"sap.f"</span>
  displayBlock=<span class="str">"true"</span>&gt;
  &lt;<span class="kw">f:DynamicPage</span> id=<span class="str">"dynamicPage"</span>&gt;
    &lt;<span class="kw">f:title</span>&gt;
      &lt;<span class="kw">f:DynamicPageTitle</span>&gt;
        &lt;<span class="kw">f:heading</span>&gt;&lt;<span class="kw">Title</span> text=<span class="str">"Sales Orders"</span>/&gt;&lt;/<span class="kw">f:heading</span>&gt;
        &lt;<span class="kw">f:actions</span>&gt;
          &lt;<span class="kw">Button</span> text=<span class="str">"Create"</span> type=<span class="str">"Emphasized"</span> press=<span class="str">".onCreateOrder"</span>/&gt;
        &lt;/<span class="kw">f:actions</span>&gt;
      &lt;/<span class="kw">f:DynamicPageTitle</span>&gt;
    &lt;/<span class="kw">f:title</span>&gt;
    &lt;<span class="kw">f:content</span>&gt;
      &lt;<span class="kw">List</span> id=<span class="str">"orderList"</span>
        items=<span class="str">"{/SalesOrderSet}"</span>
        mode=<span class="str">"SingleSelectMaster"</span>
        selectionChange=<span class="str">".onOrderSelected"</span>
        growing=<span class="str">"true"</span> growingThreshold=<span class="str">"20"</span>&gt;
        &lt;<span class="kw">items</span>&gt;
          &lt;<span class="kw">ObjectListItem</span>
            title=<span class="str">"{SalesOrder}"</span>
            number=<span class="str">"{parts:[{path:'NetAmount'},{path:'Currency'}],
              type:'sap.ui.model.type.Currency'}"</span>
            intro=<span class="str">"{SoldToPartyName}"</span>
            icon=<span class="str">"sap-icon://sales-order"</span>&gt;
            &lt;<span class="kw">attributes</span>&gt;
              &lt;<span class="kw">ObjectAttribute</span> title=<span class="str">"Order Date"</span>
                text=<span class="str">"{path:'OrderDate',type:'sap.ui.model.type.Date',
                  formatOptions:{style:'medium'}}"</span>/&gt;
            &lt;/<span class="kw">attributes</span>&gt;
          &lt;/<span class="kw">ObjectListItem</span>&gt;
        &lt;/<span class="kw">items</span>&gt;
      &lt;/<span class="kw">List</span>&gt;
    &lt;/<span class="kw">f:content</span>&gt;
  &lt;/<span class="kw">f:DynamicPage</span>&gt;
&lt;/<span class="kw">mvc:View</span>&gt;`}),t.jsx(w,{lang:"XML",title:"SalesOrderDetail.view.xml — form layout",children:`&lt;<span class="kw">mvc:View</span>
  controllerName=<span class="str">"com.myco.salesorders.controller.SalesOrderDetail"</span>
  xmlns:mvc=<span class="str">"sap.ui.core.mvc"</span>
  xmlns=<span class="str">"sap.m"</span>
  xmlns:f=<span class="str">"sap.ui.layout.form"</span>&gt;
  &lt;<span class="kw">Page</span> title=<span class="str">"{SalesOrder}"</span>
    showNavButton=<span class="str">"true"</span> navButtonPress=<span class="str">".onNavBack"</span>&gt;
    &lt;<span class="kw">content</span>&gt;
      &lt;<span class="kw">f:SimpleForm</span>
        layout=<span class="str">"ResponsiveGridLayout"</span>
        editable=<span class="str">"true"</span>
        labelSpanXL=<span class="str">"3"</span> labelSpanL=<span class="str">"3"</span>
        columnsXL=<span class="str">"2"</span> columnsL=<span class="str">"2"</span>&gt;
        &lt;<span class="kw">f:title</span>&gt;
          &lt;<span class="kw">core:Title</span> xmlns:core=<span class="str">"sap.ui.core"</span> text=<span class="str">"Order Header"</span>/&gt;
        &lt;/<span class="kw">f:title</span>&gt;
        &lt;<span class="kw">f:content</span>&gt;
          &lt;<span class="kw">Label</span> text=<span class="str">"Sales Order"</span>/&gt;
          &lt;<span class="kw">Input</span> value=<span class="str">"{SalesOrder}"</span> editable=<span class="str">"false"</span>/&gt;
          &lt;<span class="kw">Label</span> text=<span class="str">"Customer"</span>/&gt;
          &lt;<span class="kw">Input</span> value=<span class="str">"{SoldToPartyName}"</span>/&gt;
          &lt;<span class="kw">Label</span> text=<span class="str">"Net Amount"</span>/&gt;
          &lt;<span class="kw">Input</span> value=<span class="str">"{parts:[{path:'NetAmount'},{path:'Currency'}],
            type:'sap.ui.model.type.Currency'}"</span>/&gt;
        &lt;/<span class="kw">f:content</span>&gt;
      &lt;/<span class="kw">f:SimpleForm</span>&gt;
    &lt;/<span class="kw">content</span>&gt;
  &lt;/<span class="kw">Page</span>&gt;
&lt;/<span class="kw">mvc:View</span>&gt;`}),t.jsx(w,{lang:"XML",title:"sap.m.Table — responsive table",children:`&lt;<span class="kw">Table</span> id=<span class="str">"itemTable"</span>
  items=<span class="str">"{path:'Items', parameters:{$$ownRequest:true}}"</span>
  mode=<span class="str">"MultiSelect"</span>
  growing=<span class="str">"true"</span> growingThreshold=<span class="str">"30"</span>
  sticky=<span class="str">"HeaderToolbar,ColumnHeaders"</span>&gt;
  &lt;<span class="kw">headerToolbar</span>&gt;
    &lt;<span class="kw">OverflowToolbar</span>&gt;
      &lt;<span class="kw">Title</span> text=<span class="str">"Items ({headerContext&gt;$count})"</span>/&gt;
      &lt;<span class="kw">ToolbarSpacer</span>/&gt;
      &lt;<span class="kw">SearchField</span> search=<span class="str">".onSearchItems"</span> width=<span class="str">"20rem"</span>/&gt;
    &lt;/<span class="kw">OverflowToolbar</span>&gt;
  &lt;/<span class="kw">headerToolbar</span>&gt;
  &lt;<span class="kw">columns</span>&gt;
    &lt;<span class="kw">Column</span> width=<span class="str">"8rem"</span>&gt;&lt;<span class="kw">Text</span> text=<span class="str">"Item"</span>/&gt;&lt;/<span class="kw">Column</span>&gt;
    &lt;<span class="kw">Column</span> minScreenWidth=<span class="str">"Tablet"</span>&gt;&lt;<span class="kw">Text</span> text=<span class="str">"Material"</span>/&gt;&lt;/<span class="kw">Column</span>&gt;
    &lt;<span class="kw">Column</span> hAlign=<span class="str">"End"</span>&gt;&lt;<span class="kw">Text</span> text=<span class="str">"Amount"</span>/&gt;&lt;/<span class="kw">Column</span>&gt;
  &lt;/<span class="kw">columns</span>&gt;
  &lt;<span class="kw">items</span>&gt;
    &lt;<span class="kw">ColumnListItem</span> type=<span class="str">"Navigation"</span> press=<span class="str">".onItemPress"</span>&gt;
      &lt;<span class="kw">cells</span>&gt;
        &lt;<span class="kw">Text</span> text=<span class="str">"{SalesOrderItem}"</span>/&gt;
        &lt;<span class="kw">Text</span> text=<span class="str">"{Material}"</span>/&gt;
        &lt;<span class="kw">ObjectNumber</span> number=<span class="str">"{NetAmount}"</span> unit=<span class="str">"{Currency}"</span>/&gt;
      &lt;/<span class="kw">cells</span>&gt;
    &lt;/<span class="kw">ColumnListItem</span>&gt;
  &lt;/<span class="kw">items</span>&gt;
&lt;/<span class="kw">Table</span>&gt;`})]})]}),t.jsxs(I,{id:"ch-4",eyebrow:"Chapter 04 · UI5",title:"Controllers",readTime:"14 min read",...s("ch-4"),children:[t.jsxs("p",{children:["Each view has a corresponding controller. Controllers extend ",t.jsx("code",{children:"sap.ui.core.mvc.Controller"})," and provide lifecycle hooks: ",t.jsx("code",{children:"onInit"})," (after view creation), ",t.jsx("code",{children:"onBeforeRendering"}),", ",t.jsx("code",{children:"onAfterRendering"}),", ",t.jsx("code",{children:"onExit"})," (before destruction). Use a BaseController for shared functionality (navigation, model access) that all controllers inherit."]}),t.jsxs(M,{tabs:["BaseController","List Controller"],children:[t.jsx(w,{lang:"JavaScript",title:"controller/BaseController.js",children:`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/core/mvc/Controller"</span>,
  <span class="str">"sap/ui/core/routing/History"</span>
], <span class="kw">function</span>(Controller, History) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> Controller.extend(
    <span class="str">"com.myco.salesorders.controller.BaseController"</span>, {

    getRouter: <span class="kw">function</span>() {
      <span class="kw">return</span> <span class="kw">this</span>.getOwnerComponent().getRouter();
    },
    getModel: <span class="kw">function</span>(sName) {
      <span class="kw">return</span> <span class="kw">this</span>.getView().getModel(sName);
    },
    setModel: <span class="kw">function</span>(oModel, sName) {
      <span class="kw">return</span> <span class="kw">this</span>.getView().setModel(oModel, sName);
    },
    getResourceBundle: <span class="kw">function</span>() {
      <span class="kw">return</span> <span class="kw">this</span>.getOwnerComponent()
        .getModel(<span class="str">"i18n"</span>).getResourceBundle();
    },
    onNavBack: <span class="kw">function</span>() {
      <span class="kw">var</span> sPrev = History.getInstance().getPreviousHash();
      <span class="kw">if</span> (sPrev !== undefined) {
        window.history.go(-<span class="num">1</span>);
      } <span class="kw">else</span> {
        <span class="kw">this</span>.getRouter().navTo(<span class="str">"SalesOrderList"</span>, {}, <span class="kw">true</span>);
      }
    }
  });
});`}),t.jsx(w,{lang:"JavaScript",title:"controller/SalesOrderList.controller.js",children:`<span class="kw">sap.ui.define</span>([
  <span class="str">"./BaseController"</span>,
  <span class="str">"sap/ui/model/Filter"</span>,
  <span class="str">"sap/ui/model/FilterOperator"</span>
], <span class="kw">function</span>(BaseController, Filter, FilterOperator) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> BaseController.extend(
    <span class="str">"com.myco.salesorders.controller.SalesOrderList"</span>, {

    onInit: <span class="kw">function</span>() {
      <span class="kw">this</span>.getRouter()
        .getRoute(<span class="str">"SalesOrderList"</span>)
        .attachPatternMatched(<span class="kw">this</span>._onRouteMatched, <span class="kw">this</span>);
    },

    _onRouteMatched: <span class="kw">function</span>() {
      <span class="kw">this</span>.getView().bindElement({ path: <span class="str">"/"</span> });
    },

    onOrderSelected: <span class="kw">function</span>(oEvent) {
      <span class="kw">var</span> oCtx = oEvent.getParameter(<span class="str">"listItem"</span>).getBindingContext();
      <span class="kw">this</span>.getRouter().navTo(<span class="str">"SalesOrderDetail"</span>, {
        salesOrderId: oCtx.getProperty(<span class="str">"SalesOrder"</span>)
      });
    },

    onSearchOrders: <span class="kw">function</span>(oEvent) {
      <span class="kw">var</span> sQuery   = oEvent.getParameter(<span class="str">"query"</span>);
      <span class="kw">var</span> oBinding = <span class="kw">this</span>.byId(<span class="str">"orderList"</span>).getBinding(<span class="str">"items"</span>);
      <span class="kw">var</span> aFilters = sQuery ? [<span class="kw">new</span> Filter({
        filters: [
          <span class="kw">new</span> Filter(<span class="str">"SalesOrder"</span>,     FilterOperator.Contains, sQuery),
          <span class="kw">new</span> Filter(<span class="str">"SoldToPartyName"</span>, FilterOperator.Contains, sQuery)
        ],
        and: <span class="kw">false</span>
      })] : [];
      oBinding.filter(aFilters);
    }
  });
});`})]})]}),t.jsxs(I,{id:"ch-5",eyebrow:"Chapter 05 · UI5",title:"Data Binding",readTime:"16 min read",...s("ch-5"),children:[t.jsxs("p",{children:["SAPUI5 supports four binding modes: ",t.jsx("strong",{children:"Property binding"})," (single value), ",t.jsx("strong",{children:"Aggregation binding"})," (list of items), ",t.jsx("strong",{children:"Element binding"})," (bind a control to an object), and ",t.jsx("strong",{children:"Expression binding"})," (inline JavaScript-like expression). The binding mode (OneWay, TwoWay, OneTime) determines how model changes propagate to the view and back."]}),t.jsxs(M,{tabs:["Property Binding","Expression Binding","Element Binding"],children:[t.jsx(w,{lang:"XML",title:"Property binding syntax variants",children:`<span class="cmt">&lt;!-- Simple binding --&gt;</span>
&lt;<span class="kw">Text</span> text=<span class="str">"{SalesOrder}"</span>/&gt;

<span class="cmt">&lt;!-- With type (two-way date binding) --&gt;</span>
&lt;<span class="kw">DatePicker</span>
  value=<span class="str">"{path:'OrderDate', type:'sap.ui.model.type.Date',
    formatOptions:{style:'medium',strictParsing:true}}"</span>/&gt;

<span class="cmt">&lt;!-- Composite binding: two model paths merged --&gt;</span>
&lt;<span class="kw">Text</span> text=<span class="str">"{parts:[{path:'NetAmount'},{path:'Currency'}],
  type:'sap.ui.model.type.Currency',
  formatOptions:{showMeasure:true}}"</span>/&gt;

<span class="cmt">&lt;!-- Named model binding (model prefix) --&gt;</span>
&lt;<span class="kw">Button</span>
  text=<span class="str">"{i18n&gt;createOrder}"</span>
  enabled=<span class="str">"{appView&gt;/editMode}"</span>/&gt;`}),t.jsx(w,{lang:"XML",title:"Expression binding",children:`<span class="cmt">&lt;!-- Expression binding: inline condition --&gt;</span>
&lt;<span class="kw">Text</span> text=<span class="str">"{= \${OverallStatus} === 'A' ? 'Accepted' : 'Pending' }"</span>/&gt;

<span class="cmt">&lt;!-- Visibility based on model value --&gt;</span>
&lt;<span class="kw">Button</span> text=<span class="str">"Delete"</span>
  visible=<span class="str">"{= \${IsActiveEntity} === true }"</span>/&gt;

<span class="cmt">&lt;!-- Concatenation without formatter --&gt;</span>
&lt;<span class="kw">Title</span>
  text=<span class="str">"{= 'Order: ' + \${SalesOrder} + ' — ' + \${SoldToPartyName} }"</span>/&gt;

<span class="cmt">&lt;!-- Compare with named model --&gt;</span>
&lt;<span class="kw">Input</span>
  editable=<span class="str">"{= \${appView&gt;/editMode} === true }"</span>
  value=<span class="str">"{SoldToParty}"</span>/&gt;`}),t.jsx(w,{lang:"JavaScript",title:"Element binding (bindElement)",children:`<span class="cmt">// Bind entire view to a single entity</span>
<span class="kw">var</span> sPath = <span class="kw">this</span>.getModel().createKey(<span class="str">"SalesOrderSet"</span>, {
  SalesOrder: sSalesOrderId
});

<span class="kw">this</span>.getView().bindElement({
  path: <span class="str">"/"</span> + sPath,
  events: {
    dataRequested: <span class="kw">function</span>() {
      <span class="kw">this</span>.getModel(<span class="str">"appView"</span>).setProperty(<span class="str">"/busy"</span>, <span class="kw">true</span>);
    }.bind(<span class="kw">this</span>),
    dataReceived: <span class="kw">function</span>() {
      <span class="kw">this</span>.getModel(<span class="str">"appView"</span>).setProperty(<span class="str">"/busy"</span>, <span class="kw">false</span>);
    }.bind(<span class="kw">this</span>),
    change: <span class="kw">this</span>._onBindingChange.bind(<span class="kw">this</span>)
  }
});

_onBindingChange: <span class="kw">function</span>() {
  <span class="kw">if</span> (!<span class="kw">this</span>.getView().getBindingContext()) {
    <span class="kw">this</span>.getRouter().getTargets().display(<span class="str">"notFound"</span>);
  }
}`})]})]}),t.jsxs(I,{id:"ch-6",eyebrow:"Chapter 06 · UI5",title:"OData V4 Model",readTime:"18 min read",...s("ch-6"),children:[t.jsxs("p",{children:["The ",t.jsx("code",{children:"sap.ui.model.odata.v4.ODataModel"})," is the modern OData model for SAPUI5. All operations are asynchronous, batch mode is the default, and contexts are the primary interaction objects. The V4 model supports server-driven paging, ",t.jsx("code",{children:"$apply"})," queries, and deep entity operations. Unlike V2, the V4 model does not have a separate RequestQueue — it uses group IDs for batching."]}),t.jsxs(M,{tabs:["Model in manifest","Context API","Actions"],children:[t.jsx(w,{lang:"JSON",title:"OData V4 model in manifest.json",children:`{
  <span class="str">"sap.app"</span>: {
    <span class="str">"dataSources"</span>: {
      <span class="str">"mainService"</span>: {
        <span class="str">"uri"</span>: <span class="str">"/sap/opu/odata4/sap/z_sales_srv/srvd/sap/z_sales/0001/"</span>,
        <span class="str">"type"</span>: <span class="str">"OData"</span>,
        <span class="str">"settings"</span>: { <span class="str">"odataVersion"</span>: <span class="str">"4.0"</span> }
      }
    }
  },
  <span class="str">"sap.ui5"</span>: {
    <span class="str">"models"</span>: {
      <span class="str">""</span>: {
        <span class="str">"dataSource"</span>: <span class="str">"mainService"</span>,
        <span class="str">"preload"</span>: <span class="kw">true</span>,
        <span class="str">"settings"</span>: {
          <span class="str">"synchronizationMode"</span>: <span class="str">"None"</span>,
          <span class="str">"operationMode"</span>: <span class="str">"Server"</span>,
          <span class="str">"autoExpandSelect"</span>: <span class="kw">true</span>,
          <span class="str">"earlyRequests"</span>: <span class="kw">true</span>,
          <span class="str">"groupId"</span>: <span class="str">"$auto"</span>
        }
      }
    }
  }
}`}),t.jsx(w,{lang:"JavaScript",title:"V4 Context API — create, update, delete",children:`<span class="cmt">// Get list binding from a table</span>
<span class="kw">var</span> oListBinding = <span class="kw">this</span>.byId(<span class="str">"orderTable"</span>).getBinding(<span class="str">"rows"</span>);

<span class="cmt">// Create new entity (local until submitBatch)</span>
<span class="kw">var</span> oCtx = oListBinding.create({
  SoldToParty: <span class="str">"0000001000"</span>,
  SalesOrganization: <span class="str">"1000"</span>
}, <span class="kw">true</span>);  <span class="cmt">// bAtEnd = true</span>

<span class="cmt">// Submit batch — sends CREATE request to server</span>
<span class="kw">this</span>.getModel().submitBatch(<span class="str">"$auto"</span>).then(<span class="kw">function</span>() {
  console.log(<span class="str">"Created:"</span>, oCtx.getProperty(<span class="str">"SalesOrder"</span>));
});

<span class="cmt">// Delete entity</span>
oCtx.delete(<span class="str">"$auto"</span>).catch(<span class="kw">function</span>(oError) {
  sap.m.MessageBox.error(oError.message);
});

<span class="cmt">// Modify property (batched automatically)</span>
oCtx.setProperty(<span class="str">"SoldToParty"</span>, <span class="str">"0000002000"</span>);
<span class="kw">this</span>.getModel().submitBatch(<span class="str">"$auto"</span>);`}),t.jsx(w,{lang:"JavaScript",title:"Bound action execution (V4)",children:`<span class="kw">onConfirmOrder</span>: <span class="kw">function</span>(oEvent) {
  <span class="kw">var</span> oCtx = oEvent.getSource().getBindingContext();

  <span class="kw">var</span> oAction = <span class="kw">this</span>.getModel()
    .bindContext(<span class="str">"com.sap.ns.SalesOrderService.SalesOrder_Confirm(...)"</span>,
      oCtx, { $$inheritExpandSelect: <span class="kw">true</span> });

  oAction.execute().then(<span class="kw">function</span>() {
    <span class="kw">var</span> sStatus = oAction.getBoundContext()
      .getProperty(<span class="str">"OverallStatus"</span>);
    sap.m.MessageToast.show(<span class="str">"Confirmed: "</span> + sStatus);
  }).catch(<span class="kw">function</span>(oError) {
    sap.m.MessageBox.error(oError.message);
  });
}`})]})]}),t.jsxs(I,{id:"ch-7",eyebrow:"Chapter 07 · UI5",title:"Routing & Navigation",readTime:"14 min read",...s("ch-7"),children:[t.jsx("p",{children:"SAPUI5 routing is configuration-driven via manifest.json. Routes define URL patterns with parameters; targets define which view to display. The router matches the browser hash to a route, instantiates the target view, and fires pattern-matched events. Navigation passes parameters via the URL hash — never via global state or controller references."}),t.jsxs(M,{tabs:["Routing Config","Navigation Code"],children:[t.jsx(w,{lang:"JSON",title:"manifest.json — routing section",children:`<span class="str">"routing"</span>: {
  <span class="str">"config"</span>: {
    <span class="str">"routerClass"</span>: <span class="str">"sap.m.routing.Router"</span>,
    <span class="str">"viewType"</span>: <span class="str">"XML"</span>,
    <span class="str">"viewPath"</span>: <span class="str">"com.myco.salesorders.view"</span>,
    <span class="str">"controlId"</span>: <span class="str">"app"</span>,
    <span class="str">"controlAggregation"</span>: <span class="str">"pages"</span>,
    <span class="str">"bypassed"</span>: { <span class="str">"target"</span>: <span class="str">"notFound"</span> }
  },
  <span class="str">"routes"</span>: [
    { <span class="str">"name"</span>: <span class="str">"SalesOrderList"</span>,
      <span class="str">"pattern"</span>: <span class="str">""</span>,
      <span class="str">"target"</span>: <span class="str">"SalesOrderList"</span> },
    { <span class="str">"name"</span>: <span class="str">"SalesOrderDetail"</span>,
      <span class="str">"pattern"</span>: <span class="str">"SalesOrderSet({salesOrderId})"</span>,
      <span class="str">"target"</span>: <span class="str">"SalesOrderDetail"</span> }
  ],
  <span class="str">"targets"</span>: {
    <span class="str">"SalesOrderList"</span>: {
      <span class="str">"viewName"</span>: <span class="str">"SalesOrderList"</span>, <span class="str">"viewLevel"</span>: <span class="num">1</span>
    },
    <span class="str">"SalesOrderDetail"</span>: {
      <span class="str">"viewName"</span>: <span class="str">"SalesOrderDetail"</span>, <span class="str">"viewLevel"</span>: <span class="num">2</span>
    },
    <span class="str">"notFound"</span>: { <span class="str">"viewName"</span>: <span class="str">"NotFound"</span> }
  }
}`}),t.jsx(w,{lang:"JavaScript",title:"Navigation patterns in controllers",children:`<span class="cmt">// Navigate forward (pushes to browser history)</span>
<span class="kw">this</span>.getRouter().navTo(<span class="str">"SalesOrderDetail"</span>, {
  salesOrderId: encodeURIComponent(
    <span class="str">"SalesOrderSet(SalesOrder='0000000100',IsActiveEntity=true)"</span>)
});

<span class="cmt">// Navigate, replacing current history entry</span>
<span class="kw">this</span>.getRouter().navTo(<span class="str">"SalesOrderList"</span>, {}, <span class="kw">true</span>);

<span class="cmt">// Receive parameters in target controller</span>
onInit: <span class="kw">function</span>() {
  <span class="kw">this</span>.getRouter()
    .getRoute(<span class="str">"SalesOrderDetail"</span>)
    .attachPatternMatched(<span class="kw">this</span>._onRouteMatched, <span class="kw">this</span>);
},

_onRouteMatched: <span class="kw">function</span>(oEvent) {
  <span class="kw">var</span> sOrderId = decodeURIComponent(
    oEvent.getParameter(<span class="str">"arguments"</span>).salesOrderId);
  <span class="kw">this</span>.getView().bindElement({
    path: <span class="str">"/"</span> + sOrderId,
    parameters: {
      <span class="str">$expand</span>: { Items: { <span class="str">$select</span>: [<span class="str">"SalesOrderItem"</span>,<span class="str">"Material"</span>] } },
      <span class="str">$select</span>: [<span class="str">"SalesOrder"</span>,<span class="str">"SoldToPartyName"</span>,<span class="str">"NetAmount"</span>]
    }
  });
}`})]})]}),t.jsxs(I,{id:"ch-8",eyebrow:"Chapter 08 · UI5",title:"Custom Controls",readTime:"16 min read",...s("ch-8"),children:[t.jsxs("p",{children:["Custom controls extend ",t.jsx("code",{children:"sap.ui.core.Control"})," and define their own properties, aggregations, events, and a ",t.jsx("code",{children:"renderer"})," function that writes HTML. Custom controls integrate with SAPUI5's rendering lifecycle, data binding, and theme system. Use the RenderManager API (apiVersion: 2) for DOM output — never write to ",t.jsx("code",{children:"document"})," directly from a renderer."]}),t.jsx(w,{lang:"JavaScript",title:"control/StatusBadge.js — minimal custom control",tags:["Custom Control"],children:`<span class="kw">sap.ui.define</span>([<span class="str">"sap/ui/core/Control"</span>], <span class="kw">function</span>(Control) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> Control.extend(
    <span class="str">"com.myco.salesorders.control.StatusBadge"</span>, {
    metadata: {
      properties: {
        text:        { type: <span class="str">"string"</span>,  defaultValue: <span class="str">""</span> },
        status:      { type: <span class="str">"string"</span>,  defaultValue: <span class="str">"None"</span> },
        interactive: { type: <span class="str">"boolean"</span>, defaultValue: <span class="kw">false</span> }
      },
      events: { press: {} }
    },

    renderer: {
      apiVersion: <span class="num">2</span>,
      render: <span class="kw">function</span>(oRm, oCtrl) {
        oRm.openStart(<span class="str">"span"</span>, oCtrl);
        oRm.class(<span class="str">"statusBadge"</span>);
        oRm.class(<span class="str">"statusBadge--"</span> + oCtrl.getStatus().toLowerCase());
        <span class="kw">if</span> (oCtrl.getInteractive()) {
          oRm.attr(<span class="str">"tabindex"</span>, <span class="str">"0"</span>);
          oRm.attr(<span class="str">"role"</span>, <span class="str">"button"</span>);
        }
        oRm.openEnd();
        oRm.text(oCtrl.getText());
        oRm.close(<span class="str">"span"</span>);
      }
    },

    ontap: <span class="kw">function</span>() {
      <span class="kw">if</span> (<span class="kw">this</span>.getInteractive()) { <span class="kw">this</span>.firePress(); }
    }
  });
});`}),t.jsx(j,{type:"tip",title:"Use apiVersion: 2 in all new controls",children:t.jsxs("p",{children:["The ",t.jsx("code",{children:"apiVersion: 2"})," flag on the renderer enables incremental DOM updates (re-rendering only changed parts). It also enables the semantic rendering API (",t.jsx("code",{children:"oRm.openStart"}),", ",t.jsx("code",{children:"oRm.attr"}),", ",t.jsx("code",{children:"oRm.class"}),") which is safer than the legacy string-concatenation approach and required for the SAPUI5 evolution towards virtual DOM rendering."]})})]}),t.jsxs(I,{id:"ch-9",eyebrow:"Chapter 09 · UI5",title:"Fragments & Dialogs",readTime:"12 min read",...s("ch-9"),children:[t.jsxs("p",{children:["Fragments are reusable UI snippets — like views but without their own controller. They are used for dialogs, popovers, and shared UI structures. Dialogs must be loaded lazily (not at startup) and the fragment must be added as a dependent of the view to participate in the view's model and lifecycle. The modern ",t.jsx("code",{children:"Fragment.load()"})," API returns a Promise."]}),t.jsxs(M,{tabs:["Fragment XML","Load Fragment"],children:[t.jsx(w,{lang:"XML",title:"fragment/ConfirmDialog.fragment.xml",children:`&lt;<span class="kw">core:FragmentDefinition</span>
  xmlns=<span class="str">"sap.m"</span>
  xmlns:core=<span class="str">"sap.ui.core"</span>&gt;
  &lt;<span class="kw">Dialog</span>
    id=<span class="str">"confirmDialog"</span>
    title=<span class="str">"Confirm Order"</span>
    type=<span class="str">"Message"</span>
    state=<span class="str">"Warning"</span>&gt;
    &lt;<span class="kw">content</span>&gt;
      &lt;<span class="kw">Text</span>
        text=<span class="str">"{= 'Confirm order ' + \${SalesOrder} + '?' }"</span>/&gt;
    &lt;/<span class="kw">content</span>&gt;
    &lt;<span class="kw">beginButton</span>&gt;
      &lt;<span class="kw">Button</span> text=<span class="str">"Confirm"</span> type=<span class="str">"Emphasized"</span>
        press=<span class="str">".onConfirmPress"</span>/&gt;
    &lt;/<span class="kw">beginButton</span>&gt;
    &lt;<span class="kw">endButton</span>&gt;
      &lt;<span class="kw">Button</span> text=<span class="str">"Cancel"</span> press=<span class="str">".onCancelPress"</span>/&gt;
    &lt;/<span class="kw">endButton</span>&gt;
  &lt;/<span class="kw">Dialog</span>&gt;
&lt;/<span class="kw">core:FragmentDefinition</span>&gt;`}),t.jsx(w,{lang:"JavaScript",title:"Loading fragment lazily in controller",children:`<span class="kw">sap.ui.define</span>([
  <span class="str">"./BaseController"</span>,
  <span class="str">"sap/ui/core/Fragment"</span>
], <span class="kw">function</span>(BaseController, Fragment) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> BaseController.extend(<span class="str">"...SalesOrderDetail"</span>, {

    onOpenConfirmDialog: <span class="kw">function</span>(oEvent) {
      <span class="kw">var</span> oCtx = oEvent.getSource().getBindingContext();
      <span class="kw">var</span> oView = <span class="kw">this</span>.getView();

      <span class="kw">if</span> (!<span class="kw">this</span>._oDialog) {
        Fragment.load({
          id: oView.getId(),
          name: <span class="str">"com.myco.salesorders.fragment.ConfirmDialog"</span>,
          controller: <span class="kw">this</span>
        }).then(<span class="kw">function</span>(oDialog) {
          <span class="kw">this</span>._oDialog = oDialog;
          oView.addDependent(oDialog);
          oDialog.setBindingContext(oCtx);
          oDialog.open();
        }.bind(<span class="kw">this</span>));
      } <span class="kw">else</span> {
        <span class="kw">this</span>._oDialog.setBindingContext(oCtx);
        <span class="kw">this</span>._oDialog.open();
      }
    },

    onConfirmPress: <span class="kw">function</span>() { <span class="kw">this</span>._oDialog.close(); },
    onCancelPress: <span class="kw">function</span>() { <span class="kw">this</span>._oDialog.close(); },

    onExit: <span class="kw">function</span>() {
      <span class="kw">if</span> (<span class="kw">this</span>._oDialog) { <span class="kw">this</span>._oDialog.destroy(); }
    }
  });
});`})]})]}),t.jsxs(I,{id:"ch-10",eyebrow:"Chapter 10 · UI5",title:"Formatters & Data Types",readTime:"14 min read",...s("ch-10"),children:[t.jsxs("p",{children:[t.jsx("strong",{children:"Formatters"})," are functions that transform model values for display (one-way). ",t.jsx("strong",{children:"Data Types"})," extend ",t.jsx("code",{children:"sap.ui.model.SimpleType"})," to provide two-way transformation with validation — format for display AND parse back to model format. Use types for editable fields; use formatters for read-only display."]}),t.jsxs(M,{tabs:["Formatter","Custom Type","Usage in View"],children:[t.jsx(w,{lang:"JavaScript",title:"model/formatter.js",children:`<span class="kw">sap.ui.define</span>([], <span class="kw">function</span>() {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> {
    <span class="cmt">// Status code → localized text</span>
    statusText: <span class="kw">function</span>(sStatus) {
      <span class="kw">var</span> oBundle = <span class="kw">this</span>.getOwnerComponent()
        .getModel(<span class="str">"i18n"</span>).getResourceBundle();
      <span class="kw">switch</span> (sStatus) {
        <span class="kw">case</span> <span class="str">"A"</span>: <span class="kw">return</span> oBundle.getText(<span class="str">"statusAccepted"</span>);
        <span class="kw">case</span> <span class="str">"E"</span>: <span class="kw">return</span> oBundle.getText(<span class="str">"statusError"</span>);
        <span class="kw">default</span>:  <span class="kw">return</span> sStatus;
      }
    },

    <span class="cmt">// Criticality integer → ValueState string</span>
    criticalityToState: <span class="kw">function</span>(n) {
      <span class="kw">return</span> { <span class="num">1</span>:<span class="str">"Error"</span>, <span class="num">2</span>:<span class="str">"Warning"</span>, <span class="num">3</span>:<span class="str">"Success"</span> }[n] || <span class="str">"None"</span>;
    },

    <span class="cmt">// Byte size → human readable</span>
    fileSize: <span class="kw">function</span>(n) {
      <span class="kw">if</span> (!n) <span class="kw">return</span> <span class="str">"0 B"</span>;
      <span class="kw">var</span> u = [<span class="str">"B"</span>,<span class="str">"KB"</span>,<span class="str">"MB"</span>,<span class="str">"GB"</span>];
      <span class="kw">var</span> i = Math.floor(Math.log(n) / Math.log(<span class="num">1024</span>));
      <span class="kw">return</span> (n / Math.pow(<span class="num">1024</span>, i)).toFixed(<span class="num">2</span>) + <span class="str">" "</span> + u[i];
    }
  };
});`}),t.jsx(w,{lang:"JavaScript",title:"type/SalesOrderNumber.js — custom SimpleType",children:`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/model/SimpleType"</span>,
  <span class="str">"sap/ui/model/ValidateException"</span>
], <span class="kw">function</span>(SimpleType, ValidateException) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> SimpleType.extend(
    <span class="str">"com.myco.salesorders.type.SalesOrderNumber"</span>, {

    <span class="cmt">// Model value → display (strip leading zeros)</span>
    formatValue: <span class="kw">function</span>(s) {
      <span class="kw">return</span> s ? s.replace(<span class="str">/^0+/</span>, <span class="str">""</span>) : <span class="str">""</span>;
    },

    <span class="cmt">// Display → model (re-add leading zeros)</span>
    parseValue: <span class="kw">function</span>(s) {
      <span class="kw">return</span> s.padStart(<span class="num">10</span>, <span class="str">"0"</span>);
    },

    <span class="cmt">// Validate (after parseValue)</span>
    validateValue: <span class="kw">function</span>(s) {
      <span class="kw">if</span> (!s || s.length !== <span class="num">10</span> || isNaN(s)) {
        <span class="kw">throw new</span> ValidateException(
          <span class="str">"Sales order must be a 10-digit number"</span>);
      }
    }
  });
});`}),t.jsx(w,{lang:"XML",title:"Formatter and type usage in view",children:`<span class="cmt">&lt;!-- Formatter: reference via '.formatter.methodName' --&gt;</span>
&lt;<span class="kw">ObjectStatus</span>
  text=<span class="str">"{path:'OverallStatus', formatter:'.formatter.statusText'}"</span>
  state=<span class="str">"{path:'Criticality', formatter:'.formatter.criticalityToState'}"</span>/&gt;

<span class="cmt">&lt;!-- Custom type --&gt;</span>
&lt;<span class="kw">Input</span> value=<span class="str">"{path:'SalesOrder',
  type:'com.myco.salesorders.type.SalesOrderNumber'}"</span>/&gt;

<span class="cmt">&lt;!-- Built-in Currency type --&gt;</span>
&lt;<span class="kw">Text</span> text=<span class="str">"{parts:[{path:'NetAmount'},{path:'Currency'}],
  type:'sap.ui.model.type.Currency',
  formatOptions:{showMeasure:false, decimals:2}}"</span>/&gt;`})]})]}),t.jsxs(I,{id:"ch-11",eyebrow:"Chapter 11 · UI5",title:"i18n & Localization",readTime:"10 min read",...s("ch-11"),children:[t.jsxs("p",{children:["SAPUI5 uses Java-style ",t.jsx("code",{children:".properties"})," files for internationalization. The i18n ResourceModel loads the appropriate locale file based on the browser language. Locale-specific files only need to contain the overrides; the base ",t.jsx("code",{children:"i18n.properties"})," serves as the fallback. Placeholders use ",t.jsx("code",{children:"{0}"}),", ",t.jsx("code",{children:"{1}"})," syntax."]}),t.jsxs(M,{tabs:["Properties File","Usage"],children:[t.jsx(w,{lang:"Properties",title:"i18n/i18n.properties",children:`<span class="cmt"># App Title</span>
appTitle=Sales Orders

<span class="cmt"># Page Titles</span>
titleListPage=Sales Order List
titleDetailPage=Sales Order {0}

<span class="cmt"># Buttons</span>
btnCreate=Create
btnConfirm=Confirm
btnCancel=Cancel
btnDelete=Delete

<span class="cmt"># Status texts</span>
statusAccepted=Accepted
statusPending=Pending
statusError=Error

<span class="cmt"># Messages with placeholders</span>
msgConfirmDelete=Delete sales order {0}?
msgSuccess=Sales order {0} confirmed.

<span class="cmt"># Field Labels</span>
lblSalesOrder=Sales Order
lblCustomer=Customer
lblNetAmount=Net Amount
lblOrderDate=Order Date`}),t.jsx(w,{lang:"JavaScript",title:"Declaring and using i18n model",children:`<span class="cmt">// manifest.json: declare ResourceModel</span>
<span class="str">"models"</span>: {
  <span class="str">"i18n"</span>: {
    <span class="str">"type"</span>: <span class="str">"sap.ui.model.resource.ResourceModel"</span>,
    <span class="str">"settings"</span>: {
      <span class="str">"bundleName"</span>: <span class="str">"com.myco.salesorders.i18n.i18n"</span>,
      <span class="str">"supportedLocales"</span>: [<span class="str">""</span>, <span class="str">"de"</span>, <span class="str">"fr"</span>, <span class="str">"ja"</span>],
      <span class="str">"fallbackLocale"</span>: <span class="str">""</span>
    }
  }
}

<span class="cmt">// Controller: get resource bundle from BaseController helper</span>
<span class="kw">var</span> oBundle = <span class="kw">this</span>.getResourceBundle();

<span class="cmt">// Simple key</span>
oBundle.getText(<span class="str">"btnCreate"</span>);                          <span class="cmt">// "Create"</span>

<span class="cmt">// With parameter substitution</span>
oBundle.getText(<span class="str">"titleDetailPage"</span>, [sSalesOrder]);    <span class="cmt">// "Sales Order 0000000100"</span>
oBundle.getText(<span class="str">"msgConfirmDelete"</span>, [sSalesOrder]);  <span class="cmt">// "Delete sales order 0000000100?"</span>

<span class="cmt">// XML view: binding syntax</span>
<span class="cmt">// &lt;Title text="{i18n&gt;appTitle}"/&gt;</span>
<span class="cmt">// &lt;Button text="{i18n&gt;btnCreate}"/&gt;</span>`})]})]}),t.jsxs(I,{id:"ch-12",eyebrow:"Chapter 12 · UI5",title:"QUnit & OPA5 Testing",readTime:"18 min read",...s("ch-12"),children:[t.jsxs("p",{children:[t.jsx("strong",{children:"QUnit"})," tests SAPUI5 units (formatters, types, controller methods) in isolation — fast, synchronous, no rendering needed. ",t.jsx("strong",{children:"OPA5"})," (One Page Acceptance Tests) automates user journeys in a real browser — it finds controls, interacts with them, and asserts on UI state. The Page Object pattern in OPA5 makes tests maintainable: actions and assertions live in page objects, journeys orchestrate them."]}),t.jsxs(M,{tabs:["QUnit Test","OPA5 Page Object","OPA5 Journey"],children:[t.jsx(w,{lang:"JavaScript",title:"test/unit/formatter.qunit.js",children:`<span class="kw">sap.ui.define</span>([
  <span class="str">"com/myco/salesorders/model/formatter"</span>,
  <span class="str">"sap/ui/model/resource/ResourceModel"</span>
], <span class="kw">function</span>(formatter, ResourceModel) {
  <span class="str">"use strict"</span>;

  QUnit.module(<span class="str">"formatter.statusText"</span>, {
    beforeEach: <span class="kw">function</span>() {
      <span class="kw">this</span>.oRM = <span class="kw">new</span> ResourceModel({
        bundleUrl: <span class="str">"../../i18n/i18n.properties"</span>
      });
      <span class="kw">this</span>.fn = formatter.statusText.bind({
        getOwnerComponent: () => ({
          getModel: () => ({
            getResourceBundle: () => <span class="kw">this</span>.oRM.getResourceBundle()
          })
        })
      });
    },
    afterEach: <span class="kw">function</span>() { <span class="kw">this</span>.oRM.destroy(); }
  });

  QUnit.test(<span class="str">"Accepted status"</span>, <span class="kw">function</span>(assert) {
    assert.strictEqual(<span class="kw">this</span>.fn(<span class="str">"A"</span>), <span class="str">"Accepted"</span>);
  });
  QUnit.test(<span class="str">"Error status"</span>, <span class="kw">function</span>(assert) {
    assert.strictEqual(<span class="kw">this</span>.fn(<span class="str">"E"</span>), <span class="str">"Error"</span>);
  });
  QUnit.test(<span class="str">"Unknown status returns raw value"</span>, <span class="kw">function</span>(assert) {
    assert.strictEqual(<span class="kw">this</span>.fn(<span class="str">"X"</span>), <span class="str">"X"</span>);
  });
});`}),t.jsx(w,{lang:"JavaScript",title:"test/integration/pages/SalesOrderList.js",children:`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/test/Opa5"</span>,
  <span class="str">"sap/ui/test/actions/Press"</span>,
  <span class="str">"sap/ui/test/actions/EnterText"</span>,
  <span class="str">"sap/ui/test/matchers/AggregationLengthEquals"</span>,
  <span class="str">"sap/ui/test/matchers/I18NText"</span>
], <span class="kw">function</span>(Opa5, Press, EnterText,
    AggregationLengthEquals, I18NText) {
  <span class="str">"use strict"</span>;

  Opa5.createPageObjects({
    onTheSalesOrderListPage: {
      actions: {
        iPressCreateButton: <span class="kw">function</span>() {
          <span class="kw">return</span> <span class="kw">this</span>.waitFor({
            viewName: <span class="str">"SalesOrderList"</span>,
            controlType: <span class="str">"sap.m.Button"</span>,
            matchers: <span class="kw">new</span> I18NText({
              propertyName: <span class="str">"text"</span>, key: <span class="str">"btnCreate"</span>
            }),
            actions: <span class="kw">new</span> Press(),
            errorMessage: <span class="str">"Create button not found"</span>
          });
        },
        iSearchFor: <span class="kw">function</span>(sQuery) {
          <span class="kw">return</span> <span class="kw">this</span>.waitFor({
            id: <span class="str">"searchField"</span>,
            viewName: <span class="str">"SalesOrderList"</span>,
            actions: <span class="kw">new</span> EnterText({
              text: sQuery, pressEnterKey: <span class="kw">true</span>
            }),
            errorMessage: <span class="str">"Search field not found"</span>
          });
        }
      },
      assertions: {
        iSeeNOrdersInList: <span class="kw">function</span>(n) {
          <span class="kw">return</span> <span class="kw">this</span>.waitFor({
            id: <span class="str">"orderList"</span>,
            viewName: <span class="str">"SalesOrderList"</span>,
            matchers: <span class="kw">new</span> AggregationLengthEquals({
              name: <span class="str">"items"</span>, length: n
            }),
            success: <span class="kw">function</span>() {
              Opa5.assert.ok(<span class="kw">true</span>, <span class="str">"Saw "</span> + n + <span class="str">" orders"</span>);
            },
            errorMessage: <span class="str">"Did not see "</span> + n + <span class="str">" orders"</span>
          });
        }
      }
    }
  });
});`}),t.jsx(w,{lang:"JavaScript",title:"test/integration/CreateOrderJourney.js",children:`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/test/opaQunit"</span>,
  <span class="str">"./pages/SalesOrderList"</span>,
  <span class="str">"./pages/SalesOrderDetail"</span>
], <span class="kw">function</span>(opaTest) {
  <span class="str">"use strict"</span>;

  QUnit.module(<span class="str">"Create Sales Order Journey"</span>);

  opaTest(<span class="str">"Should navigate to create page"</span>,
    <span class="kw">function</span>(Given, When, Then) {
    Given.iStartMyApp();
    When.onTheSalesOrderListPage.iPressCreateButton();
    Then.onTheSalesOrderDetailPage.iSeeCreateForm();
    Then.iTeardownMyApp();
  });

  opaTest(<span class="str">"Should filter by search query"</span>,
    <span class="kw">function</span>(Given, When, Then) {
    Given.iStartMyApp();
    When.onTheSalesOrderListPage.iSearchFor(<span class="str">"Bike"</span>);
    Then.onTheSalesOrderListPage.iSeeNOrdersInList(<span class="num">3</span>);
    Then.iTeardownMyApp();
  });
});`})]}),t.jsx(j,{type:"tip",title:"OPA5 polling and timeouts",children:t.jsxs("p",{children:["OPA5's ",t.jsx("code",{children:"waitFor"})," polls every 400ms by default and times out after 15 seconds. For slow-loading backend data in integration tests, increase the timeout: ",t.jsxs("code",{children:["Opa5.extendConfig(","{ timeout: 30, pollingInterval: 500 }",")"]}),". For CI environments without a backend, use MockServer (",t.jsx("code",{children:"sap.ui.core.util.MockServer"}),") to serve local JSON fixture data against the metadata document."]})})]})]})}const rr=[{id:"abap",path:"/abap",label:"ABAP",color:"#F0A500",chapters:10},{id:"cds",path:"/cds",label:"CDS",color:"#1ABC9C",chapters:10},{id:"rap",path:"/rap",label:"RAP",color:"#00C8FF",chapters:12},{id:"odata",path:"/odata",label:"OData",color:"#2ECC71",chapters:10},{id:"fiori",path:"/fiori",label:"Fiori",color:"#9B59B6",chapters:10},{id:"ui5",path:"/ui5",label:"UI5",color:"#0070F2",chapters:12}];function Gh(){return t.jsx(_h,{children:t.jsx(Th,{children:t.jsxs(Vs,{path:"/",element:t.jsx(Ph,{}),children:[t.jsx(Vs,{index:!0,element:t.jsx(jh,{})}),t.jsx(Vs,{path:"abap",element:t.jsx(Bh,{})}),t.jsx(Vs,{path:"cds",element:t.jsx(Mh,{})}),t.jsx(Vs,{path:"rap",element:t.jsx(Uh,{})}),t.jsx(Vs,{path:"odata",element:t.jsx(Hh,{})}),t.jsx(Vs,{path:"fiori",element:t.jsx(Vh,{})}),t.jsx(Vs,{path:"ui5",element:t.jsx(zh,{})}),t.jsx(Vs,{path:"*",element:t.jsx(kh,{to:"/",replace:!0})})]})})})}ul.createRoot(document.getElementById("root")).render(t.jsx(jc.StrictMode,{children:t.jsx(Gh,{})}));"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
