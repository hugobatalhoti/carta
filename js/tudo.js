/*!
 * GSAP 3.15.1
 * https://gsap.com
 * 
 * @license Copyright 2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t=t||self).window=t.window||{})}(this,function(e){"use strict";function _inheritsLoose(t,e){t.prototype=Object.create(e.prototype),(t.prototype.constructor=t).__proto__=e}function _assertThisInitialized(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function r(t){return"string"==typeof t}function s(t){return"function"==typeof t}function t(t){return"number"==typeof t}function u(t){return void 0===t}function v(t){return"object"==typeof t}function w(t){return!1!==t}function x(){return"undefined"!=typeof window}function y(t){return s(t)||r(t)}function R(t){return(i=bt(t,ht))&&Fe}function S(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")}function T(t,e){return!e&&console.warn(t)}function U(t,e){return t&&(ht[t]=e)&&i&&(i[t]=e)||ht}function V(){return 0}function ga(t){var e,r,i=t[0];if(v(i)||s(i)||(t=[t]),!(e=(i._gsap||{}).harness)){for(r=yt.length;r--&&!yt[r].targetTest(i););e=yt[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new qt(t[r],e)))||t.splice(r,1);return t}function ha(t){return t._gsap||ga(Pt(t))[0]._gsap}function ia(t,e,r){return(r=t[e])&&s(r)?t[e]():u(r)&&t.getAttribute&&t.getAttribute(e)||r}function ja(t,e){return(t=t.split(",")).forEach(e)||t}function ka(t){return Math.round(1e5*t)/1e5||0}function la(t){return Math.round(1e7*t)/1e7||0}function ma(t,e){var r=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),"+"===r?t+i:"-"===r?t-i:"*"===r?t*i:t/i}function na(t,e){for(var r=e.length,i=0;t.indexOf(e[i])<0&&++i<r;);return i<r}function oa(){var t,e,r=pt.length,i=pt.slice(0);for(_t={},t=pt.length=0;t<r;t++)(e=i[t])&&e._lazy&&(e.render(e._lazy[0],e._lazy[1],!0)._lazy=0)}function pa(t){return!!(t._initted||t._startAt||t.add)}function qa(t,e,r,i){pt.length&&!L&&oa(),t.render(e,r,i||!!(L&&e<0&&pa(t))),pt.length&&!L&&oa()}function ra(t){var e=parseFloat(t);return(e||0===e)&&(t+"").match(ot).length<2?e:r(t)?t.trim():t}function sa(t){return t}function ta(t,e){for(var r in e)r in t||(t[r]=e[r]);return t}function wa(t,e){for(var r in e)"__proto__"!==r&&"constructor"!==r&&"prototype"!==r&&(t[r]=v(e[r])?wa(t[r]||(t[r]={}),e[r]):e[r]);return t}function xa(t,e){var r,i={};for(r in t)r in e||(i[r]=t[r]);return i}function ya(t){var e=t.parent||I,r=t.keyframes?function _setKeyframeDefaults(i){return function(t,e){for(var r in e)r in t||"duration"===r&&i||"ease"===r||(t[r]=e[r])}}(K(t.keyframes)):ta;if(w(t.inherit))for(;e;)r(t,e.vars.defaults),e=e.parent||e._dp;return t}function Aa(t,e,r,i,n){void 0===r&&(r="_first"),void 0===i&&(i="_last");var a,s=t[i];if(n)for(a=e[n];s&&s[n]>a;)s=s._prev;return s?(e._next=s._next,s._next=e):(e._next=t[r],t[r]=e),e._next?e._next._prev=e:t[i]=e,e._prev=s,e.parent=e._dp=t,e}function Ba(t,e,r,i){void 0===r&&(r="_first"),void 0===i&&(i="_last");var n=e._prev,a=e._next;n?n._next=a:t[r]===e&&(t[r]=a),a?a._prev=n:t[i]===e&&(t[i]=n),e._next=e._prev=e.parent=null}function Ca(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0}function Da(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var r=t;r;)r._dirty=1,r=r.parent;return t}function Fa(t,e,r,i){return t._startAt&&(L?t._startAt.revert(ft):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))}function Ha(t){return t._repeat?wt(t._tTime,t=t.duration()+t._rDelay)*t:0}function Ja(t,e){return(t-e._start)*e._ts+(0<=e._ts?0:e._dirty?e.totalDuration():e._tDur)}function Ka(t){return t._end=la(t._start+(t._tDur/Math.abs(t._ts||t._rts||X)||0))}function La(t,e){var r=t._dp;return r&&r.smoothChildTiming&&t._ts&&(t._start=la(r._time-(0<t._ts?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ka(t),r._dirty||Da(r,t)),t}function Ma(t,e){var r;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(r=Ja(t.rawTime(),e),(!e._dur||Mt(0,e.totalDuration(),r)-e._tTime>X)&&e.render(r,!0)),Da(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(r=t;r._dp;)0<=r.rawTime()&&r.totalTime(r._tTime),r=r._dp;t._zTime=-X}}function Na(e,r,i,n){return r.parent&&Ca(r),r._start=la((t(i)?i:!i&&xt(r)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==I?Ot(e,i,r):e._time)+r._delay),r._end=la(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),Aa(e,r,"_first","_last",e._sort?"_start":0),xt(r)||(e._recent=r),n||Ma(e,r),e._ts<0&&La(e,e._tTime),e}function Oa(t,e){return(ht.ScrollTrigger||S("scrollTrigger",e))&&ht.ScrollTrigger.create(e,t)}function Pa(t,e,r,i,n){return $t(t,e,n),t._initted?!r&&t._pt&&!L&&(t._dur&&!1!==t.vars.lazy||!t._dur&&t.vars.lazy)&&f!==Lt.frame?(pt.push(t),t._lazy=[n,i],1):void 0:1}function Ua(t,e,r,i){var n=t._repeat,a=la(e)||0,s=t._tTime/t._tDur;return s&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=n?n<0?1e10:la(a*(n+1)+t._rDelay*n):a,0<s&&!i&&La(t,t._tTime=t._tDur*s),t.parent&&Ka(t),r||Da(t.parent,t),t}function Va(t){return t instanceof Gt?Da(t):Ua(t,t._dur)}function Ya(e,r,i){var n,a,s=t(r[1]),o=(s?2:1)+(e<2?0:1),u=r[o];if(s&&(u.duration=r[1]),u.parent=i,e){for(n=u,a=i;a&&!("immediateRender"in n);)n=a.vars.defaults||{},a=w(a.vars.inherit)&&a.parent;u.immediateRender=w(n.immediateRender),e<2?u.runBackwards=1:u.startAt=r[o-1]}return new te(r[0],u,r[1+o])}function Za(t,e){return t||0===t?e(t):e}function _a(t,e){return r(t)&&(e=ut.exec(t))?e[1]:""}function cb(t,e){return t&&v(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&v(t[0]))&&!t.nodeType&&t!==h}function fb(r){return r=Pt(r)[0]||T("Invalid scope")||{},function(t){var e=r.current||r.nativeElement||r;return Pt(t,e.querySelectorAll?e:e===r?T("Invalid scope")||a.createElement("div"):r)}}function gb(t){return t.sort(function(){return.5-Math.random()})}function hb(t){if(s(t))return t;var p=v(t)?t:{each:t},_=jt(p.ease),m=p.from||0,g=parseFloat(p.base)||0,y={},e=0<m&&m<1,T=isNaN(m)||e,b=p.axis,w=m,x=m;return r(m)?w=x={center:.5,edges:.5,end:1}[m]||0:!e&&T&&(w=m[0],x=m[1]),function(t,e,r){var i,n,a,s,o,u,h,l,f,c=(r||p).length,d=y[c];if(!d){if(!(f="auto"===p.grid?0:(p.grid||[1,q])[1])){for(h=-q;h<(h=r[f++].getBoundingClientRect().left)&&f<c;);f<c&&f--}for(d=y[c]=[],i=T?Math.min(f,c)*w-.5:m%f,n=f===q?0:T?c*x/f-.5:m/f|0,l=q,u=h=0;u<c;u++)a=u%f-i,s=n-(u/f|0),d[u]=o=b?Math.abs("y"===b?s:a):H(a*a+s*s),h<o&&(h=o),o<l&&(l=o);"random"===m&&gb(d),d.max=h-l,d.min=l,d.v=c=(parseFloat(p.amount)||parseFloat(p.each)*(c<f?c-1:b?"y"===b?c/f:f:Math.max(f,c/f))||0)*("edges"===m?-1:1),d.b=c<0?g-c:g,d.u=_a(p.amount||p.each)||0,_=_&&c<0?Yt(_):_}return c=(d[t]-d.min)/d.max||0,la(d.b+(_?_(c):c)*d.v)+d.u}}function ib(i){var n=Math.pow(10,((i+"").split(".")[1]||"").length);return function(e){var r=la(Math.round(parseFloat(e)/i)*i*n);return(r-r%1)/n+(t(e)?0:_a(e))}}function jb(h,e){var l,f,r=K(h);return!r&&v(h)&&(l=r=h.radius||q,h.values?(h=Pt(h.values),(f=!t(h[0]))&&(l*=l)):h=ib(h.increment)),Za(e,r?s(h)?function(t){return f=h(t),Math.abs(f-t)<=l?f:t}:function(e){for(var r,i,n=parseFloat(f?e.x:e),a=parseFloat(f?e.y:0),s=q,o=0,u=h.length;u--;)(r=f?(r=h[u].x-n)*r+(i=h[u].y-a)*i:Math.abs(h[u]-n))<s&&(s=r,o=u);return o=!l||s<=l?h[o]:e,f||o===e||t(e)?o:o+_a(e)}:ib(h))}function kb(t,e,r,i){return Za(K(t)?!e:!0===r?!!(r=0):!i,function(){return K(t)?t[~~(Math.random()*t.length)]:(r=r||1e-5)&&(i=r<1?Math.pow(10,(r+"").length-2):1)&&Math.floor(Math.round((t-r/2+Math.random()*(e-t+.99*r))/r)*r*i)/i})}function ob(e,r,t){return Za(t,function(t){return e[~~r(t)]})}function rb(t){return t.replace(tt,function(t){var e=t.indexOf("[")+1,r=t.substring(e||7,e?t.indexOf("]"):t.length-1).split(et);return kb(e?r:+r[0],e?0:+r[1],+r[2]||1e-5)})}function ub(t,e,r){var i,n,a,s=t.labels,o=q;for(i in s)(n=s[i]-e)<0==!!r&&n&&o>(n=Math.abs(n))&&(a=i,o=n);return a}function wb(t){return Ca(t),t.scrollTrigger&&t.scrollTrigger.kill(!!L),t.progress()<1&&At(t,"onInterrupt"),t}function zb(t){if(t)if(t=!t.name&&t.default||t,x()||t.headless){var e=t.name,r=s(t),i=e&&!r&&t.init?function(){this._props=[]}:t,n={init:V,render:_e,add:Ht,kill:Te,modifier:ve,rawVars:0},a={targetTest:0,get:0,getSetter:ue,aliases:{},register:0};if(It(),t!==i){if(mt[e])return;ta(i,ta(xa(t,n),a)),bt(i.prototype,bt(n,xa(t,a))),mt[i.prop=e]=i,t.targetTest&&(yt.push(i),dt[e]=1),e=("css"===e?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}U(e,i),t.register&&t.register(Fe,i,we)}else Dt.push(t)}function Cb(t,e,r){return(6*(t+=t<0?1:1<t?-1:0)<1?e+(r-e)*t*6:t<.5?r:3*t<2?e+(r-e)*(2/3-t)*6:e)*zt+.5|0}function Db(e,r,i){var n,a,s,o,u,h,l,f,c,d,p=e?t(e)?[e>>16,e>>8&zt,e&zt]:0:Rt.black;if(!p){if(","===e.substr(-1)&&(e=e.substr(0,e.length-1)),Rt[e])p=Rt[e];else if("#"===e.charAt(0)){if(e.length<6&&(e="#"+(n=e.charAt(1))+n+(a=e.charAt(2))+a+(s=e.charAt(3))+s+(5===e.length?e.charAt(4)+e.charAt(4):"")),9===e.length)return[(p=parseInt(e.substr(1,6),16))>>16,p>>8&zt,p&zt,parseInt(e.substr(7),16)/255];p=[(e=parseInt(e.substr(1),16))>>16,e>>8&zt,e&zt]}else if("hsl"===e.substr(0,3))if(p=d=e.match(rt),r){if(~e.indexOf("="))return p=e.match(it),i&&p.length<4&&(p[3]=1),p}else o=+p[0]%360/360,u=p[1]/100,n=2*(h=p[2]/100)-(a=h<=.5?h*(u+1):h+u-h*u),3<p.length&&(p[3]*=1),p[0]=Cb(o+1/3,n,a),p[1]=Cb(o,n,a),p[2]=Cb(o-1/3,n,a);else p=e.match(rt)||Rt.transparent;p=p.map(Number)}return r&&!d&&(n=p[0]/zt,a=p[1]/zt,s=p[2]/zt,h=((l=Math.max(n,a,s))+(f=Math.min(n,a,s)))/2,l===f?o=u=0:(c=l-f,u=.5<h?c/(2-l-f):c/(l+f),o=l===n?(a-s)/c+(a<s?6:0):l===a?(s-n)/c+2:(n-a)/c+4,o*=60),p[0]=~~(o+.5),p[1]=~~(100*u+.5),p[2]=~~(100*h+.5)),i&&p.length<4&&(p[3]=1),p}function Eb(t){var r=[],i=[],n=-1;return t.split(Et).forEach(function(t){var e=t.match(nt)||[];r.push.apply(r,e),i.push(n+=e.length+1)}),r.c=i,r}function Fb(t,e,r){var i,n,a,s,o="",u=(t+o).match(Et),h=e?"hsla(":"rgba(",l=0;if(!u)return t;if(u=u.map(function(t){return(t=Db(t,e,1))&&h+(e?t[0]+","+t[1]+"%,"+t[2]+"%,"+t[3]:t.join(","))+")"}),r&&(a=Eb(t),(i=r.c).join(o)!==a.c.join(o)))for(s=(n=t.replace(Et,"1").split(nt)).length-1;l<s;l++)o+=n[l]+(~i.indexOf(l)?u.shift()||h+"0,0,0,0)":(a.length?a:u.length?u:r).shift());if(!n)for(s=(n=t.split(Et)).length-1;l<s;l++)o+=n[l]+u[l];return o+n[s]}function Ib(t){var e,r=t.join(" ");if(Et.lastIndex=0,Et.test(r))return e=Ft.test(r),t[1]=Fb(t[1],e),t[0]=Fb(t[0],e,Eb(t[1])),!0}function Rb(t){var e=(t+"").split("("),r=Bt[e[0]];return r&&1<e.length&&r.config?r.config.apply(null,~t.indexOf("{")?[function _parseObjectInString(t){for(var e,r,i,n={},a=t.substr(1,t.length-3).split(":"),s=a[0],o=1,u=a.length;o<u;o++)r=a[o],e=o!==u-1?r.lastIndexOf(","):r.length,i=r.substr(0,e),n[s]=isNaN(i)?i.replace(Ut,"").trim():+i,s=r.substr(e+1).trim();return n}(e[1])]:function _valueInParentheses(t){var e=t.indexOf("(")+1,r=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<r?t.indexOf(")",r+1):r)}(t).split(",").map(ra)):Bt._CE&&Nt.test(t)?Bt._CE("",t):r}function Ub(t,e,r,i){void 0===r&&(r=function easeOut(t){return 1-e(1-t)}),void 0===i&&(i=function easeInOut(t){return t<.5?e(2*t)/2:1-e(2*(1-t))/2});var n,a={easeIn:e,easeOut:r,easeInOut:i};return ja(t,function(t){for(var e in Bt[t]=ht[t]=a,Bt[n=t.toLowerCase()]=r,a)Bt[n+("easeIn"===e?".in":"easeOut"===e?".out":".inOut")]=Bt[t+"."+e]=a[e]}),a}function Vb(e){return function(t){return t<.5?(1-e(1-2*t))/2:.5+e(2*(t-.5))/2}}function Wb(r,t,e){function Gm(t){return 1===t?1:i*Math.pow(2,-10*t)*Q((t-a)*n)+1}var i=1<=t?t:1,n=(e||(r?.3:.45))/(t<1?t:1),a=n/G*(Math.asin(1/i)||0),s="out"===r?Gm:"in"===r?function(t){return 1-Gm(1-t)}:Vb(Gm);return n=G/n,s.config=function(t,e){return Wb(r,t,e)},s}function Xb(e,r){function Om(t){return t?--t*t*((r+1)*t+r)+1:0}void 0===r&&(r=1.70158);var t="out"===e?Om:"in"===e?function(t){return 1-Om(1-t)}:Vb(Om);return t.config=function(t){return Xb(e,t)},t}var F,L,l,I,h,n,a,i,o,f,c,d,p,_,m,g,b,k,O,M,C,P,A,D,z,E,B,N,Y={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},j={duration:.5,overwrite:!1,delay:0},q=1e8,X=1/q,G=2*Math.PI,Z=G/4,W=0,H=Math.sqrt,$=Math.cos,Q=Math.sin,J="function"==typeof ArrayBuffer&&ArrayBuffer.isView||function(){},K=Array.isArray,tt=/random\([^)]+\)/g,et=/,\s*/g,rt=/(?:-?\.?\d|\.)+/gi,it=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,nt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,at=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,st=/[+-]=-?[.\d]+/,ot=/[^,'"\[\]\s]+/gi,ut=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ht={},lt={suppressEvents:!0,isStart:!0,kill:!1},ft={suppressEvents:!0,kill:!1},ct={suppressEvents:!0},dt={},pt=[],_t={},mt={},gt={},vt=30,yt=[],Tt="",bt=function _merge(t,e){for(var r in e)t[r]=e[r];return t},wt=function _animationCycle(t,e){var r=Math.floor(t=la(t/e));return t&&r===t?r-1:r},xt=function _isFromOrFromStart(t){var e=t.data;return"isFromStart"===e||"isStart"===e},kt={_start:0,endTime:V,totalDuration:V},Ot=function _parsePosition(t,e,i){var n,a,s,o=t.labels,u=t._recent||kt,h=t.duration()>=q?u.endTime(!1):t._dur;return r(e)&&(isNaN(e)||e in o)?(a=e.charAt(0),s="%"===e.substr(-1),n=e.indexOf("="),"<"===a||">"===a?(0<=n&&(e=e.replace(/=/,"")),("<"===a?u._start:u.endTime(0<=u._repeat))+(parseFloat(e.substr(1))||0)*(s?(n<0?u:i).totalDuration()/100:1)):n<0?(e in o||(o[e]=h),o[e]):(a=parseFloat(e.charAt(n-1)+e.substr(n+1)),s&&i&&(a=a/100*(K(i)?i[0]:i).totalDuration()),1<n?_parsePosition(t,e.substr(0,n-1),i)+a:h+a)):null==e?h:+e},Mt=function _clamp(t,e,r){return r<t?t:e<r?e:r},Ct=[].slice,Pt=function toArray(t,e,i){return l&&!e&&l.selector?l.selector(t):!r(t)||i||!n&&It()?K(t)?function _flatten(t,e,i){return void 0===i&&(i=[]),t.forEach(function(t){return r(t)&&!e||cb(t,1)?i.push.apply(i,Pt(t)):i.push(t)})||i}(t,i):cb(t)?Ct.call(t,0):t?[t]:[]:Ct.call((e||a).querySelectorAll(t),0)},St=function mapRange(e,t,r,i,n){var a=t-e,s=i-r;return Za(n,function(t){return r+((t-e)/a*s||0)})},At=function _callback(t,e,r){var i,n,a,s=t.vars,o=s[e],u=l,h=t._ctx;if(o)return i=s[e+"Params"],n=s.callbackScope||t,r&&pt.length&&oa(),h&&(l=h),a=i?o.apply(n,i):o.call(n),l=u,a},Dt=[],zt=255,Rt={aqua:[0,zt,zt],lime:[0,zt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,zt],navy:[0,0,128],white:[zt,zt,zt],olive:[128,128,0],yellow:[zt,zt,0],orange:[zt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[zt,0,0],pink:[zt,192,203],cyan:[0,zt,zt],transparent:[zt,zt,zt,0]},Et=function(){var t,e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(t in Rt)e+="|"+t+"\\b";return new RegExp(e+")","gi")}(),Ft=/hsl[a]?\(/,Lt=(O=Date.now,M=500,C=33,P=O(),A=P,z=D=1e3/240,g={time:0,frame:0,tick:function tick(){zl(!0)},deltaRatio:function deltaRatio(t){return b/(1e3/(t||60))},wake:function wake(){o&&(!n&&x()&&(h=n=window,a=h.document||{},ht.gsap=Fe,(h.gsapVersions||(h.gsapVersions=[])).push(Fe.version),R(i||h.GreenSockGlobals||!h.gsap&&h||{}),Dt.forEach(zb)),m="undefined"!=typeof requestAnimationFrame&&requestAnimationFrame,p&&g.sleep(),_=m||function(t){return setTimeout(t,z-1e3*g.time+1|0)},d=1,zl(2))},sleep:function sleep(){(m?cancelAnimationFrame:clearTimeout)(p),d=0,_=V},lagSmoothing:function lagSmoothing(t,e){M=t||1/0,C=Math.min(e||33,M)},fps:function fps(t){D=1e3/(t||240),z=1e3*g.time+D},add:function add(n,t,e){var a=t?function(t,e,r,i){n(t,e,r,i),g.remove(a)}:n;return g.remove(n),E[e?"unshift":"push"](a),It(),a},remove:function remove(t,e){~(e=E.indexOf(t))&&E.splice(e,1)&&e<=k&&k--},_listeners:E=[]}),It=function _wake(){return!d&&Lt.wake()},Bt={},Nt=/^[\d.\-M][\d.\-,\s]/,Ut=/["']/g,Yt=function _invertEase(e){return function(t){return 1-e(1-t)}},jt=function _parseEase(t,e){return t&&(s(t)?t:Bt[t]||Rb(t))||e};function zl(t){var e,r,i,n,a=O()-A,s=!0===t;if((M<a||a<0)&&(P+=a-C),(0<(e=(i=(A+=a)-P)-z)||s)&&(n=++g.frame,b=i-1e3*g.time,g.time=i/=1e3,z+=e+(D<=e?0:D-e),r=1),s||(p=_(zl)),r)for(k=0;k<E.length;k++)E[k](i,b,n,t)}function dn(t){return t<N?B*t*t:t<.7272727272727273?B*Math.pow(t-1.5/2.75,2)+.75:t<.9090909090909092?B*(t-=2.25/2.75)*t+.9375:B*Math.pow(t-2.625/2.75,2)+.984375}ja("Linear,Quad,Cubic,Quart,Quint,Strong",function(t,e){var r=e<5?e+1:e;Ub(t+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(2*t,r)/2:1-Math.pow(2*(1-t),r)/2})}),Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn,Ub("Elastic",Wb("in"),Wb("out"),Wb()),B=7.5625,N=1/2.75,Ub("Bounce",function(t){return 1-dn(1-t)},dn),Ub("Expo",function(t){return Math.pow(2,10*(t-1))*t+t*t*t*t*t*t*(1-t)}),Ub("Circ",function(t){return-(H(1-t*t)-1)}),Ub("Sine",function(t){return 1===t?1:1-$(t*Z)}),Ub("Back",Xb("in"),Xb("out"),Xb()),Bt.SteppedEase=Bt.steps=ht.SteppedEase={config:function config(t,e){void 0===t&&(t=1);var r=1/t,i=t+(e?0:1),n=e?1:0;return function(t){return((i*Mt(0,.99999999,t)|0)+n)*r}}},j.ease=Bt["quad.out"],ja("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(t){return Tt+=t+","+t+"Params,"});var Vt,qt=function GSCache(t,e){this.id=W++,(t._gsap=this).target=t,this.harness=e,this.get=e?e.get:ia,this.set=e?e.getSetter:ue},Xt=((Vt=Animation.prototype).delay=function delay(t){return t||0===t?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},Vt.duration=function duration(t){return arguments.length?this.totalDuration(0<this._repeat?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},Vt.totalDuration=function totalDuration(t){return arguments.length?(this._dirty=0,Ua(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},Vt.totalTime=function totalTime(t,e){if(It(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(La(this,t),!r._dp||r.parent||Ma(r,this);r&&r.parent;)r.parent._time!==r._start+(0<=r._ts?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&t<this._tDur||this._ts<0&&0<t||!this._tDur&&!t)&&Na(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!e||this._initted&&Math.abs(this._zTime)===X||!this._initted&&this._dur&&t||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),qa(this,t,e)),this},Vt.time=function time(t,e){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+Ha(this))%(this._dur+this._rDelay)||(t?this._dur:0),e):this._time},Vt.totalProgress=function totalProgress(t,e){return arguments.length?this.totalTime(this.totalDuration()*t,e):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<=this.rawTime()&&this._initted?1:0},Vt.progress=function progress(t,e){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?t:1-t)+Ha(this),e):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},Vt.iteration=function iteration(t,e){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*r,e):this._repeat?wt(this._tTime,r)+1:1},Vt.timeScale=function timeScale(t,e){if(!arguments.length)return this._rts===-X?0:this._rts;if(this._rts===t)return this;var r=this.parent&&this._ts?Ja(this.parent._time,this):this._tTime,i=this._rts<0;this._rts=+t||0,this._ts=this._ps||t===-X?0:this._rts;var n=this.totalDuration();return(i!=this._rts<0||0<r&&r<n)&&this.totalTime(Mt(-Math.abs(this._delay),n,r),!1!==e),Ka(this),function _recacheAncestors(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t}(this)},Vt.paused=function paused(t){if(!arguments.length)return this._ps;if(this._ps!==t)if(this._ps=t)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{It(),this._ts=this._rts;var e,r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,i=1===this.progress()&&Math.abs(this._zTime)!==X;if(i)for(this._tTime-=X,e=this._first;e;){if(!e._dur&&e._zTime<0&&e._ts&&e._start<=r+X){i=!1;break}e=e._next}this.totalTime(r,i)}return this},Vt.startTime=function startTime(t){if(arguments.length){this._start=la(t);var e=this.parent||this._dp;return!e||!e._sort&&this.parent||Na(e,this,this._start-this._delay),this}return this._start},Vt.endTime=function endTime(t){return this._start+(w(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},Vt.rawTime=function rawTime(t){var e=this.parent||this._dp;return e?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ja(e.rawTime(t),this):this._tTime:this._tTime},Vt.revert=function revert(t){void 0===t&&(t=ct);var e=L;return L=t,pa(this)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),"nested"!==this.data&&!1!==t.kill&&this.kill(),L=e,this},Vt.globalTime=function globalTime(t){for(var e=this,r=arguments.length?t:e.rawTime();e;)r=e._start+r/(Math.abs(e._ts)||1),e=e._dp;return!this.parent&&this._sat?this._sat.globalTime(t):r},Vt.repeat=function repeat(t){return arguments.length?(this._repeat=t===1/0?-2:t,Va(this)):-2===this._repeat?1/0:this._repeat},Vt.repeatDelay=function repeatDelay(t){if(arguments.length){var e=this._time;return this._rDelay=t,Va(this),e?this.time(e):this}return this._rDelay},Vt.yoyo=function yoyo(t){return arguments.length?(this._yoyo=t,this):this._yoyo},Vt.seek=function seek(t,e){return this.totalTime(Ot(this,t),w(e))},Vt.restart=function restart(t,e){return this.play().totalTime(t?-this._delay:0,w(e)),this._dur||(this._zTime=-X),this},Vt.play=function play(t,e){return null!=t&&this.seek(t,e),this.reversed(!1).paused(!1)},Vt.reverse=function reverse(t,e){return null!=t&&this.seek(t||this.totalDuration(),e),this.reversed(!0).paused(!1)},Vt.pause=function pause(t,e){return null!=t&&this.seek(t,e),this.paused(!0)},Vt.resume=function resume(){return this.paused(!1)},Vt.reversed=function reversed(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-X:0)),this):this._rts<0},Vt.invalidate=function invalidate(){return this._initted=this._act=0,this._zTime=-X,this},Vt.isActive=function isActive(){var t,e=this.parent||this._dp,r=this._start;return!(e&&!(this._ts&&this._initted&&e.isActive()&&(t=e.rawTime(!0))>=r&&t<this.endTime(!0)-X))},Vt.eventCallback=function eventCallback(t,e,r){var i=this.vars;return 1<arguments.length?(e?(i[t]=e,r&&(i[t+"Params"]=r),"onUpdate"===t&&(this._onUpdate=e)):delete i[t],this):i[t]},Vt.then=function then(t){var i=this,n=i._prom;return new Promise(function(e){function Fo(){var t=i.then;i.then=null,n&&n(),s(r)&&(r=r(i))&&(r.then||r===i)&&(i.then=t),e(r),i.then=t}var r=s(t)?t:sa;i._initted&&1===i.totalProgress()&&0<=i._ts||!i._tTime&&i._ts<0?Fo():i._prom=Fo})},Vt.kill=function kill(){wb(this)},Animation);function Animation(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ua(this,+t.duration,1,1),this.data=t.data,l&&(this._ctx=l).data.push(this),d||Lt.wake()}ta(Xt.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-X,_prom:0,_ps:!1,_rts:1});var Gt=function(i){function Timeline(t,e){var r;return void 0===t&&(t={}),(r=i.call(this,t)||this).labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=w(t.sortChildren),I&&Na(t.parent||I,_assertThisInitialized(r),e),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Oa(_assertThisInitialized(r),t.scrollTrigger),r}_inheritsLoose(Timeline,i);var e=Timeline.prototype;return e.to=function to(t,e,r){return Ya(0,arguments,this),this},e.from=function from(t,e,r){return Ya(1,arguments,this),this},e.fromTo=function fromTo(t,e,r,i){return Ya(2,arguments,this),this},e.set=function set(t,e,r){return e.duration=0,e.parent=this,ya(e).repeatDelay||(e.repeat=0),e.immediateRender=!!e.immediateRender,new te(t,e,Ot(this,r),1),this},e.call=function call(t,e,r){return Na(this,te.delayedCall(0,t,e),r)},e.staggerTo=function staggerTo(t,e,r,i,n,a,s){return r.duration=e,r.stagger=r.stagger||i,r.onComplete=a,r.onCompleteParams=s,r.parent=this,new te(t,r,Ot(this,n)),this},e.staggerFrom=function staggerFrom(t,e,r,i,n,a,s){return r.runBackwards=1,ya(r).immediateRender=w(r.immediateRender),this.staggerTo(t,e,r,i,n,a,s)},e.staggerFromTo=function staggerFromTo(t,e,r,i,n,a,s,o){return i.startAt=r,ya(i).immediateRender=w(i.immediateRender),this.staggerTo(t,e,i,n,a,s,o)},e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,c,d,p,_=this._time,m=this._dirty?this.totalDuration():this._tDur,g=this._dur,v=t<=0?0:la(t),y=this._zTime<0!=t<0&&(this._initted||!g);if(this!==I&&m<v&&0<=t&&(v=m),v!==this._tTime||r||y){if(_!==this._time&&g&&(v+=this._time-_,t+=this._time-_),i=v,f=this._start,u=!(l=this._ts),y&&(g||(_=this._zTime),!t&&e||(this._zTime=t)),this._repeat){if(d=this._yoyo,o=g+this._rDelay,this._repeat<-1&&t<0)return this.totalTime(100*o+t,e,r);if(i=la(v%o),v===m?(s=this._repeat,i=g):((s=~~(c=la(v/o)))&&s===c&&(i=g,s--),g<i&&(i=g)),c=wt(this._tTime,o),!_&&this._tTime&&c!==s&&this._tTime-c*o-this._dur<=0&&(c=s),d&&1&s&&(i=g-i,p=1),s!==c&&!this._lock){var T=d&&1&c,b=T===(d&&1&s);if(s<c&&(T=!T),_=T?0:v%g?g:v,this._lock=1,this.render(_||(p?0:la(s*o)),e,!g)._lock=0,this._tTime=v,!e&&this.parent&&At(this,"onRepeat"),this.vars.repeatRefresh&&!p&&(this.invalidate()._lock=1,c=s),_&&_!==this._time||u!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(g=this._dur,m=this._tDur,b&&(this._lock=2,_=T?g:-1e-4,this.render(_,!0),this.vars.repeatRefresh&&!p&&this.invalidate()),this._lock=0,!this._ts&&!u)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(h=function _findNextPauseTween(t,e,r){var i;if(e<r)for(i=t._first;i&&i._start<=r;){if("isPause"===i.data&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=r;){if("isPause"===i.data&&i._start<e)return i;i=i._prev}}(this,la(_),la(i)))&&(v-=i-(i=h._start)),this._tTime=v,this._time=i,this._act=!!l,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=t,_=0),!_&&v&&g&&!e&&!c&&(At(this,"onStart"),this._tTime!==v))return this;if(_<=i&&0<=t)for(n=this._first;n;){if(a=n._next,(n._act||i>=n._start)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(i-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(i-n._start)*n._ts,e,r),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=-X);break}}n=a}else{n=this._last;for(var w=t<0?t:i;n;){if(a=n._prev,(n._act||w<=n._end)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(w-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(w-n._start)*n._ts,e,r||L&&pa(n)),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=w?-X:X);break}}n=a}}if(h&&!e&&(this.pause(),h.render(_<=i?0:-X)._zTime=_<=i?1:-1,this._ts))return this._start=f,Ka(this),this.render(t,e,r);this._onUpdate&&!e&&At(this,"onUpdate",!0),(v===m&&this._tTime>=this.totalDuration()||!v&&_)&&(f!==this._start&&Math.abs(l)===Math.abs(this._ts)||this._lock||(!t&&g||!(v===m&&0<this._ts||!v&&this._ts<0)||Ca(this,1),e||t<0&&!_||!v&&!_&&m||(At(this,v===m&&0<=t?"onComplete":"onReverseComplete",!0),!this._prom||v<m&&0<this.timeScale()||this._prom())))}return this},e.add=function add(e,i){var n=this;if(t(i)||(i=Ot(this,i,e)),!(e instanceof Xt)){if(K(e))return e.forEach(function(t){return n.add(t,i)}),this;if(r(e))return this.addLabel(e,i);if(!s(e))return this;e=te.delayedCall(0,e)}return this!==e?Na(this,e,i):this},e.getChildren=function getChildren(t,e,r,i){void 0===t&&(t=!0),void 0===e&&(e=!0),void 0===r&&(r=!0),void 0===i&&(i=-q);for(var n=[],a=this._first;a;)a._start>=i&&(a instanceof te?e&&n.push(a):(r&&n.push(a),t&&n.push.apply(n,a.getChildren(!0,e,r)))),a=a._next;return n},e.getById=function getById(t){for(var e=this.getChildren(1,1,1),r=e.length;r--;)if(e[r].vars.id===t)return e[r]},e.remove=function remove(t){return r(t)?this.removeLabel(t):s(t)?this.killTweensOf(t):(t.parent===this&&Ba(this,t),t===this._recent&&(this._recent=this._last),Da(this))},e.totalTime=function totalTime(t,e){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=la(Lt.time-(0<this._ts?t/this._ts:(this.totalDuration()-t)/-this._ts))),i.prototype.totalTime.call(this,t,e),this._forcing=0,this):this._tTime},e.addLabel=function addLabel(t,e){return this.labels[t]=Ot(this,e),this},e.removeLabel=function removeLabel(t){return delete this.labels[t],this},e.addPause=function addPause(t,e,r){var i=te.delayedCall(0,e||V,r);return i.data="isPause",this._hasPause=1,Na(this,i,Ot(this,t))},e.removePause=function removePause(t){var e=this._first;for(t=Ot(this,t);e;)e._start===t&&"isPause"===e.data&&Ca(e),e=e._next},e.killTweensOf=function killTweensOf(t,e,r){for(var i=this.getTweensOf(t,r),n=i.length;n--;)Zt!==i[n]&&i[n].kill(t,e);return this},e.getTweensOf=function getTweensOf(e,r){for(var i,n=[],a=Pt(e),s=this._first,o=t(r);s;)s instanceof te?na(s._targets,a)&&(o?(!Zt||s._initted&&s._ts)&&s.globalTime(0)<=r&&s.globalTime(s.totalDuration())>r:!r||s.isActive())&&n.push(s):(i=s.getTweensOf(a,r)).length&&n.push.apply(n,i),s=s._next;return n},e.tweenTo=function tweenTo(t,e){e=e||{};var r,i=this,n=Ot(i,t),a=e.startAt,s=e.onStart,o=e.onStartParams,u=e.immediateRender,h=te.to(i,ta({ease:e.ease||"none",lazy:!1,immediateRender:!1,time:n,overwrite:"auto",duration:e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale())||X,onStart:function onStart(){if(i.pause(),!r){var t=e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale());h._dur!==t&&Ua(h,t,0,1).render(h._time,!0,!0),r=1}s&&s.apply(h,o||[])}},e));return u?h.render(0):h},e.tweenFromTo=function tweenFromTo(t,e,r){return this.tweenTo(e,ta({startAt:{time:Ot(this,t)}},r))},e.recent=function recent(){return this._recent},e.nextLabel=function nextLabel(t){return void 0===t&&(t=this._time),ub(this,Ot(this,t))},e.previousLabel=function previousLabel(t){return void 0===t&&(t=this._time),ub(this,Ot(this,t),1)},e.currentLabel=function currentLabel(t){return arguments.length?this.seek(t,!0):this.previousLabel(this._time+X)},e.shiftChildren=function shiftChildren(t,e,r){void 0===r&&(r=0);var i,n=this._first,a=this.labels;for(t=la(t);n;)n._start>=r&&(n._start+=t,n._end+=t),n=n._next;if(e)for(i in a)a[i]>=r&&(a[i]+=t);return Da(this)},e.invalidate=function invalidate(t){var e=this._first;for(this._lock=0;e;)e.invalidate(t),e=e._next;return i.prototype.invalidate.call(this,t)},e.clear=function clear(t){void 0===t&&(t=!0);for(var e,r=this._first;r;)e=r._next,this.remove(r),r=e;return this._dp&&(this._time=this._tTime=this._pTime=0),t&&(this.labels={}),Da(this)},e.totalDuration=function totalDuration(t){var e,r,i,n=0,a=this,s=a._last,o=q;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-t:t));if(a._dirty){for(i=a.parent;s;)e=s._prev,s._dirty&&s.totalDuration(),o<(r=s._start)&&a._sort&&s._ts&&!a._lock?(a._lock=1,Na(a,s,r-s._delay,1)._lock=0):o=r,r<0&&s._ts&&(n-=r,(!i&&!a._dp||i&&i.smoothChildTiming)&&(a._start+=la(r/a._ts),a._time-=r,a._tTime-=r),a.shiftChildren(-r,!1,-Infinity),o=0),s._end>n&&s._ts&&(n=s._end),s=e;Ua(a,a===I&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},Timeline.updateRoot=function updateRoot(t){if(I._ts&&(qa(I,Ja(t,I)),f=Lt.frame),Lt.frame>=vt){vt+=Y.autoSleep||120;var e=I._first;if((!e||!e._ts)&&Y.autoSleep&&Lt._listeners.length<2){for(;e&&!e._ts;)e=e._next;e||Lt.sleep()}}},Timeline}(Xt);ta(Gt.prototype,{_lock:0,_hasPause:0,_forcing:0});function cc(t,e,i,n,a,o){var u,h,l,f;if(mt[t]&&!1!==(u=new mt[t]).init(a,u.rawVars?e[t]:function _processVars(t,e,i,n,a){if(s(t)&&(t=Qt(t,a,e,i,n)),!v(t)||t.style&&t.nodeType||K(t)||J(t))return r(t)?Qt(t,a,e,i,n):t;var o,u={};for(o in t)u[o]=Qt(t[o],a,e,i,n);return u}(e[t],n,a,o,i),i,n,o)&&(i._pt=h=new we(i._pt,a,t,0,1,u.render,u,0,u.priority),i!==c))for(l=i._ptLookup[i._targets.indexOf(a)],f=u._props.length;f--;)l[u._props[f]]=h;return u}function ic(t,r,e,i){var n,a,s=r.ease||i||"power1.inOut";if(K(r))a=e[t]||(e[t]=[]),r.forEach(function(t,e){return a.push({t:e/(r.length-1)*100,v:t,e:s})});else for(n in r)a=e[n]||(e[n]=[]),"ease"===n||a.push({t:parseFloat(t),v:r[n],e:s})}var Zt,Wt,Ht=function _addPropTween(t,e,i,n,a,o,u,h,l,f){s(n)&&(n=n(a||0,t,o));var c,d=t[e],p="get"!==i?i:s(d)?l?t[e.indexOf("set")||!s(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():d,_=s(d)?l?se:ae:ie;if(r(n)&&(~n.indexOf("random(")&&(n=rb(n)),"="===n.charAt(1)&&(!(c=ma(p,n)+(_a(p)||0))&&0!==c||(n=c))),!f||p!==n||Wt)return isNaN(p*n)||""===n?(d||e in t||S(e,n),function _addComplexStringPropTween(t,e,r,i,n,a,s){var o,u,h,l,f,c,d,p,_=new we(this._pt,t,e,0,1,pe,null,n),m=0,g=0;for(_.b=r,_.e=i,r+="",(d=~(i+="").indexOf("random("))&&(i=rb(i)),a&&(a(p=[r,i],t,e),r=p[0],i=p[1]),u=r.match(at)||[];o=at.exec(i);)l=o[0],f=i.substring(m,o.index),h?h=(h+1)%5:"rgba("===f.substr(-5)&&(h=1),l!==u[g++]&&(c=parseFloat(u[g-1])||0,_._pt={_next:_._pt,p:f||1===g?f:",",s:c,c:"="===l.charAt(1)?ma(c,l)-c:parseFloat(l)-c,m:h&&h<4?Math.round:0},m=at.lastIndex);return _.c=m<i.length?i.substring(m,i.length):"",_.fp=s,(st.test(i)||d)&&(_.e=0),this._pt=_}.call(this,t,e,p,n,_,h||Y.stringFilter,l)):(c=new we(this._pt,t,e,+p||0,n-(p||0),"boolean"==typeof d?de:fe,0,_),l&&(c.fp=l),u&&c.modifier(u,this,t),this._pt=c)},$t=function _initTween(t,e,r){var i,n,a,s,o,u,h,l,f,c,d,p,_,m=t.vars,g=m.ease,v=m.startAt,y=m.immediateRender,T=m.lazy,b=m.onUpdate,x=m.runBackwards,k=m.yoyoEase,O=m.keyframes,M=m.autoRevert,C=t._dur,P=t._startAt,S=t._targets,A=t.parent,D=A&&"nested"===A.data?A.vars.targets:S,z="auto"===t._overwrite&&!F,R=t.timeline,E=m.easeReverse||k;if(!R||O&&g||(g="none"),t._ease=jt(g,j.ease),t._rEase=E&&(jt(E)||t._ease),t._from=!R&&!!m.runBackwards,t._from&&(t.ratio=1),!R||O&&!m.stagger){if(p=(l=S[0]?ha(S[0]).harness:0)&&m[l.prop],i=xa(m,dt),P&&(P._zTime<0&&P.progress(1),e<0&&x&&y&&!M?P.render(-1,!0):P.revert(x&&C?ft:lt),P._lazy=0),v){if(Ca(t._startAt=te.set(S,ta({data:"isStart",overwrite:!1,parent:A,immediateRender:!0,lazy:!P&&w(T),startAt:null,delay:0,onUpdate:b&&function(){return At(t,"onUpdate")},stagger:0},v))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L||!y&&!M)&&t._startAt.revert(ft),y&&C&&e<=0&&r<=0)return void(e&&(t._zTime=e))}else if(x&&C&&!P)if(e&&(y=!1),a=ta({overwrite:!1,data:"isFromStart",lazy:y&&!P&&w(T),immediateRender:y,stagger:0,parent:A},i),p&&(a[l.prop]=p),Ca(t._startAt=te.set(S,a)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L?t._startAt.revert(ft):t._startAt.render(-1,!0)),t._zTime=e,y){if(!e)return}else _initTween(t._startAt,X,X);for(t._pt=t._ptCache=0,T=C&&w(T)||T&&!C,n=0;n<S.length;n++){if(h=(o=S[n])._gsap||ga(S)[n]._gsap,t._ptLookup[n]=c={},_t[h.id]&&pt.length&&oa(),d=D===S?n:D.indexOf(o),l&&!1!==(f=new l).init(o,p||i,t,d,D)&&(t._pt=s=new we(t._pt,o,f.name,0,1,f.render,f,0,f.priority),f._props.forEach(function(t){c[t]=s}),f.priority&&(u=1)),!l||p)for(a in i)mt[a]&&(f=cc(a,i,t,d,o,D))?f.priority&&(u=1):c[a]=s=Ht.call(t,o,a,"get",i[a],d,D,0,m.stringFilter);t._op&&t._op[n]&&t.kill(o,t._op[n]),z&&t._pt&&(Zt=t,I.killTweensOf(o,c,t.globalTime(e)),_=!t.parent,Zt=0),t._pt&&T&&(_t[h.id]=1)}u&&be(t),t._onInit&&t._onInit(t)}t._onUpdate=b,t._initted=(!t._op||t._pt)&&!_,O&&e<=0&&R.render(q,!0,!0)},Qt=function _parseFuncOrString(t,e,i,n,a){return s(t)?t.call(e,i,n,a):r(t)&&~t.indexOf("random(")?rb(t):t},Jt=Tt+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Kt={};ja(Jt+",id,stagger,delay,duration,paused,scrollTrigger",function(t){return Kt[t]=1}),Jt=Jt.split(",");var te=function(E){function Tween(e,r,i,n){var a;"number"==typeof r&&(i.duration=r,r=i,i=null);var s,o,u,h,l,f,c,d,p=(a=E.call(this,n?r:ya(r))||this).vars,_=p.duration,m=p.delay,g=p.immediateRender,b=p.stagger,x=p.overwrite,k=p.keyframes,O=p.defaults,M=p.scrollTrigger,C=r.parent||I,P=(K(e)||J(e)?t(e[0]):"length"in r)?[e]:Pt(e);if(a._targets=P.length?ga(P):T("GSAP target "+e+" not found. https://gsap.com",!Y.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=x,k||b||y(_)||y(m)){var S=(r=a.vars).easeReverse||r.yoyoEase;if((s=a.timeline=new Gt({data:"nested",defaults:O||{},targets:C&&"nested"===C.data?C.vars.targets:P})).kill(),s.parent=s._dp=_assertThisInitialized(a),s._start=0,b||y(_)||y(m)){if(h=P.length,c=b&&hb(b),v(b))for(l in b)~Jt.indexOf(l)&&((d=d||{})[l]=b[l]);for(o=0;o<h;o++)(u=xa(r,Kt)).stagger=0,S&&(u.easeReverse=S),d&&bt(u,d),f=P[o],u.duration=+Qt(_,_assertThisInitialized(a),o,f,P),u.delay=(+Qt(m,_assertThisInitialized(a),o,f,P)||0)-a._delay,!b&&1===h&&u.delay&&(a._delay=m=u.delay,a._start+=m,u.delay=0),s.to(f,u,c?c(o,f,P):0),s._ease=Bt.none;s.duration()?_=m=0:a.timeline=0}else if(k){ya(ta(s.vars.defaults,{ease:"none"})),s._ease=jt(k.ease||r.ease||"none");var A,D,z,R=0;if(K(k))k.forEach(function(t){return s.to(P,t,">")}),s.duration();else{for(l in u={},k)"ease"===l||"easeEach"===l||ic(l,k[l],u,k.easeEach);for(l in u)for(A=u[l].sort(function(t,e){return t.t-e.t}),o=R=0;o<A.length;o++)(z={ease:(D=A[o]).e,duration:(D.t-(o?A[o-1].t:0))/100*_})[l]=D.v,s.to(P,z,R),R+=z.duration;s.duration()<_&&s.to({},{duration:_-s.duration()})}}_||a.duration(_=s.duration())}else a.timeline=0;return!0!==x||F||(Zt=_assertThisInitialized(a),I.killTweensOf(P),Zt=0),Na(C,_assertThisInitialized(a),i),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(g||!_&&!k&&a._start===la(C._time)&&w(g)&&function _hasNoPausedAncestors(t){return!t||t._ts&&_hasNoPausedAncestors(t.parent)}(_assertThisInitialized(a))&&"nested"!==C.data)&&(a._tTime=-X,a.render(Math.max(0,-m)||0)),M&&Oa(_assertThisInitialized(a),M),a}_inheritsLoose(Tween,E);var e=Tween.prototype;return e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f=this._time,c=this._tDur,d=this._dur,p=t<0,_=c-X<t&&!p?c:t<X?0:t;if(d){if(_!==this._tTime||!t||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=p||this._lazy){if(i=_,l=this.timeline,this._repeat){if(s=d+this._rDelay,this._repeat<-1&&p)return this.totalTime(100*s+t,e,r);if(i=la(_%s),_===c?(a=this._repeat,i=d):(a=~~(o=la(_/s)))&&a===o?(i=d,a--):d<i&&(i=d),(u=this._yoyo&&1&a)&&(i=d-i),o=wt(this._tTime,s),i===f&&!r&&this._initted&&a===o)return this._tTime=_,this;a!==o&&this.vars.repeatRefresh&&!u&&!this._lock&&i!==s&&this._initted&&(this._lock=r=1,this.render(la(s*a),!0).invalidate()._lock=0)}if(!this._initted){if(Pa(this,p?t:i,r,e,_))return this._tTime=0,this;if(!(f===this._time||r&&this.vars.repeatRefresh&&a!==o))return this;if(d!==this._dur)return this.render(t,e,r)}if(this._rEase){var m=i<f;if(m!==this._inv){var g=m?f:d-f;this._inv=m,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=f,this._invRecip=g?(m?-1:1)/g:0,this._invScale=m?-this.ratio:1-this.ratio,this._invEase=m?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((i-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(i/d);if(this._from&&(this.ratio=h=1-h),this._tTime=_,this._time=i,!this._act&&this._ts&&(this._act=1,this._lazy=0),!f&&_&&!e&&!o&&(At(this,"onStart"),this._tTime!==_))return this;for(n=this._pt;n;)n.r(h,n.d),n=n._next;l&&l.render(t<0?t:l._dur*l._ease(i/this._dur),e,r)||this._startAt&&(this._zTime=t),this._onUpdate&&!e&&(p&&Fa(this,t,0,r),At(this,"onUpdate")),this._repeat&&a!==o&&this.vars.onRepeat&&!e&&this.parent&&At(this,"onRepeat"),_!==this._tDur&&_||this._tTime!==_||(p&&!this._onUpdate&&Fa(this,t,0,!0),!t&&d||!(_===this._tDur&&0<this._ts||!_&&this._ts<0)||Ca(this,1),e||p&&!f||!(_||f||u)||(At(this,_===c?"onComplete":"onReverseComplete",!0),!this._prom||_<c&&0<this.timeScale()||this._prom()))}}else!function _renderZeroDurationTween(t,e,r,i){var n,a,s,o=t.ratio,u=e<0||!e&&(!t._start&&function _parentPlayheadIsBeforeStart(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||_parentPlayheadIsBeforeStart(e))}(t)&&(t._initted||!xt(t))||(t._ts<0||t._dp._ts<0)&&!xt(t))?0:1,h=t._rDelay,l=0;if(h&&t._repeat&&(l=Mt(0,t._tDur,e),a=wt(l,h),t._yoyo&&1&a&&(u=1-u),a!==wt(t._tTime,h)&&(o=1-u,t.vars.repeatRefresh&&t._initted&&t.invalidate())),u!==o||L||i||t._zTime===X||!e&&t._zTime){if(!t._initted&&Pa(t,e,i,r,l))return;for(s=t._zTime,t._zTime=e||(r?X:0),r=r||e&&!s,t.ratio=u,t._from&&(u=1-u),t._time=0,t._tTime=l,n=t._pt;n;)n.r(u,n.d),n=n._next;e<0&&Fa(t,e,0,!0),t._onUpdate&&!r&&At(t,"onUpdate"),l&&t._repeat&&!r&&t.parent&&At(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===u&&(u&&Ca(t,1),r||L||(At(t,u?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)}(this,t,e,r);return this},e.targets=function targets(){return this._targets},e.invalidate=function invalidate(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),E.prototype.invalidate.call(this,t)},e.resetTo=function resetTo(t,e,r,i,n){d||Lt.wake(),this._ts||this.play();var a,s=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||$t(this,s),a=this._ease(s/this._dur),function _updatePropTweens(t,e,r,i,n,a,s,o){var u,h,l,f,c=(t._pt&&t._ptCache||(t._ptCache={}))[e];if(!c)for(c=t._ptCache[e]=[],l=t._ptLookup,f=t._targets.length;f--;){if((u=l[f][e])&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Wt=1,t.vars[e]="+=0",$t(t,s),Wt=0,o?T(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)(u=(h=c[f])._pt||h).s=!i&&0!==i||n?u.s+(i||0)+a*u.c:i,u.c=r-u.s,h.e&&(h.e=ka(r)+_a(h.e)),h.b&&(h.b=u.s+_a(h.b))}(this,t,e,r,i,a,s,n)?this.resetTo(t,e,r,i,1):(La(this,0),this.parent||Aa(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function kill(t,e){if(void 0===e&&(e="all"),!(t||e&&"all"!==e))return this._lazy=this._pt=0,this.parent?wb(this):this.scrollTrigger&&this.scrollTrigger.kill(!!L),this;if(this.timeline){var i=this.timeline.totalDuration();return this.timeline.killTweensOf(t,e,Zt&&!0!==Zt.vars.overwrite)._first||wb(this),this.parent&&i!==this.timeline.totalDuration()&&Ua(this,this._dur*this.timeline._tDur/i,0,1),this}var n,a,s,o,u,h,l,f=this._targets,c=t?Pt(t):f,d=this._ptLookup,p=this._pt;if((!e||"all"===e)&&function _arraysMatch(t,e){for(var r=t.length,i=r===e.length;i&&r--&&t[r]===e[r];);return r<0}(f,c))return"all"===e&&(this._pt=0),wb(this);for(n=this._op=this._op||[],"all"!==e&&(r(e)&&(u={},ja(e,function(t){return u[t]=1}),e=u),e=function _addAliasesToVars(t,e){var r,i,n,a,s=t[0]?ha(t[0]).harness:0,o=s&&s.aliases;if(!o)return e;for(i in r=bt({},e),o)if(i in r)for(n=(a=o[i].split(",")).length;n--;)r[a[n]]=r[i];return r}(f,e)),l=f.length;l--;)if(~c.indexOf(f[l]))for(u in a=d[l],"all"===e?(n[l]=e,o=a,s={}):(s=n[l]=n[l]||{},o=e),o)(h=a&&a[u])&&("kill"in h.d&&!0!==h.d.kill(u)||Ba(this,h,"_pt"),delete a[u]),"all"!==s&&(s[u]=1);return this._initted&&!this._pt&&p&&wb(this),this},Tween.to=function to(t,e,r){return new Tween(t,e,r)},Tween.from=function from(t,e){return Ya(1,arguments)},Tween.delayedCall=function delayedCall(t,e,r,i){return new Tween(e,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:t,onComplete:e,onReverseComplete:e,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},Tween.fromTo=function fromTo(t,e,r){return Ya(2,arguments)},Tween.set=function set(t,e){return e.duration=0,e.repeatDelay||(e.repeat=0),new Tween(t,e)},Tween.killTweensOf=function killTweensOf(t,e,r){return I.killTweensOf(t,e,r)},Tween}(Xt);ta(te.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ja("staggerTo,staggerFrom,staggerFromTo",function(r){te[r]=function(){var t=new Gt,e=Ct.call(arguments,0);return e.splice("staggerFromTo"===r?5:4,0,0),t[r].apply(t,e)}});function qc(t,e,r){return t.setAttribute(e,r)}function yc(t,e,r,i){i.mSet(t,e,i.m.call(i.tween,r,i.mt),i)}var ie=function _setterPlain(t,e,r){return t[e]=r},ae=function _setterFunc(t,e,r){return t[e](r)},se=function _setterFuncWithParam(t,e,r,i){return t[e](i.fp,r)},ue=function _getSetter(t,e){return s(t[e])?ae:u(t[e])&&t.setAttribute?qc:ie},fe=function _renderPlain(t,e){return e.set(e.t,e.p,Math.round(1e6*(e.s+e.c*t))/1e6,e)},de=function _renderBoolean(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},pe=function _renderComplexString(t,e){var r=e._pt,i="";if(!t&&e.b)i=e.b;else if(1===t&&e.e)i=e.e;else{for(;r;)i=r.p+(r.m?r.m(r.s+r.c*t):Math.round(1e4*(r.s+r.c*t))/1e4)+i,r=r._next;i+=e.c}e.set(e.t,e.p,i,e)},_e=function _renderPropTweens(t,e){for(var r=e._pt;r;)r.r(t,r.d),r=r._next},ve=function _addPluginModifier(t,e,r,i){for(var n,a=this._pt;a;)n=a._next,a.p===i&&a.modifier(t,e,r),a=n},Te=function _killPropTweensOf(t){for(var e,r,i=this._pt;i;)r=i._next,i.p===t&&!i.op||i.op===t?Ba(this,i,"_pt"):i.dep||(e=1),i=r;return!e},be=function _sortPropTweensByPriority(t){for(var e,r,i,n,a=t._pt;a;){for(e=a._next,r=i;r&&r.pr>a.pr;)r=r._next;(a._prev=r?r._prev:n)?a._prev._next=a:i=a,(a._next=r)?r._prev=a:n=a,a=e}t._pt=i},we=(PropTween.prototype.modifier=function modifier(t,e,r){this.mSet=this.mSet||this.set,this.set=yc,this.m=t,this.mt=r,this.tween=e},PropTween);function PropTween(t,e,r,i,n,a,s,o,u){this.t=e,this.s=i,this.c=n,this.p=r,this.r=a||fe,this.d=s||this,this.set=o||ie,this.pr=u||0,(this._next=t)&&(t._prev=this)}ja(Tt+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(t){return dt[t]=1}),ht.TweenMax=ht.TweenLite=te,ht.TimelineLite=ht.TimelineMax=Gt,I=new Gt({sortChildren:!1,defaults:j,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),Y.stringFilter=Ib;function Gc(t){return(Oe[t]||Me).map(function(t){return t()})}function Hc(){var t=Date.now(),o=[];2<t-Ce&&(Gc("matchMediaInit"),ke.forEach(function(t){var e,r,i,n,a=t.queries,s=t.conditions;for(r in a)(e=h.matchMedia(a[r]).matches)&&(i=1),e!==s[r]&&(s[r]=e,n=1);n&&(t.revert(),i&&o.push(t))}),Gc("matchMediaRevert"),o.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Ce=t,Gc("matchMedia"))}var xe,ke=[],Oe={},Me=[],Ce=0,Pe=0,Se=((xe=Context.prototype).add=function add(t,i,n){function Lw(){var t,e=l,r=a.selector;return e&&e!==a&&e.data.push(a),n&&(a.selector=fb(n)),l=a,t=i.apply(a,arguments),s(t)&&a._r.push(t),l=e,a.selector=r,a.isReverted=!1,t}s(t)&&(n=i,i=t,t=s);var a=this;return a.last=Lw,t===s?Lw(a,function(t){return a.add(null,t)}):t?a[t]=Lw:Lw},xe.ignore=function ignore(t){var e=l;l=null,t(this),l=e},xe.getTweens=function getTweens(){var e=[];return this.data.forEach(function(t){return t instanceof Context?e.push.apply(e,t.getTweens()):t instanceof te&&!(t.parent&&"nested"===t.parent.data)&&e.push(t)}),e},xe.clear=function clear(){this._r.length=this.data.length=0},xe.kill=function kill(i,t){var n=this;if(i?function(){for(var t,e=n.getTweens(),r=n.data.length;r--;)"isFlip"===(t=n.data[r]).data&&(t.revert(),t.getChildren(!0,!0,!1).forEach(function(t){return e.splice(e.indexOf(t),1)}));for(e.map(function(t){return{g:t._dur||t._delay||t._sat&&!t._sat.vars.immediateRender?t.globalTime(0):-1/0,t:t}}).sort(function(t,e){return e.g-t.g||-1/0}).forEach(function(t){return t.t.revert(i)}),r=n.data.length;r--;)(t=n.data[r])instanceof Gt?"nested"!==t.data&&(t.scrollTrigger&&t.scrollTrigger.revert(),t.kill()):t instanceof te||!t.revert||t.revert(i);n._r.forEach(function(t){return t(i,n)}),n.isReverted=!0}():this.data.forEach(function(t){return t.kill&&t.kill()}),this.clear(),t){for(var e=ke.length;e--;)ke[e].id===this.id&&ke.splice(e,1);this._mqs&&this._mqs.forEach(function(t){return t.removeListener?t.removeListener(Hc):t.removeEventListener("change",Hc)}),this._mqs=null}},xe.revert=function revert(t){this.kill(t||{})},Context);function Context(t,e){this.selector=e&&fb(e),this.data=[],this._r=[],this.isReverted=!1,this.id=Pe++,t&&this.add(t)}var De,Re=((De=MatchMedia.prototype).add=function add(t,e,r){v(t)||(t={matches:t});var i,n,a,s=new Se(0,r||this.scope),o=s.conditions={};for(n in l&&!s.selector&&(s.selector=l.selector),this.contexts.push(s),e=s.add("onMatch",e),s.queries=t)"all"===n?a=1:(i=h.matchMedia(t[n]))&&(ke.indexOf(s)<0&&ke.push(s),(o[n]=i.matches)&&(a=1),i.addListener?i.addListener(Hc):i.addEventListener("change",Hc),(s._mqs||(s._mqs=[])).push(i));return a&&e(s,function(t){return s.add(null,t)}),this},De.revert=function revert(t){this.kill(t||{})},De.kill=function kill(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},MatchMedia);function MatchMedia(t){this.contexts=[],this.scope=t,l&&l.data.push(this)}var Ee={registerPlugin:function registerPlugin(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];e.forEach(function(t){return zb(t)})},timeline:function timeline(t){return new Gt(t)},getTweensOf:function getTweensOf(t,e){return I.getTweensOf(t,e)},getProperty:function getProperty(i,t,e,n){r(i)&&(i=Pt(i)[0]);var a=ha(i||{}).get,s=e?sa:ra;return"native"===e&&(e=""),i?t?s((mt[t]&&mt[t].get||a)(i,t,e,n)):function(t,e,r){return s((mt[t]&&mt[t].get||a)(i,t,e,r))}:i},quickSetter:function quickSetter(r,e,i){if(1<(r=Pt(r)).length){var n=r.map(function(t){return Fe.quickSetter(t,e,i)}),a=n.length;return function(t){for(var e=a;e--;)n[e](t)}}r=r[0]||{};var s=mt[e],o=ha(r),u=o.harness&&(o.harness.aliases||{})[e]||e,h=s?function(t){var e=new s;c._pt=0,e.init(r,i?t+i:t,c,0,[r]),e.render(1,e),c._pt&&_e(1,c)}:o.set(r,u);return s?h:function(t){return h(r,u,i?t+i:t,o,1)}},quickTo:function quickTo(t,i,e){function ey(t,e,r){return n.resetTo(i,t,e,r)}var r,n=Fe.to(t,ta(((r={})[i]="+=0.1",r.paused=!0,r.stagger=0,r),e||{}));return ey.tween=n,ey},isTweening:function isTweening(t){return 0<I.getTweensOf(t,!0).length},defaults:function defaults(t){return t&&t.ease&&(t.ease=jt(t.ease,j.ease)),wa(j,t||{})},config:function config(t){return wa(Y,t||{})},registerEffect:function registerEffect(t){var i=t.name,n=t.effect,e=t.plugins,a=t.defaults,r=t.extendTimeline;(e||"").split(",").forEach(function(t){return t&&!mt[t]&&!ht[t]&&T(i+" effect requires "+t+" plugin.")}),gt[i]=function(t,e,r){return n(Pt(t),ta(e||{},a),r)},r&&(Gt.prototype[i]=function(t,e,r){return this.add(gt[i](t,v(e)?e:(r=e)&&{},this),r)})},registerEase:function registerEase(t,e){Bt[t]=jt(e)},parseEase:function parseEase(t,e){return arguments.length?jt(t,e):Bt},getById:function getById(t){return I.getById(t)},exportRoot:function exportRoot(t,e){void 0===t&&(t={});var r,i,n=new Gt(t);for(n.smoothChildTiming=w(t.smoothChildTiming),I.remove(n),n._dp=0,n._time=n._tTime=I._time,r=I._first;r;)i=r._next,!e&&!r._dur&&r instanceof te&&r.vars.onComplete===r._targets[0]||Na(n,r,r._start-r._delay),r=i;return Na(I,n,0),n},context:function context(t,e){return t?new Se(t,e):l},matchMedia:function matchMedia(t){return new Re(t)},matchMediaRefresh:function matchMediaRefresh(){return ke.forEach(function(t){var e,r,i=t.conditions;for(r in i)i[r]&&(i[r]=!1,e=1);e&&t.revert()})||Hc()},addEventListener:function addEventListener(t,e){var r=Oe[t]||(Oe[t]=[]);~r.indexOf(e)||r.push(e)},removeEventListener:function removeEventListener(t,e){var r=Oe[t],i=r&&r.indexOf(e);0<=i&&r.splice(i,1)},utils:{wrap:function wrap(e,t,r){var i=t-e;return K(e)?ob(e,wrap(0,e.length),t):Za(r,function(t){return(i+(t-e)%i)%i+e})},wrapYoyo:function wrapYoyo(e,t,r){var i=t-e,n=2*i;return K(e)?ob(e,wrapYoyo(0,e.length-1),t):Za(r,function(t){return e+(i<(t=(n+(t-e)%n)%n||0)?n-t:t)})},distribute:hb,random:kb,snap:jb,normalize:function normalize(t,e,r){return St(t,e,0,1,r)},getUnit:_a,clamp:function clamp(e,r,t){return Za(t,function(t){return Mt(e,r,t)})},splitColor:Db,toArray:Pt,selector:fb,mapRange:St,pipe:function pipe(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return function(t){return e.reduce(function(t,e){return e(t)},t)}},unitize:function unitize(e,r){return function(t){return e(parseFloat(t))+(r||_a(t))}},interpolate:function interpolate(e,i,t,n){var a=isNaN(e+i)?0:function(t){return(1-t)*e+t*i};if(!a){var s,o,u,h,l,f=r(e),c={};if(!0===t&&(n=1)&&(t=null),f)e={p:e},i={p:i};else if(K(e)&&!K(i)){for(u=[],h=e.length,l=h-2,o=1;o<h;o++)u.push(interpolate(e[o-1],e[o]));h--,a=function func(t){t*=h;var e=Math.min(l,~~t);return u[e](t-e)},t=i}else n||(e=bt(K(e)?[]:{},e));if(!u){for(s in i)Ht.call(c,e,s,"get",i[s]);a=function func(t){return _e(t,c)||(f?e.p:e)}}}return Za(t,a)},shuffle:gb},install:R,effects:gt,ticker:Lt,updateRoot:Gt.updateRoot,plugins:mt,globalTimeline:I,core:{PropTween:we,globals:U,Tween:te,Timeline:Gt,Animation:Xt,getCache:ha,_removeLinkedListItem:Ba,reverting:function reverting(){return L},context:function context(t){return t&&l&&(l.data.push(t),t._ctx=l),l},suppressOverwrites:function suppressOverwrites(t){return F=t}}};ja("to,from,fromTo,delayedCall,set,killTweensOf",function(t){return Ee[t]=te[t]}),Lt.add(Gt.updateRoot),c=Ee.to({},{duration:0});function Lc(t,e){for(var r=t._pt;r&&r.p!==e&&r.op!==e&&r.fp!==e;)r=r._next;return r}function Nc(t,a){return{name:t,headless:1,rawVars:1,init:function init(t,n,e){e._onInit=function(t){var e,i;if(r(n)&&(e={},ja(n,function(t){return e[t]=1}),n=e),a){for(i in e={},n)e[i]=a(n[i]);n=e}!function _addModifiers(t,e){var r,i,n,a=t._targets;for(r in e)for(i=a.length;i--;)(n=(n=t._ptLookup[i][r])&&n.d)&&(n._pt&&(n=Lc(n,r)),n&&n.modifier&&n.modifier(e[r],t,a[i],r))}(t,n)}}}}var Fe=Ee.registerPlugin({name:"attr",init:function init(t,e,r,i,n){var a,s,o;for(a in this.tween=r,e)o=t.getAttribute(a)||"",(s=this.add(t,"setAttribute",(o||0)+"",e[a],i,n,0,0,a)).op=a,s.b=o,this._props.push(a)},render:function render(t,e){for(var r=e._pt;r;)L?r.set(r.t,r.p,r.b,r):r.r(t,r.d),r=r._next}},{name:"endArray",headless:1,init:function init(t,e){for(var r=e.length;r--;)this.add(t,r,t[r]||0,e[r],0,0,0,0,0,1)}},Nc("roundProps",ib),Nc("modifiers"),Nc("snap",jb))||Ee;te.version=Gt.version=Fe.version="3.15.1",o=1,x()&&It();function xd(t,e){return e.set(e.t,e.p,Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function yd(t,e){return e.set(e.t,e.p,1===t?e.e:Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function zd(t,e){return e.set(e.t,e.p,t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function Ad(t,e){return e.set(e.t,e.p,1===t?e.e:t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function Bd(t,e){var r=e.s+e.c*t;e.set(e.t,e.p,~~(r+(r<0?-.5:.5))+e.u,e)}function Cd(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)}function Dd(t,e){return e.set(e.t,e.p,1!==t?e.b:e.e,e)}function Ed(t,e,r){return t.style[e]=r}function Fd(t,e,r){return t.style.setProperty(e,r)}function Gd(t,e,r){return t._gsap[e]=r}function Hd(t,e,r){return t._gsap.scaleX=t._gsap.scaleY=r}function Id(t,e,r,i,n){var a=t._gsap;a.scaleX=a.scaleY=r,a.renderTransform(n,a)}function Jd(t,e,r,i,n){var a=t._gsap;a[e]=r,a.renderTransform(n,a)}function Md(t,e){var r=this,i=this.target,n=i.style,a=i._gsap;if(t in ur&&n){if(this.tfm=this.tfm||{},"transform"===t)return _r.transform.split(",").forEach(function(t){return Md.call(r,t,e)});if(~(t=_r[t]||t).indexOf(",")?t.split(",").forEach(function(t){return r.tfm[t]=wr(i,t)}):this.tfm[t]=a.x?a[t]:wr(i,t),t===gr&&(this.tfm.zOrigin=a.zOrigin),0<=this.props.indexOf(mr))return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(gr,e,"")),t=mr}(n||e)&&this.props.push(t,e,n[t])}function Nd(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))}function Od(){var t,e,r=this.props,i=this.target,n=i.style,a=i._gsap;for(t=0;t<r.length;t+=3)r[t+1]?2===r[t+1]?i[r[t]](r[t+2]):i[r[t]]=r[t+2]:r[t+2]?n[r[t]]=r[t+2]:n.removeProperty("--"===r[t].substr(0,2)?r[t]:r[t].replace(cr,"-$1").toLowerCase());if(this.tfm){for(e in this.tfm)a[e]=this.tfm[e];a.svg&&(a.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),(t=je())&&t.isStart||n[mr]||(Nd(n),a.zOrigin&&n[gr]&&(n[gr]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}}function Pd(t,e){var r={target:t,props:[],revert:Od,save:Md};return t._gsap||Fe.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(t){return r.save(t)}),r}function Rd(t,e){var r=Ie.createElementNS?Ie.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Ie.createElement(t);return r&&r.style?r:Ie.createElement(t)}function Sd(t,e,r){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(cr,"-$1").toLowerCase())||i.getPropertyValue(e)||!r&&Sd(t,yr(e)||e,1)||""}function Vd(){(function _windowExists(){return"undefined"!=typeof window})()&&window.document&&(Le=window,Ie=Le.document,Be=Ie.documentElement,Ue=Rd("div")||{style:{}},Rd("div"),mr=yr(mr),gr=mr+"Origin",Ue.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ve=!!yr("perspective"),je=Fe.core.reverting,Ne=1)}function Wd(t){var e,r=t.ownerSVGElement,i=Rd("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0);n.style.display="block",i.appendChild(n),Be.appendChild(i);try{e=n.getBBox()}catch(t){}return i.removeChild(n),Be.removeChild(i),e}function Xd(t,e){for(var r=e.length;r--;)if(t.hasAttribute(e[r]))return t.getAttribute(e[r])}function Yd(e){var r,i;try{r=e.getBBox()}catch(t){r=Wd(e),i=1}return r&&(r.width||r.height)||i||(r=Wd(e)),!r||r.width||r.x||r.y?r:{x:+Xd(e,["x","cx","x1"])||0,y:+Xd(e,["y","cy","y1"])||0,width:0,height:0}}function Zd(t){return!(!t.getCTM||t.parentNode&&!t.ownerSVGElement||!Yd(t))}function $d(t,e){if(e){var r,i=t.style;e in ur&&e!==gr&&(e=mr),i.removeProperty?("ms"!==(r=e.substr(0,2))&&"webkit"!==e.substr(0,6)||(e="-"+e),i.removeProperty("--"===r?e:e.replace(cr,"-$1").toLowerCase())):i.removeAttribute(e)}}function _d(t,e,r,i,n,a){var s=new we(t._pt,e,r,0,1,a?Dd:Cd);return(t._pt=s).b=i,s.e=n,t._props.push(r),s}function ce(t,e,r,i){var n,a,s,o,u=parseFloat(r)||0,h=(r+"").trim().substr((u+"").length)||"px",l=Ue.style,f=dr.test(e),c="svg"===t.tagName.toLowerCase(),d=(c?"client":"offset")+(f?"Width":"Height"),p="px"===i,_="%"===i;if(i===h||!u||Tr[i]||Tr[h])return u;if("px"===h||p||(u=ce(t,e,r,"px")),o=t.getCTM&&Zd(t),(_||"%"===h)&&(ur[e]||~e.indexOf("adius")))return n=o?t.getBBox()[f?"width":"height"]:t[d],ka(_?u/n*100:u/100*n);if(l[f?"width":"height"]=100+(p?h:i),a="rem"!==i&&~e.indexOf("adius")||"em"===i&&t.appendChild&&!c?t:t.parentNode,o&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==Ie&&a.appendChild||(a=Ie.body),(s=a._gsap)&&_&&s.width&&f&&s.time===Lt.time&&!s.uncache)return ka(u/s.width*100);if(!_||"height"!==e&&"width"!==e)!_&&"%"!==h||br[Sd(a,"display")]||(l.position=Sd(t,"position")),a===t&&(l.position="static"),a.appendChild(Ue),n=Ue[d],a.removeChild(Ue),l.position="absolute";else{var m=t.style[e];t.style[e]=100+i,n=t[d],m?t.style[e]=m:$d(t,e)}return f&&_&&((s=ha(a)).time=Lt.time,s.width=a[d]),ka(p?n*u/100:n&&u?100/n*u:0)}function ee(t,e,r,i){if(!r||"none"===r){var n=yr(e,t,1),a=n&&Sd(t,n,1);a&&a!==r?(e=n,r=a):"borderColor"===e&&(r=Sd(t,"borderTopColor"))}var s,o,u,h,l,f,c,d,p,_,m,g=new we(this._pt,t.style,e,0,1,pe),v=0,y=0;if(g.b=r,g.e=i,r+="","var(--"===(i+="").substring(0,6)&&(i=Sd(t,i.substring(4,i.indexOf(")")))),"auto"===i&&(f=t.style[e],t.style[e]=i,i=Sd(t,e)||i,f?t.style[e]=f:$d(t,e)),Ib(s=[r,i]),i=s[1],u=(r=s[0]).match(nt)||[],(i.match(nt)||[]).length){for(;o=nt.exec(i);)c=o[0],p=i.substring(v,o.index),l?l=(l+1)%5:"rgba("!==p.substr(-5)&&"hsla("!==p.substr(-5)||(l=1),c!==(f=u[y++]||"")&&(h=parseFloat(f)||0,m=f.substr((h+"").length),"="===c.charAt(1)&&(c=ma(h,c)+m),d=parseFloat(c),_=c.substr((d+"").length),v=nt.lastIndex-_.length,_||(_=_||Y.units[e]||m,v===i.length&&(i+=_,g.e+=_)),m!==_&&(h=ce(t,e,f,_)||0),g._pt={_next:g._pt,p:p||1===y?p:",",s:h,c:d-h,m:l&&l<4||"zIndex"===e?Math.round:0});g.c=v<i.length?i.substring(v,i.length):""}else g.r="display"===e&&"none"===i?Dd:Cd;return st.test(i)&&(g.e=0),this._pt=g}function ge(t){var e=t.split(" "),r=e[0],i=e[1]||"50%";return"top"!==r&&"bottom"!==r&&"left"!==i&&"right"!==i||(t=r,r=i,i=t),e[0]=xr[r]||r,e[1]=xr[i]||i,e.join(" ")}function he(t,e){if(e.tween&&e.tween._time===e.tween._dur){var r,i,n,a=e.t,s=a.style,o=e.u,u=a._gsap;if("all"===o||!0===o)s.cssText="",i=1;else for(n=(o=o.split(",")).length;-1<--n;)r=o[n],ur[r]&&(i=1,r="transformOrigin"===r?gr:mr),$d(a,r);i&&($d(a,mr),u&&(u.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Cr(a,1),u.uncache=1,Nd(s)))}}function le(t){return"matrix(1, 0, 0, 1, 0, 0)"===t||"none"===t||!t}function me(t){var e=Sd(t,mr);return le(e)?Or:e.substr(7).match(it).map(ka)}function ne(t,e){var r,i,n,a,s=t._gsap||ha(t),o=t.style,u=me(t);return s.svg&&t.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(n=t.transform.baseVal.consolidate().matrix).a,n.b,n.c,n.d,n.e,n.f]).join(",")?Or:u:(u!==Or||t.offsetParent||t===Be||s.svg||(n=o.display,o.display="block",(r=t.parentNode)&&(t.offsetParent||t.getBoundingClientRect().width)||(a=1,i=t.nextElementSibling,Be.appendChild(t)),u=me(t),n?o.display=n:$d(t,"display"),a&&(i?r.insertBefore(t,i):r?r.appendChild(t):Be.removeChild(t))),e&&6<u.length?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)}function oe(t,e,r,i,n,a){var s,o,u,h=t._gsap,l=n||ne(t,!0),f=h.xOrigin||0,c=h.yOrigin||0,d=h.xOffset||0,p=h.yOffset||0,_=l[0],m=l[1],g=l[2],v=l[3],y=l[4],T=l[5],b=e.split(" "),w=parseFloat(b[0])||0,x=parseFloat(b[1])||0;r?l!==Or&&(o=_*v-m*g)&&(u=w*(-m/o)+x*(_/o)-(_*T-m*y)/o,w=w*(v/o)+x*(-g/o)+(g*T-v*y)/o,x=u):(w=(s=Yd(t)).x+(~b[0].indexOf("%")?w/100*s.width:w),x=s.y+(~(b[1]||b[0]).indexOf("%")?x/100*s.height:x)),i||!1!==i&&h.smooth?(y=w-f,T=x-c,h.xOffset=d+(y*_+T*g)-y,h.yOffset=p+(y*m+T*v)-T):h.xOffset=h.yOffset=0,h.xOrigin=w,h.yOrigin=x,h.smooth=!!i,h.origin=e,h.originIsAbsolute=!!r,t.style[gr]="0px 0px",a&&(_d(a,h,"xOrigin",f,w),_d(a,h,"yOrigin",c,x),_d(a,h,"xOffset",d,h.xOffset),_d(a,h,"yOffset",p,h.yOffset)),t.setAttribute("data-svg-origin",w+" "+x)}function re(t,e,r){var i=_a(e);return ka(parseFloat(e)+parseFloat(ce(t,"x",r+"px",i)))+i}function ye(t,e,i,n,a){var s,o,u=360,h=r(a),l=parseFloat(a)*(h&&~a.indexOf("rad")?hr:1)-n,f=n+l+"deg";return h&&("short"===(s=a.split("_")[1])&&(l%=u)!==l%180&&(l+=l<0?u:-u),"cw"===s&&l<0?l=(l+36e9)%u-~~(l/u)*u:"ccw"===s&&0<l&&(l=(l-36e9)%u-~~(l/u)*u)),t._pt=o=new we(t._pt,e,i,n,l,yd),o.e=f,o.u="deg",t._props.push(i),o}function ze(t,e){for(var r in e)t[r]=e[r];return t}function Ae(t,e,r){var i,n,a,s,o,u,h,l=ze({},r._gsap),f=r.style;for(n in l.svg?(a=r.getAttribute("transform"),r.setAttribute("transform",""),f[mr]=e,i=Cr(r,1),$d(r,mr),r.setAttribute("transform",a)):(a=getComputedStyle(r)[mr],f[mr]=e,i=Cr(r,1),f[mr]=a),ur)(a=l[n])!==(s=i[n])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(n)<0&&(o=_a(a)!==(h=_a(s))?ce(r,n,a,h):parseFloat(a),u=parseFloat(s),t._pt=new we(t._pt,i,n,o,u-o,xd),t._pt.u=h||0,t._props.push(n));ze(i,l)}var Le,Ie,Be,Ne,Ue,Ye,je,Ve,qe=Bt.Power0,Xe=Bt.Power1,Ge=Bt.Power2,Ze=Bt.Power3,We=Bt.Power4,He=Bt.Linear,$e=Bt.Quad,Qe=Bt.Cubic,Je=Bt.Quart,Ke=Bt.Quint,tr=Bt.Strong,er=Bt.Elastic,rr=Bt.Back,ir=Bt.SteppedEase,nr=Bt.Bounce,ar=Bt.Sine,sr=Bt.Expo,or=Bt.Circ,ur={},hr=180/Math.PI,lr=Math.PI/180,fr=Math.atan2,cr=/([A-Z])/g,dr=/(left|right|width|margin|padding|x)/i,pr=/[\s,\(]\S/,_r={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},mr="transform",gr=mr+"Origin",vr="O,Moz,ms,Ms,Webkit".split(","),yr=function _checkPropPrefix(t,e,r){var i=(e||Ue).style,n=5;if(t in i&&!r)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);n--&&!(vr[n]+t in i););return n<0?null:(3===n?"ms":0<=n?vr[n]:"")+t},Tr={deg:1,rad:1,turn:1},br={grid:1,flex:1},wr=function _get(t,e,r,i){var n;return Ne||Vd(),e in _r&&"transform"!==e&&~(e=_r[e]).indexOf(",")&&(e=e.split(",")[0]),ur[e]&&"transform"!==e?(n=Cr(t,i),n="transformOrigin"!==e?n[e]:n.svg?n.origin:Pr(Sd(t,gr))+" "+n.zOrigin+"px"):(n=t.style[e])&&"auto"!==n&&!i&&!~(n+"").indexOf("calc(")||(n=kr[e]&&kr[e](t,e,r)||Sd(t,e)||ia(t,e)||("opacity"===e?1:0)),r&&!~(n+"").trim().indexOf(" ")?ce(t,e,n,r)+r:n},xr={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},kr={clearProps:function clearProps(t,e,r,i,n){if("isFromStart"!==n.data){var a=t._pt=new we(t._pt,e,r,0,0,he);return a.u=i,a.pr=-10,a.tween=n,t._props.push(r),1}}},Or=[1,0,0,1,0,0],Mr={},Cr=function _parseTransform(t,e){var r=t._gsap||new qt(t);if("x"in r&&!e&&!r.uncache)return r;var i,n,a,s,o,u,h,l,f,c,d,p,_,m,g,v,y,T,b,w,x,k,O,M,C,P,S,A,D,z,R,E,F=t.style,L=r.scaleX<0,I="deg",B=getComputedStyle(t),N=Sd(t,gr)||"0";return i=n=a=u=h=l=f=c=d=0,s=o=1,r.svg=!(!t.getCTM||!Zd(t)),B.translate&&("none"===B.translate&&"none"===B.scale&&"none"===B.rotate||(F[mr]=("none"!==B.translate?"translate3d("+(B.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==B.rotate?"rotate("+B.rotate+") ":"")+("none"!==B.scale?"scale("+B.scale.split(" ").join(",")+") ":"")+("none"!==B[mr]?B[mr]:"")),F.scale=F.rotate=F.translate="none"),m=ne(t,r.svg),r.svg&&(M=r.uncache?(C=t.getBBox(),N=r.xOrigin-C.x+"px "+(r.yOrigin-C.y)+"px",""):!e&&t.getAttribute("data-svg-origin"),oe(t,M||N,!!M||r.originIsAbsolute,!1!==r.smooth,m)),p=r.xOrigin||0,_=r.yOrigin||0,m!==Or&&(T=m[0],b=m[1],w=m[2],x=m[3],i=k=m[4],n=O=m[5],6===m.length?(s=Math.sqrt(T*T+b*b),o=Math.sqrt(x*x+w*w),u=T||b?fr(b,T)*hr:0,(f=w||x?fr(w,x)*hr+u:0)&&(o*=Math.abs(Math.cos(f*lr))),r.svg&&(i-=p-(p*T+_*w),n-=_-(p*b+_*x))):(E=m[6],z=m[7],S=m[8],A=m[9],D=m[10],R=m[11],i=m[12],n=m[13],a=m[14],h=(g=fr(E,D))*hr,g&&(M=k*(v=Math.cos(-g))+S*(y=Math.sin(-g)),C=O*v+A*y,P=E*v+D*y,S=k*-y+S*v,A=O*-y+A*v,D=E*-y+D*v,R=z*-y+R*v,k=M,O=C,E=P),l=(g=fr(-w,D))*hr,g&&(v=Math.cos(-g),R=x*(y=Math.sin(-g))+R*v,T=M=T*v-S*y,b=C=b*v-A*y,w=P=w*v-D*y),u=(g=fr(b,T))*hr,g&&(M=T*(v=Math.cos(g))+b*(y=Math.sin(g)),C=k*v+O*y,b=b*v-T*y,O=O*v-k*y,T=M,k=C),h&&359.9<Math.abs(h)+Math.abs(u)&&(h=u=0,l=180-l),s=ka(Math.sqrt(T*T+b*b+w*w)),o=ka(Math.sqrt(O*O+E*E)),g=fr(k,O),f=2e-4<Math.abs(g)?g*hr:0,d=R?1/(R<0?-R:R):0),r.svg&&(M=t.getAttribute("transform"),r.forceCSS=t.setAttribute("transform","")||!le(Sd(t,mr)),M&&t.setAttribute("transform",M))),90<Math.abs(f)&&Math.abs(f)<270&&(L?(s*=-1,f+=u<=0?180:-180,u+=u<=0?180:-180):(o*=-1,f+=f<=0?180:-180)),e=e||r.uncache,r.x=i-((r.xPercent=i&&(!e&&r.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-i)?-50:0)))?t.offsetWidth*r.xPercent/100:0)+"px",r.y=n-((r.yPercent=n&&(!e&&r.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-n)?-50:0)))?t.offsetHeight*r.yPercent/100:0)+"px",r.z=a+"px",r.scaleX=ka(s),r.scaleY=ka(o),r.rotation=ka(u)+I,r.rotationX=ka(h)+I,r.rotationY=ka(l)+I,r.skewX=f+I,r.skewY=c+I,r.transformPerspective=d+"px",(r.zOrigin=parseFloat(N.split(" ")[2])||!e&&r.zOrigin||0)&&(F[gr]=Pr(N)),r.xOffset=r.yOffset=0,r.force3D=Y.force3D,r.renderTransform=r.svg?Er:Ve?Rr:Sr,r.uncache=0,r},Pr=function _firstTwoOnly(t){return(t=t.split(" "))[0]+" "+t[1]},Sr=function _renderNon3DTransforms(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Rr(t,e)},Ar="0deg",Dr="0px",zr=") ",Rr=function _renderCSSTransforms(t,e){var r=e||this,i=r.xPercent,n=r.yPercent,a=r.x,s=r.y,o=r.z,u=r.rotation,h=r.rotationY,l=r.rotationX,f=r.skewX,c=r.skewY,d=r.scaleX,p=r.scaleY,_=r.transformPerspective,m=r.force3D,g=r.target,v=r.zOrigin,y="",T="auto"===m&&t&&1!==t||!0===m;if(v&&(l!==Ar||h!==Ar)){var b,w=parseFloat(h)*lr,x=Math.sin(w),k=Math.cos(w);w=parseFloat(l)*lr,b=Math.cos(w),a=re(g,a,x*b*-v),s=re(g,s,-Math.sin(w)*-v),o=re(g,o,k*b*-v+v)}_!==Dr&&(y+="perspective("+_+zr),(i||n)&&(y+="translate("+i+"%, "+n+"%) "),!T&&a===Dr&&s===Dr&&o===Dr||(y+=o!==Dr||T?"translate3d("+a+", "+s+", "+o+") ":"translate("+a+", "+s+zr),u!==Ar&&(y+="rotate("+u+zr),h!==Ar&&(y+="rotateY("+h+zr),l!==Ar&&(y+="rotateX("+l+zr),f===Ar&&c===Ar||(y+="skew("+f+", "+c+zr),1===d&&1===p||(y+="scale("+d+", "+p+zr),g.style[mr]=y||"translate(0, 0)"},Er=function _renderSVGTransforms(t,e){var r,i,n,a,s,o=e||this,u=o.xPercent,h=o.yPercent,l=o.x,f=o.y,c=o.rotation,d=o.skewX,p=o.skewY,_=o.scaleX,m=o.scaleY,g=o.target,v=o.xOrigin,y=o.yOrigin,T=o.xOffset,b=o.yOffset,w=o.forceCSS,x=parseFloat(l),k=parseFloat(f);c=parseFloat(c),d=parseFloat(d),(p=parseFloat(p))&&(d+=p=parseFloat(p),c+=p),c||d?(c*=lr,d*=lr,r=Math.cos(c)*_,i=Math.sin(c)*_,n=Math.sin(c-d)*-m,a=Math.cos(c-d)*m,d&&(p*=lr,s=Math.tan(d-p),n*=s=Math.sqrt(1+s*s),a*=s,p&&(s=Math.tan(p),r*=s=Math.sqrt(1+s*s),i*=s)),r=ka(r),i=ka(i),n=ka(n),a=ka(a)):(r=_,a=m,i=n=0),(x&&!~(l+"").indexOf("px")||k&&!~(f+"").indexOf("px"))&&(x=ce(g,"x",l,"px"),k=ce(g,"y",f,"px")),(v||y||T||b)&&(x=ka(x+v-(v*r+y*n)+T),k=ka(k+y-(v*i+y*a)+b)),(u||h)&&(s=g.getBBox(),x=ka(x+u/100*s.width),k=ka(k+h/100*s.height)),s="matrix("+r+","+i+","+n+","+a+","+x+","+k+")",g.setAttribute("transform",s),w&&(g.style[mr]=s)};ja("padding,margin,Width,Radius",function(e,r){var t="Right",i="Bottom",n="Left",o=(r<3?["Top",t,i,n]:["Top"+n,"Top"+t,i+t,i+n]).map(function(t){return r<2?e+t:"border"+t+e});kr[1<r?"border"+e:e]=function(e,t,r,i,n){var a,s;if(arguments.length<4)return a=o.map(function(t){return wr(e,t,r)}),5===(s=a.join(" ")).split(a[0]).length?a[0]:s;a=(i+"").split(" "),s={},o.forEach(function(t,e){return s[t]=a[e]=a[e]||a[(e-1)/2|0]}),e.init(t,s,n)}});var Fr,Lr,Ir,Br={name:"css",register:Vd,targetTest:function targetTest(t){return t.style&&t.nodeType},init:function init(t,e,i,n,a){var s,o,u,h,l,f,c,d,p,_,m,g,v,y,T,b,w,x=this._props,k=t.style,O=i.vars.startAt;for(c in Ne||Vd(),this.styles=this.styles||Pd(t),b=this.styles.props,this.tween=i,e)if("autoRound"!==c&&(o=e[c],!mt[c]||!cc(c,e,i,n,t,a)))if(l=typeof o,f=kr[c],"function"===l&&(l=typeof(o=o.call(i,n,t,a))),"string"===l&&~o.indexOf("random(")&&(o=rb(o)),f)f(this,t,c,o,i)&&(T=1);else if("--"===c.substr(0,2))s=(getComputedStyle(t).getPropertyValue(c)+"").trim(),o+="",Et.lastIndex=0,Et.test(s)||(d=_a(s),(p=_a(o))?d!==p&&(s=ce(t,c,s,p)+p):d&&(o+=d)),this.add(k,"setProperty",s,o,n,a,0,0,c),x.push(c),b.push(c,0,k[c]);else if("undefined"!==l){if(O&&c in O?(s="function"==typeof O[c]?O[c].call(i,n,t,a):O[c],r(s)&&~s.indexOf("random(")&&(s=rb(s)),_a(s+"")||"auto"===s||(s+=Y.units[c]||_a(wr(t,c))||""),"="===(s+"").charAt(1)&&(s=wr(t,c))):s=wr(t,c),h=parseFloat(s),(_="string"===l&&"="===o.charAt(1)&&o.substr(0,2))&&(o=o.substr(2)),u=parseFloat(o),c in _r&&("autoAlpha"===c&&(1===h&&"hidden"===wr(t,"visibility")&&u&&(h=0),b.push("visibility",0,k.visibility),_d(this,k,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),"scale"!==c&&"transform"!==c&&~(c=_r[c]).indexOf(",")&&(c=c.split(",")[0])),m=c in ur){if(this.styles.save(c),w=o,"string"===l&&"var(--"===o.substring(0,6)){if("calc("===(o=Sd(t,o.substring(4,o.indexOf(")")))).substring(0,5)){var M=t.style.perspective;t.style.perspective=o,o=Sd(t,"perspective"),M?t.style.perspective=M:$d(t,"perspective")}u=parseFloat(o)}if(g||((v=t._gsap).renderTransform&&!e.parseTransform||Cr(t,e.parseTransform),y=!1!==e.smoothOrigin&&v.smooth,(g=this._pt=new we(this._pt,k,mr,0,1,v.renderTransform,v,0,-1)).dep=1),"scale"===c)this._pt=new we(this._pt,v,"scaleY",v.scaleY,(_?ma(v.scaleY,_+u):u)-v.scaleY||0,xd),this._pt.u=0,x.push("scaleY",c),c+="X";else{if("transformOrigin"===c){b.push(gr,0,k[gr]),o=ge(o),v.svg?oe(t,o,0,y,0,this):((p=parseFloat(o.split(" ")[2])||0)!==v.zOrigin&&_d(this,v,"zOrigin",v.zOrigin,p),_d(this,k,c,Pr(s),Pr(o)));continue}if("svgOrigin"===c){oe(t,o,1,y,0,this);continue}if(c in Mr){ye(this,v,c,h,_?ma(h,_+o):o);continue}if("smoothOrigin"===c){_d(this,v,"smooth",v.smooth,o);continue}if("force3D"===c){v[c]=o;continue}if("transform"===c){Ae(this,o,t);continue}}}else c in k||(c=yr(c)||c);if(m||(u||0===u)&&(h||0===h)&&!pr.test(o)&&c in k)u=u||0,(d=(s+"").substr((h+"").length))!==(p=_a(o)||(c in Y.units?Y.units[c]:d))&&(h=ce(t,c,s,p)),this._pt=new we(this._pt,m?v:k,c,h,(_?ma(h,_+u):u)-h,m||"px"!==p&&"zIndex"!==c||!1===e.autoRound?xd:Bd),this._pt.u=p||0,m&&w!==o?(this._pt.b=s,this._pt.e=w,this._pt.r=Ad):d!==p&&"%"!==p&&(this._pt.b=s,this._pt.r=zd);else if(c in k)ee.call(this,t,c,s,_?_+o:o);else if(c in t)this.add(t,c,s||t[c],_?_+o:o,n,a);else if("parseTransform"!==c){S(c,o);continue}m||(c in k?b.push(c,0,k[c]):"function"==typeof t[c]?b.push(c,2,t[c]()):b.push(c,1,s||t[c])),x.push(c)}T&&be(this)},render:function render(t,e){if(e.tween._time||!je())for(var r=e._pt;r;)r.r(t,r.d),r=r._next;else e.styles.revert()},get:wr,aliases:_r,getSetter:function getSetter(t,e,r){var i=_r[e];return i&&i.indexOf(",")<0&&(e=i),e in ur&&e!==gr&&(t._gsap.x||wr(t,"x"))?r&&Ye===r?"scale"===e?Hd:Gd:(Ye=r||{})&&("scale"===e?Id:Jd):t.style&&!u(t.style[e])?Ed:~e.indexOf("-")?Fd:ue(t,e)},core:{_removeProperty:$d,_getMatrix:ne}};Fe.utils.checkPrefix=yr,Fe.core.getStyleSaver=Pd,Ir=ja((Fr="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(Lr="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(t){ur[t]=1}),ja(Lr,function(t){Y.units[t]="deg",Mr[t]=1}),_r[Ir[13]]=Fr+","+Lr,ja("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(t){var e=t.split(":");_r[e[1]]=Ir[e[0]]}),ja("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(t){Y.units[t]="px"}),Fe.registerPlugin(Br);var Nr=Fe.registerPlugin(Br)||Fe,Ur=Nr.core.Tween;e.Back=rr,e.Bounce=nr,e.CSSPlugin=Br,e.Circ=or,e.Cubic=Qe,e.Elastic=er,e.Expo=sr,e.Linear=He,e.Power0=qe,e.Power1=Xe,e.Power2=Ge,e.Power3=Ze,e.Power4=We,e.Quad=$e,e.Quart=Je,e.Quint=Ke,e.Sine=ar,e.SteppedEase=ir,e.Strong=tr,e.TimelineLite=Gt,e.TimelineMax=Gt,e.TweenLite=te,e.TweenMax=Ur,e.default=Nr,e.gsap=Nr;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});


;
/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 * 
 * @license Copyright 2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?t(exports):"function"==typeof define&&define.amd?define(["exports"],t):t((e=e||self).window=e.window||{})}(this,function(e){"use strict";function _defineProperties(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function r(){return Se||"undefined"!=typeof window&&(Se=window.gsap)&&Se.registerPlugin&&Se}function z(e,t){return~Le.indexOf(e)&&Le[Le.indexOf(e)+1][t]}function A(e){return!!~t.indexOf(e)}function B(e,t,r,n,i){return e.addEventListener(t,r,{passive:!1!==n,capture:!!i})}function C(e,t,r,n){return e.removeEventListener(t,r,!!n)}function F(){return Re&&Re.isPressed||Ie.cache++}function G(r,n){function fd(e){if(e||0===e){i&&"manual"!==Ce.history.scrollRestoration&&(Ce.history.scrollRestoration="manual");var t=Re&&Re.isPressed;e=fd.v=Math.round(e)||(Re&&Re.iOS?1:0),r(e),fd.cacheID=Ie.cache,t&&o("ss",e)}else(n||Ie.cache!==fd.cacheID||o("ref"))&&(fd.cacheID=Ie.cache,fd.v=r());return fd.v+fd.offset}return fd.offset=0,r&&fd}function J(e,t){return(t&&t._ctx&&t._ctx.selector||Se.utils.toArray)(e)[0]||("string"==typeof e&&!1!==Se.config().nullTargetWarn?console.warn("Element not found:",e):null)}function L(t,e){var r=e.s,n=e.sc;A(t)&&(t=Me.scrollingElement||ke);var i=Ie.indexOf(t),o=n===Xe.sc?1:2;~i||(i=Ie.push(t)-1),Ie[i+o]||B(t,"scroll",F);var a=Ie[i+o],s=a||(Ie[i+o]=G(z(t,r),!0)||(A(t)?n:G(function(e){return arguments.length?t[r]=e:t[r]})));return s.target=t,a||(s.smooth="smooth"===Se.getProperty(t,"scrollBehavior")),s}function M(e,t,i){function Hd(e,t){var r=Ye();t||n<r-s?(a=o,o=e,l=s,s=r):i?o+=e:o=a+(e-a)/(r-l)*(s-l)}var o=e,a=e,s=Ye(),l=s,n=t||50,c=Math.max(500,3*n);return{update:Hd,reset:function reset(){a=o=i?0:o,l=s=0},getVelocity:function getVelocity(e){var t=l,r=a,n=Ye();return!e&&0!==e||e===o||Hd(e),s===l||c<n-l?0:(o+(i?r:-r))/((i?n:s)-t)*1e3}}}function N(e,t){return t&&!e._gsapAllow&&!1!==e.cancelable&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e}function O(e){var t=Math.max.apply(Math,e),r=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(r)?t:r}function P(){(Ae=Se.core.globals().ScrollTrigger)&&Ae.core&&function _integrate(){var e=Ae.core,r=e.bridge||{},t=e._scrollers,n=e._proxies;t.push.apply(t,Ie),n.push.apply(n,Le),Ie=t,Le=n,o=function _bridge(e,t){return r[e](t)}}()}function Q(e){return Se=e||r(),!Te&&Se&&"undefined"!=typeof document&&document.body&&(Ce=window,ke=(Me=document).documentElement,Ee=Me.body,t=[Ce,Me,ke,Ee],Se.utils.clamp,Be=Se.core.context||function(){},Oe="onpointerenter"in Ee?"pointer":"mouse",Pe=k.isTouch=Ce.matchMedia&&Ce.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Ce||0<navigator.maxTouchPoints||0<navigator.msMaxTouchPoints?2:0,De=k.eventTypes=("ontouchstart"in ke?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ke?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return i=0},500),Te=1),Ae||P(),Te}var Se,Te,Ce,Me,ke,Ee,Pe,Oe,Ae,t,Re,De,Be,i=1,ze=[],Ie=[],Le=[],Ye=Date.now,o=function _bridge(e,t){return t},n="scrollLeft",a="scrollTop",Ne={s:n,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:G(function(e){return arguments.length?Ce.scrollTo(e,Xe.sc()):Ce.pageXOffset||Me[n]||ke[n]||Ee[n]||0})},Xe={s:a,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ne,sc:G(function(e){return arguments.length?Ce.scrollTo(Ne.sc(),e):Ce.pageYOffset||Me[a]||ke[a]||Ee[a]||0})};Ne.op=Xe,Ie.cache=0;var k=(Observer.prototype.init=function init(e){Te||Q(Se)||console.warn("Please gsap.registerPlugin(Observer)"),Ae||P();var i=e.tolerance,a=e.dragMinimum,t=e.type,o=e.target,r=e.lineHeight,n=e.debounce,s=e.preventDefault,l=e.onStop,c=e.onStopDelay,u=e.ignore,f=e.wheelSpeed,d=e.event,p=e.onDragStart,g=e.onDragEnd,h=e.onDrag,v=e.onPress,b=e.onRelease,m=e.onRight,y=e.onLeft,x=e.onUp,_=e.onDown,w=e.onChangeX,S=e.onChangeY,T=e.onChange,k=e.onToggleX,E=e.onToggleY,R=e.onHover,D=e.onHoverEnd,z=e.onMove,I=e.ignoreCheck,Y=e.isNormalizer,X=e.onGestureStart,U=e.onGestureEnd,q=e.onWheel,H=e.onEnable,W=e.onDisable,V=e.onClick,G=e.scrollSpeed,j=e.capture,K=e.allowClicks,$=e.lockAxis,Z=e.onLockAxis;function hf(){return xe=Ye()}function jf(e,t){return(se.event=e)&&u&&function _isWithin(e,t){for(var r=t.length;r--;)if(t[r]===e||t[r].contains(e))return!0;return!1}(e.target,u)||t&&he&&"touch"!==e.pointerType||I&&I(e,t)}function lf(){var e=se.deltaX=O(me),t=se.deltaY=O(ye),r=Math.abs(e)>=i,n=Math.abs(t)>=i;T&&(r||n)&&T(se,e,t,me,ye),r&&(m&&0<se.deltaX&&m(se),y&&se.deltaX<0&&y(se),w&&w(se),k&&se.deltaX<0!=le<0&&k(se),le=se.deltaX,me[0]=me[1]=me[2]=0),n&&(_&&0<se.deltaY&&_(se),x&&se.deltaY<0&&x(se),S&&S(se),E&&se.deltaY<0!=ce<0&&E(se),ce=se.deltaY,ye[0]=ye[1]=ye[2]=0),(ne||re)&&(z&&z(se),re&&(p&&1===re&&p(se),h&&h(se),re=0),ne=!1),oe&&!(oe=!1)&&Z&&Z(se),ie&&(q(se),ie=!1),ee=0}function mf(e,t,r){me[r]+=e,ye[r]+=t,se._vx.update(e),se._vy.update(t),n?ee=ee||requestAnimationFrame(lf):lf()}function nf(e,t){$&&!ae&&(se.axis=ae=Math.abs(e)>Math.abs(t)?"x":"y",oe=!0),"y"!==ae&&(me[2]+=e,se._vx.update(e,!0)),"x"!==ae&&(ye[2]+=t,se._vy.update(t,!0)),n?ee=ee||requestAnimationFrame(lf):lf()}function of(e){if(!jf(e,1)){var t=(e=N(e,s)).clientX,r=e.clientY,n=t-se.x,i=r-se.y,o=se.isDragging;se.x=t,se.y=r,(o||(n||i)&&(Math.abs(se.startX-t)>=a||Math.abs(se.startY-r)>=a))&&(re=re||(o?2:1),o||(se.isDragging=!0),nf(n,i))}}function rf(e){return e.touches&&1<e.touches.length&&(se.isGesturing=!0)&&X(e,se.isDragging)}function sf(){return(se.isGesturing=!1)||U(se)}function tf(e){if(!jf(e)){var t=fe(),r=de();mf((t-pe)*G,(r-ge)*G,1),pe=t,ge=r,l&&te.restart(!0)}}function uf(e){if(!jf(e)){e=N(e,s),q&&(ie=!0);var t=(1===e.deltaMode?r:2===e.deltaMode?Ce.innerHeight:1)*f;mf(e.deltaX*t,e.deltaY*t,0),l&&!Y&&te.restart(!0)}}function vf(e){if(!jf(e)){var t=e.clientX,r=e.clientY,n=t-se.x,i=r-se.y;se.x=t,se.y=r,ne=!0,l&&te.restart(!0),(n||i)&&nf(n,i)}}function wf(e){se.event=e,R(se)}function xf(e){se.event=e,D(se)}function yf(e){return jf(e)||N(e,s)&&V(se)}this.target=o=J(o)||ke,this.vars=e,u=u&&Se.utils.toArray(u),i=i||1e-9,a=a||0,f=f||1,G=G||1,t=t||"wheel,touch,pointer",n=!1!==n,r=r||parseFloat(Ce.getComputedStyle(Ee).lineHeight)||22;var ee,te,re,ne,ie,oe,ae,se=this,le=0,ce=0,ue=e.passive||!s&&!1!==e.passive,fe=L(o,Ne),de=L(o,Xe),pe=fe(),ge=de(),he=~t.indexOf("touch")&&!~t.indexOf("pointer")&&"pointerdown"===De[0],ve=A(o),be=o.ownerDocument||Me,me=[0,0,0],ye=[0,0,0],xe=0,_e=se.onPress=function(e){jf(e,1)||e&&e.button||(se.axis=ae=null,te.pause(),se.isPressed=!0,e=N(e),le=ce=0,se.startX=se.x=e.clientX,se.startY=se.y=e.clientY,se._vx.reset(),se._vy.reset(),B(Y?o:be,De[1],of,ue,!0),se.deltaX=se.deltaY=0,v&&v(se))},we=se.onRelease=function(t){if(!jf(t,1)){C(Y?o:be,De[1],of,!0);var e=!isNaN(se.y-se.startY),r=se.isDragging,n=r&&(3<Math.abs(se.x-se.startX)||3<Math.abs(se.y-se.startY)),i=N(t);!n&&e&&(se._vx.reset(),se._vy.reset(),s&&K&&Se.delayedCall(.08,function(){if(300<Ye()-xe&&!t.defaultPrevented)if(t.target.click)t.target.click();else if(be.createEvent){var e=be.createEvent("MouseEvents");e.initMouseEvent("click",!0,!0,Ce,1,i.screenX,i.screenY,i.clientX,i.clientY,!1,!1,!1,!1,0,null),t.target.dispatchEvent(e)}})),se.isDragging=se.isGesturing=se.isPressed=!1,l&&r&&!Y&&te.restart(!0),re&&lf(),g&&r&&g(se),b&&b(se,n)}};te=se._dc=Se.delayedCall(c||.25,function onStopFunc(){se._vx.reset(),se._vy.reset(),te.pause(),l&&l(se)}).pause(),se.deltaX=se.deltaY=0,se._vx=M(0,50,!0),se._vy=M(0,50,!0),se.scrollX=fe,se.scrollY=de,se.isDragging=se.isGesturing=se.isPressed=!1,Be(this),se.enable=function(e){return se.isEnabled||(B(ve?be:o,"scroll",F),0<=t.indexOf("scroll")&&B(ve?be:o,"scroll",tf,ue,j),0<=t.indexOf("wheel")&&B(o,"wheel",uf,ue,j),(0<=t.indexOf("touch")&&Pe||0<=t.indexOf("pointer"))&&(B(o,De[0],_e,ue,j),B(be,De[2],we),B(be,De[3],we),K&&B(o,"click",hf,!0,!0),V&&B(o,"click",yf),X&&B(be,"gesturestart",rf),U&&B(be,"gestureend",sf),R&&B(o,Oe+"enter",wf),D&&B(o,Oe+"leave",xf),z&&B(o,Oe+"move",vf)),se.isEnabled=!0,se.isDragging=se.isGesturing=se.isPressed=ne=re=!1,se._vx.reset(),se._vy.reset(),pe=fe(),ge=de(),e&&e.type&&_e(e),H&&H(se)),se},se.disable=function(){se.isEnabled&&(ze.filter(function(e){return e!==se&&A(e.target)}).length||C(ve?be:o,"scroll",F),se.isPressed&&(se._vx.reset(),se._vy.reset(),C(Y?o:be,De[1],of,!0)),C(ve?be:o,"scroll",tf,j),C(o,"wheel",uf,j),C(o,De[0],_e,j),C(be,De[2],we),C(be,De[3],we),C(o,"click",hf,!0),C(o,"click",yf),C(be,"gesturestart",rf),C(be,"gestureend",sf),C(o,Oe+"enter",wf),C(o,Oe+"leave",xf),C(o,Oe+"move",vf),se.isEnabled=se.isPressed=se.isDragging=!1,W&&W(se))},se.kill=se.revert=function(){se.disable();var e=ze.indexOf(se);0<=e&&ze.splice(e,1),Re===se&&(Re=0)},ze.push(se),Y&&A(o)&&(Re=se),se.enable(d)},function _createClass(e,t,r){return t&&_defineProperties(e.prototype,t),r&&_defineProperties(e,r),e}(Observer,[{key:"velocityX",get:function get(){return this._vx.getVelocity()}},{key:"velocityY",get:function get(){return this._vy.getVelocity()}}]),Observer);function Observer(e){this.init(e)}k.version="3.15.1",k.create=function(e){return new k(e)},k.register=Q,k.getAll=function(){return ze.slice()},k.getById=function(t){return ze.filter(function(e){return e.vars.id===t})[0]},r()&&Se.registerPlugin(k);function Da(e,t,r){var n=ut(e)&&("clamp("===e.substr(0,6)||-1<e.indexOf("max"));return(r["_"+t+"Clamp"]=n)?e.substr(6,e.length-7):e}function Ea(e,t){return!t||ut(e)&&"clamp("===e.substr(0,6)?e:"clamp("+e+")"}function Ga(){return Ke=1}function Ha(){return Ke=0}function Ia(e){return e}function Ja(e){return Math.round(1e5*e)/1e5||0}function Ka(){return"undefined"!=typeof window}function La(){return Fe||Ka()&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe}function Ma(e){return!!~l.indexOf(e)}function Na(e){return("Height"===e?S:Je["inner"+e])||qe["client"+e]||He["client"+e]}function Oa(e){return z(e,"getBoundingClientRect")||(Ma(e)?function(){return At.width=Je.innerWidth,At.height=S,At}:function(){return wt(e)})}function Ra(e,t){var r=t.s,n=t.d2,i=t.d,o=t.a;return Math.max(0,(r="scroll"+n)&&(o=z(e,r))?o()-Oa(e)()[i]:Ma(e)?(qe[r]||He[r])-Na(n):e[r]-e["offset"+n])}function Sa(e,t){for(var r=0;r<g.length;r+=3)t&&!~t.indexOf(g[r+1])||e(g[r],g[r+1],g[r+2])}function Ua(e){return"function"==typeof e}function Va(e){return"number"==typeof e}function Wa(e){return"object"==typeof e}function Xa(e,t,r){return e&&e.progress(t?0:1)&&r&&e.pause()}function Ya(e,t,r){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e,r)}):t(e,r);n&&n.totalTime&&(e.callbackAnimation=n)}}function nb(e){return Je.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)}function pb(e,t){for(var r in t)r in e||(e[r]=t[r]);return e}function rb(e,t){var r=t.d2;return e["offset"+r]||e["client"+r]||0}function sb(e){var t,r=[],n=e.labels,i=e.duration();for(t in n)r.push(n[t]/i);return r}function ub(i){var o=Fe.utils.snap(i),a=Array.isArray(i)&&i.slice(0).sort(function(e,t){return e-t});return a?function(e,t,r){var n;if(void 0===r&&(r=.001),!t)return o(e);if(0<t){for(e-=r,n=0;n<a.length;n++)if(a[n]>=e)return a[n];return a[n-1]}for(n=a.length,e+=r;n--;)if(a[n]<=e)return a[n];return a[0]}:function(e,t,r){void 0===r&&(r=.001);var n=o(e);return!t||Math.abs(n-e)<r||n-e<0==t<0?n:o(t<0?e-i:e+i)}}function wb(t,r,e,n){return e.split(",").forEach(function(e){return t(r,e,n)})}function xb(e,t,r,n,i){return e.addEventListener(t,r,{passive:!n,capture:!!i})}function yb(e,t,r,n){return e.removeEventListener(t,r,!!n)}function zb(e,t,r){(r=r&&r.wheelHandler)&&(e(t,"wheel",r),e(t,"touchmove",r))}function Db(e,t){if(ut(e)){var r=e.indexOf("="),n=~r?(e.charAt(r-1)+1)*parseFloat(e.substr(r+1)):0;~r&&(e.indexOf("%")>r&&(n*=t/100),e=e.substr(0,r-1)),e=n+(e in X?X[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e}function Eb(e,t,r,n,i,o,a,s){var l=i.startColor,c=i.endColor,u=i.fontSize,f=i.indent,d=i.fontWeight,p=Ue.createElement("div"),g=Ma(r)||"fixed"===z(r,"pinType"),h=-1!==e.indexOf("scroller"),v=g?He:"IFRAME"===r.tagName?r.contentDocument.body:r,b=-1!==e.indexOf("start"),m=b?l:c,y="border-color:"+m+";font-size:"+u+";color:"+m+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((h||s)&&g?"fixed;":"absolute;"),!h&&!s&&g||(y+=(n===Xe?D:I)+":"+(o+parseFloat(f))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=b,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||0===t?e+"-"+t:e,v.children[0]?v.insertBefore(p,v.children[0]):v.appendChild(p),p._offset=p["offset"+n.op.d2],U(p,0,n,b),p}function Jb(){return 34<st()-lt&&(T=T||requestAnimationFrame(K))}function Kb(){v&&v.isPressed&&!(v.startX>He.clientWidth)||(Ie.cache++,v?T=T||requestAnimationFrame(K):K(),lt||W("scrollStart"),lt=st())}function Lb(){y=Je.innerWidth,m=Je.innerHeight}function Mb(e){Ie.cache++,!0!==e&&(je||h||Ue.fullscreenElement||Ue.webkitFullscreenElement||b&&y===Je.innerWidth&&!(Math.abs(Je.innerHeight-m)>.25*Je.innerHeight))||c.restart(!0)}function Pb(){return yb(re,"scrollEnd",Pb)||Et(!0)}function Sb(e){for(var t=0;t<V.length;t+=5)(!e||V[t+4]&&V[t+4].query===e)&&(V[t].style.cssText=V[t+1],V[t].getBBox&&V[t].setAttribute("transform",V[t+2]||""),V[t+3].uncache=1)}function Tb(){Ie.cache++,Ie.forEach(function(e){return Ua(e)&&(e.rec=e())})}function Ub(e,t){var r;for($e=0;$e<Ct.length;$e++)!(r=Ct[$e])||t&&r._ctx!==t||(e?r.kill(1):r.revert(!0,!0));et=!0,t&&Sb(t),t||W("revert")}function Vb(e,t){Ie.cache++,!t&&nt||Ie.forEach(function(e){return Ua(e)&&e.cacheID++&&(e.rec=0)}),ut(e)&&(_=e,Je.history.scrollRestoration!==e&&(Je.history.scrollRestoration=e))}function $b(){He.appendChild(w),S=!v&&w.offsetHeight||Je.innerHeight,He.removeChild(w)}function _b(t){return We(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})}function ic(e,t,r,n){if(!e._gsap.swappedIn){for(var i,o=$.length,a=t.style,s=e.style;o--;)a[i=$[o]]=r[i];a.position="absolute"===r.position?"absolute":"relative","inline"===r.display&&(a.display="inline-block"),s[I]=s[D]="auto",a.flexBasis=r.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[dt]=rb(e,Ne)+_t,a[pt]=rb(e,Xe)+_t,a[mt]=s[yt]=s.top=s.left="0",Ot(n),s[dt]=s.maxWidth=r[dt],s[pt]=s.maxHeight=r[pt],s[mt]=r[mt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}}function lc(e){for(var t=Z.length,r=e.style,n=[],i=0;i<t;i++)n.push(Z[i],r[Z[i]]);return n.t=e,n}function oc(e,t,r,n,i,o,a,s,l,c,u,f,d,p){Ua(e)&&(e=e(s)),ut(e)&&"max"===e.substr(0,3)&&(e=f+("="===e.charAt(4)?Db("0"+e.substr(3),r):0));var g,h,v,b=d?d.time():0;if(d&&d.seek(0),isNaN(e)||(e=+e),Va(e))d&&(e=Fe.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&U(a,r,n,!0);else{Ua(t)&&(t=t(s));var m,y,x,_,w=(e||"0").split(" ");v=J(t,s)||He,(m=wt(v)||{})&&(m.left||m.top)||"none"!==nb(v).display||(_=v.style.display,v.style.display="block",m=wt(v),_?v.style.display=_:v.style.removeProperty("display")),y=Db(w[0],m[n.d]),x=Db(w[1]||"0",r),e=m[n.p]-l[n.p]-c+y+i-x,a&&U(a,x,n,r-x<20||a._isStart&&20<x),r-=r-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),o){var S=e+r,T=o._isStart;g="scroll"+n.d2,U(o,S,n,T&&20<S||!T&&(u?Math.max(He[g],qe[g]):o.parentNode[g])<=S+1),u&&(l=wt(a),u&&(o.style[n.op.p]=l[n.op.p]-n.op.m-o._offset+_t))}return d&&v&&(g=wt(v),d.seek(f),h=wt(v),d._caScrollDist=g[n.p]-h[n.p],e=e/d._caScrollDist*f),d&&d.seek(b),d?e:Math.round(e)}function qc(e,t,r,n){if(e.parentNode!==t){var i,o,a=e.style;if(t===He){for(i in e._stOrig=a.cssText,o=nb(e))+i||te.test(i)||!o[i]||"string"!=typeof a[i]||"0"===i||(a[i]=o[i]);a.top=r,a.left=n}else a.cssText=e._stOrig;Fe.core.getCache(e).uncache=1,t.appendChild(e)}}function rc(r,e,n){var i=e,o=i;return function(e){var t=Math.round(r());return t!==i&&t!==o&&3<Math.abs(t-i)&&3<Math.abs(t-o)&&(e=t,n&&n()),o=i,i=Math.round(e)}}function sc(e,t,r){var n={};n[t.p]="+="+r,Fe.set(e,n)}function tc(c,e){function Jk(e,t,r,n,i){var o=Jk.tween,a=t.onComplete,s={};r=r||u();var l=rc(u,r,function(){o.kill(),Jk.tween=0});return i=n&&i||0,n=n||e-r,o&&o.kill(),t[f]=e,t.inherit=!1,(t.modifiers=s)[f]=function(){return l(r+n*o.ratio+i*o.ratio*o.ratio)},t.onUpdate=function(){Ie.cache++,Jk.tween&&K()},t.onComplete=function(){Jk.tween=0,a&&a.call(o)},o=Jk.tween=Fe.to(c,t)}var u=L(c,e),f="_scroll"+e.p2;return(c[f]=u).wheelHandler=function(){return Jk.tween&&Jk.tween.kill()&&(Jk.tween=0)},xb(c,"wheel",u.wheelHandler),re.isTouch&&xb(c,"touchmove",u.wheelHandler),Jk}var Fe,s,Je,Ue,qe,He,l,c,We,Ve,Ge,u,je,Ke,f,$e,d,p,g,Qe,Ze,h,v,b,m,y,E,x,_,w,S,et,tt,rt,T,nt,it,ot,at=1,st=Date.now,R=st(),lt=0,ct=0,ut=function _isString(e){return"string"==typeof e},ft=Math.abs,D="right",I="bottom",dt="width",pt="height",gt="Right",ht="Left",vt="Top",bt="Bottom",mt="padding",yt="margin",xt="Width",Y="Height",_t="px",wt=function _getBounds(e,t){var r=t&&"matrix(1, 0, 0, 1, 0, 0)"!==nb(e)[f]&&Fe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return r&&r.progress(0).kill(),n},St={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Tt={toggleActions:"play",anticipatePin:0},X={top:0,left:0,center:.5,bottom:1,right:1},U=function _positionMarker(e,t,r,n){var i={display:"block"},o=r[n?"os2":"p2"],a=r[n?"p2":"os2"];e._isFlipped=n,i[r.a+"Percent"]=n?-100:0,i[r.a]=n?"1px":0,i["border"+o+xt]=1,i["border"+a+xt]=0,i[r.p]=t+"px",Fe.set(e,i)},Ct=[],Mt={},q={},H=[],W=function _dispatch(e){return q[e]&&q[e].map(function(e){return e()})||H},V=[],kt=0,Et=function _refreshAll(e,t){if(qe=Ue.documentElement,He=Ue.body,l=[Je,Ue,qe,He],!lt||e||et){$b(),nt=re.isRefreshing=!0,et||Tb();var r=W("refreshInit");Qe&&re.sort(),t||Ub(),Ie.forEach(function(e){Ua(e)&&(e.smooth&&(e.target.style.scrollBehavior="auto"),e(0))}),Ct.slice(0).forEach(function(e){return e.refresh()}),et=!1,Ct.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?"offsetWidth":"offsetHeight",r=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-r),e.refresh()}}),tt=1,_b(!0),Ct.forEach(function(e){var t=Ra(e.scroller,e._dir),r="max"===e.vars.end||e._endClamp&&e.end>t,n=e._startClamp&&e.start>=t;(r||n)&&e.setPositions(n?t-1:e.start,r?Math.max(n?t:e.start+1,t):e.end,!0)}),_b(!1),tt=0,r.forEach(function(e){return e&&e.render&&e.render(-1)}),Ie.forEach(function(e){Ua(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior="smooth"}),e.rec&&e(e.rec))}),Vb(_,1),c.pause(),kt++,K(nt=2),Ct.forEach(function(e){return Ua(e.vars.onRefresh)&&e.vars.onRefresh(e)}),nt=re.isRefreshing=!1,W("refresh")}else xb(re,"scrollEnd",Pb)},j=0,Pt=1,K=function _updateAll(e){if(2===e||!nt&&!et){re.isUpdating=!0,ot&&ot.update(0);var t=Ct.length,r=st(),n=50<=r-R,i=t&&Ct[0].scroll();if(Pt=i<j?-1:1,nt||(j=i),n&&(lt&&!Ke&&200<r-lt&&(lt=0,W("scrollEnd")),Ge=R,R=r),Pt<0){for($e=t;0<$e--;)Ct[$e]&&Ct[$e].update(0,n);Pt=1}else for($e=0;$e<t;$e++)Ct[$e]&&Ct[$e].update(0,n);re.isUpdating=!1}T=0},$=["left","top",I,D,yt+bt,yt+gt,yt+vt,yt+ht,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Z=$.concat([dt,pt,"boxSizing","max"+xt,"max"+Y,"position",yt,mt,mt+vt,mt+gt,mt+bt,mt+ht]),ee=/([A-Z])/g,Ot=function _setState(e){if(e){var t,r,n=e.t.style,i=e.length,o=0;for((e.t._gsap||Fe.core.getCache(e.t)).uncache=1;o<i;o+=2)r=e[o+1],t=e[o],r?n[t]=r:n[t]&&n.removeProperty(t.replace(ee,"-$1").toLowerCase())}},At={left:0,top:0},te=/(webkit|moz|length|cssText|inset)/i,re=(ScrollTrigger.prototype.init=function init(P,O){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),ct){var A,n,p,R,D,B,I,Y,N,X,F,e,U,q,H,W,V,G,t,j,b,K,$,m,Q,y,Z,x,r,_,w,ee,i,g,te,re,ne,S,o,T=(P=pb(ut(P)||Va(P)||P.nodeType?{trigger:P}:P,Tt)).onUpdate,C=P.toggleClass,a=P.id,M=P.onToggle,ie=P.onRefresh,k=P.scrub,oe=P.trigger,ae=P.pin,se=P.pinSpacing,le=P.invalidateOnRefresh,E=P.anticipatePin,s=P.onScrubComplete,h=P.onSnapComplete,ce=P.once,ue=P.snap,fe=P.pinReparent,l=P.pinSpacer,de=P.containerAnimation,pe=P.fastScrollEnd,ge=P.preventOverlaps,he=P.horizontal||P.containerAnimation&&!1!==P.horizontal?Ne:Xe,ve=!k&&0!==k,be=J(P.scroller||Je),c=Fe.core.getCache(be),me=Ma(be),ye="fixed"===("pinType"in P?P.pinType:z(be,"pinType")||me&&"fixed"),xe=[P.onEnter,P.onLeave,P.onEnterBack,P.onLeaveBack],_e=ve&&P.toggleActions.split(" "),we="markers"in P?P.markers:Tt.markers,Se=me?0:parseFloat(nb(be)["border"+he.p2+xt])||0,Te=this,Ce=P.onRefreshInit&&function(){return P.onRefreshInit(Te)},Me=function _getSizeFunc(e,t,r){var n=r.d,i=r.d2,o=r.a;return(o=z(e,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(t?Na(i):e["client"+i])||0}}(be,me,he),ke=function _getOffsetsFunc(e,t){return!t||~Le.indexOf(e)?Oa(e):function(){return At}}(be,me),Ee=0,Pe=0,Oe=0,Ae=L(be,he);if(Te._startClamp=Te._endClamp=!1,Te._dir=he,E*=45,Te.scroller=be,Te.scroll=de?de.time.bind(de):Ae,R=Ae(),et&&null==Ae.rec&&(Ae.rec=R),Te.vars=P,O=O||P.animation,"refreshPriority"in P&&(Qe=1,-9999===P.refreshPriority&&(ot=Te)),c.tweenScroll=c.tweenScroll||{top:tc(be,Xe),left:tc(be,Ne)},Te.tweenTo=A=c.tweenScroll[he.p],Te.scrubDuration=function(e){(i=Va(e)&&e)?ee?ee.duration(e):ee=Fe.to(O,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:i,paused:!0,onComplete:function onComplete(){return s&&s(Te)}}):(ee&&ee.progress(1).kill(),ee=0)},O&&(O.vars.lazy=!1,O._initted&&!Te.isReverted||!1!==O.vars.immediateRender&&!1!==P.immediateRender&&O.duration()&&O.render(0,!0,!0),Te.animation=O.pause(),(O.scrollTrigger=Te).scrubDuration(k),_=0,a=a||O.vars.id),ue&&(Wa(ue)&&!ue.push||(ue={snapTo:ue}),"scrollBehavior"in He.style&&Fe.set(me?[He,qe]:be,{scrollBehavior:"auto"}),Ie.forEach(function(e){return Ua(e)&&e.target===(me?Ue.scrollingElement||qe:be)&&(e.smooth=!1)}),p=Ua(ue.snapTo)?ue.snapTo:"labels"===ue.snapTo?function _getClosestLabel(t){return function(e){return Fe.utils.snap(sb(t),e)}}(O):"labelsDirectional"===ue.snapTo?function _getLabelAtDirection(r){return function(e,t){return ub(sb(r))(e,t.direction)}}(O):!1!==ue.directional?function(e,t){return ub(ue.snapTo)(e,st()-Pe<500?0:t.direction)}:Fe.utils.snap(ue.snapTo),g=ue.duration||{min:.1,max:2},g=Wa(g)?Ve(g.min,g.max):Ve(g,g),te=Fe.delayedCall(ue.delay||i/2||.1,function(){var e=Ae(),t=st()-Pe<500,r=A.tween;if(!(t||Math.abs(Te.getVelocity())<10)||r||Ke||Ee===e)Te.isActive&&Ee!==e&&te.restart(!0);else{var n,i,o=(e-B)/q,a=O&&!ve?O.totalProgress():o,s=t?0:(a-w)/(st()-Ge)*1e3||0,l=Fe.utils.clamp(-o,1-o,ft(s/2)*s/.185),c=o+(!1===ue.inertia?0:l),u=ue.onStart,f=ue.onInterrupt,d=ue.onComplete;if(n=p(c,Te),Va(n)||(n=c),i=Math.max(0,Math.round(B+n*q)),e<=I&&B<=e&&i!==e){if(r&&!r._initted&&r.data<=ft(i-e))return;!1===ue.inertia&&(l=n-o),A(i,{duration:g(ft(.185*Math.max(ft(c-a),ft(n-a))/s/.05||0)),ease:ue.ease||"power3",data:ft(i-e),onInterrupt:function onInterrupt(){return te.restart(!0)&&f&&Ya(Te,f)},onComplete:function onComplete(){Te.update(),Ee=Ae(),O&&!ve&&(ee?ee.resetTo("totalProgress",n,O._tTime/O._tDur):O.progress(n)),_=w=O&&!ve?O.totalProgress():Te.progress,h&&h(Te),d&&Ya(Te,d)}},e,l*q,i-e-l*q),u&&Ya(Te,u,A.tween)}}}).pause()),a&&(Mt[a]=Te),o=(o=(oe=Te.trigger=J(oe||!0!==ae&&ae))&&oe._gsap&&oe._gsap.stRevert)&&o(Te),ae=!0===ae?oe:J(ae),ut(C)&&(C={targets:oe,className:C}),ae&&(!1===se||se===yt||(se=!(!se&&ae.parentNode&&ae.parentNode.style&&"flex"===nb(ae.parentNode).display)&&mt),Te.pin=ae,(n=Fe.core.getCache(ae)).spacer?H=n.pinState:(l&&((l=J(l))&&!l.nodeType&&(l=l.current||l.nativeElement),n.spacerIsNative=!!l,l&&(n.spacerState=lc(l))),n.spacer=G=l||Ue.createElement("div"),G.classList.add("pin-spacer"),a&&G.classList.add("pin-spacer-"+a),n.pinState=H=lc(ae)),!1!==P.force3D&&Fe.set(ae,{force3D:!0}),Te.spacer=G=n.spacer,r=nb(ae),m=r[se+he.os2],j=Fe.getProperty(ae),b=Fe.quickSetter(ae,he.a,_t),ic(ae,G,r),V=lc(ae)),we){e=Wa(we)?pb(we,St):St,X=Eb("scroller-start",a,be,he,e,0),F=Eb("scroller-end",a,be,he,e,0,X),t=X["offset"+he.op.d2];var u=J(z(be,"content")||be);Y=this.markerStart=Eb("start",a,u,he,e,t,0,de),N=this.markerEnd=Eb("end",a,u,he,e,t,0,de),de&&(S=Fe.quickSetter([Y,N],he.a,_t)),ye||Le.length&&!0===z(be,"fixedMarkers")||(function _makePositionable(e){var t=nb(e).position;e.style.position="absolute"===t||"fixed"===t?t:"relative"}(me?He:be),Fe.set([X,F],{force3D:!0}),y=Fe.quickSetter(X,he.a,_t),x=Fe.quickSetter(F,he.a,_t))}if(de){var f=de.vars.onUpdate,d=de.vars.onUpdateParams;de.eventCallback("onUpdate",function(){Te.update(0,0,1),f&&f.apply(de,d||[])})}if(Te.previous=function(){return Ct[Ct.indexOf(Te)-1]},Te.next=function(){return Ct[Ct.indexOf(Te)+1]},Te.revert=function(e,t){if(!t)return Te.kill(!0);var r=!1!==e||!Te.enabled,n=je;r!==Te.isReverted&&(r&&(re=Math.max(Ae(),Te.scroll.rec||0),Oe=Te.progress,ne=O&&O.progress()),Y&&[Y,N,X,F].forEach(function(e){return e.style.display=r?"none":"block"}),r&&(je=Te).update(r),!ae||fe&&Te.isActive||(r?function _swapPinOut(e,t,r){Ot(r);var n=e._gsap;if(n.spacerIsNative)Ot(n.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1}(ae,G,H):ic(ae,G,nb(ae),Q)),r||Te.update(r),je=n,Te.isReverted=r)},Te.refresh=function(e,t,r,n){if(!je&&Te.enabled||t)if(ae&&e&&lt)xb(ScrollTrigger,"scrollEnd",Pb);else{!nt&&Ce&&Ce(Te),je=Te,A.tween&&!r&&(A.tween.kill(),A.tween=0),ee&&ee.pause(),le&&O&&(O.revert({kill:!1}).invalidate(),O.getChildren?O.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):O.vars.immediateRender&&O.render(0,!0,!0)),Te.isReverted||Te.revert(!0,!0),Te._subPinOffset=!1;var i,o,a,s,l,c,u,f,d,p,g,h,v,b=Me(),m=ke(),y=de?de.duration():Ra(be,he),x=q<=.01||!q,_=0,w=n||0,S=Wa(r)?r.end:P.end,T=P.endTrigger||oe,C=Wa(r)?r.start:P.start||(0!==P.start&&oe?ae?"0 0":"0 100%":0),M=Te.pinnedContainer=P.pinnedContainer&&J(P.pinnedContainer,Te),k=oe&&Math.max(0,Ct.indexOf(Te))||0,E=k;for(we&&Wa(r)&&(h=Fe.getProperty(X,he.p),v=Fe.getProperty(F,he.p));0<E--;)(c=Ct[E]).end||c.refresh(0,1)||(je=Te),!(u=c.pin)||u!==oe&&u!==ae&&u!==M||c.isReverted||((p=p||[]).unshift(c),c.revert(!0,!0)),c!==Ct[E]&&(k--,E--);for(Ua(C)&&(C=C(Te)),C=Da(C,"start",Te),B=oc(C,oe,b,he,Ae(),Y,X,Te,m,Se,ye,y,de,Te._startClamp&&"_startClamp")||(ae?-.001:0),Ua(S)&&(S=S(Te)),ut(S)&&!S.indexOf("+=")&&(~S.indexOf(" ")?S=(ut(C)?C.split(" ")[0]:"")+S:(_=Db(S.substr(2),b),S=ut(C)?C:(de?Fe.utils.mapRange(0,de.duration(),de.scrollTrigger.start,de.scrollTrigger.end,B):B)+_,T=oe)),S=Da(S,"end",Te),I=Math.max(B,oc(S||(T?"100% 0":y),T,b,he,Ae()+_,N,F,Te,m,Se,ye,y,de,Te._endClamp&&"_endClamp"))||-.001,_=0,E=k;E--;)(u=(c=Ct[E]||{}).pin)&&c.start-c._pinPush<=B&&!de&&0<c.end&&(i=c.end-(Te._startClamp?Math.max(0,c.start):c.start),(u===oe&&c.start-c._pinPush<B||u===M)&&isNaN(C)&&(_+=i*(1-c.progress)),u===ae&&(w+=i));if(B+=_,I+=_,Te._startClamp&&(Te._startClamp+=_),Te._endClamp&&!nt&&(Te._endClamp=I||-.001,I=Math.min(I,Ra(be,he))),q=I-B||(B-=.01)&&.001,x&&(Oe=Fe.utils.clamp(0,1,Fe.utils.normalize(B,I,re))),Te._pinPush=w,Y&&_&&((i={})[he.a]="+="+_,M&&(i[he.p]="-="+Ae()),Fe.set([Y,N],i)),!ae||tt&&Te.end>=Ra(be,he)){if(oe&&Ae()&&!de)for(o=oe.parentNode;o&&o!==He;)o._pinOffset&&(B-=o._pinOffset,I-=o._pinOffset),o=o.parentNode}else i=nb(ae),s=he===Xe,a=Ae(),K=parseFloat(j(he.a))+w,!y&&1<I&&(g={style:g=(me?Ue.scrollingElement||qe:be).style,value:g["overflow"+he.a.toUpperCase()]},me&&"scroll"!==nb(He)["overflow"+he.a.toUpperCase()]&&(g.style["overflow"+he.a.toUpperCase()]="scroll")),ic(ae,G,i),V=lc(ae),o=wt(ae,!0),f=ye&&L(be,s?Ne:Xe)(),se?((Q=[se+he.os2,q+w+_t]).t=G,(E=se===mt?rb(ae,he)+q+w:0)&&(Q.push(he.d,E+_t),"auto"!==G.style.flexBasis&&(G.style.flexBasis=E+_t)),Ot(Q),M&&Ct.forEach(function(e){e.pin===M&&!1!==e.vars.pinSpacing&&(e._subPinOffset=!0)}),ye&&Ae(re)):(E=rb(ae,he))&&"auto"!==G.style.flexBasis&&(G.style.flexBasis=E+_t),ye&&((l={top:o.top+(s?a-B:f)+_t,left:o.left+(s?f:a-B)+_t,boxSizing:"border-box",position:"fixed"})[dt]=l.maxWidth=Math.ceil(o.width)+_t,l[pt]=l.maxHeight=Math.ceil(o.height)+_t,l[yt]=l[yt+vt]=l[yt+gt]=l[yt+bt]=l[yt+ht]="0",l[mt]=i[mt],l[mt+vt]=i[mt+vt],l[mt+gt]=i[mt+gt],l[mt+bt]=i[mt+bt],l[mt+ht]=i[mt+ht],W=function _copyState(e,t,r){for(var n,i=[],o=e.length,a=r?8:0;a<o;a+=2)n=e[a],i.push(n,n in t?t[n]:e[a+1]);return i.t=e.t,i}(H,l,fe),nt&&Ae(0)),O?(d=O._initted,Ze(1),O.render(O.duration(),!0,!0),$=j(he.a)-K+q+w,Z=1<Math.abs(q-$),ye&&Z&&W.splice(W.length-2,2),O.render(0,!0,!0),d||O.invalidate(!0),O.parent||O.totalTime(O.totalTime()),Ze(0)):$=q,g&&(g.value?g.style["overflow"+he.a.toUpperCase()]=g.value:g.style.removeProperty("overflow-"+he.a));p&&p.forEach(function(e){return e.revert(!1,!0)}),Te.start=B,Te.end=I,R=D=nt?re:Ae(),de||nt||et||(R<re&&Ae(re),Te.scroll.rec=0),Te.revert(!1,!0),Pe=st(),te&&(Ee=-1,te.restart(!0)),je=0,O&&ve&&(O._initted||ne)&&O.progress()!==ne&&O.progress(ne||0,!0).render(O.time(),!0,!0),(x||Oe!==Te.progress||de||le||O&&!O._initted)&&(O&&!ve&&(O._initted||Oe||!1!==O.vars.immediateRender)&&O.totalProgress(de&&B<-.001&&!Oe?Fe.utils.normalize(B,I,0):Oe,!0),Te.progress=x||(R-B)/q===Oe?0:Oe),ae&&se&&(G._pinOffset=Math.round(Te.progress*$)),ee&&ee.invalidate(),isNaN(h)||(h-=Fe.getProperty(X,he.p),v-=Fe.getProperty(F,he.p),sc(X,he,h),sc(Y,he,h-(n||0)),sc(F,he,v),sc(N,he,v-(n||0))),x&&!nt&&Te.update(),!ie||nt||U||(U=!0,ie(Te),U=!1)}},Te.getVelocity=function(){return(Ae()-D)/(st()-Ge)*1e3||0},Te.endAnimation=function(){Xa(Te.callbackAnimation),O&&(ee?ee.progress(1):O.paused()?ve||Xa(O,Te.direction<0,1):Xa(O,O.reversed()))},Te.labelToScroll=function(e){return O&&O.labels&&(B||Te.refresh()||B)+O.labels[e]/O.duration()*q||0},Te.getTrailing=function(t){var e=Ct.indexOf(Te),r=0<Te.direction?Ct.slice(0,e).reverse():Ct.slice(e+1);return(ut(t)?r.filter(function(e){return e.vars.preventOverlaps===t}):r).filter(function(e){return 0<Te.direction?e.end<=B:e.start>=I})},Te.update=function(e,t,r){if(!de||r||e){var n,i,o,a,s,l,c,u=!0===nt?re:Te.scroll(),f=e?0:(u-B)/q,d=f<0?0:1<f?1:f||0,p=Te.progress;if(t&&(D=R,R=de?Ae():u,ue&&(w=_,_=O&&!ve?O.totalProgress():d)),E&&ae&&!je&&!at&&lt&&(!d&&B<u+(u-D)/(st()-Ge)*E?d=1e-4:1===d&&I>u+(u-D)/(st()-Ge)*E&&(d=.9999)),d!==p&&Te.enabled){if(a=(s=(n=Te.isActive=!!d&&d<1)!=(!!p&&p<1))||!!d!=!!p,Te.direction=p<d?1:-1,Te.progress=d,a&&!je&&(i=d&&!p?0:1===d?1:1===p?2:3,ve&&(o=!s&&"none"!==_e[i+1]&&_e[i+1]||_e[i],c=O&&("complete"===o||"reset"===o||o in O))),ge&&(s||c)&&(c||k||!O)&&(Ua(ge)?ge(Te):Te.getTrailing(ge).forEach(function(e){return e.endAnimation()})),ve||(!ee||je||at?O&&O.totalProgress(d,!(!je||!Pe&&!e)):(ee._dp._time-ee._start!==ee._time&&ee.render(ee._dp._time-ee._start),ee.resetTo?ee.resetTo("totalProgress",d,O._tTime/O._tDur):(ee.vars.totalProgress=d,ee.invalidate().restart()))),ae)if(e&&se&&(G.style[se+he.os2]=m),ye){if(a){if(l=!e&&p<d&&u<I+1&&u+1>=Ra(be,he),fe)if(e||!n&&!l)qc(ae,G);else{var g=wt(ae,!0),h=u-B;qc(ae,He,g.top+(he===Xe?h:0)+_t,g.left+(he===Xe?0:h)+_t)}Ot(n||l?W:V),Z&&d<1&&n||b(K+(1!==d||l?0:$))}}else b(Ja(K+$*d));!ue||A.tween||je||at||te.restart(!0),C&&(s||ce&&d&&(d<1||!rt))&&We(C.targets).forEach(function(e){return e.classList[n||ce?"add":"remove"](C.className)}),!T||ve||e||T(Te),a&&!je?(ve&&(c&&("complete"===o?O.pause().totalProgress(1):"reset"===o?O.restart(!0).pause():"restart"===o?O.restart(!0):O[o]()),T&&T(Te)),!s&&rt||(M&&s&&Ya(Te,M),xe[i]&&Ya(Te,xe[i]),ce&&(1===d?Te.kill(!1,1):xe[i]=0),s||xe[i=1===d?1:3]&&Ya(Te,xe[i])),pe&&!n&&Math.abs(Te.getVelocity())>(Va(pe)?pe:2500)&&(Xa(Te.callbackAnimation),ee?ee.progress(1):Xa(O,"reverse"===o?1:!d,1))):ve&&T&&!je&&T(Te)}if(x){var v=de?u/de.duration()*(de._caScrollDist||0):u;y(v+(X._isFlipped?1:0)),x(v)}S&&S(-u/de.duration()*(de._caScrollDist||0))}},Te.enable=function(e,t){Te.enabled||(Te.enabled=!0,xb(be,"resize",Mb),me||xb(be,"scroll",Kb),Ce&&xb(ScrollTrigger,"refreshInit",Ce),!1!==e&&(Te.progress=Oe=0,R=D=Ee=Ae()),!1!==t&&Te.refresh())},Te.getTween=function(e){return e&&A?A.tween:ee},Te.setPositions=function(e,t,r,n){if(de){var i=de.scrollTrigger,o=de.duration(),a=i.end-i.start;e=i.start+a*e/o,t=i.start+a*t/o}Te.refresh(!1,!1,{start:Ea(e,r&&!!Te._startClamp),end:Ea(t,r&&!!Te._endClamp)},n),Te.update()},Te.adjustPinSpacing=function(e){if(Q&&e){var t=Q.indexOf(he.d)+1;Q[t]=parseFloat(Q[t])+e+_t,Q[1]=parseFloat(Q[1])+e+_t,Ot(Q)}},Te.disable=function(e,t){if(!1!==e&&Te.revert(!0,!0),Te.enabled&&(Te.enabled=Te.isActive=!1,t||ee&&ee.pause(),re=0,n&&(n.uncache=1),Ce&&yb(ScrollTrigger,"refreshInit",Ce),te&&(te.pause(),A.tween&&A.tween.kill()&&(A.tween=0)),!me)){for(var r=Ct.length;r--;)if(Ct[r].scroller===be&&Ct[r]!==Te)return;yb(be,"resize",Mb),me||yb(be,"scroll",Kb)}},Te.kill=function(e,t){Te.disable(e,t),ee&&!t&&ee.kill(),a&&delete Mt[a];var r=Ct.indexOf(Te);0<=r&&Ct.splice(r,1),r===$e&&0<Pt&&$e--,r=0,Ct.forEach(function(e){return e.scroller===Te.scroller&&(r=1)}),r||nt||et||(Te.scroll.rec=0),O&&(O.scrollTrigger=null,e&&O.revert({kill:!1}),t||O.kill()),Y&&[Y,N,X,F].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),ot===Te&&(ot=0),ae&&(n&&(n.uncache=1),r=0,Ct.forEach(function(e){return e.pin===ae&&r++}),r||(n.spacer=0)),P.onKill&&P.onKill(Te)},Ct.push(Te),Te.enable(!1,!1),o&&o(Te),O&&O.add&&!q){var v=Te.update;Te.update=function(){Te.update=v,Ie.cache++,B||I||Te.refresh()},Fe.delayedCall(.01,Te.update),q=.01,B=I=0}else Te.refresh();ae&&function _queueRefreshAll(){if(it!==kt){var e=it=kt;requestAnimationFrame(function(){return e===kt&&Et(!0)})}}()}else this.update=this.refresh=this.kill=Ia},ScrollTrigger.register=function register(e){return s||(Fe=e||La(),Ka()&&window.document&&ScrollTrigger.enable(),s=ct),s},ScrollTrigger.defaults=function defaults(e){if(e)for(var t in e)Tt[t]=e[t];return Tt},ScrollTrigger.disable=function disable(t,r){ct=0,Ct.forEach(function(e){return e[r?"kill":"disable"](t)}),yb(Je,"wheel",Kb),yb(Ue,"scroll",Kb),clearInterval(u),yb(Ue,"touchcancel",Ia),yb(He,"touchstart",Ia),wb(yb,Ue,"pointerdown,touchstart,mousedown",Ga),wb(yb,Ue,"pointerup,touchend,mouseup",Ha),c.kill(),Sa(yb);for(var e=0;e<Ie.length;e+=3)zb(yb,Ie[e],Ie[e+1]),zb(yb,Ie[e],Ie[e+2])},ScrollTrigger.enable=function enable(){if(Je=window,Ue=document,qe=Ue.documentElement,He=Ue.body,Fe)if(We=Fe.utils.toArray,Ve=Fe.utils.clamp,x=Fe.core.context||Ia,Ze=Fe.core.suppressOverwrites||Ia,_=Je.history.scrollRestoration||"auto",j=Je.pageYOffset||0,Fe.core.globals("ScrollTrigger",ScrollTrigger),He){ct=1,(w=document.createElement("div")).style.height="100vh",w.style.position="absolute",$b(),function _rafBugFix(){return ct&&requestAnimationFrame(_rafBugFix)}(),k.register(Fe),ScrollTrigger.isTouch=k.isTouch,E=k.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),b=1===k.isTouch,xb(Je,"wheel",Kb),l=[Je,Ue,qe,He],Fe.matchMedia?(ScrollTrigger.matchMedia=function(e){var t,r=Fe.matchMedia();for(t in e)r.add(t,e[t]);return r},Fe.addEventListener("matchMediaInit",function(){Tb(),Ub()}),Fe.addEventListener("matchMediaRevert",function(){return Sb()}),Fe.addEventListener("matchMedia",function(){Et(0,1),W("matchMedia")}),Fe.matchMedia().add("(orientation: portrait)",function(){return Lb(),Lb})):console.warn("Requires GSAP 3.11.0 or later"),Lb(),xb(Ue,"scroll",Kb);var e,t,r=He.hasAttribute("style"),n=He.style,i=n.borderTopStyle,o=Fe.core.Animation.prototype;for(o.revert||Object.defineProperty(o,"revert",{value:function value(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",e=wt(He),Xe.m=Math.round(e.top+Xe.sc())||0,Ne.m=Math.round(e.left+Ne.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),r||(He.setAttribute("style",""),He.removeAttribute("style")),u=setInterval(Jb,250),Fe.delayedCall(.5,function(){return at=0}),xb(Ue,"touchcancel",Ia),xb(He,"touchstart",Ia),wb(xb,Ue,"pointerdown,touchstart,mousedown",Ga),wb(xb,Ue,"pointerup,touchend,mouseup",Ha),f=Fe.utils.checkPrefix("transform"),Z.push(f),s=st(),c=Fe.delayedCall(.2,Et).pause(),g=[Ue,"visibilitychange",function(){var e=Je.innerWidth,t=Je.innerHeight;Ue.hidden?(d=e,p=t):d===e&&p===t||Mb()},Ue,"DOMContentLoaded",Et,Je,"load",Et,Je,"resize",Mb],Sa(xb),Ct.forEach(function(e){return e.enable(0,1)}),t=0;t<Ie.length;t+=3)zb(yb,Ie[t],Ie[t+1]),zb(yb,Ie[t],Ie[t+2])}else Ue&&Ue.addEventListener("DOMContentLoaded",function onLoad(){ScrollTrigger.enable(),Ue.removeEventListener("DOMContentLoaded",onLoad)})},ScrollTrigger.config=function config(e){"limitCallbacks"in e&&(rt=!!e.limitCallbacks);var t=e.syncInterval;t&&clearInterval(u)||(u=t)&&setInterval(Jb,t),"ignoreMobileResize"in e&&(b=1===ScrollTrigger.isTouch&&e.ignoreMobileResize),"autoRefreshEvents"in e&&(Sa(yb)||Sa(xb,e.autoRefreshEvents||"none"),h=-1===(e.autoRefreshEvents+"").indexOf("resize"))},ScrollTrigger.scrollerProxy=function scrollerProxy(e,t){var r=J(e),n=Ie.indexOf(r),i=Ma(r);~n&&Ie.splice(n,i?6:2),t&&(i?Le.unshift(Je,t,He,t,qe,t):Le.unshift(r,t))},ScrollTrigger.clearMatchMedia=function clearMatchMedia(t){Ct.forEach(function(e){return e._ctx&&e._ctx.query===t&&e._ctx.kill(!0,!0)})},ScrollTrigger.isInViewport=function isInViewport(e,t,r){var n=(ut(e)?J(e):e).getBoundingClientRect(),i=n[r?dt:pt]*t||0;return r?0<n.right-i&&n.left+i<Je.innerWidth:0<n.bottom-i&&n.top+i<Je.innerHeight},ScrollTrigger.positionInViewport=function positionInViewport(e,t,r){ut(e)&&(e=J(e));var n=e.getBoundingClientRect(),i=n[r?dt:pt],o=null==t?i/2:t in X?X[t]*i:~t.indexOf("%")?parseFloat(t)*i/100:parseFloat(t)||0;return r?(n.left+o)/Je.innerWidth:(n.top+o)/Je.innerHeight},ScrollTrigger.killAll=function killAll(e){if(Ct.slice(0).forEach(function(e){return"ScrollSmoother"!==e.vars.id&&e.kill()}),!0!==e){var t=q.killAll||[];q={},t.forEach(function(e){return e()})}},ScrollTrigger);function ScrollTrigger(e,t){s||ScrollTrigger.register(Fe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),x(this),this.init(e,t)}re.version="3.15.1",re.saveStyles=function(e){return e?We(e).forEach(function(e){if(e&&e.style){var t=V.indexOf(e);0<=t&&V.splice(t,5),V.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Fe.core.getCache(e),x())}}):V},re.revert=function(e,t){return Ub(!e,t)},re.create=function(e,t){return new re(e,t)},re.refresh=function(e){return e?Mb(!0):(s||re.register())&&Et(!0)},re.update=function(e){return++Ie.cache&&K(!0===e?2:0)},re.clearScrollMemory=Vb,re.maxScroll=function(e,t){return Ra(e,t?Ne:Xe)},re.getScrollFunc=function(e,t){return L(J(e),t?Ne:Xe)},re.getById=function(e){return Mt[e]},re.getAll=function(){return Ct.filter(function(e){return"ScrollSmoother"!==e.vars.id})},re.isScrolling=function(){return!!lt},re.snapDirectional=ub,re.addEventListener=function(e,t){var r=q[e]||(q[e]=[]);~r.indexOf(t)||r.push(t)},re.removeEventListener=function(e,t){var r=q[e],n=r&&r.indexOf(t);0<=n&&r.splice(n,1)},re.batch=function(e,t){function Mp(e,t){var r=[],n=[],i=Fe.delayedCall(o,function(){t(r,n),r=[],n=[]}).pause();return function(e){r.length||i.restart(!0),r.push(e.trigger),n.push(e),a<=r.length&&i.progress(1)}}var r,n=[],i={},o=t.interval||.016,a=t.batchMax||1e9;for(r in t)i[r]="on"===r.substr(0,2)&&Ua(t[r])&&"onRefreshInit"!==r?Mp(0,t[r]):t[r];return Ua(a)&&(a=a(),xb(re,"refresh",function(){return a=t.batchMax()})),We(e).forEach(function(e){var t={};for(r in i)t[r]=i[r];t.trigger=e,n.push(re.create(t))}),n};function vc(e,t,r,n){return n<t?e(n):t<0&&e(0),n<r?(n-t)/(r-t):r<0?t/(t-r):1}function wc(e,t){!0===t?e.style.removeProperty("touch-action"):e.style.touchAction=!0===t?"auto":t?"pan-"+t+(k.isTouch?" pinch-zoom":""):"none",e===qe&&wc(He,t)}function yc(e){var t,r=e.event,n=e.target,i=e.axis,o=(r.changedTouches?r.changedTouches[0]:r).target,a=o._gsap||Fe.core.getCache(o),s=st();if(!a._isScrollT||2e3<s-a._isScrollT){for(;o&&o!==He&&(o.scrollHeight<=o.clientHeight&&o.scrollWidth<=o.clientWidth||!ie[(t=nb(o)).overflowY]&&!ie[t.overflowX]);)o=o.parentNode;a._isScroll=o&&o!==n&&!Ma(o)&&(ie[(t=nb(o)).overflowY]||ie[t.overflowX]),a._isScrollT=s}!a._isScroll&&"x"!==i||(r.stopPropagation(),r._gsapAllow=!0)}function zc(e,t,r,n){return k.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:n=n&&yc,onPress:n,onDrag:n,onScroll:n,onEnable:function onEnable(){return r&&xb(Ue,k.eventTypes[0],ae,!1,!0)},onDisable:function onDisable(){return yb(Ue,k.eventTypes[0],ae,!0)}})}function Dc(e){function Jq(){return i=!1}function Mq(){o=Ra(p,Xe),C=Ve(E?1:0,o),f&&(T=Ve(0,Ra(p,Ne))),l=kt}function Nq(){v._gsap.y=Ja(parseFloat(v._gsap.y)+b.offset)+"px",v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(v._gsap.y)+", 0, 1)",b.offset=b.cacheID=0}function Tq(){Mq(),a.isActive()&&a.vars.scrollY>o&&(b()>o?a.progress(1)&&b(o):a.resetTo("scrollY",o))}Wa(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var n,o,l,i,a,c,u,s,f=e.normalizeScrollX,t=e.momentum,r=e.allowNestedScroll,d=e.onRelease,p=J(e.target)||qe,g=Fe.core.globals().ScrollSmoother,h=g&&g.get(),v=E&&(e.content&&J(e.content)||h&&!1!==e.content&&!h.smooth()&&h.content()),b=L(p,Xe),m=L(p,Ne),y=1,x=(k.isTouch&&Je.visualViewport?Je.visualViewport.scale*Je.visualViewport.width:Je.outerWidth)/Je.innerWidth,_=0,w=Ua(t)?function(){return t(n)}:function(){return t||2.8},S=zc(p,e.type,!0,r),T=Ia,C=Ia;return v&&Fe.set(v,{y:"+=0"}),e.ignoreCheck=function(e){return E&&"touchmove"===e.type&&function ignoreDrag(){if(i){requestAnimationFrame(Jq);var e=Ja(n.deltaY/2),t=C(b.v-e);if(v&&t!==b.v+b.offset){b.offset=t-b.v;var r=Ja((parseFloat(v&&v._gsap.y)||0)-b.offset);v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+r+", 0, 1)",v._gsap.y=r+"px",b.cacheID=Ie.cache,K()}return!0}b.offset&&Nq(),i=!0}()||1.05<y&&"touchstart"!==e.type||n.isGesturing||e.touches&&1<e.touches.length},e.onPress=function(){i=!1;var e=y;y=Ja((Je.visualViewport&&Je.visualViewport.scale||1)/x),a.pause(),e!==y&&wc(p,1.01<y||!f&&"x"),c=m(),u=b(),Mq(),l=kt},e.onRelease=e.onGestureStart=function(e,t){if(b.offset&&Nq(),t){Ie.cache++;var r,n,i=w();f&&(n=(r=m())+.05*i*-e.velocityX/.227,i*=vc(m,r,n,Ra(p,Ne)),a.vars.scrollX=T(n)),n=(r=b())+.05*i*-e.velocityY/.227,i*=vc(b,r,n,Ra(p,Xe)),a.vars.scrollY=C(n),a.invalidate().duration(i).play(.01),(E&&a.vars.scrollY>=o||o-1<=r)&&Fe.to({},{onUpdate:Tq,duration:i})}else s.restart(!0);d&&d(e)},e.onWheel=function(){a._ts&&a.pause(),1e3<st()-_&&(l=0,_=st())},e.onChange=function(e,t,r,n,i){if(kt!==l&&Mq(),t&&f&&m(T(n[2]===t?c+(e.startX-e.x):m()+t-n[1])),r){b.offset&&Nq();var o=i[2]===r,a=o?u+e.startY-e.y:b()+r-i[1],s=C(a);o&&a!==s&&(u+=s-a),b(s)}(r||t)&&K()},e.onEnable=function(){wc(p,!f&&"x"),re.addEventListener("refresh",Tq),xb(Je,"resize",Tq),b.smooth&&(b.target.style.scrollBehavior="auto",b.smooth=m.smooth=!1),S.enable()},e.onDisable=function(){wc(p,!0),yb(Je,"resize",Tq),re.removeEventListener("refresh",Tq),S.kill()},e.lockAxis=!1!==e.lockAxis,((n=new k(e)).iOS=E)&&!b()&&b(1),E&&Fe.ticker.add(Ia),s=n._dc,a=Fe.to(n,{ease:"power4",paused:!0,inherit:!1,scrollX:f?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:rc(b,b(),function(){return a.pause()})},onUpdate:K,onComplete:s.vars.onComplete}),n}var ne,ie={auto:1,scroll:1},oe=/(input|label|select|textarea)/i,ae=function _captureInputs(e){var t=oe.test(e.target.tagName);(t||ne)&&(e._gsapAllow=!0,ne=t)};re.sort=function(e){if(Ua(e))return Ct.sort(e);var t=Je.pageYOffset||0;return re.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Je.innerHeight}),Ct.sort(e||function(e,t){return-1e6*(e.vars.refreshPriority||0)+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+-1e6*(t.vars.refreshPriority||0))})},re.observe=function(e){return new k(e)},re.normalizeScroll=function(e){if(void 0===e)return v;if(!0===e&&v)return v.enable();if(!1===e)return v&&v.kill(),void(v=e);var t=e instanceof k?e:Dc(e);return v&&v.target===t.target&&v.kill(),Ma(t.target)&&(v=t),t},re.core={_getVelocityProp:M,_inputObserver:zc,_scrollers:Ie,_proxies:Le,bridge:{ss:function ss(){lt||W("scrollStart"),lt=st()},ref:function ref(){return je}}},La()&&Fe.registerPlugin(re),e.ScrollTrigger=re,e.default=re;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});


;
(function(){var e=`1.3.29`;function t(e,t,n){return Math.max(e,Math.min(t,n))}function n(e,t,n){return(1-n)*e+n*t}function r(e,t,r,i){return n(e,t,1-Math.exp(-r*i))}function i(e,t){return(e%t+t)%t}var a=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=e;let r=t(0,this.currentTime/this.duration,1);n=r>=1;let i=n?1:this.easing(r);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=r(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<.5&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),this.onUpdate?.(this.value,n)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function o(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var s=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=o(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},c=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}};let l={passive:!1};function u(e,t){return e===1?16.666666666666668:e===2?t:1}var d=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new c;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,l),this.element.addEventListener(`touchstart`,this.onTouchStart,l),this.element.addEventListener(`touchmove`,this.onTouchMove,l),this.element.addEventListener(`touchend`,this.onTouchEnd,l)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,l),this.element.removeEventListener(`touchstart`,this.onTouchStart,l),this.element.removeEventListener(`touchmove`,this.onTouchMove,l),this.element.removeEventListener(`touchend`,this.onTouchEnd,l)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=u(r,this.window.width),a=u(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};let f=e=>Math.min(1,1.001-2**(-10*e)),p=/* @__PURE__ */ new WeakMap;var m=class n{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=/* @__PURE__ */ new Set;_nestedSweepFrame=0;_isAdopted=!1;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new a;emitter=new c;dimensions;virtualScroll;static get(e){return p.get(e)}constructor({wrapper:t=window,content:n=document.documentElement,eventsTarget:r=t,smoothWheel:i=!0,syncTouch:a=!1,syncTouchLerp:o=.075,touchInertiaExponent:c=1.7,duration:l,easing:u,lerp:m=.1,infinite:h=!1,orientation:g=`vertical`,gestureOrientation:_=g===`horizontal`?`both`:`vertical`,touchMultiplier:v=1,wheelMultiplier:y=1,autoResize:b=!0,prevent:x,virtualScroll:S,overscroll:C=!0,autoRaf:w=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:O=!1,naiveDimensions:k=O,stopInertiaOnNavigate:A=!1,respectReducedMotion:j=!0}={}){window.lenisVersion=e,window.lenis||(window.lenis={}),window.lenis.version=e,g===`horizontal`&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),t&&t!==document.documentElement||(t=window),typeof l==`number`&&typeof u!=`function`?u=f:typeof u==`function`&&typeof l!=`number`&&(l=1),this.options={wrapper:t,content:n,eventsTarget:r,smoothWheel:i,syncTouch:a,syncTouchLerp:o,touchInertiaExponent:c,duration:l,easing:u,lerp:m,infinite:h,gestureOrientation:_,orientation:g,touchMultiplier:v,wheelMultiplier:y,autoResize:b,prevent:x,virtualScroll:S,overscroll:C,autoRaf:w,anchors:T,autoToggle:E,allowNestedScroll:D,naiveDimensions:k,stopInertiaOnNavigate:A,respectReducedMotion:j},this.dimensions=new s(t,n,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new d(r,{touchMultiplier:v,wheelMultiplier:y}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),p.set(this.rootElement,this),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),p.get(this.rootElement)===this&&p.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=decodeURIComponent(e.hash);this.scrollTo(n,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.reset()};onPointerDown=e=>{e.button===1&&this.reset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);if(i&&this.isIos&&(r.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0,c=this.options.allowNestedScroll===`smooth`;if(o||s&&!c)return;let l=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(this._isAdopted&&l!==(this.isHorizontal?`horizontal`:`vertical`))return;let u=r.composedPath();u=u.slice(0,u.indexOf(this.rootElement));let d=this.options.prevent,f=e=>typeof d==`function`&&d?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||l===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||l===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`),p=u.find(e=>e instanceof HTMLElement&&(f(e)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n})));if(p){c&&(a&&this.options.smoothWheel||i&&this.options.syncTouch)&&!u.slice(u.indexOf(p)).some(e=>e instanceof HTMLElement&&f(e))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(s)return;if(this.isStopped||this.isLocked){r.cancelable&&r.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&a)){this.isScrolling=`native`,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let m=n;this.options.gestureOrientation===`both`?m=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(m=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._isAdopted?m:n)>0||this.animatedScroll===this.limit&&(this._isAdopted?m:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let h=i&&this.options.syncTouch,g=i&&r.type===`touchend`;g&&(m=Math.sign(m)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+m,{programmatic:!1,...h?{lerp:g?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=e=>{let t=e-(this.time||e);if(this.time=e,this.animate.advance(t*.001),this.nestedInstances.size>0){for(let t of this.nestedInstances)t.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(e,{offset:n=0,immediate:r=!1,lock:i=!1,programmatic:a=!0,lerp:o=a?this.options.lerp:void 0,duration:s=a?this.options.duration:void 0,easing:c=a?this.options.easing:void 0,onStart:l,onComplete:u,force:d=!1,userData:p}={}){if(this.prefersReducedMotion&&(a?r=!0:(o=1,s=void 0,c=void 0)),(this.isStopped||this.isLocked)&&!d)return;let m=e,h=n;if(typeof m==`string`&&[`top`,`left`,`start`,`#`].includes(m))m=0;else if(typeof m==`string`&&[`bottom`,`right`,`end`].includes(m))m=this.limit;else{let e=null;if(typeof m==`string`?(e=m.startsWith(`#`)?document.getElementById(m.slice(1)):document.querySelector(m),e||(m===`#top`?m=0:console.warn(`Lenis: Target not found`,m))):m instanceof Element&&(e=m),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();h-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);m=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof m==`number`){if(m+=h,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let e=m-this.animatedScroll;e>this.limit/2?m-=this.limit:e<-this.limit/2&&(m+=this.limit)}}else m=t(0,m,this.limit);m===this.targetScroll?(l?.(this),u?.(this)):(this.userData=p??{},r?(this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(a||(this.targetScroll=m),typeof s==`number`&&typeof c!=`function`?c=f:typeof c==`function`&&typeof s!=`number`&&(s=1),this.animate.fromTo(this.animatedScroll,m,{duration:s,easing:c,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=`smooth`,l?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),a&&(this.targetScroll=e),t||this.emit(),t&&(this.reset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(p.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let r=getComputedStyle(e),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&e.scrollWidth>e.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new n({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._isAdopted=!0,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),t.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?i(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};globalThis.Lenis=m,globalThis.Lenis.prototype=m.prototype})();
//# sourceMappingURL=lenis.min.js.map
;
/* Peças comuns: sequência de quadros pré-renderizados e enquadramento. */
window.Carta = (function () {
  const formato = innerWidth / innerHeight < 0.8 ? "m" : "d";
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const limitar = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const trecho = (p, a, b) => limitar((p - a) / (b - a));

  function roteiro(pontos, p) {
    for (let k = 1; k < pontos.length; k++) {
      const [pa, qa] = pontos[k - 1], [pb, qb] = pontos[k];
      if (p <= pb) return qa + (qb - qa) * ((p - pa) / (pb - pa));
    }
    return pontos[pontos.length - 1][1];
  }

  const blob = (src) => fetch(src).then((r) => {
    if (!r.ok) throw new Error(src);
    return r.blob();
  });

  /* Baixa tudo aos poucos (primeiro um a cada 8, para o scroll já responder)
     e mantém decodificados só os quadros em volta do atual. */
  /* a pessoa está rolando? (último gesto há menos de 0,7 s). O carregamento em segundo plano espera por ela. */
  let ultimoGesto = -1e9;
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach((t) => addEventListener(t, () => { ultimoGesto = performance.now(); }, { passive: true, capture: true }));
  const rolando = () => performance.now() - ultimoGesto < 700;
  const parada = (ms = 900) => performance.now() - ultimoGesto > ms;
  function Sequencia({ nome, total, atras, frente, fora }) {
    const arquivos = new Array(total);
    const prontos = new Map();
    const pedidos = new Set();
    let centro = 0, sentido = 1, ativos = 0, iniciada = false, aoMudar = () => {};

    const ordem = [];
    const vistos = new Set();
    for (const passo of [8, 4, 2, 1]) {
      for (let i = 0; i < total; i += passo) if (!vistos.has(i)) { vistos.add(i); ordem.push(i); }
    }
    if (!vistos.has(total - 1)) ordem.push(total - 1);

    // quantos quadros baixam ao mesmo tempo: só o primeiro (a hero) com a rede toda, nenhum durante a introdução, 4 depois
    let limite = 1, baixando = 0, fila = [];
    const voando = new Set();

    /* o próximo a baixar: se a pessoa já andou, os que estão logo à frente dela; senão, a ordem geral (de 8 em 8, depois mais fino) */
    function proximoBaixar() {
      if (centro > 0) {
        for (let d = 0; d <= 40; d++) {
          const a = centro + d * sentido, b = centro - d * sentido;
          if (a >= 0 && a < total && !arquivos[a] && !voando.has(a)) return a;
          if (d <= 4 && b >= 0 && b < total && !arquivos[b] && !voando.has(b)) return b;
        }
      }
      while (fila.length) {
        const i = fila.shift();
        if (!arquivos[i] && !voando.has(i)) return i;
      }
      return -1;
    }

    function carregar(minimo) {
      if (iniciada) return Promise.resolve();
      iniciada = true;
      fila = ordem.slice();
      let chegou = 0, avisar;
      const primeiros = new Promise((ok) => { avisar = ok; });
      const operario = async () => {
        for (;;) {
          if (baixando >= limite) { await new Promise((r) => setTimeout(r, 150)); continue; }
          const i = proximoBaixar();
          if (i < 0) return;
          // rolando: só o que a carta vai mostrar logo; o resto espera a pessoa parar
          const d = (i - centro) * sentido;
          if (rolando() && (d > frente || d < -atras)) { await new Promise((r) => setTimeout(r, 250)); continue; }
          voando.add(i);
          baixando++;
          try { arquivos[i] = await blob(nome(i)); } catch (e) { console.error(e); voando.delete(i); baixando--; continue; }
          voando.delete(i);
          baixando--;
          if (++chegou === Math.min(minimo || 1, total)) { avisar(); limite = 0; }
          bombear();
        }
      };
      for (let k = 0; k < 6; k++) operario();
      return primeiros;
    }

    function proximo() {
      for (let d = 0; d <= frente; d++) {
        const a = centro + d * sentido, b = centro - d * sentido;
        if (arquivos[a] && !prontos.has(a) && !pedidos.has(a)) return a;
        if (d <= atras && arquivos[b] && !prontos.has(b) && !pedidos.has(b)) return b;
      }
      return -1;
    }

    function bombear() {
      while (ativos < 4) {
        const i = proximo();
        if (i < 0) return;
        ativos++;
        pedidos.add(i);
        if (fora) {
          // um worker decodifica e guarda o quadro como textura; a página só recebe o aviso
          fora.pedir(i, arquivos[i], (ok) => {
            if (ok) { prontos.set(i, { i }); aoMudar(); }
            pedidos.delete(i);
            ativos--;
            bombear();
          });
          continue;
        }
        createImageBitmap(arquivos[i]).then((bmp) => {
          prontos.set(i, bmp);
          aoMudar();
        }).catch((e) => console.error(e)).finally(() => {
          pedidos.delete(i);
          ativos--;
          bombear();
        });
      }
    }

    const longe = (k) => (k - centro) * sentido;

    function ir(i) {
      if (i !== centro) sentido = i > centro ? 1 : -1;
      centro = i;
      if (fora) fora.janela(centro, sentido, atras, frente);
      for (const [k, bmp] of prontos) {
        const d = longe(k);
        if (d > frente + 4 || d < -atras - 4) {
          if (fora) fora.soltar(k); else bmp.close();
          prontos.delete(k);
        }
      }
      bombear();
    }

    function quadro(i) {
      for (let d = 0; d < total; d++) {
        if (prontos.has(i - d)) return prontos.get(i - d);
        if (prontos.has(i + d)) return prontos.get(i + d);
      }
      return null;
    }

    return { carregar, liberar: (n) => { limite = n; }, ir, quadro, tem: (i) => prontos.has(i), aoMudar: (f) => { aoMudar = f; } };
  }

  /* Canvas que cobre o palco sem esticar além da resolução do quadro.
     visivel = menor fração do quadro que pode sobrar na tela (o resto vira faixa escura). */
  function Tela(canvas, palco, fonte, visivel) {
    const ctx = canvas.getContext("2d", { alpha: false });
    const caixa = { x: 0, y: 0, w: 0, h: 0 };
    let L = 0, A = 0, dpr = 1;

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
      let k = Math.max(L / fonte.w, A / fonte.h);
      k = formato === "m" ? Math.min(k, L / (fonte.w * visivel)) : Math.min(k, A / (fonte.h * visivel));
      caixa.w = fonte.w * k;
      caixa.h = fonte.h * k;
      caixa.x = (L - caixa.w) / 2;
      caixa.y = (A - caixa.h) / 2;
      dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1 / k));
      canvas.width = Math.round(L * dpr);
      canvas.height = Math.round(A * dpr);
    }

    /* reenquadramento em torno de um ponto da tela: escala e deslocamento vertical */
    const ajuste = { s: 1, dy: 0, cx: 0, cy: 0 };
    function enquadrar(s, dy, cx, cy) {
      Object.assign(ajuste, { s, dy, cx, cy });
    }

    /* segunda, se houver, é o quadro seguinte, na proporção dada */
    function pintar(img, segunda, quanto) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#0b0b0b";
      ctx.fillRect(0, 0, L, A);
      const { s, dy, cx, cy } = ajuste;
      const x = cx + (caixa.x - cx) * s, y = cy + dy + (caixa.y - cy) * s;
      const w = caixa.w * s, h = caixa.h * s;
      // onde o quadro não cobre o palco, a mesa continua: espelhada nas laterais, com a borda esticada em cima e embaixo
      const dxs = [0];
      if (x > 0.5) dxs.push(-1);
      if (x + w < L - 0.5) dxs.push(1);
      for (const dx of dxs) {
        ctx.save();
        if (dx) {
          const bx = dx < 0 ? x : x + w;
          ctx.translate(bx, 0); ctx.scale(-1, 1); ctx.translate(-bx, 0);
        }
        ctx.drawImage(img, x, y, w, h);
        if (segunda) {
          ctx.globalAlpha = quanto;
          ctx.drawImage(segunda, x, y, w, h);
          ctx.globalAlpha = 1;
        }
        const iw = img.width || w, ih = img.height || h;
        const borda = (fonte2) => {
          if (y > 0.5) ctx.drawImage(fonte2, 0, 0, iw, 1, x, 0, w, y + 0.5);
          if (y + h < A - 0.5) ctx.drawImage(fonte2, 0, ih - 1, iw, 1, x, y + h - 0.5, w, A - (y + h) + 0.5);
        };
        borda(img);
        if (segunda) { ctx.globalAlpha = quanto; borda(segunda); ctx.globalAlpha = 1; }
        ctx.restore();
      }
    }

    /* ponto do quadro (0..1) -> pixel do palco */
    const ponto = ([u, v]) => [caixa.x + u * caixa.w, caixa.y + v * caixa.h];

    return { medir, pintar, enquadrar, ponto, caixa, tamanho: () => [L, A] };
  }

  /* A mesma tela, desenhada em WebGL por um worker (só no computador): os quadros ficam como texturas
     na placa de vídeo, decodificados e enviados enquanto a pessoa rola, e cada desenho é uma única
     passada, com a fusão entre dois quadros, o enquadramento e a saturação no shader. */
  function TelaGL(canvas, palco, fonte, visivel) {
    if (typeof Worker === "undefined" || !canvas.transferControlToOffscreen) return null;
    try { if (!new OffscreenCanvas(1, 1).getContext("webgl2")) return null; } catch (e) { return null; }
    const worker = new Worker("js/carta-worker.js");
    const esperando = new Map();
    worker.onmessage = ({ data }) => {
      if (data.t === "fim") {
        const f = esperando.get(data.i);
        esperando.delete(data.i);
        if (data.erro) console.error(data.erro);
        if (f) f(data.ok);
      } else if (data.t === "falhou") console.error("carta:", data.erro);
    };
    const fora = canvas.transferControlToOffscreen();
    worker.postMessage({ t: "iniciar", canvas: fora }, [fora]);

    const caixa = { x: 0, y: 0, w: 0, h: 0 };
    let L = 0, A = 0, dpr = 1, saturacao = 1;

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
      const k = Math.min(Math.max(L / fonte.w, A / fonte.h), A / (fonte.h * visivel));
      caixa.w = fonte.w * k;
      caixa.h = fonte.h * k;
      caixa.x = (L - caixa.w) / 2;
      caixa.y = (A - caixa.h) / 2;
      dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1 / k));
      worker.postMessage({ t: "tamanho", w: Math.round(L * dpr), h: Math.round(A * dpr) });
    }

    const ajuste = { s: 1, dy: 0, cx: 0, cy: 0 };
    const enquadrar = (s, dy, cx, cy) => Object.assign(ajuste, { s, dy, cx, cy });

    function pintar(img, segunda, quanto) {
      const { s, dy, cx, cy } = ajuste;
      const x = cx + (caixa.x - cx) * s, y = cy + dy + (caixa.y - cy) * s, w = caixa.w * s, h = caixa.h * s;
      worker.postMessage({
        t: "pintar", a: img.i, b: segunda ? segunda.i : -1, quanto,
        caixa: [x * dpr, y * dpr, w * dpr, h * dpr],
        lados: [x > 0.5 ? 1 : 0, y > 0.5 ? 1 : 0, x + w < L - 0.5 ? 1 : 0, y + h < A - 0.5 ? 1 : 0],
        borda: Math.min(L, A) * 0.16 * dpr, cor: saturacao,
      });
    }

    const ponto = ([u0, v0]) => [caixa.x + u0 * caixa.w, caixa.y + v0 * caixa.h];
    return {
      medir, pintar, enquadrar, ponto, caixa, tamanho: () => [L, A],
      saturar: (v) => { saturacao = v; },
      /* o que a Sequencia usa para mandar e tirar quadros do worker */
      pedir: (i, arquivo, feito) => { esperando.set(i, feito); worker.postMessage({ t: "quadro", i, blob: arquivo }); },
      soltar: (i) => worker.postMessage({ t: "soltar", i }),
      janela: (centro, sentido, atras, frente) => worker.postMessage({ t: "janela", centro, sentido, atras, frente }),
    };
  }

  /* No computador: o envelope é um vídeo decodificado pela placa de vídeo, quadro a quadro, e o zoom é
     uma imagem só da folha, ampliada em tempo real. Devolve null se o navegador não der conta
     (aí vale o caminho antigo, de imagens). */
  async function TelaVideo(canvas, palco, meta, dir, visivel) {
    if (typeof VideoDecoder === "undefined" || typeof Worker === "undefined" || !canvas.transferControlToOffscreen) return null;
    const fonte = meta.quadros;
    let recorte, aberta = fonte.marcas.aberta;
    try {
      const idx = await fetch(dir + "carta.h264.json").then((r) => r.json());
      if (!(await VideoDecoder.isConfigSupported({ codec: idx.codec })).supported) return null;
      if (!new OffscreenCanvas(1, 1).getContext("webgl2")) return null;
      if (idx.semFolha) { aberta = fonte.marcas.fim; recorte = [0, 0, 1, 1]; }       // celular: o zoom já está no vídeo
      else recorte = (await fetch(dir + "folha.json").then((r) => r.json())).recorte;
    } catch (e) { return null; }
    const worker = new Worker("js/carta-video-worker.js");
    const fora = canvas.transferControlToOffscreen();
    // "pronta": dá para mostrar a primeira tela. "carregada": dá para rolar a carta inteira
    let ok, falha, chegou, quebrou, aoProgresso = () => {}, pedido = null;
    // quanto do vídeo já chegou (0..1), quantos quadros dá para decodificar e se a folha do zoom também chegou
    const baixado = { v: 0, quadros: 0, completa: false, leve: false };   // quadros: até onde já dá para rolar (versão leve ou alta)
    const pronta = new Promise((a, b) => { ok = a; falha = b; });
    const carregada = new Promise((a, b) => { chegou = a; quebrou = b; });
    carregada.catch(() => {});
    worker.onmessage = ({ data }) => {
      if (data.t === "pronta") ok();
      else if (data.t === "carregada") chegou();
      else if (data.t === "progresso") { baixado.v = Math.max(baixado.v, data.v); baixado.quadros = Math.max(baixado.quadros, data.quadros); aoProgresso(baixado.v); }
      else if (data.t === "leve-completa") baixado.leve = true;
      else if (data.t === "completa") baixado.completa = true;
      else if (data.t === "falhou") { console.error("carta:", data.erro); const e = new Error(data.erro); falha(e); quebrou(e); }
    };
    function liberarAlta() { worker.postMessage({ t: "alta" }); }
    function carregarCarta(progresso) {
      aoProgresso = progresso;
      if (!pedido) { pedido = carregada; pronta.then(() => worker.postMessage({ t: "baixar" })); }
      return pedido;
    }
    worker.postMessage({ t: "iniciar", canvas: fora, dir: new URL(dir, location.href).href, celular: formato === "m" }, [fora]);

    const caixa = { x: 0, y: 0, w: 0, h: 0 };
    let L = 0, A = 0, dpr = 1, saturacao = 1, ultimoQ = 0;
    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
      const k0 = Math.max(L / fonte.w, A / fonte.h);
      const k = formato === "m" ? Math.min(k0, L / (fonte.w * visivel)) : Math.min(k0, A / (fonte.h * visivel));
      caixa.w = fonte.w * k;
      caixa.h = fonte.h * k;
      caixa.x = (L - caixa.w) / 2;
      caixa.y = (A - caixa.h) / 2;
      dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1 / k));
      worker.postMessage({ t: "tamanho", w: Math.round(L * dpr), h: Math.round(A * dpr) });
    }
    const ajuste = { s: 1, dy: 0, cx: 0, cy: 0 };
    const enquadrar = (s, dy, cx, cy) => Object.assign(ajuste, { s, dy, cx, cy });

    /* largura da folha no quadro k (fração da tela), com valores entre um quadro e outro */
    const larguraDe = (k) => fonte.folhas[k][1][0] - fonte.folhas[k][0][0];
    function largura(q) {
      const i = Math.floor(q), j = Math.min(i + 1, fonte.marcas.fim);
      return larguraDe(i) + (larguraDe(j) - larguraDe(i)) * (q - i);
    }

    function pintar(q) {
      ultimoQ = q;
      const { s, dy, cx, cy } = ajuste;
      let x = cx + (caixa.x - cx) * s, y = cy + dy + (caixa.y - cy) * s, w = caixa.w * s, h = caixa.h * s;
      // no zoom, o último quadro e a folha crescem juntos em torno do centro, dentro da mesma moldura
      const z = q > aberta ? largura(q) / larguraDe(aberta) : 1;
      const zx = x - w * (z - 1) / 2, zy = y - h * (z - 1) / 2;
      worker.postMessage({
        t: "pintar", quadro: Math.round(Math.min(q, aberta)), recorte,
        alfa: limitar((q - (aberta - 10)) / 10),
        caixa: [zx * dpr, zy * dpr, w * z * dpr, h * z * dpr],
        moldura: [x * dpr, y * dpr, w * dpr, h * dpr],
        lados: [x > 0.5 ? 1 : 0, y > 0.5 ? 1 : 0, x + w < L - 0.5 ? 1 : 0, y + h < A - 0.5 ? 1 : 0],
        borda: Math.min(L, A) * 0.16 * dpr, cor: saturacao,
      });
    }

    const ponto = ([u0, v0]) => [caixa.x + u0 * caixa.w, caixa.y + v0 * caixa.h];
    return {
      video: true, ultima: aberta, pronta, carregarCarta, liberarAlta, baixado, medir, pintar, enquadrar, ponto, caixa, tamanho: () => [L, A],
      saturar: (v) => { saturacao = v; },
    };
  }

  return { formato, reduzir, limitar, trecho, roteiro, blob, Sequencia, Tela, TelaGL, TelaVideo, rolando, parada };
})();

;
/* Mergulho no papel, num shader: a tinta da carta escorre e desenha a capa do mapa. */
(function () {
  const { formato, blob, limitar } = Carta;

  const VERTICE = `#version 300 es
    void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }`;

  const FRAGMENTO = `#version 300 es
    precision highp float;
    uniform sampler2D papelFim, tintaFim, escrito, tela0, tela1, tela2, papel, tampo, rolo;
    uniform vec2 res, vista;      // pixels do canvas e do palco
    uniform vec4 quadro;          // onde o último quadro da carta é desenhado
    uniform vec4 mapa;            // x, margem do topo, largura e altura de cada tela do mapa
    uniform float t;              // mergulho 0..1
    uniform float camera, borda, alturaRolo, afasta, folga;
    out vec4 cor;

    const vec3 NANQUIM = vec3(0.16, 0.085, 0.035);

    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float ruido(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(sorte(i), sorte(i + vec2(1, 0)), f.x), mix(sorte(i + vec2(0, 1)), sorte(i + vec2(1, 1)), f.x), f.y);
    }
    float fbm(vec2 p) { return 0.55 * ruido(p) + 0.3 * ruido(p * 2.13) + 0.15 * ruido(p * 4.37); }
    float espelhar(float v) { return 1.0 - abs(mod(v, 2.0) - 1.0); }

    vec2 cobrir(sampler2D img, vec2 p) {
      vec2 tam = vec2(textureSize(img, 0));
      float k = max(vista.x / tam.x, vista.y / tam.y);
      return (p - (vista - tam * k) * 0.5) / (tam * k);
    }

    // r = traço, g = momento em que ele aparece
    vec2 desenho(float i, vec2 uv) {
      if (uv.x < 0.0 || uv.x > 1.0) return vec2(0.0, 1.0);
      if (i < 0.5) return texture(tela0, uv).rg;
      if (i < 1.5) return texture(tela1, uv).rg;
      return texture(tela2, uv).rg;
    }

    void main() {
      vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res * vista;
      vec2 centro = vista * 0.5;
      // ao desenrolar, a câmera recua e a mesa aparece dos lados
      vec2 mundo = (p - centro) / afasta + centro + vec2(0.0, camera);
      float menor = min(vista.x, vista.y);
      vec2 q = p / menor;

      // pergaminho
      vec2 base = cobrir(papel, vec2(mundo.x, espelhar(mundo.y / vista.y) * vista.y));
      vec3 c = texture(papel, base).rgb;

      if (t < 1.0) {
        // folha da carta, cada vez mais perto
        vec2 f = (p - centro) / (1.0 + 0.12 * t) + centro;
        vec3 folha = texture(papelFim, (f - quadro.xy) / quadro.zw).rgb;
        c = mix(folha, c, smoothstep(0.22, 0.72, t));
      }

      // coordenada no mapa
      float y = mundo.y - mapa.y;
      float i = clamp(floor(y / mapa.w), 0.0, 2.0);
      vec2 uv = vec2((mundo.x - mapa.x) / mapa.z, y / mapa.w - i);

      // até onde a tinta já chegou
      float frente;
      if (i < 0.5) frente = smoothstep(0.18, 1.0, t) * 1.12;
      else frente = (borda - mapa.y) / mapa.w - folga - i;

      float recente = 1.0 - smoothstep(0.0, 0.22, frente - desenho(i, uv).g);
      vec2 escorre = (vec2(fbm(q * 11.0), fbm(q * 11.0 + 7.3)) - 0.5) * 0.020 * recente * (1.0 - step(0.999, t) * step(0.5, i));
      vec2 d = (y >= 0.0 && y < mapa.w * 3.0) ? desenho(i, uv + escorre) : vec2(0.0, 1.0);
      float chegou = smoothstep(0.0, 0.035, frente - d.g);
      float traco = d.r * chegou;
      float molhado = chegou * (1.0 - smoothstep(0.0, 0.10, frente - d.g));
      c = mix(c, mix(NANQUIM, NANQUIM * 0.35, molhado), clamp(traco * (0.93 + molhado), 0.0, 1.0));

      if (t < 1.0) {
        // a escrita se solta, incha e escorre do centro para fora
        vec2 rumo = (p - centro) / menor;
        float r = length(rumo);
        vec2 onda = vec2(fbm(q * 5.0 + t), fbm(q * 5.0 + 19.1 - t)) - 0.5;
        vec2 f = (p - centro) / (1.0 + 0.12 * t) + centro;
        f -= (rumo * t * t * 0.34 + onda * t * 0.22) * menor;
        vec2 u = (f - quadro.xy) / quadro.zw;
        /* a tinta é a do próprio último quadro da carta (quadro escrito / mesmo quadro sem tinta):
           mesma cor e mesma espessura do começo ao fim; aqui ela só se distorce e some */
        float onde = smoothstep(0.0, 0.2, texture(tintaFim, u).r) * (1.0 - smoothstep(0.34, 0.68, t));
        vec3 razao = clamp(texture(escrito, u).rgb / max(texture(papelFim, u).rgb, vec3(0.04)), 0.0, 1.0);
        c *= mix(vec3(1.0), razao, onde);

        // veios de tinta correndo à frente do desenho
        float ang = atan(rumo.y, rumo.x);
        float veio = fbm(vec2(ang * 7.0 + fbm(q * 4.0) * 3.0, r * 3.0 - t * 4.0));
        float alcance = smoothstep(0.1, 0.95, t) * length(centro / menor) * 1.15;
        float faixa = smoothstep(0.34, 0.0, abs(r - alcance + 0.08));
        float fio = smoothstep(0.60, 0.74, veio) * faixa * smoothstep(0.08, 0.28, r) * smoothstep(0.1, 0.3, t) * (1.0 - smoothstep(0.75, 0.98, t));
        c = mix(c, NANQUIM, fio * 0.75);
      }

      // além das bordas: a mesa; sobre a borda de baixo, o rolo ainda fechado
      float alem = mundo.y - borda;
      float lado = abs(mundo.x - centro.x) - vista.x * 0.5 + (ruido(vec2(mundo.y / menor * 60.0, 1.0)) - 0.5) * 0.004 * menor;
      float fora = max(alem, lado);
      if (fora > 0.0) {
        vec2 m = cobrir(tampo, vec2(espelhar(mundo.x / vista.x) * vista.x, espelhar(mundo.y / vista.y) * vista.y));
        c = texture(tampo, m).rgb * mix(0.30, 0.92, smoothstep(0.0, alturaRolo * 0.9, fora));
      } else {
        c *= mix(0.55, 1.0, smoothstep(0.0, alturaRolo * 0.9, -alem));
        c *= mix(0.72, 1.0, smoothstep(0.0, alturaRolo * 0.45, -lado));
      }
      vec2 r = vec2((mundo.x - centro.x) / (vista.x * 1.07) + 0.5, (alem + alturaRolo * 0.62) / alturaRolo);
      if (r.x > 0.0 && r.x < 1.0 && r.y > 0.0 && r.y < 1.0) {
        vec4 s = texture(rolo, r);
        c = mix(c, s.rgb * vec3(0.84, 0.78, 0.70), s.a);
      }

      c *= 1.0 - 0.28 * smoothstep(0.55, 1.15, length((p - centro) / vista) * 1.55) * smoothstep(0.5, 1.0, t);
      c += (sorte(gl_FragCoord.xy) - 0.5) / 255.0;
      cor = vec4(c, 1.0);
    }`;

  window.Mapa = function (canvas, palco) {
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "high-performance" });
    if (!gl) return null;
    const dir = `assets/${formato}/`;
    const nomes = { papelFim: "fim-papel.webp", tintaFim: "fim-tinta.webp", escrito: "q/756.webp", tela0: "mapa-capa.webp", papel: "papel.webp", tampo: "tampo.webp" };
    const VAZIAS = ["tela1", "tela2", "rolo"];   // o shader ainda as declara
    const texturas = [];
    let programa, u = {}, pronto = false, L = 0, A = 0, proporcao = 16 / 9;

    function compilar(tipo, fonte) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }

    async function carregar() {
      programa = gl.createProgram();
      gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERTICE));
      gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAGMENTO));
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
      gl.useProgram(programa);
      const opcoes = { colorSpaceConversion: "none", premultiplyAlpha: "none" };
      const imagens = await Promise.all(Object.values(nomes).map((n) => blob(dir + n).then((b) => createImageBitmap(b, opcoes))));
      [...Object.keys(nomes), ...VAZIAS].forEach((nome, i) => {
        const img = imagens[i];
        texturas[i] = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, texturas[i]);
        if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(programa, nome), i);
        if (nome === "tela0") proporcao = img.width / img.height;
        if (img) img.close();
      });
      for (const n of ["res", "vista", "quadro", "mapa", "t", "camera", "borda", "alturaRolo", "afasta", "folga"]) {
        u[n] = gl.getUniformLocation(programa, n);
      }
      pronto = true;
    }

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, formato === "m" ? 2 : 1.5);
      canvas.width = Math.round(L * dpr);
      canvas.height = Math.round(A * dpr);
    }

    /* t: mergulho; s: quanto do rolo já se abriu; caixa: onde está o último quadro */
    function desenhar(t, s, caixa) {
      if (!pronto) return;
      gl.useProgram(programa);
      texturas.forEach((tx, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, tx);
      });

      // no celular a barra do navegador cobre o pé do palco
      const visivel = Math.min(A, innerHeight);
      const mh = Math.min(visivel, L / proporcao);
      const mw = mh * proporcao;
      const margem = (visivel - mh) / 2;
      const rolo = L * (formato === "m" ? 220 / 1170 : 300 / 2560);
      const fim = margem * 2 + mh * 3;
      const borda = A + rolo + (fim - A - rolo) * s;
      const frente = A + rolo + (visivel * 0.86 - A - rolo) * limitar(s / 0.08);
      const camera = Math.max(0, borda - frente);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform2f(u.vista, L, A);
      gl.uniform4f(u.quadro, caixa.x, caixa.y, caixa.w, caixa.h);
      gl.uniform4f(u.mapa, (L - mw) / 2, margem, mw, mh);
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.camera, camera);
      gl.uniform1f(u.borda, borda);
      gl.uniform1f(u.alturaRolo, rolo);
      gl.uniform1f(u.afasta, 1 - 0.08 * limitar(s / 0.1));
      // no fim do rolo a tinta alcança os últimos nomes
      gl.uniform1f(u.folga, 0.16 - 0.45 * limitar((s - 0.85) / 0.15));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    return { carregar, medir, desenhar, gl };
  };
})();

;
/* O mapa dobrado como folder, em 3D: capa, abas que se abrem a partir do centro,
   espessura, vinco, sombra e as pegadas que levam até a saída. */
(function () {
  const { formato, blob, limitar, trecho } = Carta;
  const suave = (v) => v * v * (3 - 2 * v);
  const mistura = (a, b, k) => a + (b - a) * k;

  const VERT = `#version 300 es
    uniform vec3 O, U, V;                 // canto e lados do retângulo
    uniform vec3 olho, cima, frente;
    uniform vec2 lente;                   // foco em unidades de tela
    uniform float prof;                   // desempate de profundidade
    out vec3 mundo;
    out vec2 local;
    void main() {
      local = vec2(gl_VertexID & 1, gl_VertexID >> 1);
      mundo = O + U * local.x + V * local.y;
      vec3 r = mundo - olho;
      float z = dot(r, frente);
      gl_Position = vec4(r.x * lente.x, dot(r, cima) * lente.y, z * ((40.0 + 0.1) / (40.0 - 0.1)) - 2.0 * 40.0 * 0.1 / (40.0 - 0.1) - prof * z, z);
    }`;

  const FRAG = `#version 300 es
    precision highp float;
    uniform sampler2D papel, tampo, dentro, capa;
    uniform int tipo;                     // 0 mesa, 1 aba, 2 borda, 3 pegada
    uniform vec3 U, V, olho, normal;
    uniform vec4 atlas, atlasFora;        // uv = xy + local * zw
    uniform vec4 plano, planoFora;        // posição na folha aberta (para o papel)
    uniform int fora;                     // face de fora: 0 lisa, 1 capa
    uniform vec4 dobras;                  // quais lados têm vinco: esq, dir, baixo, cima
    uniform vec3 sO[7], sU[7], sV[7];     // abas que fazem sombra
    uniform int eu;
    uniform vec2 res, vista, meio;        // meio: centro da capa na tela, ao fim do mergulho
    uniform float mh, revela, apaga, alfa, lateral;
    in vec3 mundo;
    in vec2 local;
    out vec4 cor;

    const vec3 NANQUIM = vec3(0.16, 0.085, 0.035);
    const vec3 LUZ = vec3(-0.36, 0.42, 0.83);

    float espelhar(float v) { return 1.0 - abs(mod(v, 2.0) - 1.0); }
    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

    vec3 pergaminho(vec2 flat_) {
      // mesma posição de tela que o papel tinha no fim do mergulho
      vec2 p = meio + vec2(flat_.x, -flat_.y) * mh;
      vec2 tam = vec2(textureSize(papel, 0));
      float k = max(vista.x / tam.x, vista.y / tam.y);
      vec2 uv = (p - (vista - tam * k) * 0.5) / (tam * k);
      return texture(papel, vec2(espelhar(uv.x), espelhar(uv.y))).rgb;
    }
    vec3 madeira(vec2 w) {
      vec2 uv = w * vec2(0.34, -0.34 * float(textureSize(tampo, 0).x) / float(textureSize(tampo, 0).y)) + 0.5;
      return texture(tampo, vec2(espelhar(uv.x), espelhar(uv.y))).rgb * 0.82;
    }

    float sombra(vec3 p) {
      float s = 0.0;
      vec3 l = normalize(LUZ);
      for (int i = 0; i < 7; i++) {
        if (i == eu) continue;
        vec3 n = cross(sU[i], sV[i]);
        float d = dot(l, n);
        if (abs(d) < 1e-5) continue;
        float t = dot(sO[i] - p, n) / d;
        if (t < 0.0015) continue;
        vec3 q = p + l * t - sO[i];
        float a = dot(q, sU[i]) / dot(sU[i], sU[i]), b = dot(q, sV[i]) / dot(sV[i], sV[i]);
        float borda = min(min(a, 1.0 - a) * length(sU[i]), min(b, 1.0 - b) * length(sV[i]));
        float macio = 0.008 + t * 0.16;
        s = max(s, smoothstep(-macio, macio, borda) * (1.0 - smoothstep(0.1, 1.6, t) * 0.6));
      }
      return s;
    }

    void main() {
      vec2 tela_ = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res * vista;
      vec3 c;
      if (tipo == 3) {
        // sola e calcanhar
        vec2 q = local * 2.0 - 1.0;
        float sola = 1.0 - smoothstep(0.85, 1.0, length((q - vec2(0.28, 0.0)) / vec2(0.62, 0.72)));
        float salto = 1.0 - smoothstep(0.85, 1.0, length((q - vec2(-0.62, 0.0)) / vec2(0.33, 0.52)));
        float a = max(sola, salto) * alfa;
        if (a < 0.02) discard;
        cor = vec4(vec3(0.27, 0.05, 0.05), a);
        return;
      }
      if (tipo == 0) {
        c = madeira(mundo.xy);
        c *= 1.0 - 0.55 * sombra(mundo);
        // no começo a mesa ainda é a própria folha do mergulho
        c = mix(pergaminho(vec2((tela_.x - meio.x) / mh, (meio.y - tela_.y) / mh)), c, revela);
      } else if (tipo == 2) {
        c = pergaminho(plano.xy + local * plano.zw) * mix(1.0, 0.62, revela);
      } else {
        vec3 ver = olho - mundo;
        vec3 n = normal;
        bool interna = dot(ver, n) > 0.0;
        if (!interna) n = -n;
        float tinta = 0.0;
        vec2 flat_;
        if (interna) {
          flat_ = plano.xy + local * plano.zw;
          tinta = texture(dentro, atlas.xy + local * atlas.zw).r;
        } else {
          flat_ = planoFora.xy + local * planoFora.zw;
          if (fora == 1) tinta = texture(capa, atlasFora.xy + local * atlasFora.zw).r;
          else {
            vec2 m = min(local, 1.0 - local) * vec2(length(U), length(V));
            float d = min(m.x, m.y);
            tinta = (smoothstep(0.004, 0.0, abs(d - 0.028)) + smoothstep(0.002, 0.0, abs(d - 0.040))) * 0.55;
          }
        }
        c = mix(pergaminho(flat_), NANQUIM, tinta * 0.93);
        // vincos: sombra no fundo da dobra e um fio de luz ao lado
        vec2 tam = vec2(length(U), length(V));
        vec4 d = vec4(local.x * tam.x, (1.0 - local.x) * tam.x, local.y * tam.y, (1.0 - local.y) * tam.y);
        for (int i = 0; i < 4; i++) {
          if (dobras[i] < 0.5) continue;
          c *= 1.0 - revela * 0.30 * (1.0 - smoothstep(0.0, 0.045, d[i]));
          c += revela * 0.07 * smoothstep(0.012, 0.0, abs(d[i] - 0.016));
        }
        float luz = 0.50 + 0.60 * max(0.0, dot(n, normalize(LUZ)));
        c *= mix(1.0, luz * (1.0 - 0.42 * sombra(mundo + n * 0.001)), revela);
        c += (sorte(gl_FragCoord.xy) - 0.5) / 255.0;
      }
      // mesmas bordas e vinheta do fim do mergulho
      c *= mix(mix(0.72, 1.0, smoothstep(0.0, lateral, min(tela_.x, vista.x - tela_.x))), 1.0, revela);
      c *= 1.0 - 0.28 * smoothstep(0.55, 1.15, length((tela_ - vista * 0.5) / vista) * 1.55);
      cor = vec4(c * apaga, 1.0);
    }`;

  // caminho das pegadas em "unidades de aba": -1..1 centro, ±2 primeira aba, ±3 segunda
  const TRILHA = [[0, 0.02], [-0.7, -0.12], [-1.5, -0.12], [-2.5, 0.02], [-2.6, -0.28], [-1.7, -0.33], [-0.7, -0.24],
    [0.5, -0.30], [1.45, -0.02], [2.4, 0.04], [2.55, -0.28], [1.6, -0.34], [0.85, -0.42], [0.35, -0.62], [0.06, -0.75], [0.0, -0.86]];

  window.Folder = function (gl, palco) {
    const dir = `assets/${formato}/`;
    let programa, tex = [], M, L = 0, A = 0, trilha = [], passos = [];
    const u = {};

    function compilar(tipo, fonte) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }

    function textura(img) {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const an = gl.getExtension("EXT_texture_filter_anisotropic");
      if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      img.close();
      return t;
    }

    async function carregar() {
      M = await fetch(dir + "folder.json").then((r) => r.json());
      const opcoes = { colorSpaceConversion: "none", premultiplyAlpha: "none" };
      const imgs = await Promise.all(["papel.webp", "tampo.webp", "mapa-dentro.webp", "mapa-capa.webp"]
        .map((n) => blob(dir + n).then((b) => createImageBitmap(b, opcoes))));
      tex = imgs.map(textura);
      programa = gl.createProgram();
      gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERT));
      gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
      for (const n of ["O", "U", "V", "olho", "cima", "frente", "lente", "prof", "tipo", "normal", "atlas", "atlasFora", "plano", "planoFora",
        "fora", "dobras", "sO", "sU", "sV", "eu", "res", "vista", "meio", "mh", "revela", "apaga", "alfa", "lateral", "papel", "tampo", "dentro", "capa"]) {
        u[n] = gl.getUniformLocation(programa, n);
      }
      preparar();
    }

    /* "unidades de aba" -> posição na folha aberta */
    function posicao([a, y]) {
      const c2 = M.c / 2, x = Math.abs(a) <= 1 ? a * c2 : Math.sign(a) * (c2 + (Math.abs(a) - 1) * M.f);
      return [x, y > -0.5 ? y : -0.5 + ((y + 0.5) / 0.47) * M.t];
    }
    function preparar() {
      const p = TRILHA.map(posicao);
      trilha = [];
      for (let i = 0; i < p.length - 1; i++) {
        const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
        for (let k = 0; k < 30; k++) {
          const t = k / 30, t2 = t * t, t3 = t2 * t;
          trilha.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)));
        }
      }
      trilha.push(p[p.length - 1]);
      // mesma distância entre os pontos: a câmera anda em velocidade constante
      const soma = [0];
      for (let i = 1; i < trilha.length; i++) soma.push(soma[i - 1] + Math.hypot(trilha[i][0] - trilha[i - 1][0], trilha[i][1] - trilha[i - 1][1]));
      const total = soma[soma.length - 1], N = 600, igual = [];
      for (let n = 0, i = 1; n <= N; n++) {
        const d = (total * n) / N;
        while (i < trilha.length - 1 && soma[i] < d) i++;
        const k = limitar((d - soma[i - 1]) / (soma[i] - soma[i - 1] || 1));
        igual.push([mistura(trilha[i - 1][0], trilha[i][0], k), mistura(trilha[i - 1][1], trilha[i][1], k)]);
      }
      trilha = igual;
      const intervalo = formato === "m" ? 0.04 : 0.052;
      passos = [];
      let andado = 0, lado = 1;
      for (let i = 1; i < trilha.length; i++) {
        andado += Math.hypot(trilha[i][0] - trilha[i - 1][0], trilha[i][1] - trilha[i - 1][1]);
        if (andado >= intervalo) {
          andado = 0;
          lado = -lado;
          const ang = Math.atan2(trilha[i][1] - trilha[i - 1][1], trilha[i][0] - trilha[i - 1][0]);
          const d = intervalo * 0.3 * lado;
          // nunca além da beirada do mapa, nem a ponta do pé
          const bx = M.c / 2 + 2 * M.f - intervalo, by = 0.5 + M.t - intervalo;
          passos.push({ x: limitar(trilha[i][0] - Math.sin(ang) * d, -bx, bx), y: limitar(trilha[i][1] + Math.cos(ang) * d, -by, by), ang, i: i / (trilha.length - 1) });
        }
      }
    }

    /* ponto do caminho em um índice quebrado: sem arredondar, a câmera não anda aos saltos */
    function naTrilha(k) {
      k = limitar(k, 0, trilha.length - 1);
      const i = Math.min(Math.floor(k), trilha.length - 2), f = k - i;
      return [mistura(trilha[i][0], trilha[i + 1][0], f), mistura(trilha[i][1], trilha[i + 1][1], f)];
    }

    /* ---------- as abas para um grau de abertura a (0..1) ---------- */
    function abas(a) {
      const c = M.c, c2 = c / 2, f = M.f, t = M.t, th = 0.004;
      const meiaL = c2 + 2 * f, meiaA = 0.5 + t;
      const PI = Math.PI;
      const fase = (x, y) => suave(trecho(a, x, y));
      // retângulo na folha aberta -> coordenadas da textura (v = 0 em cima)
      const noAtlas = (x0, y0, dx, dy) => [(x0 + meiaL) / (2 * meiaL), (meiaA - y0) / (2 * meiaA), dx / (2 * meiaL), -dy / (2 * meiaA)];
      const naCapa = (x0, y0, dx, dy) => [(x0 + c2) / c, 0.5 - y0, dx / c, -dy];

      const lista = [{
        O: [-c2, -0.5, 0], U: [c, 0, 0], V: [0, 1, 0], N: [0, 0, 1],
        atlas: noAtlas(-c2, -0.5, c, 1), plano: [-c2, -0.5, c, 1], planoFora: [-c2, -0.5, c, 1], fora: 0, dobras: [1, 1, 1, 1],
      }];

      // laterais: s = -1 esquerda, +1 direita
      for (const [s, ini1, ini2] of [[-1, 0.0, 0.58], [1, 0.07, 0.68]]) {
        const fi = PI * fase(ini1, ini1 + 0.27);
        const k = fase(ini2, ini2 + 0.25);
        const dir1 = [-s * Math.cos(fi), 0, Math.sin(fi)];
        const z1 = (3 * th * (1 + Math.cos(fi))) / 2;
        const O1 = [s * c2, -0.5, z1];
        const interna1 = [-s * Math.sin(fi), 0, -Math.cos(fi)];
        lista.push({
          O: O1, U: dir1.map((v) => v * f), V: [0, 1, 0], N: interna1,
          atlas: noAtlas(s * c2, -0.5, s * f, 1), plano: [s * c2, -0.5, s * f, 1],
          atlasFora: naCapa(s * c2, -0.5, -s * f, 1), planoFora: [s * c2, -0.5, -s * f, 1], fora: 1,
          dobras: [1, 1, 0, 0],
        });
        const psi = fi - PI * (1 - k);
        const dir2 = [-s * Math.cos(psi), 0, Math.sin(psi)];
        const O2 = [0, 1, 2].map((j) => O1[j] + dir1[j] * f + interna1[j] * th * (1 - k));
        lista.push({
          O: O2, U: dir2.map((v) => v * f), V: [0, 1, 0], N: [-s * Math.sin(psi), 0, -Math.cos(psi)],
          atlas: noAtlas(s * (c2 + f), -0.5, s * f, 1), plano: [s * (c2 + f), -0.5, s * f, 1],
          planoFora: [s * (c2 + f), -0.5, -s * f, 1], fora: 0, dobras: [1, 0, 0, 0],
        });
      }

      // de cima e de baixo
      for (const [s, ini] of [[1, 0.27], [-1, 0.39]]) {
        const x = PI * fase(ini, ini + 0.21);
        const z = (th * (1 + Math.cos(x))) / 2;
        lista.push({
          O: [-c2, s * 0.5, z], U: [c, 0, 0], V: [0, -s * Math.cos(x) * t, Math.sin(x) * t],
          N: [0, -s * Math.sin(x), -Math.cos(x)],
          atlas: noAtlas(-c2, s * 0.5, c, s * t), plano: [-c2, s * 0.5, c, s * t],
          planoFora: [-c2, s * 0.5, c, -s * t], fora: 0, dobras: [0, 0, 1, 0],
        });
      }
      return lista;
    }

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
    }

    /* ---------- câmera ---------- */
    function cameraEm(s) {
      const visivel = Math.min(A, innerHeight);
      const F = A * 2.4;
      const mh = Math.min(visivel, L / M.c);
      const largura = M.c + 4 * M.f, altura = 1 + 2 * M.t;
      const dist = (mundoPorPixel) => F * mundoPorPixel;
      const fim = trilha[trilha.length - 1];

      const fechada = dist(1 / mh) + 0.012;
      const recuada = dist(1 / (mh * 0.78));
      const aberta = dist(Math.max(largura / (L * 0.95), altura / (visivel * 0.9)));
      const perto = dist(formato === "m" ? 0.86 / L : Math.max(1.9 / L, 1.05 / visivel));
      const a = trecho(s, 0.07, 0.56);

      let tx = 0, ty = 0, D = fechada, incl = 0;
      if (s < 0.07) {
        D = mistura(fechada, recuada, suave(trecho(s, 0, 0.07)));
      } else if (s < 0.62) {
        D = Math.exp(mistura(Math.log(recuada), Math.log(aberta), suave(trecho(a, 0, 0.92))));
        incl = 0.42 * Math.sin(Math.PI * trecho(s, 0.07, 0.62));
      } else {
        // desce até as pegadas e as acompanha
        const chega = suave(trecho(s, 0.62, 0.70));
        const k = trecho(s, 0.66, 0.97) * (trilha.length - 1);
        let px = 0, py = 0, n = 0;
        for (let j = -60; j <= 60; j += 4) {
          const p = naTrilha(k + j);
          px += p[0]; py += p[1]; n++;
        }
        px /= n; py /= n;
        const sai = suave(trecho(s, 0.95, 1));
        tx = mistura(0, mistura(px, fim[0], sai), chega);
        ty = mistura(0, mistura(py, fim[1] + 0.1, sai), chega);
        D = Math.exp(mistura(Math.log(aberta), Math.log(perto), chega));
        incl = 0.34 * chega;
      }
      return { ...montarCamera(tx, ty, D, incl), a, alvo: { tx, ty, D, incl } };
    }

    /* câmera olhando o ponto (tx, ty) da mesa; D é a distância e incl a inclinação */
    function montarCamera(tx, ty, D, incl) {
      const visivel = Math.min(A, innerHeight), F = A * 2.4;
      ty -= ((A - visivel) / 2) * (D / F);
      return {
        olho: [tx, ty - D * Math.sin(incl), D * Math.cos(incl)],
        cima: [0, Math.cos(incl), Math.sin(incl)], frente: [0, Math.sin(incl), -Math.cos(incl)],
        lente: [(2 * F) / L, (2 * F) / A], mh: Math.min(visivel, L / M.c), meio: [L / 2, visivel / 2], a: 1,
      };
    }

    /* s: 0 capa fechada, 1 saída do mapa; outra: câmera que já saiu do mapa */
    function desenhar(s, outra) {
      if (!programa) return;
      const cam = outra || cameraEm(s);
      const apaga = 1;
      const lista = abas(cam.a);
      gl.useProgram(programa);
      ["papel", "tampo", "dentro", "capa"].forEach((n, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, tex[i]);
        gl.uniform1i(u[n], i);
      });
      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.BLEND);
      gl.uniform3fv(u.olho, cam.olho);
      gl.uniform3fv(u.cima, cam.cima);
      gl.uniform3fv(u.frente, cam.frente);
      gl.uniform2fv(u.lente, cam.lente);
      gl.uniform2f(u.res, gl.canvas.width, gl.canvas.height);
      gl.uniform2f(u.vista, L, A);
      gl.uniform2fv(u.meio, cam.meio);
      gl.uniform1f(u.mh, cam.mh);
      gl.uniform1f(u.lateral, L * (formato === "m" ? 220 / 1170 : 300 / 2560) * 0.45);
      gl.uniform1f(u.revela, suave(trecho(s, 0.004, 0.07)));
      gl.uniform1f(u.apaga, apaga);
      gl.uniform3fv(u.sO, lista.flatMap((q) => q.O));
      gl.uniform3fv(u.sU, lista.flatMap((q) => q.U));
      gl.uniform3fv(u.sV, lista.flatMap((q) => q.V));

      const ret = (O, U, V) => {
        gl.uniform3fv(u.O, O);
        gl.uniform3fv(u.U, U);
        gl.uniform3fv(u.V, V);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };

      // mesa
      gl.uniform1i(u.tipo, 0);
      gl.uniform1i(u.eu, -1);
      gl.uniform1f(u.prof, 0);
      ret([-12, -9, -0.006], [24, 0, 0], [0, 18, 0]);

      const esp = 0.0016;
      lista.forEach((q, i) => {
        gl.uniform1i(u.eu, i);
        gl.uniform3fv(u.normal, q.N);
        gl.uniform4fv(u.atlas, q.atlas);
        gl.uniform4fv(u.atlasFora, q.atlasFora || q.atlas);
        gl.uniform4fv(u.plano, q.plano);
        gl.uniform4fv(u.planoFora, q.planoFora);
        gl.uniform1i(u.fora, q.fora);
        gl.uniform4fv(u.dobras, q.dobras);
        const soma = (v, k) => v.map((x, j) => x + q.N[j] * k);
        const O = soma(q.O, esp / 2);
        // espessura: as quatro bordas e depois a face voltada para a câmera
        gl.uniform1i(u.tipo, 2);
        const t = q.N.map((v) => -v * esp);
        ret(O, q.U, t);
        ret(O.map((v, j) => v + q.V[j]), q.U, t);
        ret(O, q.V, t);
        ret(O.map((v, j) => v + q.U[j]), q.V, t);
        gl.uniform1i(u.tipo, 1);
        const visivel = q.N.reduce((acc, v, j) => acc + v * (cam.olho[j] - q.O[j]), 0) > 0;
        ret(soma(q.O, visivel ? esp / 2 : -esp / 2), q.U, q.V);
      });

      // pegadas
      const anda = trecho(s, 0.64, 0.97);
      if (anda > 0) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.uniform1i(u.tipo, 3);
        gl.uniform1f(u.prof, 0.0004);
        const tam = formato === "m" ? 0.036 : 0.046;
        for (const p of passos) {
          const idade = anda - p.i;
          if (idade < 0) break;
          // cada pegada pousa aos poucos, um pouco maior, e assenta
          const pousa = suave(limitar(idade * 38));
          gl.uniform1f(u.alfa, pousa * Math.max(0.55, 1 - idade * 2.2) * apaga);
          const t1 = tam * (1.35 - 0.35 * pousa);
          const cx = Math.cos(p.ang) * t1, cy = Math.sin(p.ang) * t1;
          ret([p.x - cx / 2 + cy * 0.31, p.y - cy / 2 - cx * 0.31, 0.012], [cx, cy, 0], [-cy * 0.62, cx * 0.62, 0]);
        }
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
      gl.disable(gl.DEPTH_TEST);
    }

    return { carregar, medir, desenhar, montarCamera, passos: () => passos, folha: () => M, final: () => cameraEm(1).alvo, pronto: () => !!programa };
  };
})();

;
/* O jornal aberto sobre a mesma mesa do mapa: a câmera desce até ele,
   o scroll passeia pelos blocos e a folha da capa vira para a esquerda.
   Unidades: as mesmas do mapa. */
(function () {
  const { formato, blob, limitar } = Carta;
  const suave = (v) => v * v * (3 - 2 * v);
  const mistura = (a, b, k) => a + (b - a) * k;
  const COLUNAS = 40;

  // no celular a página é estreita e comprida: uma coluna, na largura da tela
  const PW = formato === "m" ? 650 : 1300, PH = formato === "m" ? 2600 : 1950;
  const LARG = 1.3, ALT = LARG * PH / PW;        // uma página
  const K = LARG / PW;                            // unidades por pixel da página
  const TOPO = formato === "m" ? -1.85 : -1.55;   // abaixo do mapa
  const LOMBADA = -LARG / 2;                      // a capa fica centrada no x = 0
  const Z_CAPA = 0.024;

  const VERT = `#version 300 es
    uniform vec3 olho, cima, frente;
    uniform vec2 lente, tam;
    uniform vec3 canto;                   // canto de cima, junto à lombada
    uniform float theta, curva, giro;
    out vec2 uv;
    out vec3 mundo, normal;
    void main() {
      uv = vec2(float(gl_VertexID / 2) / ${COLUNAS}.0, float(gl_VertexID & 1));
      float a = theta - curva * uv.x;
      float x, z;
      if (abs(curva) < 0.001) { x = uv.x * cos(theta); z = uv.x * sin(theta); }
      else { x = (sin(theta) - sin(a)) / curva; z = (cos(a) - cos(theta)) / curva; }
      vec2 p = vec2(x * tam.x, -uv.y * tam.y);
      mat2 g = mat2(cos(giro), sin(giro), -sin(giro), cos(giro));
      mundo = canto + vec3(g * p, z * tam.x);
      normal = vec3(-sin(a), 0.0, cos(a));
      vec3 r = mundo - olho;
      float w = dot(r, frente);
      gl_Position = vec4(r.x * lente.x, dot(r, cima) * lente.y, w * ((40.0 + 0.1) / (40.0 - 0.1)) - 2.0 * 40.0 * 0.1 / (40.0 - 0.1), w);
    }`;

  const FRAG = `#version 300 es
    precision highp float;
    uniform sampler2D pagina, costas, foto;
    uniform int tipo;                     // 0 folha, 1 sombra
    uniform vec3 olho;
    uniform vec2 res, tam;
    uniform vec4 janela;                  // onde a foto entra na página (x, y, w, h)
    uniform float comFoto, propFoto, zoom, brilho, escuro, alfa;
    const float K = ${(LARG / PW).toFixed(8)};
    in vec2 uv;
    in vec3 mundo, normal;
    out vec4 cor;

    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

    // p em pixels da página: ponto de retícula a 45 graus, misturado ao tom para os rostos não sumirem
    vec3 impressa(float v, vec2 p, float semente) {
      float cinza = clamp((v - 0.5) * 1.18 + 0.54, 0.0, 1.0);
      vec2 g = fract(vec2(p.x + p.y, p.x - p.y) * 0.7071 / 5.0) - 0.5;
      float raio = sqrt((1.0 - cinza) / 3.14159);
      float ponto = 1.0 - smoothstep(raio - 0.14, raio + 0.14, length(g));
      cinza = mix(cinza, 1.0 - ponto, 0.5) + (sorte(floor(p / 1.5) + semente) - 0.5) * 0.08;
      return mix(vec3(0.180, 0.118, 0.071), vec3(0.839, 0.749, 0.580), clamp(cinza, 0.0, 1.0));
    }

    void main() {
      vec2 q = gl_FragCoord.xy / res - 0.5;
      float vinheta = 1.0 - 0.28 * smoothstep(0.55, 1.15, length(q) * 1.55);
      if (tipo == 2) {
        float prop = tam.x / tam.y;
        vec2 e = propFoto > prop ? vec2(prop / propFoto, 1.0) : vec2(1.0, propFoto / prop);
        vec3 v = texture(foto, (uv - 0.5) * e + 0.5).rgb;
        cor = vec4(impressa(dot(v, vec3(0.30, 0.59, 0.11)), uv * tam / K, brilho) * vec3(0.97, 0.93, 0.87) * 1.02 * vinheta, 1.0);
        return;
      }
      if (tipo == 1) {
        vec2 m = min(uv, 1.0 - uv) * tam;
        cor = vec4(0.03, 0.015, 0.005, alfa * smoothstep(0.0, 0.07, m.x) * smoothstep(0.0, 0.07, m.y));
        return;
      }
      vec3 n = normal;
      bool daFrente = dot(olho - mundo, n) > 0.0;
      vec2 t = daFrente ? uv : vec2(1.0 - uv.x, uv.y);
      vec4 c = daFrente ? texture(pagina, t) : texture(costas, t);
      if (c.a < 0.5) discard;
      if (!daFrente) n = -n;
      if (daFrente && comFoto > 0.5) {
        vec2 f = (t - janela.xy) / janela.zw;
        if (f.x > 0.0 && f.x < 1.0 && f.y > 0.0 && f.y < 1.0) {
          // enquadra como "cover" e dá o tom de foto velha
          float propJanela = janela.z * tam.x / (janela.w * tam.y);
          vec2 e = propFoto > propJanela ? vec2(propJanela / propFoto, 1.0) : vec2(1.0, propFoto / propJanela);
          vec3 v = texture(foto, (f - 0.5) * e / zoom + 0.5).rgb;
          c.rgb = impressa(dot(v, vec3(0.30, 0.59, 0.11)) + brilho, t * tam / K, brilho);
        }
      }
      // sombra do vinco, junto à lombada
      float vinco = 1.0 - 0.30 * (1.0 - smoothstep(0.0, 0.09, uv.x));
      float luz = 0.50 + 0.54 * max(0.0, dot(n, normalize(vec3(-0.36, 0.42, 0.83))));
      cor = vec4(c.rgb * vec3(0.97, 0.93, 0.87) * luz * vinco * escuro * vinheta, 1.0);
    }`;

  /* A câmera chega uma vez à página e dali em diante só se desloca, sempre
     na mesma aproximação: desce a capa, passa ao topo da esquerda, desce,
     sobe ao topo da direita e desce. */
  const alto = (x) => ({ x, ler: 0 });          // topo da folha na largura da tela
  const pe = (x) => ({ x, ler: 1 });            // fim da folha
  const PASSO = formato === "m"
    ? { chega: 0.65, para: 0.05, anda: 0.3, vira: 0.55, desce: 0.8 }
    : { chega: 0.65, para: 0.05, anda: 0.3, vira: 0.55, desce: 0.52 };

  // linha do tempo, em alturas de tela de scroll
  const trechos = [];
  let fim = PASSO.chega;
  const junta = (tipo, dur, de, para, pagina) => { trechos.push({ tipo, ini: fim, fim: fim + dur, de, para, pagina }); fim += dur; };
  junta("para", PASSO.para, alto(0), alto(0), 1);
  junta("desce", PASSO.desce, alto(0), pe(0), 1);
  const viraIni = fim;
  junta("vira", PASSO.vira, pe(0), alto(-PW), 2);
  const viraFim = fim;
  junta("para", PASSO.para, alto(-PW), alto(-PW), 2);
  junta("desce", PASSO.desce, alto(-PW), pe(-PW), 2);
  junta("anda", PASSO.anda, pe(-PW), alto(0), 3);
  junta("desce", PASSO.desce, alto(0), pe(0), 3);
  junta("para", PASSO.para, pe(0), pe(0), 3);
  // por fim a câmera passa da folha e segue para a madeira
  const SAI = 1.0;
  junta("sai", SAI, pe(0), { x: 0, ler: 2.15 }, 3);

  // o que já existe na pasta de mídias: { nome: "arquivo.ext" }
  const EXTENSOES = ["mp4", "webm", "jpg", "jpeg", "png", "webp"];
  async function procurarMidias(ids) {
    const dir = "midias-jornal/", achadas = {};
    const lista = await fetch(dir + "lista.json", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    if (lista) {
      for (const id of ids) {
        const nome = EXTENSOES.map((e) => id + "." + e).find((n) => lista.includes(n));
        if (nome) achadas[id] = dir + nome;
      }
      return achadas;
    }
    await Promise.all(ids.map(async (id) => {
      for (const e of EXTENSOES) {
        if (await fetch(dir + id + "." + e, { method: "HEAD" }).then((r) => r.ok).catch(() => false)) { achadas[id] = dir + id + "." + e; return; }
      }
    }));
    return achadas;
  }
  const ehVideo = (url) => /\.(mp4|webm)$/.test(url);
  function abrirVideo(url) {
    const v = document.createElement("video");
    v.muted = v.loop = v.playsInline = true;
    v.preload = "auto";
    return new Promise((ok) => { v.onloadeddata = () => ok(v); v.onerror = () => ok(null); v.src = url; v.load(); });
  }
  // foto como impressão em preto e branco no papel
  function imprimir(fonte, fw, fh, w, h, largPagina) {
    const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
    const g = c.getContext("2d", { willReadFrequently: true });
    const k = Math.max(w / fw, h / fh);
    g.imageSmoothingQuality = "high";
    g.drawImage(fonte, (w - fw * k) / 2, (h - fh * k) / 2, fw * k, fh * k);
    const img = g.getImageData(0, 0, w, h), d = img.data;
    const celula = (5 * w) / largPagina;
    const q = Math.SQRT1_2;
    for (let i = 0; i < d.length; i += 4) {
      const x = (i / 4) % w, y = Math.floor(i / 4 / w);
      let v = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
      v = Math.min(1, Math.max(0, (v - 0.5) * 1.18 + 0.54));
      const a = (((x + y) * q) / celula) % 1, b = (((((x - y) * q) / celula) % 1) + 1) % 1;
      const raio = Math.sqrt((1 - v) / Math.PI), longe = Math.hypot(a - 0.5, b - 0.5);
      const k = Math.min(1, Math.max(0, (longe - raio + 0.14) / 0.28));
      const cinza = Math.min(1, Math.max(0, (v + k * k * (3 - 2 * k)) / 2 + (Math.random() - 0.5) * 0.08));
      d[i] = 46 + cinza * 168; d[i + 1] = 30 + cinza * 161; d[i + 2] = 18 + cinza * 130; d[i + 3] = 255;
    }
    return img;
  }

  // cartazes bruxos para os quadrados sem foto (o nome e o ator já estão impressos ao lado)
  const CARTAZES = [["Bruxo", "desaparecido"], ["Procura-se"], ["Foto confiscada", "pelo Ministério"], ["Trouxa", "desaparecido"]];
  function cartaz(w, h, n) {
    const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
    const g = c.getContext("2d");
    const tinta = "#3a2616", linhas = CARTAZES[n % CARTAZES.length], m = Math.min(w, h);
    g.fillStyle = "#c4ab7d";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < (w * h) / 55; i++) {          // grão do papel barato
      g.fillStyle = Math.random() < 0.5 ? "rgba(70,45,20,.13)" : "rgba(255,240,205,.14)";
      g.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
    }
    g.strokeStyle = tinta;
    g.lineWidth = Math.max(2, m * 0.02);
    g.strokeRect(m * 0.035, m * 0.035, w - m * 0.07, h - m * 0.07);
    g.lineWidth = Math.max(1, m * 0.006);
    g.strokeRect(m * 0.07, m * 0.07, w - m * 0.14, h - m * 0.14);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = tinta;
    // o título ocupa a largura toda
    let corpo = Math.min(h * 0.13, w * 0.2);
    g.font = `${corpo}px "Fell SC", serif`;
    const maior = Math.max(...linhas.map((l) => g.measureText(l).width));
    if (maior > w * 0.8) corpo *= (w * 0.8) / maior;
    g.font = `${corpo}px "Fell SC", serif`;
    linhas.forEach((l, i) => g.fillText(l, w / 2, h * 0.16 + i * corpo * 1.05));
    // o vulto de quem sumiu
    const topoV = h * 0.16 + linhas.length * corpo * 1.05, fundo = h * 0.86, alto = fundo - topoV, r = Math.min(alto * 0.22, w * 0.17), cy = topoV + alto * 0.3;
    g.fillStyle = "rgba(58,38,22,.82)";
    g.beginPath();
    g.moveTo(w / 2 - r * 2.3, fundo);
    g.quadraticCurveTo(w / 2 - r * 2, cy + r * 1.3, w / 2 - r * 0.55, cy + r * 0.85);
    g.arc(w / 2, cy, r, Math.PI * 0.68, Math.PI * 2.32);
    g.quadraticCurveTo(w / 2 + r * 2, cy + r * 1.3, w / 2 + r * 2.3, fundo);
    g.fill();
    g.fillStyle = "#c4ab7d";
    g.font = `${r * 1.35}px "Fell SC", serif`;
    g.fillText("?", w / 2, cy + r * 0.05);
    g.fillStyle = tinta;
    g.font = `${Math.max(9, Math.min(h * 0.055, w * 0.075))}px "Fell SC", serif`;
    g.fillText("Avise o Ministério", w / 2, h * 0.915);
    return c;
  }

  window.Jornal = function (gl, palco, folder) {
    const dir = `assets/${formato}/`;
    let programa, meta, tex = {}, L = 0, A = 0, video = null, imagem = null, propFoto = 16 / 9;
    const u = {};

    function compilar(tipo, fonte) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }

    function textura(img, mip) {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const an = mip && gl.getExtension("EXT_texture_filter_anisotropic");
      if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      return t;
    }

    let midias = {};
    const animadas = [];                  // quadrados com vídeo

    /* a foto da primeira página: a mídia "capa-manchete", se houver; senão, uma imagem do próprio site */
    async function carregarFoto() {
      const url = midias["capa-manchete"];
      if (url && ehVideo(url)) {
        const v = await abrirVideo(url);
        if (v) {
          video = v;
          propFoto = v.videoWidth / v.videoHeight;
          tex.foto = textura(null, false);
          return;
        }
      }
      imagem = await blob(url && !ehVideo(url) ? url : dir + "foto.webp").then((b) => createImageBitmap(b));
      propFoto = imagem.width / imagem.height;
      tex.foto = textura(imagem, true);
    }

    /* troca cada quadrado vazio pela foto ou pelo vídeo que estiver na pasta */
    async function colar(tamanhos) {
      const mudou = new Set(), semFoto = [];
      await document.fonts.load('20px "Fell SC"').catch(() => {});
      const por = (slot, fonte) => {
        const [W, H] = tamanhos[slot.pagina], [x, y] = slot.r;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex[slot.pagina]);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, Math.round(x * W), Math.round(y * H), gl.RGBA, gl.UNSIGNED_BYTE, fonte);
        mudou.add(slot.pagina);
      };
      // as fotos vêm todas ao mesmo tempo (uma de cada vez, a rede ficava ociosa entre elas)
      const antes = new Map();
      for (const slot of meta.slots) {
        const u = midias[slot.id];
        if (u && !ehVideo(u) && !antes.has(u)) { const pr = blob(u); pr.catch(() => {}); antes.set(u, pr); }
      }
      for (const slot of meta.slots) {
        const url = midias[slot.id];
        const [W, H] = tamanhos[slot.pagina], w = Math.floor(slot.r[2] * W), h = Math.floor(slot.r[3] * H);
        if (!url) {
          if (!semFoto.includes(slot.id)) semFoto.push(slot.id);
          por(slot, cartaz(w, h, semFoto.indexOf(slot.id)));
          continue;
        }
        try {
          let fonte, fw, fh;
          if (ehVideo(url)) {
            fonte = await abrirVideo(url);
            if (!fonte) continue;
            fw = fonte.videoWidth; fh = fonte.videoHeight;
            animadas.push({ ...slot, video: fonte, prop: fw / fh, tex: textura(null, false), vez: -1 });
          } else {
            fonte = await antes.get(url).then((b) => createImageBitmap(b));
            fw = fonte.width; fh = fonte.height;
          }
          por(slot, imprimir(fonte, fw, fh, w, h, w * PW / W));
        } catch (e) { console.warn("mídia do jornal:", slot.id, e); por(slot, cartaz(w, h, 1)); }
      }
      for (const nome of mudou) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex[nome]);
        gl.generateMipmap(gl.TEXTURE_2D);
      }
    }

    async function carregar() {
      meta = await fetch(dir + "gazeta.json").then((r) => r.json());
      midias = await procurarMidias(["capa-manchete", ...new Set(meta.slots.map((x) => x.id))]);
      const opcoes = { colorSpaceConversion: "none", premultiplyAlpha: "none" };
      const nomes = ["frente", "verso", "tres"], tamanhos = {};
      const imgs = await Promise.all(nomes.map((n) => blob(dir + n + ".webp").then((b) => createImageBitmap(b, opcoes))));
      imgs.forEach((img, i) => { tex[nomes[i]] = textura(img, true); tamanhos[nomes[i]] = [img.width, img.height]; img.close(); });
      await carregarFoto();
      await colar(tamanhos);
      programa = gl.createProgram();
      gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERT));
      gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
      for (const n of ["olho", "cima", "frente", "lente", "tam", "canto", "theta", "curva", "giro", "pagina", "costas", "foto",
        "tipo", "res", "janela", "comFoto", "propFoto", "zoom", "brilho", "escuro", "alfa"]) {
        u[n] = gl.getUniformLocation(programa, n);
      }
    }

    /* o quadrado está dentro do que a câmera mostra? */
    function aVista(slot, alvo) {
      const x = (slot.pagina === "verso" ? LOMBADA - LARG : LOMBADA) + (slot.r[0] + slot.r[2] / 2) * LARG;
      const y = TOPO - (slot.r[1] + slot.r[3] / 2) * ALT;
      const meiaAltura = alvo.D / 4.8, meiaLargura = meiaAltura * L / A;
      return Math.abs(x - alvo.tx) < meiaLargura + 0.15 && Math.abs(y - alvo.ty) < meiaAltura + 0.15;
    }

    /* os vídeos entram por cima da folha parada, só os que aparecem */
    function animar(e, tempo) {
      for (const m of animadas) {
        const deitada = m.pagina === "tres" ? e.theta > 0.01 : e.theta > Math.PI - 0.02;
        const ativo = deitada && aVista(m, e.alvo);
        if (!ativo) { if (!m.video.paused) m.video.pause(); continue; }
        if (m.video.paused) m.video.play().catch(() => {});
        if (m.video.readyState < 2) continue;
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, m.tex);
        const vez = Math.floor(tempo * 15);
        if (vez !== m.vez) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m.video); m.vez = vez; }
        const base = m.pagina === "verso" ? LOMBADA - LARG : LOMBADA;
        gl.uniform1i(u.tipo, 2);
        gl.uniform3f(u.canto, base + m.r[0] * LARG, TOPO - m.r[1] * ALT, m.pagina === "verso" ? 0.0072 : 0.0200);
        gl.uniform2f(u.tam, m.r[2] * LARG, m.r[3] * ALT);
        gl.uniform1f(u.theta, 0);
        gl.uniform1f(u.curva, 0);
        gl.uniform1f(u.giro, 0);
        gl.uniform1f(u.propFoto, m.prop);
        gl.uniform1f(u.brilho, vez % 7);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (COLUNAS + 1) * 2);
      }
    }

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
    }

    /* a folha na largura da tela (celular) ou do grid do site (computador) */
    function enquadrar(r) {
      const visivel = Math.min(A, innerHeight), F = A * 2.4;
      const raiz = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const grid = formato === "m" ? L : Math.min(L - 2 * Math.min(64, Math.max(20, L * 0.05)), 86 * raiz);
      const porPixel = LARG / grid, topo = formato === "m" ? 64 : 92, base = formato === "m" ? 20 : 60;
      const janela = (visivel - topo - base) * porPixel;
      const meio = TOPO - mistura(janela / 2, ALT - janela / 2, r.ler);
      let ty = meio + ((topo - base) / 2) * porPixel;
      // a mesa termina em -9: em telas estreitas a câmera para antes de passar da borda
      if (r.ler > 1) ty = Math.max(ty, -8.95 + (visivel / 2) * porPixel);
      return { tx: LOMBADA + (r.x + PW / 2) * K, ty, D: F * porPixel, incl: 0 };
    }
    const entre = (a, b, k) => ({
      tx: mistura(a.tx, b.tx, k),
      ty: mistura(a.ty, b.ty, k),
      D: Math.exp(mistura(Math.log(a.D), Math.log(b.D), k)),
      incl: mistura(a.incl, b.incl, k),
    });

    /* câmera para j (alturas de tela desde o fim das pegadas) e ângulo da capa */
    function estado(j) {
      let q;
      if (j < PASSO.chega) {
        // um movimento só, do fim do mapa até a capa
        const k = limitar(j / PASSO.chega);
        const e = k * k * k * (k * (6 * k - 15) + 10);
        q = entre(folder.final(), enquadrar(alto(0)), e);
      } else {
        const t = trechos.find((x) => j < x.fim) || trechos[trechos.length - 1];
        const linear = limitar((j - t.ini) / (t.fim - t.ini));
        // descendo a folha, o ritmo é o do dedo, com só um amaciado nas pontas
        const k = t.tipo === "desce" ? mistura(linear, suave(linear), 0.35) : suave(linear);
        q = entre(enquadrar(t.de), enquadrar(t.para), k);
      }
      const theta = Math.PI * suave(limitar((j - viraIni) / (viraFim - viraIni)));
      const agora = trechos.find((x) => j < x.fim) || trechos[trechos.length - 1];
      const pagina = j < PASSO.chega * 0.9 ? 0 : agora.tipo === "vira" ? (theta < Math.PI / 2 ? 1 : 2) : agora.pagina;
      return { cam: folder.montarCamera(q.tx, q.ty, q.D, q.incl), theta, alvo: q, pagina };
    }

    function folha(cam, x, y, z, pagina, costas, opcoes = {}) {
      const { theta = 0, curva = 0, giro = 0, escuro = 1, comFoto = 0 } = opcoes;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex[pagina]);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tex[costas]);
      gl.uniform1i(u.tipo, 0);
      gl.uniform3f(u.canto, x, y, z);
      gl.uniform2f(u.tam, LARG, ALT);
      gl.uniform1f(u.theta, theta);
      gl.uniform1f(u.curva, curva);
      gl.uniform1f(u.giro, giro);
      gl.uniform1f(u.escuro, escuro);
      gl.uniform1f(u.comFoto, comFoto);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (COLUNAS + 1) * 2);
    }
    function sombra(x, y, w, h, z, alfa) {
      gl.uniform1i(u.tipo, 1);
      gl.uniform3f(u.canto, x, y, z);
      gl.uniform2f(u.tam, w, h);
      gl.uniform1f(u.theta, 0);
      gl.uniform1f(u.curva, 0);
      gl.uniform1f(u.giro, 0);
      gl.uniform1f(u.alfa, alfa);
      gl.depthMask(false);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (COLUNAS + 1) * 2);
      gl.depthMask(true);
    }

    /* desenha sobre a mesa já pintada pelo mapa (mesma câmera, mesma profundidade) */
    function desenhar(e, tempo) {
      if (!programa) return;
      const cam = e.cam;
      gl.useProgram(programa);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, tex.foto);
      if (video && video.readyState >= 2) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.uniform1i(u.pagina, 0);
      gl.uniform1i(u.costas, 1);
      gl.uniform1i(u.foto, 2);
      gl.uniform3fv(u.olho, cam.olho);
      gl.uniform3fv(u.cima, cam.cima);
      gl.uniform3fv(u.frente, cam.frente);
      gl.uniform2fv(u.lente, cam.lente);
      gl.uniform2f(u.res, gl.canvas.width, gl.canvas.height);
      const j = meta.foto;
      gl.uniform4f(u.janela, j[0], j[1], j[2], j[3]);
      gl.uniform1f(u.propFoto, propFoto);
      // cara de GIF: 12 passos por segundo, vaivém curto
      const passo = Math.floor(tempo * 12);
      const vaivem = Math.abs(((passo / 48) % 2) - 1);
      gl.uniform1f(u.zoom, video ? 1 : 1.04 + 0.09 * suave(vaivem));
      gl.uniform1f(u.brilho, video ? 0 : (Math.sin(passo * 2.7) + Math.sin(passo * 1.3)) * 0.016);

      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      const direita = LOMBADA;
      // sombra da pilha na mesa
      sombra(direita - 0.02, TOPO - 0.01, LARG + 0.09, ALT + 0.08, 0.001, 0.55);
      // folhas empilhadas: só as beiradas aparecem
      for (const [i, dx, dy, giro] of [[0, 0.036, -0.030, -0.008], [1, 0.027, -0.022, 0.006], [2, 0.019, -0.016, -0.004], [3, 0.011, -0.009, 0.003]]) {
        folha(cam, direita + dx, TOPO + dy, 0.003 + i * 0.004, "tres", "tres", { giro, escuro: 0.70 + i * 0.05 });
      }
      const t = e.theta;
      const sob = Math.sin(t);
      // página três, no alto da pilha
      folha(cam, direita, TOPO, 0.019, "tres", "tres", { escuro: t < Math.PI * 0.5 ? 1 - 0.4 * sob : 1 });
      if (sob > 0.001) {
        // sombra que a folha leva consigo
        const alcance = Math.cos(t);
        sombra(alcance >= 0 ? direita : direita + alcance * LARG, TOPO, Math.abs(alcance) * LARG + 0.08, ALT, 0.021, 0.42 * sob);
      }
      folha(cam, direita, TOPO, mistura(Z_CAPA, 0.006, suave(limitar((t - 2.2) / 0.94))), "frente", "verso",
        { theta: Math.min(t, Math.PI - 0.0005), curva: Math.min(t * 0.7, sob * 0.95), comFoto: 1 });

      gl.disable(gl.BLEND);
      if (animadas.length) animar(e, tempo);
      gl.disable(gl.DEPTH_TEST);
    }

    /* a foto está na tela? então a cena precisa continuar se mexendo */
    function vivo(e) {
      if (!meta) return false;
      const naTela = e.theta < Math.PI * 0.5 && e.alvo.ty < TOPO + 1.2 && e.alvo.ty > TOPO - ALT * 1.1;
      if (video) {
        if (naTela && video.paused) video.play().catch(() => {});
        else if (!naTela && !video.paused) video.pause();
      }
      const quadrados = animadas.some((m) => aVista(m, e.alvo));
      if (!quadrados) animadas.forEach((m) => m.video.paused || m.video.pause());
      return naTela || quadrados;
    }

    // instante em que a capa está parada de frente
    const comeco = PASSO.chega + PASSO.para * 0.5;
    return { carregar, medir, estado, desenhar, vivo, pararFoto: () => { if (video) video.pause(); animadas.forEach((m) => m.video.pause()); }, duracao: fim, comeco };
  };
  window.Jornal.duracao = fim;
  window.Jornal.saida = SAI;
})();

;
/* Cabeçalho, logo e textos se desfazem como a tinta da carta: a mesma ondulação
   e o mesmo escorrer do mergulho para o mapa, na cor de cada elemento. */
window.Dissolver = function (canvas, palco, elementos) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  const folha = document.createElement("canvas");
  const g = folha.getContext("2d");
  let programa = null, tex = null, u = {}, pronta = false, L = 0, A = 0, limpo = true;

  const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  const FRAG = `
    precision highp float;
    uniform sampler2D img;
    uniform vec2 res, vista;
    uniform float t;

    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float ruido(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(sorte(i), sorte(i + vec2(1.0, 0.0)), f.x), mix(sorte(i + vec2(0.0, 1.0)), sorte(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) { return 0.55 * ruido(p) + 0.3 * ruido(p * 2.13) + 0.15 * ruido(p * 4.37); }

    void main() {
      vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res * vista;
      vec2 centro = vista * 0.5;
      float menor = min(vista.x, vista.y);
      vec2 q = p / menor;
      // a escrita se solta, incha e escorre do centro para fora
      vec2 rumo = (p - centro) / menor;
      vec2 onda = vec2(fbm(q * 5.0 + t), fbm(q * 5.0 + 19.1 - t)) - 0.5;
      vec2 f = p - (rumo * t * t * 0.34 + onda * t * 0.22) * menor;
      // desfia: o traço se parte em fios antes de sumir
      f += (vec2(fbm(q * 38.0), fbm(q * 38.0 + 7.3)) - 0.5) * t * menor * 0.028;
      vec4 c = texture2D(img, f / vista);
      float e = 0.006 * t * t * menor;
      for (int k = 0; k < 8; k++) {
        float a = float(k) * 0.785398;
        vec4 v = texture2D(img, (f + vec2(cos(a), sin(a)) * e) / vista) * 0.8;
        if (v.a > c.a) c = v;
      }
      // cada ponto some no seu momento
      float resta = smoothstep(-0.12, 0.12, fbm(q * 7.0 + 3.1) - (t * 1.9 - 0.45));
      cor(c * resta * (1.0 - smoothstep(0.42, 0.9, t)));
    }`.replace("void main() {", "void cor(vec4 v) { gl_FragColor = v; }\n    void main() {");

  function compilar(tipo, fonte) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  if (gl) {
    programa = gl.createProgram();
    gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERT));
    gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(programa);
    gl.useProgram(programa);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    ["res", "vista", "t"].forEach((n) => (u[n] = gl.getUniformLocation(programa, n)));
    tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]
      .forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  }

  /* ---------- a "foto" dos elementos, desenhada a partir do próprio DOM ---------- */

  /* só traços viram tinta (os fundos apenas se apagam); e tinta nunca é escura */
  const tinta = (cor) => {
    const [r, v, a] = cor.match(/[\d.]+/g).map(Number);
    return r + v + a < 240 ? "#fff" : cor;
  };

  function icone(svg, base) {
    const r = svg.getBoundingClientRect();
    const simbolo = document.querySelector(svg.querySelector("use").getAttribute("href"));
    if (!r.width || !simbolo) return;
    const s = getComputedStyle(svg);
    g.save();
    // nos medalhões o ícone tem respiro em volta: só o desenho vira tinta
    const folga = parseFloat(s.paddingLeft) || 0;
    g.translate(r.left - base.left + folga, r.top - base.top + folga);
    g.scale((r.width - 2 * folga) / 24, (r.height - 2 * folga) / 24);
    g.strokeStyle = tinta(s.color);
    g.lineWidth = parseFloat(s.strokeWidth) || 1.75;
    g.lineCap = g.lineJoin = "round";
    for (const forma of simbolo.children) {
      if (forma.tagName === "path") g.stroke(new Path2D(forma.getAttribute("d")));
      else if (forma.tagName === "circle") {
        g.beginPath();
        g.arc(forma.cx.baseVal.value, forma.cy.baseVal.value, forma.r.baseVal.value, 0, 7);
        g.stroke();
      }
    }
    g.restore();
  }

  /* palavra por palavra, onde o navegador a colocou: preserva quebras e kerning */
  function textos(el, base) {
    const andar = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const faixa = document.createRange();
    for (let no = andar.nextNode(); no; no = andar.nextNode()) {
      const s = getComputedStyle(no.parentElement);
      if (s.clipPath !== "none") continue; // rótulos só para leitores de tela
      g.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      g.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing;
      g.fillStyle = tinta(s.color);
      g.textBaseline = "middle";
      for (const m of no.data.matchAll(/\S+/g)) {
        faixa.setStart(no, m.index);
        faixa.setEnd(no, m.index + m[0].length);
        const r = faixa.getBoundingClientRect();
        if (r.width > 1) g.fillText(m[0], r.left - base.left, r.top - base.top + r.height / 2);
      }
    }
  }

  function fotografar() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    L = palco.clientWidth;
    A = palco.clientHeight;
    folha.width = canvas.width = Math.round(L * dpr);
    folha.height = canvas.height = Math.round(A * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const base = palco.getBoundingClientRect();
    // se a tinta já estava correndo (a janela mudou), lê as cores originais
    const emTinta = elementos.filter((e) => e.classList.contains("tinta"));
    emTinta.forEach((e) => e.classList.remove("tinta"));
    elementos.forEach((raiz) => {
      raiz.querySelectorAll("svg.icone").forEach((s) => icone(s, base));
      raiz.querySelectorAll("img[data-corte]").forEach((img) => {
        const r = img.parentElement.getBoundingClientRect();
        const corte = Number(img.dataset.corte);
        g.drawImage(img, 0, corte, img.naturalWidth, img.naturalHeight - corte, r.left - base.left, r.top - base.top, r.width, r.height);
      });
      textos(raiz, base);
    });
    emTinta.forEach((e) => e.classList.add("tinta"));
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, folha);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.vista, L, A);
    pronta = true;
  }

  function desenhar(t) {
    if (!programa) return false;
    if (t <= 0 || t >= 1) {
      if (!limpo) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        limpo = true;
      }
      return true;
    }
    if (!pronta) fotografar();
    gl.uniform1f(u.t, t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    limpo = false;
    return true;
  }

  return { desenhar, esquecer: () => (pronta = false) };
};

;
/* Passagem entre partes do site (~1 s): a tinta engole a tela em redemoinho a partir
   do clique, a página salta por baixo dela e a tinta se abre do centro no destino. */
window.Portal = (function () {
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "portal";
  canvas.setAttribute("aria-hidden", "true");
  // o contexto 3D e o sombreador (≈0,5 s de espera da GPU) só são criados quando a página está ociosa,
  // ou no primeiro clique, se ele vier antes: nada disso trava a carga nem a introdução
  let gl = null, montado = false;
  const u = {};
  let ocupado = false;

  const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  const FRAG = `
    precision highp float;
    uniform vec2 res, origem;
    uniform float k, abrindo, tempo;
    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float ruido(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(sorte(i), sorte(i + vec2(1.0, 0.0)), f.x), mix(sorte(i + vec2(0.0, 1.0)), sorte(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) { return 0.55 * ruido(p) + 0.3 * ruido(p * 2.13) + 0.15 * ruido(p * 4.37); }
    void main() {
      vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
      float menor = min(res.x, res.y);
      vec2 d = (p - origem) / menor;
      float longe = max(max(length(origem), length(res - origem)), max(length(vec2(res.x, 0.0) - origem), length(vec2(0.0, res.y) - origem))) / menor;
      float r = length(d);
      // o redemoinho torce a tinta quanto mais perto do centro
      float a = atan(d.y, d.x) + (1.0 - r / longe) * 2.6 + tempo * 2.2;
      vec2 giro = vec2(cos(a), sin(a)) * r;
      float fios = fbm(giro * 3.2 + tempo * 0.6);
      float borda = r / longe + (fbm(giro * 5.0 - tempo) - 0.5) * 0.42 + (fbm(d * 26.0) - 0.5) * 0.07;
      float frente = k * 1.55 - 0.28;
      float coberto = 1.0 - smoothstep(frente - 0.012, frente + 0.012, borda);
      if (abrindo > 0.5) coberto = 1.0 - coberto;
      float aro = exp(-abs(borda - frente) * 38.0) * step(0.001, k) * step(k, 0.999);
      vec3 cor = vec3(0.028, 0.026, 0.030) + vec3(0.07, 0.055, 0.04) * smoothstep(0.45, 0.85, fios);
      // faíscas arrastadas pelo giro
      vec2 g = giro * 28.0;
      cor += vec3(1.0, 0.82, 0.52) * step(0.985, sorte(floor(g))) * (1.0 - smoothstep(0.05, 0.32, length(fract(g) - 0.5))) * 0.8;
      vec3 ouro = vec3(1.0, 0.78, 0.45);
      float alfa = max(coberto, aro * 0.9);
      cor = mix(cor, ouro, clamp(aro, 0.0, 1.0) * 0.85);
      gl_FragColor = vec4(cor * alfa, alfa);
    }`;

  function montar() {
    if (montado) return;
    montado = true;
    if (parado) return;
    gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const programa = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([tipo, fonte]) => {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      gl.attachShader(programa, s);
    });
    gl.linkProgram(programa);
    gl.useProgram(programa);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    ["res", "origem", "k", "abrindo", "tempo"].forEach((n) => (u[n] = gl.getUniformLocation(programa, n)));
    document.body.append(canvas);
  }
  setTimeout(function esperar() {
    if (montado) return;
    if (window.Carta && !window.Carta.parada(900)) return setTimeout(esperar, 500);
    (window.requestIdleCallback || setTimeout)(montar);
  }, 6000);

  const suave = (v) => v * v * (3 - 2 * v);
  function fase(duracao, abrindo, inicio) {
    return new Promise((ok) => {
      const t0 = performance.now();
      const passo = (agora) => {
        const k = Math.min(1, (agora - t0) / duracao);
        gl.uniform1f(u.k, suave(k));
        gl.uniform1f(u.abrindo, abrindo);
        gl.uniform1f(u.tempo, (agora - inicio) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (k < 1) requestAnimationFrame(passo);
        else ok();
      };
      requestAnimationFrame(passo);
    });
  }
  const quadros = (n) => new Promise((ok) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : ok()); f(); });

  async function ir(x, y, trocar) {
    montar();
    if (!gl) return trocar();
    if (ocupado) return;
    ocupado = true;
    const dpr = Math.min(devicePixelRatio || 1, 1.25);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.origem, x * dpr, y * dpr);
    gl.clear(gl.COLOR_BUFFER_BIT);
    canvas.classList.add("ativo");
    const inicio = performance.now();
    try {
      await fase(430, 0, inicio);
      await trocar();
      await quadros(8); // o destino se desenha por baixo da tinta
      gl.uniform2f(u.origem, canvas.width / 2, canvas.height / 2);
      await fase(480, 1, inicio);
    } finally {
      canvas.classList.remove("ativo");
      ocupado = false;
    }
  }

  return { ir };
})();

;
/* Introdução automática, capa do site e a cena contínua pelo scroll: carta, mapa e jornal. */
(function () {
  const { formato, reduzir, limitar, trecho, roteiro, Sequencia, Tela, TelaGL } = Carta;
  const suave = (v) => v * v * (3 - 2 * v);
  const raiz = document.documentElement;
  const pc = formato === "d";
  const param = new URLSearchParams(location.search);
  const $ = (s) => document.querySelector(s);
  const barra = $(".espera-barra span");
  const dir = `assets/${formato}/`;
  const nomeQ = (i) => `${dir}q/${String(i).padStart(3, "0")}.webp`;

  const abertura = $(".abertura");
  const palco = abertura.querySelector(".palco");
  const canvas = abertura.querySelector(".tela");
  const canvasMapa = abertura.querySelector(".tela-mapa");
  const video = $(".intro");
  const capa = $(".capa");
  const topo = $(".topo");
  const corredor = $("#quadros");
  const breu = abertura.querySelector(".breu");
  /* o cabeçalho só aparece quando a pessoa rola para cima */
  let yAntes = scrollY, subiu = 0;
  addEventListener("scroll", () => {
    const d = scrollY - yAntes;
    yAntes = scrollY;
    if (!d) return;
    subiu = d < 0 ? subiu - d : 0;
    // só mexe na classe quando ela muda: reaplicar a mesma classe a cada rolagem recalculava o estilo da página inteira
    const escondido = topo.classList.contains("fora");
    if (d > 0 || scrollY < innerHeight * 0.6) { if (!escondido) topo.classList.add("fora"); }
    else if (subiu > 30 && escondido) topo.classList.remove("fora");
  }, { passive: true });
  const marcador = $(".marcador");
  const ASSUNTOS = ["", "A capa", "A estreia", "O elenco"];
  const marcar = (n) => {
    if (marcador.dataset.pagina === String(n)) return;
    marcador.dataset.pagina = n;
    marcador.classList.toggle("visivel", n > 0);
    if (n) marcador.textContent = `Página ${n} de 3 · ${ASSUNTOS[n]}`;
  };

  let lenis = null, emIntro = true, kIntro = 0;

  function fimDaIntro() {
    if (!emIntro) return;
    emIntro = false;
    raiz.classList.add("rolavel");
    video.classList.add("fora");
    video.pause();
    palco.classList.remove("em-intro");
    capa.classList.remove("fora");
    if (lenis && !trancada()) lenis.start();
    else if (lenis) lenis.stop();
    inicioHero = performance.now();
    if (pos3d) pos3d();
    quadros && quadros.liberar && quadros.liberar(4);
  }
  let inicioHero = 0;

  /* rola até um elemento ou posição, com ou sem o Lenis */
  function irPara(alvo) {
    if (lenis) lenis.scrollTo(alvo, { immediate: true, force: true });
    else if (typeof alvo === "number") scrollTo(0, alvo);
    else alvo.scrollIntoView();
  }

  /* flâmulas: as quatro passam pela mesma tinta. Dentro da página, os botões deslizam */
  let aoSaltar = () => {};
  function atalho(seletor, destino) {
    document.querySelectorAll(seletor).forEach((a) => a.addEventListener("click", (ev) => {
      ev.preventDefault();
      fimDaIntro();
      const noTopo = !!a.closest(".topo");
      if (!noTopo) {
        const alvo = destino(a);
        if (typeof alvo !== "number" && window.Passos && window.Passos.para(alvo)) return;
      }
      const saltar = () => new Promise((ok) => {
        // logo depois da introdução a página ainda está destravando
        setTimeout(() => {
          if (lenis) lenis.resize();
          const alvo = destino(a);
          irPara(alvo);
          aoSaltar();
          if (typeof alvo !== "number") alvo.focus({ preventScroll: true });
          ok();
        }, 60);
      });
      if (!window.Portal) return saltar();
      const r = a.getBoundingClientRect();
      window.Portal.ir(ev.clientX || r.left + r.width / 2, ev.clientY || r.bottom, saltar);
    }));
  }
  atalho('a[href="#selecao"]', () => $("#selecao"));
  atalho('a[href="#inicio"]', () => 0);

  /* no toque, as flâmulas primeiro descem; só o segundo toque segue o atalho */
  const menu = $(".topo");
  if (matchMedia("(hover: none), (pointer: coarse)").matches) {
    let recolhe = 0;
    const baixar = () => {
      menu.classList.add("baixado");
      clearTimeout(recolhe);
      recolhe = setTimeout(() => menu.classList.remove("baixado"), 4000);
    };
    menu.addEventListener("click", (ev) => {
      if (menu.classList.contains("baixado")) return;
      ev.preventDefault();
      ev.stopPropagation();
      baixar();
    }, true);
    addEventListener("pointerdown", (ev) => { if (!ev.target.closest(".topo")) menu.classList.remove("baixado"); }, { passive: true });
  }
  atalho('a[href="#contagem"]', () => $("#contagem"));

  /* ---------- movimento reduzido: tudo parado, em sequência ---------- */

  if (reduzir || !window.gsap) {
    raiz.classList.add("parada", "pronta");
    emIntro = false;
    video.removeAttribute("src");
    capa.classList.remove("fora");
    const marco = $("#fim-abertura");
    const figura = (src, alt) => {
      const img = new Image();
      img.src = src;
      img.alt = alt;
      img.loading = "lazy";
      img.className = "quadro-parado";
      marco.parentNode.insertBefore(img, marco);
    };
    marco.parentNode.insertBefore(capa, marco);
    figura(nomeQ(0), "Envelope com lacre de cera sobre a mesa, à luz de velas");
    fetch(dir + "meta.json").then((r) => r.json()).then((m) => {
      figura(dir + "carta-parada.webp", "A carta aberta, em papel timbrado de Hogwarts: Sua carta chegou");
      figura(dir + "mapa-parado.webp", "Mapa desenhado à mão da casa antiga, aberto em abas");
      figura(dir + "frente.webp", "Primeira página do jornal O Correio das Velas: The Boy Who Lies?");
      figura(dir + "verso.webp", "Segunda página do jornal: a série estreia em 25 de dezembro");
      figura(dir + "tres.webp", "Terceira página do jornal: quem é quem no elenco");
    });
    return;
  }

  /* ---------- carga ---------- */

  // mapa, folder e jornal (peças 3D pesadas) só são criados e carregados depois da introdução
  let mapa = null, folder = null, gazeta = null, mapaPronto = false, pos3d = null;
  const dissolver = Dissolver($(".dissolver"), palco, [capa]);
  // onde a carta fica enquanto a interface está na frente
  const hero = { s: 1, dy: 0, cx: 0, cy: 0 };
  let kHero = -1;
  let meta, quadros, tela, marcas, gatilho, ROTEIRO_Q;
  let encAtual = 1, desceAtual = 0;
  const estado = { p: 0 };
  let mostraQ = 0, desenhado = "", chaveCena = "", pronta3d = false, jornalPronto = false, falhou3d = false, ultimo = 0, temVideo = false;

  // onde cada parte termina, em alturas de tela de scroll
  const PARTE = { capa: 0.6, carta: 3.8, entrada: 3.95, mergulho: 4.7, abre: 6.6, mapa: 9.0 };
  // no computador a carta pede menos giros; o que vem depois dela fica do mesmo tamanho
  if (pc) {
    const carta = Math.max(1.4, Math.min(5, parseFloat(param.get("distancia")) || 2.6)), corte = PARTE.carta - carta;
    for (const n of ["carta", "entrada", "mergulho", "abre", "mapa"]) PARTE[n] -= corte;
  }
  const SAIDA = 0.08;                // um respiro no escuro antes do corredor
  const TOTAL = PARTE.mapa + Jornal.duracao + SAIDA;
  // a página já ocupa a altura final antes de o GSAP prender o palco: nada de baixo parece "perto" e carrega cedo demais
  abertura.style.setProperty("--total", TOTAL.toFixed(3));

  const passo = (v) => { barra.style.transform = `scaleX(${v})`; };

  async function carregar() {
    meta = await fetch(dir + "meta.json").then((r) => r.json());
    marcas = meta.quadros.marcas;
    // no computador, vídeo decodificado pela placa; se não der, os quadros em imagem (abaixo)
    if (param.get("motor") !== "imagens") tela = await Carta.TelaVideo(canvas, palco, meta, dir, 0.88);
    if (tela) {
      canvas.classList.add("gl");
      window.__baixado = tela.baixado;      // só para os testes de medição
      // nada de baixar os 757 quadros: estes três métodos são tudo o que o resto da página usa
      quadros = { carregar: () => tela.pronta, aoMudar() {}, ir() {}, liberar() {} };
    } else if (formato === "d") { try { tela = TelaGL(canvas, palco, meta.quadros, 0.88); } catch (e) { console.error(e); tela = null; } }
    if (tela && !tela.video) canvas.classList.add("gl");
    if (!quadros) quadros = Sequencia({ nome: nomeQ, total: meta.quadros.total, atras: formato === "m" ? 8 : 10, frente: formato === "m" ? 26 : 36, fora: tela });
    quadros.aoMudar(() => { desenhado = ""; });
    if (!tela || !tela.video) passo(0.15);
    // só o essencial antes de mostrar a hero: o primeiro quadro, a fonte e, se chegar a tempo, o vídeo
    try { await quadros.carregar(1); } catch (e) {
      // o vídeo falhou neste aparelho: recarrega uma vez pelo caminho antigo, de imagens
      if (tela && tela.video) { param.set("motor", "imagens"); location.replace("?" + param); await new Promise(() => {}); }
      throw e;
    }
    passo(0.75);
    quadros.ir(0);
    // o vídeo só começa a baixar depois do essencial, para não disputar a rede com ele
    video.src = `assets/video/intro-${formato}.mp4`;
    const videoPronto = new Promise((ok) => {
      video.addEventListener("canplaythrough", () => ok(true), { once: true });
      video.addEventListener("error", () => ok(false), { once: true });
    });
    await Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 900))]);
    passo(0.8);
    // o vídeo tem até 2,5 s (contados desde a abertura da página); se não chegar, a hero aparece sem ele
    const restante = Math.max(0, 2200 - performance.now());
    temVideo = await Promise.race([videoPronto, new Promise((ok) => setTimeout(() => ok(false), restante))]);
    passo(0.85);
  }

  /* ---------- a carta chega depois da primeira tela ---------- */
  // o vídeo (cerca de 49 MB) só baixa quando a pessoa tenta rolar ou fica alguns segundos na página;
  // enquanto não está pronto, a rolagem espera e um aviso discreto mostra quanto falta
  let cartaPronta = false, preparando = null, quanto = 0, aviso = null, tentou = false;
  const trancada = () => !!(tela && tela.video) && !cartaPronta;
  function mostrarAviso(texto) {
    if (!aviso) {
      aviso = document.createElement("p");
      aviso.className = "preparando";
      aviso.setAttribute("role", "status");
      document.body.appendChild(aviso);
    }
    aviso.textContent = texto || `Preparando a carta… ${Math.round(quanto * 100)}%`;
    aviso.classList.add("visivel");
  }
  const esconderAviso = () => { if (aviso) aviso.classList.remove("visivel"); };
  /* o vídeo chega enquanto a pessoa rola: só aparece um aviso se ela alcançar o que ainda não chegou */
  let esperaCarta = false;
  let segurado = null;       // para onde a pessoa queria ir quando a rolagem parou esperando o mapa montar
  function conferirEspera(q) {
    if (segurado !== null) return;
    if (!tela.video || tela.baixado.completa || emIntro) { if (esperaCarta) { esperaCarta = false; esconderAviso(); } return; }
    const alcancou = q > Math.min(tela.baixado.quadros, tela.ultima) - 2 && tela.baixado.quadros < tela.ultima + 1;
    if (alcancou) { esperaCarta = true; mostrarAviso(`Carregando a carta… ${Math.round(tela.baixado.v * 100)}%`); }
    else if (esperaCarta) { esperaCarta = false; esconderAviso(); }
  }
  function destrancar() {
    if (cartaPronta) return;
    cartaPronta = true;
    raiz.classList.add("carta-pronta");
    if (aviso && !esperaCarta) aviso.classList.remove("visivel");
    if (lenis && !emIntro) lenis.start();
  }
  function prepararCarta() {
    if (preparando) return preparando;
    preparando = tela.carregarCarta((v) => { quanto = v * 0.9; if (tentou && !cartaPronta) mostrarAviso(); })
      .then(() => {
        // as primeiras cenas chegaram: a rolagem já está livre, o resto do vídeo vem enquanto a pessoa lê.
        // O mapa, a pasta e o jornal se montam por trás; a rolagem só para (ver segurar3d) se alguém chegar ao mapa antes deles
        quanto = 0.95;
        destrancar();
        if (!emIntro) preparar3d();       // durante a introdução o mapa espera: nada compete com a animação
      })
      .catch(() => { param.set("motor", "imagens"); location.replace("?" + param); });
    return preparando;
  }
  function esperarParaCarregar() {
    const gestos = ["wheel", "touchmove", "keydown", "pointerdown"];
    let relogio = 0;
    const ja = () => { clearTimeout(relogio); gestos.forEach((t) => removeEventListener(t, ja)); prepararCarta(); };
    gestos.forEach((t) => addEventListener(t, ja, { passive: true }));
    const contar = () => { clearTimeout(relogio); if (!document.hidden) relogio = setTimeout(ja, 4000); };
    document.addEventListener("visibilitychange", contar);
    contar();
    // o aviso só aparece para quem tentou descer antes da hora
    const tentar = (ev) => { if (!cartaPronta && !emIntro && (ev.type !== "wheel" || ev.deltaY > 0)) { tentou = true; mostrarAviso(); } };
    addEventListener("wheel", tentar, { passive: true });
    addEventListener("keydown", tentar);
  }

  /* depois da introdução, em tempo ocioso: cria e carrega mapa, folder e jornal */
  /* o mapa, a pasta e o jornal são pesados (compilar sombreadores, subir texturas): cada etapa só começa
     quando a pessoa para de rolar por um instante, para nunca atrapalhar a abertura nem a carta */
  const quietoDeFato = (minimo = 0) => new Promise((ok) => {
    const t0 = performance.now();
    const olhar = () => {
      const agora = performance.now();
      // o mapa só aparece depois da carta (a partir de 3,95 telas): se a pessoa chegou perto sem parar, não dá mais para esperar
      const apertado = lenis.animatedScroll > innerHeight * (PARTE.carta - 1.1) || agora - t0 > 40000;
      if ((Carta.parada(900) && agora - t0 > minimo) || apertado) ok(); else setTimeout(olhar, 250);
    };
    olhar();
  });
  async function preparar3d() {
    if (mapa) return;
    const quieto = pc ? () => Promise.resolve() : quietoDeFato;
    await quieto(3500);
    mapa = Mapa(canvasMapa, palco);
    folder = mapa && Folder(mapa.gl, palco);
    gazeta = mapa && Jornal(mapa.gl, palco, folder);
    if (!mapa) { falhou3d = true; return; }
    try {
      await quieto();
      await mapa.carregar();
      mapaPronto = true; chaveCena = "";
      await quieto();
      // o mapa e a pasta liberam a rolagem; o jornal (que só aparece bem depois) termina de chegar por trás
      await folder.carregar();
      await quieto();
      pronta3d = true; window.__pronta3d = Math.round(performance.now());
      if (tela.liberarAlta) tela.liberarAlta();       // com o mapa pronto, a versão de alta qualidade da carta pode chegar
      chaveCena = ""; medir();
      await gazeta.carregar();
      await quieto();
      jornalPronto = true; window.__jornalPronto = Math.round(performance.now()); chaveCena = ""; medir(); aquecer();
    } catch (e) { console.error(e); falhou3d = true; }
  }

  /* um primeiro desenho, ainda escondido, para o jornal não engasgar ao aparecer */
  function aquecer() {
    const e = gazeta.estado(0.7);
    folder.desenhar(1, e.cam);
    gazeta.desenhar(e, 0);
    chaveCena = "";
  }

  /* o corredor sobe para cima da última tela do jornal e se acende por transparência */
  let fusao = "";
  function fundirCorredor() {
    const falta = gatilho.end - lenis.animatedScroll, faixa = innerHeight * 0.1;
    const v = falta <= 0 ? 1 : limitar(1 - falta / faixa);
    const sobe = falta > 0 && falta < faixa ? -falta : 0;
    const chave = v.toFixed(3) + ":" + sobe.toFixed(1);
    if (chave === fusao) return;
    fusao = chave;
    corredor.style.opacity = suave(v).toFixed(3);
    corredor.style.visibility = v > 0 ? "" : "hidden";
    corredor.style.transform = sobe ? `translateY(${sobe}px)` : "";
  }

  /* ---------- enquadramento ---------- */

  function medir() {
    tela.medir();
    if (mapa) {
      mapa.medir();
      if (pronta3d) folder.medir();
      if (jornalPronto) gazeta.medir();
    }
    acomodarCarta();
    dissolver.esquecer();
    desenhado = chaveCena = "";
    kHero = -1;
    encAtual = 1;
    desceAtual = 0;
  }

  /* a carta ocupa o espaço entre o cabeçalho e o logo, um pouco acima do meio */
  function acomodarCarta() {
    const L = palco.clientWidth, visivel = Math.min(palco.clientHeight, innerHeight);
    const pontos = meta.quadros.envelope.map((c) => tela.ponto(c));
    const xs = pontos.map((p) => p[0]), ys = pontos.map((p) => p[1]);
    const larg = Math.max(...xs) - Math.min(...xs), alt = Math.max(...ys) - Math.min(...ys);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    const folga = Math.min(40, Math.max(14, visivel * 0.035));
    const de = topo.offsetTop + topo.offsetHeight + folga;
    const ate = $(".capa-baixo").offsetTop - folga;
    const s = Math.min(1.1, (ate - de) / alt, (L * (formato === "m" ? 0.84 : 0.42)) / larg);
    Object.assign(hero, { s, dy: (de + ate) / 2 - cy, cx, cy, larg: larg * s, alt: alt * s, meio: (de + ate) / 2 });
    const e = palco.style;
    e.setProperty("--env-cx", cx + "px");
    e.setProperty("--env-cy", hero.meio + "px");
    e.setProperty("--env-w", hero.larg + "px");
    e.setProperty("--env-h", hero.alt + "px");
    e.setProperty("--env-base", hero.meio + hero.alt / 2 + "px");
  }

  /* ---------- introdução ---------- */

  /* o vídeo faz o mesmo movimento do quadro parado: os dois terminam sobrepostos */
  function enquadrarVideo(k) {
    video.style.transformOrigin = `${hero.cx}px ${hero.cy}px`;
    video.style.transform = `translateY(${hero.dy * k}px) scale(${1 + (hero.s - 1) * k})`;
    video.style.filter = `saturate(${1 - 0.24 * k})`;
    video.style.setProperty("--beira", (k * 14).toFixed(2) + "%");
  }

  function comecarIntro() {
    scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.stop();
    video.addEventListener("ended", fimDaIntro, { once: true });
    video.addEventListener("error", fimDaIntro, { once: true });
    palco.classList.add("em-intro");
    // quem tenta rolar ou aperta Esc não espera o vídeo
    const pular = () => { video.classList.add("de-vez"); fimDaIntro(); };
    addEventListener("keydown", (ev) => ev.key === "Escape" && pular(), { once: true });
    setTimeout(() => ["wheel", "touchmove", "pointerdown"].forEach((t) => addEventListener(t, () => emIntro && pular(), { once: true, passive: true })), 250);
    const tocar = video.play();
    if (tocar) tocar.catch(fimDaIntro);
    // se o navegador travar o vídeo, a página não pode ficar presa
    setTimeout(fimDaIntro, 7000);
  }

  /* ---------- a cena ---------- */

  function desenharCarta(q, dt) {
    const alvo = roteiro(ROTEIRO_Q, limitar(q / PARTE.carta));
    // aproxima-se do quadro de destino sem saltos
    const falta = alvo - mostraQ;
    mostraQ = tela.video || Math.abs(falta) < 0.03 || Math.abs(falta) > 90 ? alvo : mostraQ + falta * (1 - Math.exp(-dt * 14));
    conferirEspera(mostraQ);
    // da posição da hero para a cena: a mesa clareia e a carta cresce
    let k;
    if (emIntro) {
      const x = trecho(video.currentTime || 0, 0.15, (video.duration || 2.8) - 0.05);
      k = kIntro = x * x * x * (x * (6 * x - 15) + 10);
    } else {
      const entrou = limitar((performance.now() - inicioHero) / 900);
      k = (kIntro + (1 - kIntro) * (1 - Math.pow(1 - entrou, 3))) * (1 - suave(limitar(q / PARTE.capa)));
    }
    if (Math.abs(k - kHero) > 0.001 || (k === 0 && kHero !== 0)) {
      kHero = k;
      encAtual = 1;
      desceAtual = 0;
      palco.style.setProperty("--hero", k.toFixed(3));
      if (tela.saturar) tela.saturar(1 - 0.24 * k);
      tela.enquadrar(1 + (hero.s - 1) * k, hero.dy * k, hero.cx, hero.cy);
      desenhado = "";
      if (emIntro) enquadrarVideo(k);
    }
    const i = Math.floor(mostraQ), resto = mostraQ - i;
    // a folha aberta desce e encolhe o necessário para caber inteira abaixo do menu
    let enc = 1, desce = 0;
    const f = meta.quadros.folha;
    if (!emIntro && f && mostraQ > marcas["122"]) {
      const peso = suave(trecho(mostraQ, marcas["136"], marcas.aberta)) * (1 - suave(trecho(mostraQ, marcas.aberta, marcas.aberta + (marcas.fim - marcas.aberta) * 0.55)));
      if (peso > 0) {
        const alto = tela.ponto(f[0])[1], baixo = tela.ponto(f[3])[1], visivel = Math.min(palco.clientHeight, innerHeight);
        const de = topo.offsetHeight + 6, ate = visivel - 14;
        // no celular o quadro nunca encolhe além de cobrir a largura: senão a mesa aparece espelhada nas laterais
        const piso = formato === "m" ? Math.min(1, palco.clientWidth / tela.caixa.w) : 0;
        const s = Math.max(piso, Math.min(1, (ate - de) / (baixo - alto)));
        const cy = palco.clientHeight / 2;
        enc = 1 + (s - 1) * peso;
        desce = ((de + ate) / 2 - (cy + ((alto + baixo) / 2 - cy) * s)) * peso;
      }
    }
    if (k === 0 && (enc !== encAtual || desce !== desceAtual)) {
      encAtual = enc;
      desceAtual = desce;
      tela.enquadrar(enc, desce, palco.clientWidth / 2, palco.clientHeight / 2);
      desenhado = "";
    }
    const chave = mostraQ.toFixed(2);
    if (chave === desenhado) return;
    if (tela.video) {
      tela.pintar(mostraQ);
      window.__atual = mostraQ;
      desenhado = chave;
      return;
    }
    quadros.ir(resto > 0.5 ? i + 1 : i);
    const a = quadros.quadro(i);
    if (!a) return;
    const j = Math.min(i + 1, meta.quadros.total - 1);
    // entre dois quadros prontos, um se dissolve no outro
    const completo = quadros.tem(i) && (resto < 0.02 || quadros.tem(j));
    tela.pintar(a, completo && resto >= 0.02 ? quadros.quadro(j) : null, resto);
    window.__atual = mostraQ;
    desenhado = completo ? chave : "";
  }

  let qv = 0, vel = 0, visto = -1;
  const RIGIDEZ = 11, TETO = 1.1;          // mola sem repique; no máximo 1,1 tela de rolagem por segundo na carta
  function seguir(pedido, dt, tempo) {
    // voltou de outra parte da página, ou saltou por um atalho: sem caminhada
    if (tempo - visto > 0.25) { qv = pedido; vel = 0; }
    visto = tempo;
    if (qv >= PARTE.entrada && pedido >= PARTE.entrada && Math.abs(pedido - qv) < 0.05) { qv = pedido; vel = 0; return qv; }
    const teto = Math.min(qv, pedido) > PARTE.entrada ? 6 : TETO;
    const passos = Math.ceil(dt / 0.008) || 1, h = dt / passos;
    for (let n = 0; n < passos; n++) {
      vel += (RIGIDEZ * RIGIDEZ * (pedido - qv) - 2 * RIGIDEZ * vel) * h;
      vel = limitar(vel, -teto, teto);
      qv += vel * h;
    }
    if (Math.abs(pedido - qv) < 0.0004 && Math.abs(vel) < 0.004) { qv = pedido; vel = 0; }
    return qv;
  }

  function desenharCena(tempo, dt) {
    // a posição do Lenis tem fração de pixel; a do navegador é inteira e faria a cena andar aos degraus
    const alcance = gatilho.end - gatilho.start;
    const pedido = (alcance > 0 ? limitar((lenis.animatedScroll - gatilho.start) / alcance) : estado.p) * TOTAL;
    const q = pc ? seguir(pedido, dt, tempo) : pedido;
    const entrada = trecho(q, PARTE.carta, PARTE.entrada);

    desfazerCapa(q);
    // enquanto a câmera desce para a madeira, tudo vai ficando preto
    const noJornal = q - PARTE.mapa;
    const escuro = suave(trecho(noJornal, Jornal.duracao - Jornal.saida * 0.85, Jornal.duracao - 0.04)).toFixed(3);
    if (breu.style.opacity !== escuro) breu.style.opacity = escuro;
    document.documentElement.classList.toggle("descendo", noJornal > Jornal.duracao - Jornal.saida * 1.05);
    if (entrada < 1) desenharCarta(q, dt);
    else {
      desenhado = "";
      // quem pula direto para cá não pode levar junto a sombra da capa
      if (kHero !== 0 && !emIntro) {
        kHero = 0;
        palco.style.setProperty("--hero", "0");
        if (tela.saturar) tela.saturar(1);
        tela.enquadrar(1, 0, hero.cx, hero.cy);
      }
    }

    if (!mapa || !mapaPronto) return;
    canvasMapa.style.opacity = entrada;
    if (entrada <= 0) {
      marcar(0);
      chaveCena = "";
      gazeta.pararFoto();
      return;
    }
    const t = trecho(q, PARTE.entrada, PARTE.mergulho);
    // as abas abrem num ritmo; os passos, bem mais devagar
    const s = roteiro([[PARTE.mergulho, 0], [PARTE.abre, 0.62], [PARTE.mapa, 1]], Math.max(q, PARTE.mergulho));
    const j = q - PARTE.mapa;
    const folha = j > 0 && jornalPronto ? gazeta.estado(j) : null;
    marcar(folha && j < Jornal.duracao - Jornal.saida * 0.6 ? folha.pagina : 0);
    const foto = folha && gazeta.vivo(folha) ? Math.floor(tempo * 12) : 0;
    const chave = t.toFixed(5) + s.toFixed(6) + j.toFixed(5) + ":" + foto;
    if (chave === chaveCena) return;
    chaveCena = chave;
    if (s <= 0 || !pronta3d) mapa.desenhar(t, 0, tela.caixa);
    else if (!folha) folder.desenhar(s);
    else {
      folder.desenhar(1, folha.cam);
      gazeta.desenhar(folha, tempo);
    }
  }

  /* a interface some em tinta */
  function desfazerCapa(q) {
    if (emIntro) return;
    const t = trecho(q, 0.03, PARTE.capa);
    const comTinta = dissolver.desenhar(t);
    const derretendo = comTinta && t > 0 && t < 1;
    capa.classList.toggle("sumida", comTinta && t >= 1);
    capa.classList.toggle("tinta", derretendo);
    // fundos e bordas se apagam logo no começo, sem borrar
    const caixas = limitar(1 - t / 0.28).toFixed(3);
    capa.style.setProperty("--caixa", caixas);
  }

  /* ---------- início ---------- */

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  // celular: o teclado e a barra do navegador mudam só a altura; o refresh por resize fica por nossa conta (só quando a largura muda)
  if (!pc) ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });
  history.scrollRestoration = "manual";
  scrollTo(0, 0);

  carregar().then(async () => {
    const q = meta.quadros;
    ROTEIRO_Q = [[0, 0], [0.01, 0], [0.6, marcas.aberta], [1, marcas.fim]];
    tela = tela || Tela(canvas, palco, q, 0.88);
    // celular: o gesto rende menos e o movimento é mais amortecido ("mais pesado"); o computador não muda
    lenis = new Lenis({ autoRaf: false, lerp: 0.085, syncTouch: true, wheelMultiplier: 0.85, ...(pc ? {} : { touchMultiplier: 0.55, syncTouchLerp: 0.05, touchInertiaExponent: 2.4 }) });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
    medir();
    corredor.style.marginTop = -palco.offsetHeight + "px";

    gatilho = gsap.to(estado, {
      p: 1,
      ease: "none",
      scrollTrigger: {
        trigger: abertura,
        start: "top top",
        end: () => "+=" + innerHeight * TOTAL,
        pin: palco,
        scrub: true,
        invalidateOnRefresh: true,
      },
    }).scrollTrigger;

    const yDe = (q) => gatilho.start + (gatilho.end - gatilho.start) * (q / TOTAL);

    // se alguém chega ao fim da carta (ou salta para o jornal) antes de o mapa estar montado, a rolagem espera ali
    const segurar3d = () => {
      if (!(tela.video && gatilho) || emIntro || falhou3d) return;
      const pos = (q) => gatilho.start + (gatilho.end - gatilho.start) * (q / TOTAL);
      // primeiro teto: o fim da carta, até o mapa estar montado; segundo: a entrada do jornal, até ele chegar
      const teto = !pronta3d ? pos(PARTE.carta + 0.02) : !jornalPronto ? pos(PARTE.mapa - 0.01) : null;
      const y = lenis.animatedScroll;
      if (teto !== null && y > teto + 2) {
        if (segurado === null || y > segurado) segurado = Math.max(segurado || 0, y);
        lenis.scrollTo(teto, { immediate: true, force: true });
        mostrarAviso(!pronta3d ? "Preparando o mapa…" : "Preparando o jornal…");
      } else if (teto === null && segurado !== null) {
        const alvo = segurado;
        segurado = null;
        esconderAviso();
        lenis.scrollTo(alvo, { duration: 1.2, easing: (k) => 1 - Math.pow(1 - k, 3), force: true });
      }
    };
    gsap.ticker.add((t) => {
      segurar3d();
      lenis.raf(t * 1000);
      const dt = Math.min(0.1, t - ultimo);
      ultimo = t;
      if (palco.getBoundingClientRect().bottom > 0) desenharCena(t, dt);
      else if (gazeta) gazeta.pararFoto();
      fundirCorredor();
    });
    aoSaltar = () => {
      if (trancada()) { prepararCarta(); destrancar(); }
      visto = -1;
      ScrollTrigger.update();
      const alcance = gatilho.getTween && gatilho.getTween();
      if (alcance) alcance.progress(1);
      if (window.Passos) window.Passos.sincronizar();
    };
    atalho('a[href="#jornal"]', () => gatilho.start + (gatilho.end - gatilho.start) * ((PARTE.mapa + (gazeta ? gazeta.comeco : 0)) / TOTAL));
    if (pc && param.has("auto")) {
      let sozinha = false;
      addEventListener("wheel", (ev) => {
        if (emIntro || trancada()) return;
        const y = lenis.animatedScroll, fimY = gatilho.start + (gatilho.end - gatilho.start) * (PARTE.carta / TOTAL);
        if (ev.deltaY > 0 && !sozinha && y < fimY - 4) {
          sozinha = true;
          lenis.scrollTo(fimY, { duration: 5.5 * (1 - y / fimY) + 0.3, easing: (k) => k, lock: true, onComplete: () => (sozinha = false) });
        } else if (ev.deltaY < 0 && sozinha) {
          sozinha = false;
          lenis.scrollTo(lenis.animatedScroll, { immediate: true, force: true });
        }
      }, { capture: true, passive: true });
    }
    /* primeiro o GSAP solta e mede o palco; só depois os canvas copiam o tamanho certo
       (na ordem contrária a imagem ficava achatada ao voltar para o jornal) */
    let ajuste = 0;
    // no celular, o teclado e a barra do navegador só mudam a altura da janela: o layout usa lvh e não deve ser
    // refeito (refazer encolhia a carta e a página inteira, e quem estava no chapéu era jogado para outro lugar)
    let largura = innerWidth;
    const reajustar = () => {
      if (!pc && innerWidth === largura) return;
      largura = innerWidth;
      cancelAnimationFrame(ajuste);
      ajuste = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        corredor.style.marginTop = -palco.offsetHeight + "px";
        medir();
      });
    };
    addEventListener("resize", reajustar);
    let medidas = "";
    new ResizeObserver(() => {
      const agora = palco.clientWidth + "x" + palco.clientHeight;
      if (agora !== medidas) { medidas = agora; medir(); }
    }).observe(palco);
    if (pc) {
      // com o vídeo da carta, o que é pesado espera a primeira tela aparecer (ver prepararCarta)
      passo(0.9);
      if (!tela.video) await preparar3d();
      passo(1);
      // um primeiro play escondido e um respiro: o navegador aquece antes de a introdução aparecer
      if (temVideo) {
        await video.play().then(() => new Promise((ok) => setTimeout(ok, 300))).catch(() => {});
        video.pause();
        await new Promise((ok) => { video.addEventListener("seeked", ok, { once: true }); video.currentTime = 0; setTimeout(ok, 500); });
      }
      await new Promise((ok) => {
        let antes = performance.now(), calmos = 0;
        const fim = antes + 2500;
        const olhar = (agora) => {
          calmos = agora - antes < 20 ? calmos + 1 : 0;
          antes = agora;
          if (calmos >= 40 || agora > fim) ok(); else requestAnimationFrame(olhar);
        };
        requestAnimationFrame(olhar);
        setTimeout(ok, 3000);
      });
    }
    raiz.classList.add("pronta");
    const posicao = (q) => gatilho.start + (gatilho.end - gatilho.start) * (q / TOTAL);
    window.abertura = { estado, lenis, total: TOTAL, parte: PARTE, get folder() { return folder; }, fim: () => gatilho.end, ultimaPagina: () => posicao(PARTE.mapa + Jornal.duracao - Jornal.saida - 0.05) };
    dispatchEvent(new Event("abertura-pronta"));
    // a carta começa a chegar já durante a introdução (a versão leve tem cerca de 1 MB): quando a pessoa rolar, ela já está lá
    if (tela.video) prepararCarta();
    // a carga pesada começa quando a introdução termina, em tempo ocioso
    pos3d = () => {
      pos3d = null;
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
      idle(() => { if (tela.video) { esperarParaCarregar(); prepararCarta().then(() => preparar3d()); } else preparar3d(); // o que é pesado e vem depois (o chapéu) nunca começa com a pessoa no meio da carta
      const livre = () => quietoDeFato(0).then(() => (pc && lenis.animatedScroll < innerHeight * PARTE.entrada ? setTimeout(livre, 1500) : dispatchEvent(new Event("carga-livre"))));
      setTimeout(livre, 20000); }, { timeout: 1500 });
    };
    if (temVideo) comecarIntro();
    else {
      // sem o vídeo a tempo: a hero aparece direto e o arquivo deixa de competir pela rede
      video.removeAttribute("src");
      video.load();
      video.classList.add("fora", "de-vez");
      scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true, force: true });
      fimDaIntro();
    }
  }).catch((e) => {
    console.error(e);
    $(".espera-texto").textContent = "A coruja se perdeu. Recarregue a página.";
  });
})();

;
/* RASCUNHO, aguardando aprovação.
   g = Grifinória, s = Sonserina, c = Corvinal, l = Lufa-Lufa. */
window.CASAS = {
  g: { nome: "Grifinória", cor: "#7f1d1d", metal: "#e3b341", lema: "Coragem", texto: "Você anda na direção do barulho. Nem sempre pensa antes, mas volta para buscar quem ficou para trás." },
  s: { nome: "Sonserina", cor: "#14432a", metal: "#c9ced6", lema: "Ambição", texto: "Você sabe o que quer e escolhe bem o momento. Guarda os próprios planos e cuida dos seus com unhas e dentes." },
  c: { nome: "Corvinal", cor: "#16294f", metal: "#c08a52", lema: "Curiosidade", texto: "Você não sossega com meia resposta. Faz a pergunta que ninguém pensou em fazer e gosta do caminho até ela." },
  l: { nome: "Lufa-Lufa", cor: "#a97a12", metal: "#1f1a14", lema: "Lealdade", texto: "Você fica quando os outros vão embora. Faz o trabalho direito, mesmo quando ninguém está olhando." },
};

const p = (texto, g, s, c, l) => ({ texto, opcoes: [["g", g], ["s", s], ["c", c], ["l", l]] });

window.PERGUNTAS = {
  comuns: [
    p("A carta chega na hora do jantar. O que você faz primeiro?",
      "Abro ali mesmo, na frente de todo mundo.", "Guardo no bolso e leio quando estiver sozinho.",
      "Examino o selo e a letra antes de abrir.", "Chamo quem mora comigo para abrir junto."),
    p("Uma escada muda de lugar com você em cima. E agora?",
      "Pulo antes que ela se afaste demais.", "Finjo que era exatamente para onde eu ia.",
      "Observo o padrão: da próxima vez, eu já sei.", "Aviso quem vem atrás para não pisar."),
  ],
  g: [
    p("Um colega é provocado no corredor. Você:",
      "Entro no meio na hora.", "Anoto quem foi e acerto as contas depois, do meu jeito.",
      "Desarmo a situação com uma resposta afiada.", "Fico ao lado dele até aquilo acabar."),
    p("O que mais te incomoda em si mesmo?",
      "Agir antes de pensar.", "Querer demais e não saber parar.",
      "Pensar tanto que a hora passa.", "Dizer sim quando queria dizer não."),
    p("À meia-noite, um barulho vem da ala proibida.",
      "Vou ver. Alguém precisa ir.", "Vou, se houver algo lá que me interesse.",
      "Primeiro descubro por que é proibida.", "Acordo alguém: ninguém deve ir sozinho."),
    p("Por qual feito você quer ser lembrado?",
      "Por não ter recuado quando importava.", "Por ter chegado onde ninguém achou que eu chegaria.",
      "Por ter descoberto algo que ninguém sabia.", "Por ter sido alguém com quem se podia contar."),
  ],
  s: [
    p("Há uma vaga e duas pessoas querendo: você e um amigo.",
      "Digo na cara que vou disputar para ganhar.", "Descubro o que o avaliador valoriza e entrego exatamente isso.",
      "Estudo mais que o necessário e deixo o resultado falar.", "Combinamos que, ganhe quem ganhar, continuamos amigos."),
    p("Alguém te confia um segredo útil.",
      "Guardo e, se for algo errado, confronto quem fez.", "Guardo. Segredo vale mais enquanto ninguém sabe que eu sei.",
      "Guardo, mas fico montando o que falta da história.", "Guardo, sem condições."),
    p("Qual objeto você levaria para o castelo?",
      "Uma lanterna que não apaga.", "Uma chave que abre quase qualquer porta.",
      "Um caderno que nunca acaba.", "Uma cesta de comida que dá para dividir."),
    p("A regra atrapalha um plano bom. Você:",
      "Quebro e assumo se me pegarem.", "Procuro a brecha: toda regra tem uma.",
      "Entendo para que ela existe antes de decidir.", "Converso para mudar a regra para todos."),
  ],
  c: [
    p("A porta só abre para quem responder a um enigma.",
      "Chuto uma resposta e vejo no que dá.", "Espero alguém que saiba e entro junto.",
      "Perfeito. Eu estava precisando de um desses.", "Pensamos juntos, eu e quem estiver ali."),
    p("Um livro da seção reservada cai aberto aos seus pés.",
      "Fecho e devolvo antes que grite.", "Leio a página que pode me dar vantagem.",
      "Leio até alguém me tirar dali.", "Aviso a bibliotecária, com um pouco de pena."),
    p("Qual aula você não perderia?",
      "Defesa contra o que morde.", "Poções, onde precisão vale poder.",
      "Qualquer uma em que se possa discordar do professor.", "Herbologia, com a mão na terra."),
    p("Todo mundo discorda de você.",
      "Defendo o que penso, mais alto se precisar.", "Concordo por fora e sigo meu plano.",
      "Peço o argumento. Se for bom, mudo de ideia.", "Escuto, porque talvez eu tenha deixado alguém de fora."),
  ],
  l: [
    p("O time perdeu por um erro de um amigo.",
      "Digo que a próxima a gente ganha, e treino com ele.", "Explico o que deu errado, sem rodeio.",
      "Reviso as jogadas para achar um jeito melhor.", "Sento ao lado e não toco no assunto até ele querer."),
    p("Sobrou uma fatia de torta.",
      "Desafio alguém para disputar.", "Fico com ela sem fazer alarde.",
      "Calculo como cortar em partes iguais.", "Ofereço antes de pensar em mim."),
    p("O que faz um dia ser bom?",
      "Alguma coisa que me tirou o fôlego.", "Um passo a mais em direção ao que eu quero.",
      "Ter entendido algo que ontem eu não entendia.", "Mesa cheia e gente que eu gosto."),
    p("Um aluno novo está perdido.",
      "Levo pelo atalho, mesmo que seja arriscado.", "Ajudo, e passo a ter um aliado.",
      "Desenho um mapa com as escadas que mudam.", "Acompanho até a porta e pergunto se ele já comeu."),
  ],
  desempate: p("O chapéu hesita e pergunta: o que você não quer perder de jeito nenhum?",
    "A coragem.", "A vontade de chegar longe.", "A curiosidade.", "As pessoas."),
};

;
/* O Chapéu Seletor em 3D. A boca, os olhos e as sobrancelhas são deformações da
   própria superfície (formas de expressão calculadas no Blender), não uma imagem esticada.
   Arraste para girar; ele reclama quando fica de costas. */
(function () {
  const secao = document.querySelector("#selecao");
  const palco = secao && secao.querySelector(".palco-chapeu");
  if (!palco) return;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DIR = "assets/chapeu3d/";
  const NOMES = ["abre", "sorriso", "desgosto", "lado", "sobe", "brava", "fecha", "arregala"];

  const EXPRESSOES = {
    neutro: {},
    ouvindo: { sobe: 0.55, arregala: 0.2 },
    curioso: { sobe: 0.9, lado: 0.65 },
    feliz: { sorriso: 1.05, sobe: 0.7, arregala: 0.45, abre: 0.16 },
    bravo: { brava: 0.58, desgosto: 0.95, abre: 0.22 },
    surpreso: { arregala: 1, sobe: 1, abre: 0.55 },
    desconfiado: { brava: 0.4, lado: -0.7, fecha: 0.4 },
    ironico: { lado: 0.7, sobe: 0.55, fecha: 0.25 },
    pensando: { fecha: 0.85, lado: 0.75, desgosto: 0.35 },
    resmungo: { desgosto: 0.8, fecha: 0.35, brava: 0.3 },
    decisao: { brava: 0.5, sorriso: 0.45, fecha: 0.3 },
    anuncio: { abre: 1, sobe: 1, arregala: 0.7, sorriso: 0.55 },
  };

  const canvas = document.createElement("canvas");
  canvas.className = "chapeu-3d";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "O Chapéu Seletor, sobre uma mesa de madeira.");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });

  const ouvintes = [], cutucoes = [];
  let pronto = false, expressao = "neutro", ate = 0, fala = null, yaw = 0, vel = 0, solto = -1e9, arrastando = false, deCostas = false;
  const peso = Object.fromEntries(NOMES.map((n) => [n, 0])), impulso = Object.assign({}, peso);

  window.Chapeu = {
    reagir(nome, ms = 1700) { expressao = EXPRESSOES[nome] ? nome : "neutro"; ate = performance.now() + ms; acordar(); },
    falar(texto) {
      const agora = performance.now();
      fala = { texto, ini: agora, fim: agora + Math.min(5200, Math.max(900, texto.length * 48)) };
      acordar();
    },
    calar() { fala = null; },
    olhar(forca = 1) { if (!parado) { impulso.sobe += 0.05 * forca; impulso.abre += 0.035 * forca; acordar(); } },
    deCostas(fn) { ouvintes.push(fn); },
    cutucado(fn) { cutucoes.push(fn); },
  };
  if (!gl) return;                       // fica a imagem parada

  const VERT = `#version 300 es
    precision highp float;
    in vec3 pos; in vec3 nor; in vec2 uv; in vec4 extra;
    ${NOMES.map((_, i) => `in vec3 d${i};`).join(" ")}
    uniform float p[8], e[8];
    uniform mat4 mvp;
    uniform mat3 giro;
    out vec3 mundo, normal; out vec2 tex; out vec4 mais;
    const vec3 EIXO = vec3(0.12, 0.05, 0.0);
    void main() {
      vec3 q = pos ${NOMES.map((_, i) => `+ d${i} * (p[${i}] * e[${i}])`).join(" ")};
      vec3 r = giro * (q - EIXO) + EIXO;
      mundo = r;
      normal = giro * nor;
      tex = uv;
      mais = extra;
      gl_Position = mvp * vec4(r, 1.0);
    }`;
  const FRAG = `#version 300 es
    precision highp float;
    uniform sampler2D cor, relevo, grao, graoCor;
    uniform vec3 olho;
    uniform float aberta, fechado, arregalado;
    in vec3 mundo, normal; in vec2 tex; in vec4 mais;
    out vec4 saida;

    // luz como a do Blender: difusa de Lambert mais o brilho largo do couro
    vec3 luz(vec3 n, vec3 v, vec3 l, vec3 e, vec3 base, float aspero) {
      float nl = max(0.0, dot(n, l));
      vec3 h = normalize(l + v);
      float a = aspero * aspero, nh = max(0.0, dot(n, h));
      float d = a * a / (3.14159 * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0));
      float f = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(h, v)), 5.0);
      return e * nl * (base + vec3(d * f * 0.75));
    }

    // revelação de cor "AgX", a mesma família usada no render
    vec3 agx(vec3 c) {
      const mat3 entra = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
      const mat3 sai = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
      c = clamp(log2(max(entra * c, vec3(1e-10))), -12.47393, 4.026069);
      c = (c + 12.47393) / 16.5;
      vec3 c2 = c * c, c4 = c2 * c2;
      c = 15.5 * c4 * c2 - 40.14 * c4 * c + 31.96 * c4 - 6.868 * c2 * c + 0.4298 * c2 + 0.1191 * c - 0.00232;
      c = pow(max(c, 0.0), vec3(1.28));                    // contraste "medium high"
      float y = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = y + (c - y) * 1.02;
      return clamp(sai * c, 0.0, 1.0);
    }

    void main() {
      vec3 v = normalize(olho - mundo);
      vec3 n = normalize(normal);
      if (dot(n, v) < -0.25) n = -n;
      // base tangente a partir das derivadas, para o relevo do couro
      vec3 dp1 = dFdx(mundo), dp2 = dFdy(mundo);
      vec2 du1 = dFdx(tex), du2 = dFdy(tex);
      vec3 dp2p = cross(dp2, n), dp1p = cross(n, dp1);
      vec3 t = dp2p * du1.x + dp1p * du2.x, b = dp2p * du1.y + dp1p * du2.y;
      float k = max(dot(t, t), dot(b, b));
      // o grão fino se repete por cima, nas mesmas medidas do material original
      vec2 fino = tex.y > 0.42 ? (tex - vec2(0.002, 0.425)) * vec2(3.012, 3.316) : tex * vec2(3.012, 1.651);
      float grosso = texture(graoCor, fino).r;
      if (k > 0.0 && mais.x < 0.5) {
        float inv = inversesqrt(k);
        vec3 m = texture(relevo, tex).xyz * 2.0 - 1.0;
        vec3 g = texture(grao, fino).xyz * 2.0 - 1.0;
        m = normalize(vec3(m.xy + g.xy * 1.35, m.z));
        n = normalize(mat3(t * inv, b * inv, n) * m);
      }
      vec3 base = pow(texture(cor, tex).rgb, vec3(2.2)) * mix(0.5, 1.45, smoothstep(0.02, 0.36, grosso));
      if (mais.x > 0.5) base = vec3(0.34, 0.23, 0.12);
      vec3 c = base * mix(vec3(0.030, 0.022, 0.018), vec3(0.07, 0.052, 0.042), n.z * 0.5 + 0.5);
      c += luz(n, v, normalize(vec3(-3.72, -2.8, 2.4)), vec3(1.38, 1.02, 0.68), base, 0.56);   // vela
      c += luz(n, v, normalize(vec3(3.68, -3.2, -0.1)), vec3(0.2, 0.24, 0.34), base, 0.62);    // janela fria
      c += luz(n, v, normalize(vec3(2.08, 3.0, 2.2)), vec3(2.1, 1.68, 1.19), base, 0.55);      // contorno
      // o fundo da boca e das órbitas
      float boca = mais.y * smoothstep(0.02, 0.45, aberta);
      c = mix(c, vec3(0.0015, 0.0006, 0.0004), clamp(boca * 1.25, 0.0, 0.97));
      float olhos = mais.z * (1.0 - smoothstep(0.1, 0.85, fechado));
      c *= 1.0 - clamp(olhos * (0.72 + 0.2 * arregalado), 0.0, 0.93);
      saida = vec4(agx(c), 1.0);
    }`;

  let programa, u = {}, vao, total = 0, pesoLoc, escalas;

  function compilar(tipo, fonte) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  const abrir = (src) => new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = src; });

  async function carregar() {
    const [meta, bin, imCor, imNor, imGrao, imGraoCor] = await Promise.all([
      fetch(DIR + "modelo.json").then((r) => r.json()),
      // o modelo viaja compactado sem perda (3 MB em vez de 13,7 MB) e é aberto aqui; sem suporte, baixa o original
      (typeof DecompressionStream === "function"
        ? fetch(DIR + "modelo.bin.gz").then((r) => { if (!r.ok) throw new Error("gz"); return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); })
        : Promise.reject(new Error("sem DecompressionStream"))
      ).catch(() => fetch(DIR + "modelo.bin").then((r) => r.arrayBuffer())),
      abrir(DIR + "cor.webp"), abrir(DIR + "normal.webp"), abrir(DIR + "grao.webp"), abrir(DIR + "grao-cor.webp"),
    ]);
    programa = gl.createProgram();
    gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERT));
    gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
    gl.useProgram(programa);
    vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const atributo = (nome, dados, n, tipo, normal, passo = 0) => {
      const l = gl.getAttribLocation(programa, nome);
      if (l < 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, n, tipo, normal, passo, 0);
    };
    const V = meta.vertices, C = meta.copa;
    atributo("pos", new Float32Array(bin, meta.pos, V * 3), 3, gl.FLOAT, false);
    atributo("nor", new Int8Array(bin, meta.nor, V * 4), 3, gl.BYTE, true, 4);
    atributo("uv", new Uint16Array(bin, meta.uv, V * 2), 2, gl.UNSIGNED_SHORT, true);
    atributo("extra", new Uint8Array(bin, meta.extra, V * 4), 4, gl.UNSIGNED_BYTE, true);
    // cada expressão é um deslocamento das posições da copa; o resto da malha não se mexe
    escalas = new Float32Array(8);
    meta.alvos.forEach((a, i) => {
      const dados = new Int16Array(V * 4);
      dados.set(new Int16Array(bin, a.pos, C * 4));
      atributo("d" + i, dados, 3, gl.SHORT, true, 8);
      escalas[i] = a.escala;
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(bin, meta.ind, meta.indices), gl.STATIC_DRAW);
    total = meta.indices;
    for (const n of ["mvp", "giro", "cor", "relevo", "grao", "graoCor", "olho", "aberta", "fechado", "arregalado"]) u[n] = gl.getUniformLocation(programa, n);
    u.p = gl.getUniformLocation(programa, "p");
    u.e = gl.getUniformLocation(programa, "e");
    [imCor, imNor, imGrao, imGraoCor].forEach((img, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      const borda = i < 2 ? gl.CLAMP_TO_EDGE : gl.REPEAT;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, borda);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, borda);
    });
    gl.uniform1i(u.cor, 0);
    gl.uniform1i(u.relevo, 1);
    gl.uniform1i(u.grao, 2);
    gl.uniform1i(u.graoCor, 3);
    gl.enable(gl.DEPTH_TEST);
    palco.append(canvas);
    palco.classList.add("em-3d");
    pronto = true;
    medir();
    desenhar();
  }

  /* ---------- câmera (a mesma do chapéu renderizado) ---------- */
  const ALVO = [0.12, 0, 1.0], AZ = (-9 * Math.PI) / 180, EL = (14 * Math.PI) / 180, DIST = 11.6;
  const OLHO = [ALVO[0] + Math.sin(AZ) * Math.cos(EL) * DIST, ALVO[1] - Math.cos(AZ) * Math.cos(EL) * DIST, ALVO[2] + Math.sin(EL) * DIST];
  function matriz() {
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const norm = (a) => { const d = Math.hypot(...a); return a.map((x) => x / d); };
    const vx = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const f = norm(sub(ALVO, OLHO)), s = norm(vx(f, [0, 0, 1])), c = vx(s, f);
    const k = 1 / Math.tan(Math.atan(18 / 100)), perto = 5, longe = 20;
    const a = (longe + perto) / (perto - longe), b = (2 * longe * perto) / (perto - longe);
    const t = [-dot(s, OLHO), -dot(c, OLHO), dot(f, OLHO)];
    // projeção * visão, em colunas
    return new Float32Array([
      k * s[0], k * c[0], a * -f[0], f[0],
      k * s[1], k * c[1], a * -f[1], f[1],
      k * s[2], k * c[2], a * -f[2], f[2],
      k * t[0], k * t[1], a * t[2] + b, -t[2],
    ]);
  }
  const MVP = matriz();

  function medir() {
    const lado = Math.round(palco.clientWidth * Math.min(devicePixelRatio || 1, 2));
    if (lado && canvas.width !== lado) canvas.width = canvas.height = lado;
  }

  function desenhar() {
    if (!pronto) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(u.mvp, false, MVP);
    const c = Math.cos(yaw), s = Math.sin(yaw);
    gl.uniformMatrix3fv(u.giro, false, [c, s, 0, -s, c, 0, 0, 0, 1]);
    gl.uniform3fv(u.olho, OLHO);
    gl.uniform1fv(u.p, NOMES.map((n) => peso[n]));
    gl.uniform1fv(u.e, escalas);
    gl.uniform1f(u.aberta, Math.max(0, peso.abre));
    gl.uniform1f(u.fechado, Math.max(0, peso.fecha));
    gl.uniform1f(u.arregalado, Math.max(0, peso.arregala));
    gl.drawElements(gl.TRIANGLES, total, gl.UNSIGNED_INT, 0);
  }

  /* ---------- o rosto ---------- */
  let rodando = false, visivel = false, antes = 0, pisca = performance.now() + 2500, ultima = "";

  function quadro(agora) {
    if (!visivel || !pronto) { rodando = false; return; }
    const dt = Math.min(0.05, (agora - antes) / 1000) || 0.016;
    antes = agora;
    if (ate && agora > ate) { expressao = "neutro"; ate = 0; }
    const alvo = Object.assign(Object.fromEntries(NOMES.map((n) => [n, 0])), EXPRESSOES[expressao]);
    if (fala) {
      if (agora > fala.fim) fala = null;
      else if (!parado) {
        const t = (agora - fala.ini) / 1000;
        const letra = fala.texto[Math.floor(((agora - fala.ini) / (fala.fim - fala.ini)) * fala.texto.length)] || "";
        const silaba = Math.abs(Math.sin(t * 11.3) * Math.sin(t * 6.1 + 1.3));
        alvo.abre = Math.max(alvo.abre * 0.4, /[ .,!?…“”]/.test(letra) ? 0.04 : 0.15 + silaba * 0.72);
        alvo.sorriso *= 0.6;
        alvo.lado *= 0.6;
        alvo.sobe += Math.max(0, Math.sin(t * 2.4)) * 0.28;
        alvo.lado += Math.sin(t * 1.7) * 0.18;
      }
    }
    if (!parado) {
      if (agora > pisca + 240) pisca = agora + 2600 + Math.random() * 4200;
      const k = (agora - pisca) / 240;
      if (k > 0 && k < 1) alvo.fecha = Math.max(alvo.fecha, Math.sin(k * Math.PI));
    }
    // molas: o tecido passa um pouco do ponto e volta
    for (const n of NOMES) {
      if (parado) { peso[n] = alvo[n]; continue; }
      const dura = n === "abre" || n === "fecha" ? 520 : 150;
      impulso[n] += (alvo[n] - peso[n]) * dura * dt * dt;
      impulso[n] *= Math.pow(n === "abre" || n === "fecha" ? 0.00002 : 0.0006, dt);
      peso[n] = Math.max(-0.85, Math.min(1.12, peso[n] + impulso[n]));
    }
    // giro: inércia, e depois volta de frente
    if (!arrastando) {
      yaw += vel * dt;
      vel *= Math.pow(0.04, dt);
      if (agora - solto > 3500) {
        const frente = Math.round(yaw / (Math.PI * 2)) * Math.PI * 2;
        yaw += (frente - yaw) * Math.min(1, dt * 2.2);
      }
    }
    const volta = Math.abs(Math.atan2(Math.sin(yaw), Math.cos(yaw)));
    if (!deCostas && volta > 2.35) { deCostas = true; ouvintes.forEach((f) => f()); }
    else if (deCostas && volta < 0.9) deCostas = false;

    const chave = NOMES.map((n) => peso[n].toFixed(3)).join() + yaw.toFixed(3) + canvas.width;
    if (chave !== ultima) { ultima = chave; desenhar(); }
    requestAnimationFrame(quadro);
  }
  function acordar() {
    if (rodando || !visivel || !pronto) return;
    rodando = true;
    antes = performance.now();
    requestAnimationFrame(quadro);
  }

  /* ele fica fixo; um toque ainda arranca um resmungo */
  canvas.addEventListener("click", () => cutucoes.forEach((f) => f()));

  /* 15 MB: baixa quando a pessoa chega perto ou quando o resto da carga já acabou (evento "carga-livre") */
  let pedido = false;
  const baixar = () => { if (pedido) return; pedido = true; carregar().catch((err) => console.error("chapéu 3D:", err)); };
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    baixar();
  }, { rootMargin: "400% 0px" }).observe(secao);
  addEventListener("carga-livre", baixar, { once: true });
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; acordar(); }).observe(palco);
  new ResizeObserver(() => { medir(); ultima = ""; acordar(); }).observe(palco);
})();

;
/* O estandarte da casa: o emblema oficial da série, sem redesenho, no meio de um pano
   vertical na cor dele, que desce até a ponta. Desenrola do alto, pesa e balança. */
(function () {
  const ARQUIVO = { g: "gryffindor", s: "slytherin", c: "ravenclaw", l: "hufflepuff" };
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const L = 700, A = 1500, PONTA = 250;
  const carregar = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  function contorno(g, recuo) {
    g.beginPath();
    g.moveTo(recuo, recuo);
    g.lineTo(L - recuo, recuo);
    g.lineTo(L - recuo, A - PONTA - recuo * 0.35);
    g.lineTo(L / 2, A - recuo * 1.2);
    g.lineTo(recuo, A - PONTA - recuo * 0.35);
    g.closePath();
  }

  const artes = {};
  /* a arte plana do pano (também usada na imagem e no PDF) */
  function arte(c) {
    return artes[c] || (artes[c] = carregar(`assets/bandeiras/${ARQUIVO[c]}-emblema.png`).then((emblema) => {
      const tela = document.createElement("canvas");
      tela.width = L * 2;
      tela.height = A * 2;
      const g = tela.getContext("2d");
      g.scale(2, 2);                       // o desenho segue em 700 x 1500, com o dobro de pontos
      g.imageSmoothingQuality = "high";
      // a cor do pano é a do próprio emblema
      let cor = "#333";
      if (emblema) {
        const a = document.createElement("canvas");
        a.width = a.height = 450;
        const x = a.getContext("2d", { willReadFrequently: true });
        x.drawImage(emblema, 0, 0, 450, 450);
        const d = x.getImageData(70, 105, 12, 12).data;
        const m = [0, 1, 2].map((k) => { let s = 0; for (let i = k; i < d.length; i += 4) s += d[i]; return Math.round(s / (d.length / 4)); });
        cor = `rgb(${m.join()})`;
      }
      contorno(g, 0);
      g.save();
      g.clip();
      g.fillStyle = cor;
      g.fillRect(0, 0, L, A);
      // o desenho do próprio tecido, bem discreto
      g.strokeStyle = "rgba(255,235,190,.055)";
      g.lineWidth = 2;
      for (let y = -40; y < A + 40; y += 76) for (let x = (Math.round(y / 76) % 2) * 38; x < L + 40; x += 76) {
        g.beginPath();
        g.moveTo(x, y - 26); g.quadraticCurveTo(x + 6, y - 6, x + 22, y); g.quadraticCurveTo(x + 6, y + 6, x, y + 26);
        g.quadraticCurveTo(x - 6, y + 6, x - 22, y); g.quadraticCurveTo(x - 6, y - 6, x, y - 26);
        g.stroke();
      }
      const sombra = g.createLinearGradient(0, 0, 0, A);
      sombra.addColorStop(0, "rgba(0,0,0,.22)");
      sombra.addColorStop(0.3, "rgba(0,0,0,0)");
      sombra.addColorStop(0.7, "rgba(0,0,0,.02)");
      sombra.addColorStop(1, "rgba(0,0,0,.26)");
      g.fillStyle = sombra;
      g.fillRect(0, 0, L, A);
      g.restore();
      const ouro = g.createLinearGradient(0, 0, L, A);
      [["#8d6a2c", 0], ["#e9cd86", 0.25], ["#a07a36", 0.5], ["#f0d99b", 0.75], ["#8d6a2c", 1]].forEach(([k, p]) => ouro.addColorStop(p, k));
      g.strokeStyle = ouro;
      g.lineJoin = "miter";
      [[20, 14], [44, 4]].forEach(([recuo, largura]) => { g.lineWidth = largura; contorno(g, recuo); g.stroke(); });
      if (emblema) {
        const cx = L / 2, cy = 610, r = 268;
        g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = cor; g.fill();
        g.save();
        g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
        g.drawImage(emblema, cx - r - 4, cy - r - 4, r * 2 + 8, r * 2 + 8);
        g.restore();
        g.lineWidth = 11; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r + 20, 0, Math.PI * 2); g.stroke();
      }
      return tela;
    }));
  }

  const VERT = `#version 300 es
    in vec2 p;
    uniform float t, abre, forca, onde, sombra;
    out vec2 uv;
    out vec3 pos;
    out float rolo;
    const float H = ${(A / L).toFixed(5)};
    vec3 pano(vec2 q) {
      float y = q.y, solto = 0.25 + 0.75 * smoothstep(0.0, 0.8, y);
      // pregas verticais de tecido grosso
      float z = (sin(q.x * 17.0 + sin(t * 0.35) * 0.6 + y * 0.7) * 0.020 + sin(q.x * 7.5 - t * 0.55 + y * 1.6) * 0.024) * solto;
      // uma brisa que nunca para, e o mouse a engrossa aos poucos
      z += sin(y * 4.6 - t * 1.5 + q.x * 3.2) * 0.026 * y;
      z += forca * sin(y * 6.0 - t * 2.8 + (q.x - onde) * 3.5) * 0.055 * y * (0.45 + 0.55 * exp(-abs(q.x - onde) * 1.4));
      float x = q.x - 0.5 + sin(t * 1.05 - y * 2.4) * (0.008 + forca * 0.026) * y * y;
      float alto = y * H, fim = abre * H;
      if (alto > fim) {
        float r = 0.07 - 0.035 * clamp((alto - fim) / H, 0.0, 1.0);
        float a = (alto - fim) / r;
        z += r * (1.0 - cos(a));
        alto = fim + r * sin(a);
      }
      // limite de profundidade folgado: a soma das ondas não chega a ele
      return vec3(x, alto, clamp(z, -0.2, 0.2));
    }
    void main() {
      // a sombra na parede é o mesmo pano, um pouco maior, para a borda ficar macia
      vec2 q = p * (1.0 + sombra * vec2(0.16, 0.05)) - sombra * vec2(0.08, 0.0);
      uv = q;
      pos = pano(q);
      rolo = max(0.0, q.y - abre);
      float k = 1.0 / (1.0 - pos.z * 0.4);
      // margem segura: a tela de desenho é 8,6% mais alta e mais larga que o pano, então ele balança sem encostar na borda
      gl_Position = vec4((pos.x * k + sombra * 0.085) * 2.0 / 1.52, 1.0 - 2.0 * (pos.y * k + sombra * 0.07) / (H * 1.14), -pos.z * 0.5, 1.0);
    }`;
  const FRAG = `#version 300 es
    precision highp float;
    uniform sampler2D arte;
    uniform float t, sombra, abre;
    in vec2 uv;
    in vec3 pos;
    in float rolo;
    out vec4 saida;
    void main() {
      if (sombra > 0.5) {
        float x = min(uv.x, 1.0 - uv.x);
        float y = (1.0 - ${(PONTA / A).toFixed(5)} * abs(uv.x * 2.0 - 1.0) - uv.y) * ${(A / L).toFixed(5)};
        float a = smoothstep(-0.07, 0.07, min(x, y)) * step(uv.y, abre) * 0.62;
        saida = vec4(0.0, 0.0, 0.0, a);
        return;
      }
      vec4 base = texture(arte, uv);
      if (base.a < 0.5) discard;
      vec3 cr = cross(dFdx(pos), dFdy(pos));
      float comp = length(cr);
      vec3 n = comp > 1e-9 ? cr / comp : vec3(0.0, 0.0, 1.0);
      if (n.z < 0.0) n = -n;
      n.y = -n.y;
      float chama = 0.965 + 0.025 * sin(t * 7.3) + 0.015 * sin(t * 12.7);
      // duas luzes quentes de vela, de baixo e dos lados, e um resto de luar
      float a = max(dot(n, normalize(vec3(-0.75, -0.25, 0.6))), 0.0);
      float b = max(dot(n, normalize(vec3(0.7, -0.1, 0.65))), 0.0);
      vec3 luz = vec3(0.13, 0.12, 0.16) + vec3(1.0, 0.82, 0.58) * (a * a * 0.74 + b * b * 0.5) * chama + vec3(0.5, 0.55, 0.7) * max(n.y, 0.0) * 0.25;
      vec3 cor = base.rgb * luz;
      // o veludo brilha nas dobras vistas de lado
      cor += base.rgb * pow(max(1.0 - n.z, 0.0), 1.4) * 1.1;   // max: nas partes planas n.z passa de 1 por arredondamento e a conta virava pixel preto
      cor *= 0.55 + 0.45 * smoothstep(0.0, 0.07, uv.y);
      cor *= 1.0 - 0.28 * smoothstep(0.55, 1.0, uv.y);
      cor *= rolo > 0.0 ? 0.62 : 1.0;
      saida = vec4(cor, 1.0);
    }`;

  function tecido(canvas, imagem) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!gl) return null;
    const programa = gl.createProgram();
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      gl.attachShader(programa, s);
    }
    gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return null;
    gl.useProgram(programa);
    const NX = 70, NY = 120, v = [], idx = [];
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) v.push(i / NX, j / NY);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i, b = a + NX + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(programa, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagem);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
    gl.enable(gl.DEPTH_TEST);
    const u = {};
    ["t", "abre", "forca", "onde", "sombra"].forEach((n) => (u[n] = gl.getUniformLocation(programa, n)));

    let inicio = Infinity, visivel = false, rodando = false, antes = 0;
    // o mouse não dá tranco: só sobe ou desce, devagar, a força da ondulação
    let alvo = 0, forca = 0, onde = 0.5, ondeAlvo = 0.5, dentro = false, xAntes = null;
    function quadro(agora) {
      if (!canvas.isConnected) { rodando = false; soltar(); return; }
      if (!visivel) { rodando = false; return; }
      const dt = Math.min(0.033, (agora - antes) / 1000) || 0.016;
      antes = agora;
      // desenha com pelo menos 1,5 ponto por pixel, para as bordas e o texto ficarem nítidos
      const larg = Math.min(1600, Math.round(canvas.clientWidth * Math.max(1.5, Math.min(2, devicePixelRatio || 1)))), alt = Math.round(larg * (canvas.clientHeight / canvas.clientWidth || 1.6));
      if (canvas.width !== larg || canvas.height !== alt) { canvas.width = larg; canvas.height = alt; gl.viewport(0, 0, larg, alt); }
      alvo = Math.max(dentro ? 0.55 : 0, alvo * Math.pow(0.45, dt));
      forca += (alvo - forca) * Math.min(1, dt * 1.8);
      onde += (ondeAlvo - onde) * Math.min(1, dt * 2.5);
      const k = parado ? 1 : Math.min(1, Math.max(0, (agora - inicio) / 2600));
      // cai com o próprio peso e assenta
      const abre = k >= 1 ? 1.03 : k * k * (3 - 2 * k) * 1.03;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(u.t, parado ? 2 : agora / 1000);
      gl.uniform1f(u.abre, abre);
      gl.uniform1f(u.forca, forca);
      gl.uniform1f(u.onde, onde);
      // sem a sombra chapada na parede: só o pano (a luz das velas está no CSS)
      gl.uniform1f(u.sombra, 0);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      if (parado) { rodando = false; return; }
      requestAnimationFrame(quadro);
    }
    const acordar = () => { if (!rodando && visivel) { rodando = true; requestAnimationFrame(quadro); } };
    /* cada estandarte novo cria um contexto 3D; quando ele sai da página, o contexto é devolvido ao navegador
       (senão, refazendo o questionário várias vezes, o Chrome passa do limite de contextos e derruba os que estão em uso) */
    let solto = false;
    function soltar() {
      if (solto) return;
      solto = true;
      try { io.disconnect(); const e = gl.getExtension("WEBGL_lose_context"); if (e) e.loseContext(); } catch (e) { /* já perdido */ }
    }
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (!canvas.isConnected) soltar(); else acordar(); });
    io.observe(canvas);
    if (!parado) {
      canvas.addEventListener("pointermove", (e) => {
        const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
        ondeAlvo = Math.max(0, Math.min(1, (x - 0.5) * 1.52 + 0.5));
        if (xAntes !== null) alvo = Math.min(1, alvo + Math.abs(x - xAntes) * 2.2);
        xAntes = x;
        dentro = true;
      });
      canvas.addEventListener("pointerleave", () => { dentro = false; xAntes = null; });
    }
    return {
      soltar,
      desenrolar(atraso = 0) {
        inicio = performance.now() + atraso;
        if (!parado) setTimeout(() => (alvo = 0.6), atraso + 2300);
        acordar();
      },
    };
  }

  /* devolve o estandarte, ainda enrolado; desenrolar() o solta */
  function criar(c, descricao) {
    const caixa = document.createElement("div");
    caixa.className = "bandeira";
    caixa.setAttribute("role", "img");
    caixa.setAttribute("aria-label", descricao);
    caixa.innerHTML = '<canvas class="pano-vivo" aria-hidden="true"></canvas><img class="mastro" src="assets/salao/mastro.webp" alt="" width="1500" height="360">';
    const canvas = caixa.querySelector("canvas");
    let pano = null, pedido = null;
    arte(c).then((tela) => {
      pano = tecido(canvas, tela);
      if (!pano) { tela.className = "pano-parado"; canvas.replaceWith(tela); return; }
      if (pedido !== null) pano.desenrolar(pedido);
    });
    caixa.desenrolar = (atraso) => { pedido = atraso; if (pano) pano.desenrolar(atraso); };
    // devolve o contexto 3D ao navegador (chamado quando o estandarte é trocado por outro)
    caixa.descartar = () => { pedido = null; if (pano && pano.soltar) pano.soltar(); };
    return caixa;
  }

  window.Bandeira = { criar, arte };
})();

;
/* Seis velas flutuantes sobre a mesa do chapéu: cada resposta acende uma.
   Tudo é desenhado num único canvas: o corpo das velas, a chama (que treme sozinha),
   a luz que cai no ambiente, o balanço quando o chapéu se irrita e a poeira que cai. */
(function () {
  const secao = document.querySelector("#selecao");
  const palco = secao && secao.querySelector(".palco-chapeu");
  if (!palco) return;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "velas-quiz";
  canvas.setAttribute("aria-hidden", "true");
  const g = canvas.getContext("2d");
  if (!g) return;
  palco.append(canvas);

  const corpo = new Image();
  corpo.src = "assets/salao/vela.webp";
  const ASPECTO = 4;                         // o sprite tem 1 de largura para 4 de altura
  const PAVIO = 0.135;                       // altura do pavio, em fração do sprite

  /* x, y do centro do topo e altura, tudo em larguras do palco */
  // três à esquerda e três à direita; nenhuma na frente do chapéu (que ocupa o meio e a ponta curva, até x 0,72)
  const LADOS = [
    { x: 0.075, y: 0.20, h: 0.19, fase: 0.0, periodo: 5.1 },
    { x: 0.185, y: 0.045, h: 0.15, fase: 1.7, periodo: 4.3 },
    { x: 0.30, y: 0.07, h: 0.12, fase: 3.1, periodo: 5.6 },
    { x: 0.855, y: 0.03, h: 0.13, fase: 0.8, periodo: 4.7 },
    { x: 0.925, y: 0.17, h: 0.175, fase: 2.4, periodo: 5.3 },
    { x: 0.885, y: 0.335, h: 0.12, fase: 4.0, periodo: 4.1 },
  ];
  // no celular e em telas estreitas segue o desenho de antes (a versão mobile não é tocada nesta rodada)
  const ANTIGAS = [LADOS[0], LADOS[1], LADOS[2],
    { x: 0.80, y: 0.03, h: 0.13, fase: 0.8, periodo: 4.7 }, { x: 0.905, y: 0.17, h: 0.175, fase: 2.4, periodo: 5.3 },
    { x: 0.46, y: -0.045, h: 0.11, fase: 4.0, periodo: 4.1 }];
  const VELAS = (matchMedia("(max-width: 960px), (pointer: coarse)").matches ? ANTIGAS : LADOS).map((v) => ({ ...v, ang: 0, vel: 0, acesa: 0, chama: 0, brasa: 0, fumaca: false, alvo: 0, desde: 0, semente: Math.random() * 100 }));

  const poeira = [];
  let L = 0, A = 0, W = 0, X0 = 0, dpr = 1, visivel = false, rodando = false, antes = 0, aparecer = 0, aparecendo = 1;

  function medir() {
    L = palco.clientWidth;
    // o canvas passa das bordas do palco: o brilho das velas não pode ser cortado em linha reta
    X0 = L * 0.35;
    W = L + X0 * 2;
    A = palco.clientHeight * 1.15 + L * 0.3;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(A * dpr);
    canvas.style.cssText = `left:${-X0}px;width:${W}px;height:${A}px`;
  }

  /* ruído de verdade (valor suave, não senoide): irregular, sem repetir um ritmo */
  const hash = (n, s) => { const q = Math.sin(n * 127.1 + s * 311.7) * 43758.5453; return q - Math.floor(q); };
  function ruido1(x, s) {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return (hash(i, s) * (1 - u) + hash(i + 1, s) * u) * 2 - 1;
  }
  const ruido = (t, s) => ruido1(t * 2.3, s) * 0.5 + ruido1(t * 5.9 + 10, s) * 0.3 + ruido1(t * 13.1 + 20, s) * 0.2;
  const limitar = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

  const fumacas = [];

  /* a chama: gota com ponta fina, base azulada junto ao pavio, miolo claro, halo; tamanho, ponta e brilho vacilam por ruído */
  function chama(x, y, alto, larg, lean, forca, t, s) {
    if (forca <= 0.01) return;
    // de vez em quando ela "respira" fundo e quase some, como numa corrente de ar
    const vacilo = 0.9 + 0.16 * ruido(t * 0.9, s) - 0.16 * Math.max(0, -ruido1(t * 1.1, s + 50) - 0.45) * 2.2;
    const f = alto * vacilo * forca;
    const w = larg * (0.92 + 0.12 * ruido(t * 1.1, s + 4)) * (0.5 + 0.5 * forca);
    const ponta = lean + ruido(t * 0.7, s + 9) * w * 0.9 * forca;
    // brilho em volta da chama (suave, sem borda)
    const cy = y - f * 0.5;
    const halo = g.createRadialGradient(x, cy, 0, x, cy, f * 2.6);
    const br = (0.3 + 0.06 * ruido(t * 1.4, s + 2)) * Math.min(1, forca * 1.2);
    halo.addColorStop(0, `rgba(255, 176, 80, ${br})`);
    halo.addColorStop(0.35, `rgba(255, 140, 50, ${br * 0.38})`);
    halo.addColorStop(1, "rgba(255, 110, 30, 0)");
    g.fillStyle = halo;
    g.fillRect(x - f * 3, y - f * 3.2, f * 6, f * 5.6);
    const gota = (k, mais) => {
      const a = f * k, b = w * k * (mais || 1), px = x + ponta * k, base = y + f * 0.02 * k;
      g.beginPath();
      g.moveTo(px, base - a);
      g.bezierCurveTo(x + b * 0.2 + ponta * k * 0.3, base - a * 0.74, x + b * 1.05, base - a * 0.4, x + b * 0.92, base - a * 0.13);
      g.bezierCurveTo(x + b * 0.82, base + a * 0.08, x + b * 0.4, base + a * 0.15, x, base + a * 0.15);
      g.bezierCurveTo(x - b * 0.4, base + a * 0.15, x - b * 0.82, base + a * 0.08, x - b * 0.92, base - a * 0.13);
      g.bezierCurveTo(x - b * 1.05, base - a * 0.4, x - b * 0.2 + ponta * k * 0.3, base - a * 0.74, px, base - a);
      g.closePath();
      return [base, a];
    };
    // 1) corpo laranja, transparente na ponta
    let [base, a] = gota(1);
    let gr = g.createLinearGradient(0, base + a * 0.15, 0, base - a);
    gr.addColorStop(0, "rgba(255, 120, 30, 0.95)");
    gr.addColorStop(0.45, "rgba(255, 150, 40, 0.9)");
    gr.addColorStop(1, "rgba(255, 110, 20, 0.0)");
    g.fillStyle = gr; g.fill();
    // 2) camada amarela
    [base, a] = gota(0.72, 0.8);
    gr = g.createLinearGradient(0, base + a * 0.15, 0, base - a);
    gr.addColorStop(0, "rgba(255, 205, 90, 1)");
    gr.addColorStop(0.6, "rgba(255, 222, 130, 0.9)");
    gr.addColorStop(1, "rgba(255, 200, 80, 0.0)");
    g.fillStyle = gr; g.fill();
    // 3) núcleo claro, mais baixo
    [base, a] = gota(0.4, 0.62);
    gr = g.createLinearGradient(0, base + a * 0.15, 0, base - a);
    gr.addColorStop(0, "rgba(255, 252, 235, 1)");
    gr.addColorStop(0.7, "rgba(255, 246, 210, 0.85)");
    gr.addColorStop(1, "rgba(255, 238, 190, 0.0)");
    g.fillStyle = gr; g.fill();
    // 4) a base azulada, colada ao pavio
    const az = g.createRadialGradient(x, y - f * 0.03, 0, x, y - f * 0.03, w * 0.55);
    az.addColorStop(0, `rgba(110, 150, 255, ${0.5 * forca})`);
    az.addColorStop(1, "rgba(110, 150, 255, 0)");
    g.fillStyle = az;
    g.fillRect(x - w, y - f * 0.2 - w, w * 2, w * 2);
  }

  /* o brilho de brasa no pavio: só um ponto quente com halo macio (nunca um círculo de borda dura) */
  function brasa(x, y, r, k, t, s) {
    if (k <= 0.01) return;
    const piscar = 0.8 + 0.2 * ruido(t * 3, s);
    const gr = g.createRadialGradient(x, y, 0, x, y, r * 2.6);
    gr.addColorStop(0, `rgba(255, 225, 160, ${0.95 * k * piscar})`);
    gr.addColorStop(0.18, `rgba(255, 140, 50, ${0.75 * k * piscar})`);
    gr.addColorStop(0.55, `rgba(230, 70, 20, ${0.22 * k})`);
    gr.addColorStop(1, "rgba(200, 50, 10, 0)");
    g.fillStyle = gr;
    g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  }

  /* fio de fumaça: uma linha fina que sobe, ondula por ruído e some */
  function fumaca(agora) {
    g.save();
    g.lineCap = "round";
    for (let k = fumacas.length - 1; k >= 0; k--) {
      const m = fumacas[k], idade = (agora - m.nasceu) / 1000;
      if (idade > m.vida) { fumacas.splice(k, 1); continue; }
      const cresce = Math.min(1, idade / 1.4), alto = L * 0.17 * (1 - Math.pow(1 - cresce, 2)), fade = Math.pow(1 - idade / m.vida, 1.4);
      const passos = 16;
      let px = m.x, py = m.y;
      for (let i = 1; i <= passos; i++) {
        const u = i / passos, y = m.y - alto * u;
        const x = m.x + (ruido1(u * 2.2 + idade * 0.55, m.s) * 0.9 + ruido1(u * 5 + idade * 0.9, m.s + 3) * 0.3) * L * 0.022 * (0.3 + u);
        g.strokeStyle = `rgba(205, 205, 212, ${0.2 * fade * (1 - u * 0.85) * Math.min(1, u * 6)})`;
        g.lineWidth = Math.max(0.6, L * 0.0016 * (1 + u * 1.6));
        g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
        px = x; py = y;
      }
    }
    g.restore();
  }

  function desenhar(agora, dt) {
    g.setTransform(dpr, 0, 0, dpr, X0 * dpr, 0);
    g.clearRect(-X0, 0, W, A);
    g.globalAlpha = aparecer;
    const t = agora / 1000;
    const topo = A - palco.clientHeight;           // o canvas começa acima do palco
    let acesas = 0;
    VELAS.forEach((v) => {
      // a vela boia, balança e volta ao prumo
      const fase = t * (Math.PI * 2) / v.periodo + v.fase;
      const sobe = parado ? 0 : Math.sin(fase) * L * 0.007;
      v.vel += (-v.ang * 26 - v.vel * 2.2) * dt;
      v.ang += v.vel * dt;
      const inc = (parado ? 0 : Math.sin(fase * 0.7) * 0.018) + v.ang;
      /* a ignição, em três tempos: brasa no pavio (0 a 0,35 s), a chama nasce pequena na ponta e cresce
         com vacilo (até 1,6 s); ao apagar, a chama míngua rápido, fica uma brasa e sobe fumaça */
      if (v.alvo) {
        const ms = agora - v.desde, u = limitar((ms - 350) / 1300);
        v.chama = parado ? 1 : (1 - Math.pow(1 - u, 3)) + 0.09 * Math.sin(u * Math.PI) * (1 - u) + (u > 0 && u < 1 ? 0.05 * ruido1(ms * 0.02, v.semente) : 0);
        v.brasa = ms < 350 ? (ms / 350) * 0.95 : Math.max(0, 0.95 * (1 - (ms - 350) / 1100));
      } else {
        v.chama = Math.max(0, v.chama - dt * 4.5);
        v.brasa = Math.max(0, v.brasa - dt * 0.6);
      }
      v.acesa = limitar(v.chama, 0, 1);
      if (v.chama < 0.003) v.chama = 0;
      acesas += v.acesa;
      const h = L * v.h, w = h / ASPECTO;
      const cx = L * v.x, cy = topo + L * v.y + sobe;
      const sen = Math.sin(inc), cos = Math.cos(inc), pav = h * PAVIO;
      if (v.fumaca) {
        // posição do pavio no canvas, para a fumaça nascer dele
        fumacas.push({ x: cx - sen * pav, y: cy + cos * pav, nasceu: agora, vida: 2.6 + Math.random() * 0.8, s: Math.random() * 100 });
        v.fumaca = false;
      }
      g.save();
      g.translate(cx, cy);
      g.rotate(inc);
      g.globalAlpha = aparecer * (0.5 + 0.5 * v.acesa);
      if (corpo.complete && corpo.naturalWidth) g.drawImage(corpo, -w / 2, 0, w, h);
      g.globalAlpha = aparecer;
      // luz da própria vela sobre o ambiente: se espalha com a chama e cintila com ela
      const luz = v.acesa * (0.84 + 0.16 * ruido(t * 1.3, v.semente)) + v.brasa * 0.12;
      if (luz > 0.01) {
        g.globalCompositeOperation = "lighter";
        const r = L * 0.3 * (0.55 + 0.45 * v.acesa);
        const a = g.createRadialGradient(0, pav, 0, 0, pav, r);
        a.addColorStop(0, `rgba(255, 176, 84, ${0.22 * luz})`);
        a.addColorStop(0.45, `rgba(255, 140, 50, ${0.07 * luz})`);
        a.addColorStop(1, "rgba(255, 120, 30, 0)");
        g.fillStyle = a;
        g.fillRect(-r, pav - r, r * 2, r * 2);
        g.globalCompositeOperation = "source-over";
      }
      if (v.brasa > 0.01) brasa(0, pav, w * 0.5, v.brasa, t, v.semente);
      if (v.chama > 0.01) chama(0, pav, h * 0.2, w * 0.36, Math.sin(fase * 1.3) * w * 0.05 - v.vel * w * 0.5, v.acesa, t, v.semente);
      g.restore();
    });
    fumaca(agora);
    // poeira que cai no ar morno
    g.globalAlpha = 1;
    for (let k = poeira.length - 1; k >= 0; k--) {
      const p = poeira[k];
      p.vida -= dt;
      if (p.vida <= 0) { poeira.splice(k, 1); continue; }
      p.vx += (Math.sin(t * 2 + p.s) * 14 - p.vx) * dt * 1.4;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 38 * dt;
      p.vy *= 1 - dt * 0.9;
      const a = Math.min(1, p.vida / 0.7) * Math.min(1, (p.total - p.vida) / 0.15) * p.o;
      g.fillStyle = `rgba(${p.c}, ${a})`;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }
    return acesas;
  }

  function quadro(agora) {
    if (!visivel) { rodando = false; return; }
    const dt = Math.min(0.05, (agora - antes) / 1000) || 0.016;
    antes = agora;
    aparecer += ((aparecendo ? 1 : 0) - aparecer) * Math.min(1, dt * 3.2);
    if (aparecer < 0.004 && !aparecendo) aparecer = 0;
    const acesas = desenhar(agora, dt);
    secao.style.setProperty("--velas", (acesas / VELAS.length).toFixed(3));
    const emMovimento = poeira.length || fumacas.length || VELAS.some((v) => Math.abs(v.vel) > 0.01 || Math.abs(v.ang) > 0.002 || Math.abs(v.acesa - v.alvo) > 0.004 || v.brasa > 0.01 || (v.alvo && v.chama < 1));
    if (aparecer > 0 && (acesas > 0 || emMovimento || aparecendo)) requestAnimationFrame(quadro);
    else if (aparecer > 0 || emMovimento) requestAnimationFrame(quadro);
    else { rodando = false; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); }
  }
  function acordar() {
    if (rodando || !visivel) return;
    rodando = true;
    antes = performance.now();
    requestAnimationFrame(quadro);
  }

  window.Velas = {
    /* mostra ou esconde as seis, apagadas */
    mostrar(sim) { aparecendo = sim ? 1 : 0; if (!sim) VELAS.forEach((v) => { v.alvo = 0; }); acordar(); },
    /* n velas acesas, da primeira à última */
    acender(n) {
      VELAS.forEach((v, i) => {
        const quer = i < n ? 1 : 0;
        if (quer && !v.alvo) v.desde = performance.now();
        if (!quer && v.alvo && v.chama > 0.25 && !parado) { v.fumaca = true; v.brasa = 0.7; }
        v.alvo = quer;
      });
      acordar();
    },
    /* o chapéu se irritou: as velas balançam e as chamas se agitam */
    balancar(forca = 1) {
      if (parado) return;
      VELAS.forEach((v, i) => { v.vel += (i % 2 ? 1 : -1) * (2.4 + Math.random() * 1.6) * forca; });
      acordar();
    },
    poeira(quantas = 24) {
      quantas = Math.min(quantas, Math.max(0, 90 - poeira.length));
      if (parado) return;
      for (let i = 0; i < quantas; i++) {
        const topo = A - palco.clientHeight;
        const total = 1.6 + Math.random() * 1.8;
        poeira.push({
          x: L * (0.18 + Math.random() * 0.62), y: topo + L * (-0.02 + Math.random() * 0.22),
          vx: (Math.random() - 0.5) * 24, vy: 8 + Math.random() * 30, r: 0.7 + Math.random() * 1.7,
          o: 0.35 + Math.random() * 0.5, c: Math.random() < 0.6 ? "226, 196, 146" : "255, 224, 170", s: Math.random() * 10, vida: total, total,
        });
      }
      acordar();
    },
  };

  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; acordar(); }).observe(palco);
  new ResizeObserver(() => { medir(); acordar(); }).observe(palco);
  corpo.addEventListener("load", acordar);
  medir();
})();

;
/* A seleção: nome, seis perguntas que dependem das respostas, resultado e
   lembranças para guardar. Nada sai do aparelho. */
(function () {
  const secao = document.querySelector("#selecao");
  if (!secao) return;
  const quadro = secao.querySelector(".chapeu-quadro");
  const SITE = /(github\.io$|^hugobatalhoti\.com\.br$)/.test(location.hostname) ? (location.host + location.pathname).replace(/\/(index\.html)?$/, "") : "carta.hugobatalhoti.com.br";
  let nome = "", respostas = [], aviso;

  const criar = (tag, atributos = {}, ...filhos) => {
    const e = document.createElement(tag);
    Object.entries(atributos).forEach(([k, v]) => (k.startsWith("on") ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v)));
    e.append(...filhos);
    return e;
  };
  const icone = (n) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "icone");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = `<use href="#i-${n}"/>`;
    return s;
  };
  const botao = (texto, acao, classe = "acao", ic) => criar("button", { type: "button", class: classe, onclick: acao }, ...(ic ? [icone(ic), texto] : [texto]));
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* faíscas que saltam das bordas de um botão */
  function faiscas(alvo, quantas, alcance) {
    if (parado) return;
    const larg = alvo.offsetWidth, alt = alvo.offsetHeight;
    for (let i = 0; i < quantas; i++) {
      const f = criar("i", { class: "faisca", "aria-hidden": "true" });
      const a = (i / quantas) * Math.PI * 2 + Math.random() * 0.5;
      const x = larg / 2 + Math.cos(a) * larg * 0.46, y = alt / 2 + Math.sin(a) * alt * 0.46;
      const d = alcance * (0.35 + Math.random() * 0.65), t = 0.5 + Math.random();
      f.style.left = x + "px";
      f.style.top = y + "px";
      alvo.append(f);
      f.animate([
        { transform: `translate(-50%,-50%) scale(${t})`, opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 14}px)) scale(0)`, opacity: 0 },
      ], { duration: 520 + Math.random() * 420, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" }).onfinish = () => f.remove();
    }
  }
  /* brilho contínuo: nascem e morrem devagar nas bordas enquanto o botão existir */
  function cintilar(alvo) {
    if (parado) return;
    let jaEsteve = false;
    const relogio = setInterval(() => {
      if (!alvo.isConnected) { if (jaEsteve) clearInterval(relogio); return; }
      jaEsteve = true;
      const r = alvo.getBoundingClientRect();
      if (document.hidden || r.bottom < 0 || r.top > innerHeight) return;
      const f = criar("i", { class: "faisca", "aria-hidden": "true" });
      const a = Math.random() * Math.PI * 2;
      const x = alvo.offsetWidth * (0.5 + Math.cos(a) * 0.48), y = alvo.offsetHeight * (0.5 + Math.sin(a) * 0.5);
      const dx = Math.cos(a) * (10 + Math.random() * 34), dy = Math.sin(a) * (10 + Math.random() * 28) - 8;
      const t = 0.45 + Math.random() * 0.8;
      f.style.left = x + "px";
      f.style.top = y + "px";
      alvo.append(f);
      f.animate([
        { transform: "translate(-50%,-50%) scale(0)", opacity: 0 },
        { transform: `translate(calc(-50% + ${dx * 0.4}px), calc(-50% + ${dy * 0.4}px)) scale(${t})`, opacity: 0.95, offset: 0.4 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0)`, opacity: 0 },
      ], { duration: 1500 + Math.random() * 1100, easing: "ease-in-out", fill: "both" }).onfinish = () => f.remove();
    }, 110);
  }
  const velas = (acao, ...a) => window.Velas && window.Velas[acao](...a);

  const pontos = () => respostas.reduce((t, r) => (t[r.casa]++, t), { g: 0, s: 0, c: 0, l: 0 });

  function lider() {
    const t = pontos(), maior = Math.max(...Object.values(t));
    // no empate, pesa a escolha mais recente
    for (let i = respostas.length - 1; i >= 0; i--) if (t[respostas[i].casa] === maior) return respostas[i].casa;
    return "g";
  }

  function proxima() {
    const n = respostas.length;
    if (n < PERGUNTAS.comuns.length) return PERGUNTAS.comuns[n];
    if (n < 6) {
      const usadas = new Set(respostas.map((r) => r.pergunta));
      const dela = PERGUNTAS[lider()].find((q) => !usadas.has(q.texto));
      return dela || Object.values(PERGUNTAS).flat().find((q) => q.texto && !usadas.has(q.texto));
    }
    const t = pontos(), maior = Math.max(...Object.values(t));
    const empatadas = Object.keys(t).filter((c) => t[c] === maior);
    if (n === 6 && empatadas.length > 1) {
      return { ...PERGUNTAS.desempate, opcoes: PERGUNTAS.desempate.opcoes.filter(([c]) => empatadas.includes(c)) };
    }
    return null;
  }

  function mostrar(...filhos) {
    quadro.replaceChildren(...filhos);
    const foco = quadro.querySelector("[data-foco]");
    if (foco) foco.focus({ preventScroll: true });
  }

  /* o chapéu: reage com o rosto e "fala" o que aparece escrito */
  const chapeu = (acao, ...args) => window.Chapeu && window.Chapeu[acao](...args);
  // uma reação diferente para cada resposta
  const REACOES = ["curioso", "ironico", "surpreso", "desconfiado", "feliz", "resmungo", "pensando"];
  const FALAS = {
    nome: ["Muito bem, {nome}. Vamos ver o que há aí dentro.", "{nome}. Já ouvi nomes piores. Poucos.", "Hum, {nome}. Segure firme, sua cabeça é apertada.", "{nome}, é? Promete não pensar bobagem enquanto eu olho.", "Anotado, {nome}. Não que eu saiba escrever."],
    resposta: ["Interessante. Ou preocupante.", "Ah, é? Quem diria.", "Hum. Isso explica o cabelo.", "Resposta corajosa. Ou distraída.", "Já vi gente pensar mais antes disso.", "Anotado. Contra você, talvez.", "Continue, está ficando divertido."],
    voltar: ["Mudou de ideia? Eu vi a primeira resposta.", "Voltando atrás. Muito corajoso.", "Pode trocar. Eu finjo que não ouvi.", "Indecisão também diz muito sobre alguém.", "Vá lá, mais uma chance. Só mais uma."],
    pensando: ["Difícil. Muito difícil. Deixe-me ver…", "Calma. Estou revirando as suas gavetas.", "Hum. Há talento aqui. Escondido, mas há.", "Onde eu coloco você, onde eu coloco…", "Silêncio na cabeça, por favor. Estou trabalhando."],
    refazer: ["De novo? Eu não erro, sabia?", "Não gostou? Reclame com a sua cabeça.", "Outra vez. Vou cobrar hora extra.", "Quer mudar de casa pela janela? Está bem.", "Segunda opinião do mesmo chapéu. Genial."],
    // a escalada de quando alguém cutuca o chapéu: reclama, fica bravo, a mesa vibra, o tapa, o aviso
    reclamar: ["Ei! Sou um chapéu, não um botão de elevador.", "Cuidado. Este couro é mais velho que a sua família inteira.", "Foi um toque ou um espirro com o dedo?", "Ah, claro, bata no chapéu. É assim que se trata a sabedoria?", "Um chapéu sábio ignora cutucadas. Eu não sou tão sábio assim.", "Pois não? Estou ocupado sendo antigo."],
    bravo: ["Chega de cutucar! Já li mentes mais educadas que a sua.", "Isso está me irritando. E eu aguento séculos de cabeças.", "Tenho prazo e reputação. Você está estragando os dois.", "Se eu tivesse braços, esta conversa já teria acabado.", "Quanta energia! Guarde um pouco para as suas respostas."],
    vibrando: ["Está sentindo a mesa tremer? Sou eu, perdendo a paciência.", "Estou vibrando de raiva. Literalmente. Olhe a mesa.", "As velas estão assustadas. Eu também estaria no lugar delas.", "Mais um pouco e eu rolo daqui só para fugir de você."],
    tapa: ["Toma! Isso é por todos os toques.", "PLAF! Agora fique quieto.", "Pronto. Você levou um tapa de chapéu. É raro. Guarde de lembrança."],
    aviso: ["Mais um toque e eu te levo de volta ao início."],
    eavisei: ["Eu avisei."],
  };
  const ultima = {};
  // sorteia sem repetir a anterior do mesmo tipo
  function sortear(tipo) {
    const lista = FALAS[tipo];
    let i = 0;
    // com uma frase só não há o que sortear (antes, aqui, o laço nunca terminava e a aba congelava)
    if (lista.length > 1) { i = Math.floor(Math.random() * (lista.length - 1)); if (i >= ultima[tipo]) i++; }
    ultima[tipo] = i;
    return lista[i].replace("{nome}", nome);
  }
  const balao = secao.querySelector(".chapeu-susto");
  let some, troca;
  /* o balão sai e volta com suavidade quando a fala muda */
  function balaoDiz(frase) {
    clearTimeout(troca);
    const por = () => {
      balao.textContent = frase;
      balao.classList.add("falando");
    };
    if (!balao.classList.contains("falando")) return por();
    balao.classList.remove("falando");
    troca = setTimeout(por, parado ? 0 : 230);
  }
  function dizer(tipo, expressao) {
    if (secao.classList.contains("suspense")) return "";
    const frase = sortear(tipo);
    balaoDiz(frase);
    if (expressao) chapeu("reagir", expressao, 2200);
    chapeu("falar", frase);
    clearTimeout(some);
    some = setTimeout(() => balao.classList.remove("falando"), Math.max(2600, frase.length * 62));
    return frase;
  }
  const calar = () => { clearTimeout(some); clearTimeout(troca); balao.classList.remove("falando"); };
  /* a escalada: 1-2 reclama · 3-4 bravo · 5-6 a mesa vibra · 7 o tapa · 8 o aviso · 9 volta ao início.
     A cada toque caem floquinhos de poeira; as velas balançam */
  let toques = 0, esfria, indo = false;
  /* as animações de tremor e vibração ficam guardadas: a nova cancela a anterior, nunca se acumulam */
  let tremores = [];
  const guardar = (anims) => { tremores = tremores.filter((a) => a.playState === "running"); tremores.push(...anims); };
  const limparTremores = () => { tremores.forEach((a) => a.cancel()); tremores = []; };
  function tremer(forca) {
    if (parado) return;
    limparTremores();
    const alvos = palco.querySelectorAll(".mesa, .chapeu-3d, .chapeu");
    const a = 3 + forca * 7;
    const passos = [0, -1, 0.9, -0.7, 0.6, -0.4, 0.25, -0.12, 0].map((k, i, l) => ({ transform: `translate(${(k * a).toFixed(2)}px, ${(Math.abs(k) * a * 0.35 * (i % 2 ? -1 : 1)).toFixed(2)}px) rotate(${(k * forca * 0.35).toFixed(3)}deg)`, offset: i / (l.length - 1) }));
    guardar([...alvos].map((e) => e.animate(passos, { duration: 560 + forca * 340, easing: "ease-out" })));
  }
  function dito(tipo, expressao, ms) {
    const frase = sortear(tipo);
    balaoDiz(frase);
    chapeu("reagir", expressao, ms || 2600);
    chapeu("falar", frase);
    clearTimeout(some);
    some = setTimeout(() => balao.classList.remove("falando"), Math.max(2800, frase.length * 66));
    return frase;
  }
  /* a mesa e o chapéu vibram rápido, de raiva */
  function vibrar(ms, a) {
    if (parado) return;
    limparTremores();
    guardar([...palco.querySelectorAll(".mesa, .chapeu-3d, .chapeu")].map((e) => e.animate(
      [{ transform: `translate(${a}px, 0)` }, { transform: `translate(${-a}px, ${a * 0.4}px)` }],
      { duration: 52, iterations: Math.min(40, Math.round(ms / 52)), easing: "linear" })));
  }
  /* o tapa: a tela inteira da seleção leva o tranco */
  function tapa() {
    if (parado) return;
    const marca = criar("i", { "aria-hidden": "true" });
    Object.assign(marca.style, { position: "absolute", inset: "0", zIndex: "30", pointerEvents: "none", background: "radial-gradient(circle at 50% 55%, rgba(255,240,210,.55), rgba(255,230,190,.12) 60%, transparent)" });
    secao.append(marca);
    marca.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-out" }).onfinish = () => marca.remove();
    secao.animate([0, -1, 0.85, -0.7, 0.55, -0.4, 0.25, -0.12, 0].map((k, i, l) => ({ transform: `translate(${(k * 22).toFixed(1)}px, ${(-Math.abs(k) * 8).toFixed(1)}px) rotate(${(k * 0.7).toFixed(2)}deg)`, offset: i / (l.length - 1) })), { duration: 640, easing: "ease-out" });
  }
  /* o desfecho: a página volta ao início, na hero, com a carta fechada (a transição de tinta do menu) */
  function reiniciar() {
    if (indo) return;
    indo = true;
    toques = 0;
    dito("eavisei", "decisao", 1400);
    clearTimeout(esfria);
    limparTremores();
    // desmonte completo: a tinta cobre a tela e a página é recarregada do zero (nada do estado antigo sobra:
    // animações, ouvintes, texturas e contextos 3D são todos descartados pelo navegador)
    setTimeout(() => {
      const recarregar = () => { try { history.scrollRestoration = "manual"; } catch (e) {} scrollTo(0, 0); location.reload(); return new Promise(() => {}); };
      if (window.Portal) window.Portal.ir(innerWidth / 2, innerHeight * 0.55, recarregar); else recarregar();
    }, 1100);
  }
  let ultimoToque = 0;
  function cutucar() {
    if (secao.classList.contains("suspense") || indo) return;
    // toques muito seguidos (menos de 260 ms) contam como um só
    const agora = performance.now();
    if (agora - ultimoToque < 260) return;
    ultimoToque = agora;
    toques++;
    clearTimeout(esfria);
    esfria = setTimeout(() => { toques = 0; }, 6000);
    // a cada toque, floquinhos de poeira (mais, conforme a raiva cresce)
    velas("poeira", toques < 3 ? 6 : Math.min(34, 10 + toques * 3));
    if (toques <= 2) { velas("balancar", 0.25); return dito("reclamar", "resmungo", 2200); }
    if (toques <= 4) { dito("bravo", "bravo"); tremer(0.4 + (toques - 3) * 0.2); return velas("balancar", 0.7); }
    if (toques <= 6) { dito("vibrando", "bravo", 3000); vibrar(1500 + (toques - 5) * 600, 2.2 + (toques - 5) * 1.2); return velas("balancar", 1); }
    if (toques === 7) { dito("tapa", "anuncio", 2400); tapa(); velas("balancar", 1.6); return velas("poeira", 40); }
    if (toques === 8) { vibrar(900, 2); return dito("aviso", "decisao", 3200); }
    reiniciar();
  }
  chapeu("cutucado", cutucar);

  const tela = document.querySelector("#resultado");
  const palco = secao.querySelector(".palco-chapeu");
  let relogios = [], zoom = null, zoom2 = null, sorteada = null;
  const depois = (ms, fn) => relogios.push(setTimeout(fn, ms));
  function irAte(alvo) {
    if (window.Passos && window.Passos.para(alvo)) return;
    if (window.abertura) window.abertura.lenis.scrollTo(alvo, { force: true, duration: parado ? 0 : 1.1 });
    else alvo.scrollIntoView({ behavior: parado ? "auto" : "smooth" });
  }
  function aliviar() {
    relogios.forEach(clearTimeout);
    relogios = [];
    secao.classList.remove("suspense", "decidido");
    if (zoom) { zoom.cancel(); zoom = null; }
    if (zoom2) { zoom2.cancel(); zoom2 = null; }
  }

  function comecar(deNovo) {
    respostas = [];
    sorteada = null;
    aliviar();
    secao.classList.remove("perguntando");
    secao.removeAttribute("data-casa");
    velas("acender", 0);
    velas("mostrar", true);
    if (!tela.hidden) {
      // sai da tela do resultado antes de recolhê-la
      irAte(secao);
      setTimeout(() => {
        tela.hidden = true;
        const velho = tela.querySelector(".estandarte .bandeira");
        if (velho && velho.descartar) velho.descartar();
        tela.querySelector(".estandarte").replaceChildren();
        if (window.abertura) window.abertura.lenis.resize();
      }, 1500);
    }
    if (deNovo === true) dizer("refazer", "ironico"); else calar();
    const campo = criar("input", { type: "text", id: "nome-bruxo", maxlength: "24", autocomplete: "off", placeholder: "Seu nome" });
    campo.value = nome;
    campo.addEventListener("focus", () => chapeu("reagir", "ouvindo", 60000));
    campo.addEventListener("blur", () => chapeu("reagir", "neutro"));
    campo.addEventListener("input", () => { chapeu("reagir", campo.value.length > 12 ? "surpreso" : "ouvindo", 60000); chapeu("olhar"); });
    const botaoMagico = criar("button", { type: "submit", class: "magico" }, criar("span", { class: "magico-miolo" }, icone("chapeu"), "Colocar o chapéu"));
    cintilar(botaoMagico);
    // o giro da borda só roda enquanto o botão está na tela
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => botaoMagico.classList.toggle("vivo", e.isIntersecting)).observe(botaoMagico);
    else botaoMagico.classList.add("vivo");
    const form = criar("form", { class: "chapeu-form" },
      criar("label", { for: "nome-bruxo" }, "Como devo chamar você?"),
      campo,
      botaoMagico);
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      nome = campo.value.trim();
      if (!nome) { campo.focus(); return; }
      campo.blur();   // fecha o teclado do celular antes de mostrar as perguntas
      chapeu("reagir", "feliz", 1400);
      dizer("nome");
      if (parado) return perguntar(true);
      if (botaoMagico.classList.contains("lancado")) return;
      botaoMagico.classList.add("lancado");
      secao.classList.add("pensando");
      faiscas(botaoMagico, 42, 150);
      setTimeout(() => { secao.classList.remove("pensando"); perguntar(true); }, 720);
    });
    mostrar(criar("p", { class: "fala" }, "“Hum. Mais uma cabeça. Preciso de um nome.”"), form,
      criar("p", { class: "nota" }, "Seu nome fica só neste aparelho. Nada é enviado nem guardado."));
  }

  function perguntar(focar) {
    const q = proxima();
    if (!q) return revelar();
    const n = respostas.length + 1;
    secao.classList.add("perguntando");
    const titulo = criar("h3", { tabindex: "-1" }, q.texto);
    if (focar) titulo.setAttribute("data-foco", "");
    // a ordem das alternativas muda, para a posição não entregar a casa
    const opcoes = q.opcoes.map((o) => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(([, [casa, texto]]) =>
      criar("button", { type: "button", class: "opcao", onclick: () => {
        respostas.push({ pergunta: q.texto, resposta: texto, casa });
        dizer("resposta", REACOES[(respostas.length - 1) % REACOES.length]);
        perguntar(true);
      } }, texto));
    velas("mostrar", true);
    velas("acender", Math.min(6, respostas.length));
    const partes = [criar("p", { class: "conta so-leitor" }, n > 6 ? "Uma última pergunta" : `Pergunta ${n} de 6`), titulo, criar("div", { class: "opcoes" }, ...opcoes)];
    if (respostas.length) partes.push(botao("Voltar", () => { respostas.pop(); dizer("voltar", "desconfiado"); perguntar(true); }, "acao leve", "voltar"));
    mostrar(...partes);
  }

  function resultado() {
    const t = pontos(), maior = Math.max(...Object.values(t));
    const empatadas = Object.keys(t).filter((c) => t[c] === maior);
    return empatadas.length === 1 ? empatadas[0] : lider();
  }

  /* a casa que ficou em segundo lugar, para o chapéu hesitar entre as duas */
  function rival(c) {
    const t = pontos();
    const outras = Object.keys(t).filter((k) => k !== c).sort((a, b) => t[b] - t[a]);
    return CASAS[outras[0]].nome;
  }
  const sorte = (lista) => lista[Math.floor(Math.random() * lista.length)];

  function fala(frase, expressao, ms) {
    clearTimeout(some);
    balaoDiz(frase);
    chapeu("reagir", expressao, ms);
    if (frase !== "…") chapeu("falar", frase);
  }

  function roteiro(c) {
    const escolha = respostas[respostas.length - 1].resposta.replace(/[.!?]$/, "");
    const outra = rival(c);
    return [
      [200, `“${escolha}.” Foi essa a sua escolha.`, "curioso"],
      [3400, sorte(["Hum. Deixe-me pensar…", "Calma. Isso muda as coisas.", "Interessante. Preciso pensar."]), "pensando"],
      [6000, sorte([`Em ${outra} você iria longe…`, `${outra} ficaria feliz em receber você…`, `Há um bom pedaço de ${outra} aí dentro…`]), "desconfiado"],
      [9000, sorte(["Não. Espere. Há outra coisa aqui.", "Mas não. Olhe só o que estava escondido.", "Só que há algo mais forte do que isso."]), "surpreso"],
      [11800, "…", "pensando"],
      [13400, sorte(["Está decidido.", "Agora eu sei.", "Não há mais dúvida."]), "decisao"],
    ];
  }

  /* o zoom lento é a câmera: ela anda até o chapéu e o deixa no centro da tela.
     Tudo o que está na cena (mesa, velas, parede) acompanha, cada um com a sua profundidade */
  function aproximar(duracao) {
    const s = secao.getBoundingClientRect();
    const estreito = innerWidth < 960;
    const chapeu3d = palco.querySelector(".chapeu-3d, .chapeu"), r = palco.getBoundingClientRect(), h = chapeu3d.getBoundingClientRect();
    // o rosto do chapéu, em fração do quadrado do modelo
    const px = h.left + h.width * 0.47, py = h.top + h.width * 0.55;
    const alvoX = s.left + s.width / 2, alvoY = s.top + s.height * (estreito ? 0.46 : 0.5);
    const ampliar = estreito ? 1.45 : 1.3;
    const mover = (k) => ({ dx: (alvoX - px) * k, dy: (alvoY - py) * k });
    palco.style.transformOrigin = `${px - r.left}px ${py - r.top}px`;
    const q = (k, esc) => { const m = mover(k); return { transform: `translate(${m.dx}px, ${m.dy}px) scale(${esc})` }; };
    zoom = palco.animate([{ ...q(0, 1), offset: 0 }, { ...q(0.1, 1.01), offset: 0.1, easing: "linear" }, { ...q(1, ampliar), offset: 1 }], { duration: duracao, easing: "cubic-bezier(.4,0,.35,1)", fill: "forwards" });
    // a parede está mais longe: só cresce um pouco, sem sair do lugar (senão as bordas dela apareceriam)
    const parede = secao.querySelector(".parede-salao");
    if (parede) {
      parede.style.transformOrigin = `${px - s.left}px ${py - s.top}px`;
      zoom2 = parede.animate([{ transform: "none" }, { transform: `scale(${1 + (ampliar - 1) * 0.35})` }], { duration: duracao, easing: "cubic-bezier(.4,0,.35,1)", fill: "forwards" });
    }
  }

  function revelar() {
    const c = resultado(), casa = CASAS[c];
    sorteada = c;
    calar();
    montarResultado(c);
    const final = parado ? 2400 : 15200;
    secao.classList.add("suspense");
    secao.classList.remove("perguntando");
    velas("acender", 6);
    secao.scrollTop = 0;
    mostrar(criar("p", { class: "so-leitor-vivo", role: "status", tabindex: "-1", "data-foco": "" }, "O chapéu está pensando."));
    const falas = roteiro(c);
    if (parado) {
      depois(0, () => fala(falas[0][1], falas[0][2], 2400));
    } else {
      aproximar(final + 1200);
      falas.forEach(([quando, frase, expressao]) => depois(quando, () => fala(frase, expressao, 3000)));
    }
    depois(final, () => {
      secao.classList.add("decidido");
      window.CasaSorteada = c;
      dispatchEvent(new CustomEvent("casa", { detail: c }));
      secao.dataset.casa = c;
      fala(casa.nome.toUpperCase() + "!", "anuncio", 1500);
    });
    depois(final + (parado ? 900 : 2100), () => {
      const aqui = Math.abs(secao.getBoundingClientRect().top) < innerHeight * 0.4;
      tela.hidden = false;
      if (window.abertura) window.abertura.lenis.resize();
      if (aqui) irAte(tela);
      tela.querySelector(".bandeira").desenrolar(parado ? 0 : 750);
    });
    depois(final + (parado ? 1600 : 3800), () => {
      calar();
      aliviar();
      secao.classList.add("perguntando");
      quadro.replaceChildren(
        criar("p", { class: "fala" }, "“Já decidi: " + casa.nome + ". E eu não volto atrás.”"),
        criar("div", { class: "acoes" }, botao("Ver a bandeira", () => irAte(tela), "acao principal"), botao("Fazer de novo", () => comecar(true), "acao leve")));
    });
  }

  function montarResultado(c) {
    const casa = CASAS[c];
    tela.dataset.casa = c;
    tela.querySelector(".de-quem").textContent = nome + ", sua casa é";
    tela.querySelector("h2").textContent = casa.nome;
    // uma frase por linha; palavras curtas ficam coladas à seguinte e a última palavra de cada frase gruda na anterior (nada solto no fim da linha)
    tela.querySelector(".texto-casa").replaceChildren(...casa.texto.split(/(?<=[.!?])\s+/).map((f) => criar("span", { class: "frase" }, f.replace(/(^| )(\S{1,3}) /g, "$1$2\u00A0").replace(/ (\S+)$/, "\u00A0$1"))));
    const velho = tela.querySelector(".estandarte .bandeira");
    if (velho && velho.descartar) velho.descartar();
    tela.querySelector(".estandarte").replaceChildren(Bandeira.criar(c, "Estandarte da casa " + casa.nome));
    aviso = criar("p", { class: "nota", role: "status" });
    tela.querySelector(".lembrancas").replaceChildren(
      botao("Compartilhar nos stories", () => compartilhar(c), "acao principal", "compartilhar"),
      botao("Salvar imagem", () => salvarImagem(c)),
      botao("Baixar PDF", () => baixarPDF(c)),
      botao("Copiar link", copiar),
      aviso,
      botao("Fazer de novo", () => comecar(true), "acao leve"));
  }

  /* velas flutuando em volta do estandarte: x%, y%, altura em px, brilho, desfoque */
  [[4, 8, 150, 1, 0], [12, 58, 92, .7, 1.4], [19, 20, 70, .55, 2.2], [27, 70, 125, .95, 0], [31, 4, 82, .65, 1.6], [36, 44, 58, .5, 2.6],
   [62, 40, 60, .5, 2.6], [66, 6, 96, .75, 1.2], [72, 72, 130, 1, 0], [80, 18, 66, .55, 2.2], [88, 55, 100, .7, 1.4], [94, 9, 155, 1, 0], [7, 80, 64, .55, 2], [91, 80, 70, .55, 2]]
    .forEach(([x, y, h, b, d], i) => {
      const v = criar("span", { class: "vela" }, criar("img", { src: "assets/salao/vela.webp", alt: "", width: "180", height: "720", loading: "lazy" }), criar("i"));
      v.style.cssText = `--x:${x}%;--y:${y}%;--h:${h}px;--b:${b};--d:${d}px;--t:${3.2 + (i % 5) * 0.55}s;--atraso:${-i * 0.73}s`;
      tela.querySelector(".velas").append(v);
    });

  /* ---------- lembranças ---------- */

  const carregarImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  function linhas(g, texto, largura) {
    const saida = [""];
    texto.split(" ").forEach((p) => {
      const t = (saida[saida.length - 1] + " " + p).trim();
      if (g.measureText(t).width > largura && saida[saida.length - 1]) saida.push(p);
      else saida[saida.length - 1] = t;
    });
    return saida;
  }

  const letra = (peso, tam) => `${peso} ${tam}px \"Geist\", system-ui, sans-serif`;
  const prontas = () => Promise.all([400, 600].map((p) => document.fonts.load(letra(p, 40))));

  /* Stories: nada nos 250 px de cima, nos 340 px de baixo nem a menos de 75 px das laterais.
     Entre o texto e o endereço fica um espaço livre para o adesivo de link. */
  async function cartao(c) {
    await prontas();
    const casa = CASAS[c];
    const tela = criar("canvas", { width: "1080", height: "1920" });
    const g = tela.getContext("2d");
    const [logo, bandeira] = await Promise.all([carregarImg("assets/logo.avif"), Bandeira.arte(c)]);
    g.fillStyle = "#0b0b0b";
    g.fillRect(0, 0, 1080, 1920);
    const luz = g.createRadialGradient(540, 700, 40, 540, 700, 760);
    luz.addColorStop(0, "rgba(211,173,119,.26)");
    luz.addColorStop(1, "rgba(211,173,119,0)");
    g.fillStyle = luz;
    g.fillRect(0, 0, 1080, 1920);
    g.textAlign = "center";
    g.textBaseline = "alphabetic";
    // só o título do arquivo; a linha de cima ("HBO Original") fica de fora
    if (logo) g.drawImage(logo, 0, 190, logo.naturalWidth, logo.naturalHeight - 190, 345, 256, 390, (390 * (logo.naturalHeight - 190)) / logo.naturalWidth);
    g.fillStyle = "#a9a9a9";
    g.font = letra(400, 24);
    g.fillText("Projeto de fã", 540, 446);
    g.save(); g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 40; g.shadowOffsetY = 20; g.drawImage(bandeira, 372, 478, 336, 720); g.restore();
    g.fillStyle = "#fff";
    g.font = letra(400, 40);
    g.fillText(`${nome}, sua casa é`, 540, 1254, 930);
    g.font = letra(600, 104);
    g.fillStyle = { g: "#e0726a", s: "#6fbf93", c: "#8fb0ea", l: "#e2b540" }[c];
    g.fillText(casa.nome, 540, 1356, 930);
    g.fillStyle = "#c9c9c9";
    g.font = letra(400, 30);
    linhas(g, casa.texto, 800).forEach((l, i) => g.fillText(l, 540, 1414 + i * 40));
    g.fillStyle = "#fff";
    g.font = letra(600, 34);
    g.fillText(SITE, 540, 1566);
    return tela;
  }

  const emBlob = (tela, tipo, q) => new Promise((ok) => tela.toBlob(ok, tipo, q));
  function baixar(blob, arquivo) {
    const a = criar("a", { href: URL.createObjectURL(blob), download: arquivo });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  const arquivo = (c, ext) => `sua-casa-${CASAS[c].nome.toLowerCase().normalize("NFD").replace(/[^a-z]/g, "")}.${ext}`;

  async function salvarImagem(c) {
    baixar(await emBlob(await cartao(c), "image/png"), arquivo(c, "png"));
    aviso.textContent = "Imagem salva.";
  }

  async function compartilhar(c) {
    // o endereço vai para a área de transferência enquanto o toque ainda vale
    const copiado = navigator.clipboard ? navigator.clipboard.writeText("https://" + SITE).then(() => true, () => false) : Promise.resolve(false);
    const blob = await emBlob(await cartao(c), "image/png");
    const dados = { files: [new File([blob], arquivo(c, "png"), { type: "image/png" })], title: "Sua carta chegou" };
    aviso.textContent = (await copiado)
      ? "Link copiado. No story, abra as figurinhas, toque em Link e cole."
      : `No story, abra as figurinhas, toque em Link e digite ${SITE}.`;
    if (navigator.canShare && navigator.canShare(dados)) {
      try { await navigator.share(dados); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    baixar(blob, arquivo(c, "png"));
    aviso.textContent = "Imagem salva. " + aviso.textContent;
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText("https://" + SITE);
      aviso.textContent = "Link copiado.";
    } catch (e) {
      aviso.textContent = "Copie este endereço: https://" + SITE;
    }
  }

  /* PDF de uma página: a folha é desenhada e embrulhada num PDF mínimo */
  async function baixarPDF(c) {
    await prontas();
    const casa = CASAS[c];
    const W = 1240, H = 1754, M = 120;
    const tela = criar("canvas", { width: String(W), height: String(H) });
    const g = tela.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, W, H);
    g.fillStyle = casa.cor;
    g.fillRect(0, 0, W, 18);
    g.drawImage(await Bandeira.arte(c), (W - 220) / 2, 48, 220, 471);
    g.textAlign = "center";
    g.fillStyle = "#555";
    g.font = letra(400, 30);
    g.fillText(`${nome}, sua casa é`, W / 2, 562, W - M * 2);
    g.fillStyle = "#111";
    g.font = letra(600, 76);
    g.fillText(casa.nome, W / 2, 644);
    g.textAlign = "left";
    g.font = letra(400, 27);
    g.fillStyle = "#333";
    let y = 712;
    linhas(g, casa.texto, W - M * 2).forEach((l) => { g.fillText(l, M, y); y += 38; });
    g.fillStyle = "#ddd";
    g.fillRect(M, y, W - M * 2, 2);
    y += 50;
    respostas.forEach((r, i) => {
      g.fillStyle = "#111";
      g.font = letra(600, 23);
      linhas(g, `${i + 1}. ${r.pergunta}`, W - M * 2).forEach((l) => { g.fillText(l, M, y); y += 31; });
      g.fillStyle = "#555";
      g.font = letra(400, 23);
      linhas(g, r.resposta, W - M * 2).forEach((l) => { g.fillText(l, M, y); y += 31; });
      y += 14;
    });
    g.font = letra(400, 26);
    g.fillStyle = "#555";
    g.fillText(SITE, M, H - 90);

    const jpg = new Uint8Array(await (await emBlob(tela, "image/jpeg", 0.92)).arrayBuffer());
    const texto = new TextEncoder();
    const partes = [], posicoes = [];
    let tam = 0;
    const por = (x) => { const b = typeof x === "string" ? texto.encode(x) : x; partes.push(b); tam += b.length; };
    const objeto = (n, corpo, dados) => {
      posicoes[n] = tam;
      por(`${n} 0 obj\n${corpo}\n`);
      if (dados) { por("stream\n"); por(dados); por("\nendstream\n"); }
      por("endobj\n");
    };
    const desenho = "q 595 0 0 842 0 0 cm /I Do Q";
    por("%PDF-1.4\n");
    objeto(1, "<< /Type /Catalog /Pages 2 0 R >>");
    objeto(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    objeto(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>");
    objeto(4, `<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>`, jpg);
    objeto(5, `<< /Length ${desenho.length} >>`, desenho);
    const xref = tam;
    por(`xref\n0 6\n0000000000 65535 f \n${[1, 2, 3, 4, 5].map((n) => String(posicoes[n]).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    baixar(new Blob(partes, { type: "application/pdf" }), arquivo(c, "pdf"));
    aviso.textContent = "PDF salvo.";
  }

  comecar();
})();

;
/* Os portões e a contagem até a estreia: 25/12/2026, às 5h de Brasília.
   Simulações, só em localhost:
   ?simular=virada   leva até os portões, conta 10 s e abre
   ?simular=depois   como quem entra depois da estreia: já abertos
   ?portoes=abertos  o mesmo
   &placa=descer     a placa cai inteira, em vez de se partir com as folhas */
(function () {
  const secao = document.querySelector("#contagem");
  if (!secao) return;
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  const busca = new URLSearchParams(local ? location.search : "");
  const previa = busca.get("portoes"), simular = busca.get("simular");
  const descer = busca.get("placa") === "descer";
  let estreia = Date.parse("2026-12-25T05:00:00-03:00");
  if (simular === "virada") estreia = Infinity;     // os 10 s só começam com os portões na tela
  if (simular === "depois" || previa === "abertos") estreia = 0;
  if (previa === "fechados") estreia = Date.now() + 1.6e8;
  const jaPassou = Date.now() >= estreia;         // entrou depois: a placa vem sem o cronômetro
  const dir = `assets/portoes/${window.Carta ? Carta.formato : "d"}/`;
  const cena = secao.querySelector(".cena-portoes");
  const titulo = secao.querySelector("h2"), relogioEl = secao.querySelector(".relogio");
  const campos = {};
  secao.querySelectorAll("[data-tempo]").forEach((e) => (campos[e.dataset.tempo] = e));
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let relogio = 0, chegou = false, naTela = false, abrindo = false, montagem = null;

  /* a cena só é baixada quando a pessoa está chegando perto */
  function montar() {
    return (montagem = montagem || (async () => {
      const imagens = [...cena.querySelectorAll("img[data-camada]")];
      imagens.forEach((img) => (img.src = dir + img.dataset.camada + ".webp"));
      const m = await fetch(dir + "meta.json").then((r) => r.json()).catch(() => null);
      if (!m) return;
      const [[x0, y0], [x1, y1]] = m.placa;
      const pct = (v) => (v * 100).toFixed(3) + "%";
      cena.style.setProperty("--proporcao", m.w / m.h);
      cena.style.setProperty("--px", pct(x0));
      cena.style.setProperty("--py", pct(y0));
      cena.style.setProperty("--pw", pct(x1 - x0));
      cena.style.setProperty("--ph", pct(y1 - y0));
      cena.style.setProperty("--eixo-e", pct(m.dobradica.esquerda));
      cena.style.setProperty("--eixo-d", pct(m.dobradica.direita));
      secao.classList.add("montada");
      await Promise.all(imagens.map((i) => i.decode().catch(() => {})));
      if (jaPassou) jaAberto();
    })());
  }

  const abre = (v) => secao.style.setProperty("--abre", v.toFixed(4));

  /* o que fica depois: título e botões no meio da passagem, com a HBO Max como principal */
  function depois() {
    const acoes = secao.querySelector(".acoes");
    secao.querySelector(".anuncio").append(acoes);
    secao.classList.add("depois");
    const [casa, hbo] = acoes.querySelectorAll(".acao");
    casa.classList.remove("principal");
    hbo.classList.add("principal");
    casa.lastChild.textContent = "Minha casa";
    acoes.prepend(hbo);
  }

  /* a placa em duas metades, cada uma presa na sua folha */
  function partir() {
    const quadro = cena.querySelector(".quadro-placa");
    ["direita", "esquerda"].forEach((lado) => {
      const c = quadro.cloneNode(true);
      c.classList.add("metade", lado);
      c.setAttribute("aria-hidden", "true");
      c.querySelector("[id]").removeAttribute("id");
      quadro.after(c);
    });
    quadro.classList.add("saiu");
  }

  /* quem entra depois da estreia já encontra tudo aberto, com a placa presa nas folhas */
  function jaAberto() {
    partir();
    abre(1);
    depois();
  }

  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const macio = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  function girar(duracao) {
    return new Promise((ok) => {
      const t0 = performance.now();
      requestAnimationFrame(function passo(agora) {
        const k = Math.max(0, Math.min(1, (agora - t0) / duracao));
        abre(macio(k));
        if (k < 1) requestAnimationFrame(passo); else ok();
      });
    });
  }

  async function abertura() {
    if (abrindo) return;
    abrindo = true;
    await montar();
    if (parado) return jaAberto();
    await espera(700);
    secao.classList.add("tremendo");            // o ferro reclama antes de ceder
    await espera(900);
    secao.classList.remove("tremendo");
    secao.classList.add("aberto");              // a luz nasce na fresta
    if (descer) { secao.classList.add("caindo"); await espera(750); }
    else partir();
    await girar(4200);
    depois();
  }

  function zerou() {
    chegou = true;
    clearInterval(relogio);
    titulo.textContent = "Chegou a hora";
    if (jaPassou) relogioEl.hidden = true;
    if (naTela && !jaPassou) abertura();
  }

  function contar() {
    const falta = estreia === Infinity ? 10 : Math.max(0, Math.ceil((estreia - Date.now()) / 1000));
    const valores = { dias: Math.floor(falta / 86400), horas: Math.floor(falta / 3600) % 24, minutos: Math.floor(falta / 60) % 60, segundos: falta % 60 };
    Object.entries(valores).forEach(([k, v]) => (campos[k].textContent = String(v).padStart(2, "0")));
    if (!falta) zerou();
  }

  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { o.disconnect(); montar(); }
  }, { rootMargin: "200% 0px" }).observe(secao);
  // a névoa só se move enquanto a cena está na tela
  new IntersectionObserver(([e]) => secao.classList.toggle("na-tela", e.isIntersecting)).observe(secao);
  // a abertura só acontece com os portões de fato na frente da pessoa
  new IntersectionObserver(([e]) => {
    naTela = e.intersectionRatio >= 0.85;
    if (!naTela) return;
    if (estreia === Infinity) estreia = Date.now() + 10000;
    if (chegou && !jaPassou) abertura();
  }, { threshold: [0, 0.85] }).observe(secao);

  relogio = setInterval(contar, 250);
  contar();

  /* nas simulações, o site leva sozinho até os portões assim que a carta e o mapa carregam */
  if (simular || previa) {
    const ir = setInterval(() => {
      if (!window.__jornalPronto) return;
      clearInterval(ir);
      const a = window.abertura;
      a.lenis.resize();
      a.lenis.scrollTo(secao.getBoundingClientRect().top + scrollY, { immediate: true, force: true });
      if (window.Passos) window.Passos.sincronizar();
    }, 500);
  }
})();

;
/* A noite atrás dos portões, desenhada ao vivo em dois canvas:
   .ceu-vivo  estrelas, lua e, de vez em quando, um bruxo ou uns pássaros (atrás do castelo)
   .noite     janelas que acendem e apagam */
(function () {
  const secao = document.querySelector("#contagem");
  if (!secao || !window.Carta) return;
  const cena = secao.querySelector(".cena-portoes");
  const atras = cena.querySelector(".ceu-vivo"), frente = cena.querySelector(".noite");
  const ca = atras.getContext("2d"), cf = frente.getContext("2d");
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const estreito = Carta.formato === "m";
  const base = "assets/portoes/", dir = base + Carta.formato + "/";
  const LUA = estreito ? { x: 0.33, y: 0.17, d: 0.125 } : { x: 0.108, y: 0.19, d: 0.062 };
  // onde fica o chão do castelo na cena, para a névoa
  const BAIXO = estreito ? 0.74 : 0.72;

  let L = 0, A = 0, dpr = 1, rodando = false, pronto = false, imagens = null, janelas = [], estrelas = [];
  let voo = null, proximo, vezes = 0, trocar = 0, antes = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* cada quadro é reduzido antes, para a borda não serrilhar, e recebe o azul da distância */
  function preparar(folha, colunas, linhas, largura) {
    if (!folha) return null;
    const lado = Math.round(folha.width / colunas), alto = Math.round(folha.height / linhas);
    let atual = folha, w = lado;
    while (w > largura * 2) {
      const c = Object.assign(document.createElement("canvas"), { width: atual.width >> 1, height: atual.height >> 1 });
      const g = c.getContext("2d");
      g.imageSmoothingQuality = "high";
      g.drawImage(atual, 0, 0, c.width, c.height);
      atual = c;
      w /= 2;
    }
    const k = Math.min(1, largura / lado);
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(lado * k) * colunas, height: Math.round(alto * k) * linhas });
    const g = c.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(atual, 0, 0, c.width, c.height);
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = "rgba(38,62,108,.14)";
    g.fillRect(0, 0, c.width, c.height);
    // o luar bate por cima
    const luar = g.createLinearGradient(0, 0, 0, c.height / linhas);
    luar.addColorStop(0, "rgba(190,214,255,.3)");
    luar.addColorStop(0.7, "rgba(190,214,255,0)");
    g.fillStyle = luar;
    for (let i = 0; i < linhas; i++) { g.save(); g.translate(0, (c.height / linhas) * i); g.fillRect(0, 0, c.width, c.height / linhas); g.restore(); }
    g.fillStyle = "rgba(0,0,0,0)";
    g.fillRect(0, 0, c.width, c.height);
    return c;
  }
  const abrir = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  async function carregar() {
    const [lua, luzes, bruxo, ave, lista] = await Promise.all([
      abrir(base + "lua.webp"), abrir(dir + "janelas.webp"), abrir(base + "voo/bruxo.webp"), abrir(base + "voo/ave.webp"),
      fetch(dir + "janelas.json").then((r) => r.json()).catch(() => []),
    ]);
    const escala = Math.min(devicePixelRatio || 1, 1.5);
    const larg = cena.clientWidth || innerWidth;
    imagens = {
      lua, luzes,
      bruxo: { img: preparar(bruxo, 4, 4, (estreito ? 0.13 : 0.062) * larg * escala), colunas: 4, linhas: 4, fps: 13 },
      ave: { img: preparar(ave, 4, 4, (estreito ? 0.028 : 0.012) * larg * escala), colunas: 4, linhas: 4, fps: 18 },
    };
    janelas = lista.map((r) => ({ r, alvo: Math.random() < 0.72 ? 1 : 0, luz: 0, fase: rnd(0, 6.3) }));
    janelas.forEach((j) => (j.luz = j.alvo));
    estrelas = Array.from({ length: estreito ? 190 : 330 }, () => ({ x: Math.random(), y: Math.pow(Math.random(), 1.25) * 0.62, r: Math.pow(Math.random(), 3) * 1.25 + 0.35, f: rnd(0, 6.3), v: rnd(0.35, 1.5), a: rnd(0.25, 0.9) }));
    pronto = true;
    medir();
    desenhar(performance.now());
  }

  function medir() {
    L = cena.clientWidth;
    A = cena.clientHeight;
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    [atras, frente].forEach((c) => {
      c.width = Math.round(L * dpr);
      c.height = Math.round(A * dpr);
    });
  }

  /* ---------- quem cruza o céu: um acontecimento por vez, longe e pequeno ---------- */
  function lancar(t, tipo) {
    const sentido = Math.random() < 0.5 ? 1 : -1;
    // o castelo cobre o meio da cena: quem passa por ali some atrás das torres
    if (tipo === "bruxo") {
      voo = { tipo, ini: t, dur: rnd(15, 19), sentido, y: rnd(0.13, 0.19), larg: estreito ? 0.13 : 0.062, bando: [{ dx: 0, dy: 0, atraso: 0, fase: 0 }] };
    } else {
      const n = 3 + Math.floor(Math.random() * 3);
      voo = { tipo, ini: t, dur: rnd(17, 22), sentido, y: rnd(0.12, 0.26), larg: estreito ? 0.028 : 0.012,
        bando: Array.from({ length: n }, (_, i) => ({ dx: rnd(-0.006, 0.006), dy: rnd(-0.03, 0.03), atraso: i * rnd(0.35, 0.7), fase: rnd(0, 6) })) };
    }
  }

  function voar(t) {
    if (proximo === undefined) proximo = t + 6;
    if (!voo && t >= proximo) lancar(t, vezes++ % 2 ? "ave" : "bruxo");
    if (!voo) return;
    const f = imagens[voo.tipo];
    const fim = voo.dur + voo.bando[voo.bando.length - 1].atraso;
    if (!f.img || t > voo.ini + fim) {
      voo = null;
      proximo = t + rnd(30, 45);
      return;
    }
    const w = f.img.width / f.colunas, h = f.img.height / f.linhas, n = f.colunas * f.linhas;
    const corte = Math.max(0, A - secao.clientHeight);
    for (const a of voo.bando) {
      const k = (t - voo.ini - a.atraso) / voo.dur;
      if (k < 0 || k > 1) continue;
      const i = Math.floor((t * f.fps + a.fase * 3) % n);
      // entra por um lado, contorna as torres (sumindo atrás delas) e sai pelo outro
      const meio = Math.sin(Math.PI * k);
      const px = voo.sentido > 0 ? -0.05 + k * 1.1 : 1.05 - k * 1.1;
      const curva = voo.tipo === "bruxo" ? meio * 0.05 + Math.sin(k * Math.PI * 3) * 0.055 : Math.sin(k * 7 + a.fase) * 0.012;
      const x = (px + a.dx) * L, y = Math.max(corte + A * 0.06, (voo.y + curva + a.dy) * A);
      // mais longe no meio do caminho: menor
      const dw = voo.larg * L * (voo.tipo === "bruxo" ? 1 - 0.35 * meio : 1), dh = (dw * h) / w;
      ca.save();
      ca.translate(x, y);
      ca.scale(voo.sentido, 1);
      ca.rotate(voo.tipo === "bruxo" ? Math.cos(Math.PI * k) * 0.18 : 0);
      ca.globalAlpha = 0.92;
      ca.drawImage(f.img, (i % f.colunas) * w, Math.floor(i / f.colunas) * h, w, h, -dw / 2, -dh / 2, dw, dh);
      ca.restore();
    }
  }

  /* ---------- um quadro ---------- */
  function desenhar(agora) {
    if (!pronto) return;
    const t = agora / 1000, dt = Math.min(0.1, t - antes);
    antes = t;
    ca.setTransform(dpr, 0, 0, dpr, 0, 0);
    ca.clearRect(0, 0, L, A);
    ca.fillStyle = "#dfe8ff";
    // o céu gira bem devagar em volta de um ponto acima da cena
    const giro = parado ? 0 : t * 0.0011;
    const cx = L * 0.6, cy = -A * 0.4;
    for (const e of estrelas) {
      const dx = e.x * L * 1.1 - L * 0.05 - cx, dy = e.y * A - cy;
      const x = cx + dx * Math.cos(giro % 0.12) - dy * Math.sin(giro % 0.12);
      const y = cy + dx * Math.sin(giro % 0.12) + dy * Math.cos(giro % 0.12);
      ca.globalAlpha = e.a * (parado ? 1 : 0.72 + 0.28 * Math.sin(t * e.v * 2 + e.f));
      ca.fillRect(x, y, e.r, e.r);
    }
    ca.globalAlpha = 1;
    if (imagens.lua) {
      // a cena é cortada em cima em telas largas: a lua desce o quanto for preciso
      const corte = Math.max(0, A - secao.clientHeight);
      const d = LUA.d * L, x = LUA.x * L, y = Math.max(LUA.y * A, corte + d * 1.5);
      const pulso = parado ? 1 : 1 + Math.sin(t * 0.7) * 0.015;
      ca.globalCompositeOperation = "lighter";
      for (const [de, ate, cor, a] of [[0.46, 0.72, "205,216,236", 0.14], [0.44, 1.5, "160,184,224", 0.09], [0.4, 3.2, "110,140,200", 0.05]]) {
        const halo = ca.createRadialGradient(x, y, d * de, x, y, d * ate * pulso);
        halo.addColorStop(0, `rgba(${cor},${a})`);
        halo.addColorStop(0.45, `rgba(${cor},${a * 0.32})`);
        halo.addColorStop(1, `rgba(${cor},0)`);
        ca.fillStyle = halo;
        ca.fillRect(x - d * ate * 1.1, y - d * ate * 1.1, d * ate * 2.2, d * ate * 2.2);
      }
      ca.globalCompositeOperation = "source-over";
      // exposta para a noite: dá para ver as crateras, sem estourar
      ca.filter = "brightness(.76) contrast(1.12)";
      ca.drawImage(imagens.lua, x - d / 2, y - d / 2, d, d);
      ca.filter = "none";
      const marca = Math.round(x) + "," + Math.round(y);
      if (cena.dataset.lua !== marca) {
        cena.dataset.lua = marca;
        cena.style.setProperty("--lua-x", ((x / L) * 100).toFixed(2) + "%");
        cena.style.setProperty("--lua-y", ((y / A) * 100).toFixed(2) + "%");
      }
    }

    if (!parado) voar(t);

    cf.setTransform(dpr, 0, 0, dpr, 0, 0);
    cf.clearRect(0, 0, L, A);
    if (imagens.luzes && janelas.length) {
      if (!parado && t > trocar) {
        const j = janelas[Math.floor(Math.random() * janelas.length)];
        j.alvo = j.alvo ? 0 : 1;
        trocar = t + rnd(0.25, 1.1);
      }
      const W = imagens.luzes.width, H = imagens.luzes.height;
      for (const j of janelas) {
        j.luz += (j.alvo - j.luz) * Math.min(1, dt * 5);
        if (j.luz < 0.02) continue;
        const [x, y, w, h] = j.r;
        cf.globalAlpha = j.luz * (parado ? 1 : 0.86 + 0.14 * Math.sin(t * 5 + j.fase) * Math.sin(t * 2.3 + j.fase * 2));
        cf.drawImage(imagens.luzes, x * W, y * H, w * W, h * H, x * L, y * A, w * L, h * A);
      }
      cf.globalAlpha = 1;
    }
  }

  function quadro(agora) {
    if (!rodando) return;
    desenhar(agora);
    requestAnimationFrame(quadro);
  }

  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { o.disconnect(); carregar(); }
  }, { rootMargin: "200% 0px" }).observe(secao);
  // no celular, os botões flutuantes não podem cobrir os botões do fim da página
  new IntersectionObserver(([e]) => document.documentElement.classList.toggle("na-contagem", e.isIntersecting), { threshold: 0.35 }).observe(secao);
  new IntersectionObserver(([e]) => {
    const ligar = e.isIntersecting && !parado;
    if (ligar && !rodando) { rodando = true; requestAnimationFrame(quadro); }
    rodando = ligar;
  }).observe(secao);
  // a cena muda de formato quando as medidas dos portões chegam: os canvas acompanham
  new ResizeObserver(() => { if (pronto) { medir(); desenhar(performance.now()); } }).observe(cena);
})();

;
/* Do corredor em diante o site é uma página só, em telas emendadas.
   Um gesto desliza até a próxima (ou à anterior), sem cortes nem véus.
   O corredor só libera a passagem depois do [Lumos]. Do corredor para o jornal,
   a descida é refeita ao contrário: escuro, madeira, e a câmera sobe. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const quadros = document.querySelector("#quadros");
  const selecao = document.querySelector("#selecao");
  const resultado = document.querySelector("#resultado");
  const contagem = document.querySelector("#contagem");
  const topo = document.querySelector(".topo");

  let reencaixe = 0;
  const campoAtivo = () => !!(document.activeElement && document.activeElement.matches && document.activeElement.matches("input, textarea"));
  let ab = null, preso = false, indice = 0, ocupado = false, yAntes = 0, vez = 0;
  /* a tela do resultado só entra na fila depois que a casa sai */
  const secoes = () => [quadros, selecao, resultado, contagem].filter((s) => s && !s.hidden);
  const topoDe = (e) => Math.round(e.getBoundingClientRect().top + scrollY);

  /* onde cada parada fica na página; a última é o rodapé */
  function alvos() {
    const a = secoes().map((s, i) => (i ? topoDe(s) : Math.round(ab.fim())));
    a.push(document.documentElement.scrollHeight - innerHeight);
    return a;
  }

  function levar(y) {
    ab.lenis.scrollTo(y, { immediate: true, force: true });
    window.ScrollTrigger.update();
    yAntes = y;
  }

  const macio = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  function deslizar(y, duracao, depois) {
    ocupado = true;
    const minha = ++vez;
    const fim = () => {
      if (minha !== vez) return;
      vez++;
      yAntes = y;
      ocupado = false;
      if (depois) depois();
    };
    ab.lenis.scrollTo(y, { duration: duracao, easing: macio, force: true, lock: true, onComplete: fim });
    setTimeout(fim, duracao * 1000 + 600);       // aba escondida não anima: encerra assim mesmo
  }

  function prender(i) {
    preso = true;
    indice = i;
    quadros.classList.toggle("chegou", i === 0);
  }

  function travar() { ab.lenis.stop(); }
  function soltar() {
    preso = false;
    ab.lenis.start();
    quadros.classList.remove("chegou");
  }

  const cabecalho = (mostrar) => requestAnimationFrame(() => topo.classList.toggle("fora", !mostrar));

  function irAte(i, duracao = 1.1) {
    prender(i);
    deslizar(alvos()[i], duracao, travar);
  }

  /* a descida ao contrário: o corredor se apaga, a madeira reaparece e a câmera sobe */
  function voltarAoJornal() {
    ocupado = true;
    quadros.classList.add("indo-embora");
    setTimeout(() => {
      preso = false;
      quadros.classList.remove("chegou");
      deslizar(ab.ultimaPagina(), 2.4, () => {
        quadros.classList.remove("indo-embora");
        soltar();
        cabecalho(true);
      });
    }, 520);
  }

  function passo(sentido) {
    if (ocupado) return;
    if (sentido > 0) {
      cabecalho(false);
      // no escuro, só se passa depois de acender a varinha
      if (indice === 0 && quadros.classList.contains("apagada")) {
        const b = quadros.querySelector(".acender");
        b.classList.remove("chama");
        void b.offsetWidth;
        b.classList.add("chama");
        return;
      }
      if (indice < alvos().length - 1) irAte(indice + 1);
    } else if (indice === 0) {
      cabecalho(false);
      voltarAoJornal();
    } else {
      cabecalho(true);
      irAte(indice - 1);
    }
  }

  /* chegar a uma seção por um atalho do menu ou por um botão */
  function para(secao) {
    if (!ab || !preso) return false;
    const i = secoes().indexOf(secao);
    if (i < 0) return false;
    irAte(i, 1.1 + Math.abs(i - indice) * 0.25);
    return true;
  }

  /* depois de um atalho do menu ou de um foco pelo teclado: encaixa na seção mais próxima */
  function sincronizar() {
    if (!ab) return;
    if (scrollY < ab.fim() - innerHeight * 0.5) { soltar(); yAntes = scrollY; return; }
    const a = alvos();
    let i = 0;
    a.forEach((y, k) => { if (Math.abs(y - scrollY) < Math.abs(a[i] - scrollY)) i = k; });
    levar(a[i]);
    prender(i);
    travar();
  }
  window.Passos = { sincronizar, para };

  /* ---------- um gesto, um passo ---------- */
  let ultimo = 0, forca = 0, acumulado = 0, gasto = false, ultimoPasso = 0;

  /* telas muito baixas: o conteúdo da seção rola por dentro antes de passar adiante */
  function porDentro(d) {
    const s = secoes()[indice];
    if (!s || s.scrollHeight - s.clientHeight < 4) return false;
    if (d > 0 ? s.scrollTop + s.clientHeight >= s.scrollHeight - 2 : s.scrollTop <= 1) return false;
    s.scrollTop += d;
    return true;
  }

  addEventListener("wheel", (e) => {
    if (!ab || (!preso && !ocupado)) return;
    e.preventDefault();
    const agora = performance.now(), d = e.deltaY * (e.deltaMode === 1 ? 16 : 1), abs = Math.abs(d);
    // gesto novo: houve uma pausa, ou o dedo empurrou de novo o touchpad que ainda deslizava
    if (agora - ultimo > 220 || (abs > forca * 2.2 && abs > 40 && agora - ultimoPasso > 1000)) { acumulado = 0; gasto = false; }
    ultimo = agora;
    forca = abs;
    if (ocupado) { gasto = true; return; }
    if (porDentro(d)) { gasto = true; return; }
    if (gasto) return;
    acumulado += d;
    if (Math.abs(acumulado) >= 24) { gasto = true; ultimoPasso = agora; passo(Math.sign(acumulado)); }
  }, { passive: false, capture: true });

  let toque = null;
  addEventListener("touchstart", (e) => {
    toque = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, uy: e.touches[0].clientY, t: performance.now(), preso, rolou: false } : null;
  }, { passive: true, capture: true });
  addEventListener("touchmove", (e) => {
    if (!preso && !ocupado) return;
    if (e.cancelable) e.preventDefault();
    if (!toque) return;
    const y = e.touches[0].clientY;
    if (porDentro(toque.uy - y)) toque.rolou = true;
    toque.uy = y;
  }, { passive: false, capture: true });
  addEventListener("touchend", (e) => {
    const g = toque;
    toque = null;
    // o dedo que trouxe a pessoa até aqui não vale como novo gesto
    if (!g || !g.preso || !preso || g.rolou) return;
    const dx = e.changedTouches[0].clientX - g.x, dy = e.changedTouches[0].clientY - g.y;
    if (Math.abs(dy) < 50 || Math.abs(dy) < Math.abs(dx) * 1.2) return;
    // com a varinha acesa, arrastar leva a luz; só um deslize rápido passa de seção
    if (indice === 0 && quadros.classList.contains("com-varinha") && performance.now() - g.t > 320) return;
    passo(dy < 0 ? 1 : -1);
  }, { passive: true, capture: true });

  addEventListener("keydown", (e) => {
    if (!preso || e.target.closest("input, textarea")) return;
    const desce = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey && !e.target.closest("button, a"));
    const sobe = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey && !e.target.closest("button, a"));
    if (!desce && !sobe) return;
    e.preventDefault();
    passo(desce ? 1 : -1);
  });

  addEventListener("abertura-pronta", () => {
    ab = window.abertura;
    addEventListener("scroll", () => {
      if (ocupado) return;
      const y = scrollY, desceu = y > yAntes;
      yAntes = y;
      if (!preso) {
        // chegando ao corredor rolando: para exatamente ali
        if (desceu && y >= ab.fim() - 2) {
          levar(Math.round(ab.fim()));
          prender(0);
          travar();
          gasto = true;
          ultimo = performance.now();
        }
      } else if (campoAtivo()) {
        // o navegador rolou sozinho para mostrar o campo sob o teclado: deixa, e reencaixa quando o campo sair
      } else if (Math.abs(y - alvos()[indice]) > 6) sincronizar();
    }, { passive: true });
    addEventListener("focusout", (e) => {
      if (!preso || !e.target.closest || !e.target.closest("input, textarea")) return;
      // o teclado leva um instante para fechar: reencaixa na seção atual depois dele
      clearTimeout(reencaixe);
      ocupado = true;
      reencaixe = setTimeout(() => { levar(alvos()[indice]); ocupado = false; }, 380);
    });
    // a barra do navegador muda a altura da tela: fica na mesma seção, só reencaixa
    let largura = innerWidth;
    addEventListener("resize", () => {
      if (!preso) return;
      if (matchMedia("(pointer: coarse)").matches && innerWidth === largura) return;   // teclado: o layout não muda
      largura = innerWidth;
      ocupado = true;
      clearTimeout(reencaixe);
      reencaixe = setTimeout(() => { levar(alvos()[indice]); ocupado = false; }, 260);
    });
  });
})();

;
/* O corredor começa no escuro. [Lumos] troca o cursor por uma varinha acesa.
   A luz é calculada sobre um mapa de relevo do corredor: molduras, telas e placas
   pegam luz pelo volume e fazem sombra. O que foi visto fica na penumbra; com 90%
   da tela iluminada, o corredor acende. Teclado e movimento reduzido já veem aceso. */
(function () {
  const secao = document.querySelector("#quadros");
  if (!secao) return;
  const raiz = document.documentElement;
  const canvas = secao.querySelector(".luz");
  const botao = secao.querySelector(".acender");
  const varinha = document.querySelector(".varinha");
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  let estado = "apagado", L = 0, A = 0, rodando = false, revelar = 0, forca = 0, ultimo = 0;
  const alvo = { x: 0, y: 0, ligado: false }, luz = { x: 0, y: 0 }, anterior = { x: null, y: 0 };

  // os botões flutuantes saem do caminho enquanto o corredor ou o chapéu estão na tela
  const naTela = new Set();
  const vigia = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? naTela.add(e.target) : naTela.delete(e.target)));
    raiz.classList.toggle("na-selecao", naTela.size > 0);
  }, { threshold: 0.35 });
  [secao, document.querySelector("#selecao")].forEach((e) => e && vigia.observe(e));

  const acordarTodos = () => window.Corredor && window.Corredor.retratos.forEach((r) => r.acordar(true));
  const telas = [...secao.querySelectorAll(".tela-quadro")];
  // antes do Lumos, os quadros não respondem
  const travar = (sim) => telas.forEach((b) => (b.tabIndex = sim ? -1 : 0));

  function aceso(imediato) {
    estado = "aceso";
    travar(false);
    secao.classList.remove("apagada", "com-varinha");
    secao.classList.add("acesa");
    varinha.classList.remove("visivel");
    botao.hidden = true;
    if (imediato) { canvas.hidden = true; revelar = 1; }
    else acordar();
  }

  if (parado || !gl) { aceso(true); return; }
  secao.classList.add("apagada");
  travar(true);

  /* ---------- shader ---------- */
  const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  const FRAG = `
    precision highp float;
    uniform sampler2D relevo, memoria;
    uniform vec2 tela, ponta;             // tamanho em px da seção e posição da luz
    uniform float escala, raio, forca, tempo, revelar;

    float sorte(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
    float ruido(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(sorte(i), sorte(i + vec2(1, 0)), f.x), mix(sorte(i + vec2(0, 1)), sorte(i + vec2(1, 1)), f.x), f.y);
    }
    float nevoa(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { v += a * ruido(p); p = p * 2.03 + 7.1; a *= 0.5; }
      return v;
    }
    float alto(vec2 px) { return texture2D(relevo, px / tela).r; }

    void main() {
      vec2 px = vec2(gl_FragCoord.x, tela.y * escala - gl_FragCoord.y) / escala;
      float h = alto(px);
      // inclinação da superfície, tirada do relevo
      vec2 g = vec2(alto(px + vec2(2.5, 0.0)) - alto(px - vec2(2.5, 0.0)), alto(px + vec2(0.0, 2.5)) - alto(px - vec2(0.0, 2.5)));
      vec3 n = normalize(vec3(-g * 7.0, 1.0));

      vec2 fumaca = vec2(nevoa(px * 0.011 + vec2(tempo * 0.22, -tempo * 0.34)), nevoa(px * 0.011 + vec2(-tempo * 0.27, tempo * 0.18) + 19.0)) - 0.47;
      vec2 ate = ponta - px;
      float d = length(ate + fumaca * raio * 0.75);
      float queda = smoothstep(raio * 1.28, raio * 0.05, d);
      queda *= queda * (3.0 - 2.0 * queda) * 0.35 + queda * 0.65;
      vec3 l = normalize(vec3(ate, raio * 0.42 - h * 40.0));
      float lambert = max(0.0, dot(n, l));

      // sombra: anda em direção à ponta da varinha procurando algo mais alto no caminho
      float sombra = 1.0;
      for (int i = 1; i <= 7; i++) {
        float k = (float(i) - sorte(px)) * 4.5;
        float sobe = alto(px + normalize(ate + 0.001) * k) - h - k * 0.0075;
        sombra = min(sombra, 1.0 - clamp(sobe * 3.2, 0.0, 0.8));
      }

      sombra = mix(1.0, sombra, smoothstep(14.0, 70.0, length(ate)));

      float viva = queda * (0.28 + 1.15 * lambert) * sombra * forca;
      // o que já foi visto fica na penumbra, com as bordas desfeitas
      float visto = texture2D(memoria, (px + fumaca * 70.0) / tela).r;
      float penumbra = visto * 0.34 * (0.5 + 0.75 * max(0.0, dot(n, normalize(vec3(-0.45, -0.55, 0.7)))));
      float claro = max(viva, penumbra);
      claro = mix(claro, 1.0, revelar);

      // brilho nas quinas, o dourado do fogo e a névoa que a luz atravessa
      float quina = pow(max(0.0, dot(reflect(-l, n), vec3(0.0, 0.0, 1.0))), 22.0) * smoothstep(0.35, 0.8, h) * queda * sombra * forca;
      float bruma = nevoa(px * 0.0065 + vec2(tempo * 0.05, -tempo * 0.16) + fumaca * 1.6);
      float perto = smoothstep(raio * 0.95, 0.0, length(ate + fumaca * raio * 1.4));
      vec3 soma = vec3(1.0, 0.74, 0.40) * quina * 0.55
                + vec3(1.0, 0.66, 0.30) * queda * forca * 0.055
                + vec3(0.86, 0.80, 0.72) * smoothstep(0.38, 0.78, bruma) * perto * forca * 0.17
                + vec3(1.0, 0.90, 0.68) * exp(-length(ate) / 20.0) * forca * 0.55;
      soma *= 1.0 - revelar;
      float escuro = 1.0 - clamp(claro, 0.0, 1.0);
      gl_FragColor = vec4(soma, escuro * 0.985);
    }`;

  const programa = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([tipo, fonte]) => {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    gl.attachShader(programa, s);
  });
  gl.linkProgram(programa);
  gl.useProgram(programa);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(gl.getAttribLocation(programa, "p"));
  gl.vertexAttribPointer(gl.getAttribLocation(programa, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = {};
  ["relevo", "memoria", "tela", "ponta", "escala", "raio", "forca", "tempo", "revelar"].forEach((n) => (u[n] = gl.getUniformLocation(programa, n)));
  gl.uniform1i(u.relevo, 0);
  gl.uniform1i(u.memoria, 1);
  const textura = (unidade) => {
    gl.activeTexture(gl.TEXTURE0 + unidade);
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
    return t;
  };
  textura(0);
  textura(1);

  /* ---------- o relevo do corredor, desenhado a partir da própria página ---------- */
  const mapa = document.createElement("canvas");
  const memo = document.createElement("canvas");
  const MEMO = 5;                      // a lembrança não precisa de resolução
  let grupos = [];

  function desenharRelevo() {
    const s = secao.getBoundingClientRect();
    mapa.width = Math.round(L / 2);
    mapa.height = Math.round(A / 2);
    const g = mapa.getContext("2d");
    g.scale(0.5, 0.5);
    g.fillStyle = "#2a2a2a";
    g.fillRect(0, 0, L, A);
    // lambris: ripas de madeira em relevo, com o friso em cima
    for (let x = 0; x < L; x += 84) {
      const gr = g.createLinearGradient(x, 0, x + 84, 0);
      gr.addColorStop(0, "#161616");
      gr.addColorStop(0.07, "#363636");
      gr.addColorStop(0.5, "#2e2e2e");
      gr.addColorStop(0.93, "#363636");
      gr.addColorStop(1, "#161616");
      g.fillStyle = gr;
      g.fillRect(x, 0, 84, A);
    }
    for (let i = 0; i < (L * A) / 900; i++) {          // veios e imperfeições
      g.fillStyle = Math.random() < 0.5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.09)";
      g.fillRect(Math.random() * L, Math.random() * A, 1.5, 8 + Math.random() * 40);
    }
    const caixa = (e) => { const r = e.getBoundingClientRect(); return [r.left - s.left, r.top - s.top, r.width, r.height]; };
    secao.querySelectorAll(".quadro").forEach((q) => {
      const tela = q.querySelector(".tela-quadro"), moldura = q.querySelector(".moldura"), pintura = q.querySelector("canvas"), placa = q.querySelector("figcaption");
      const [x, y, w, h] = caixa(tela);
      g.shadowColor = "rgba(0,0,0,.7)";
      g.shadowBlur = 22;
      g.shadowOffsetY = 14;
      g.fillStyle = "#555";
      g.fillRect(x + w * 0.04, y + h * 0.035, w * 0.92, h * 0.93);
      g.shadowColor = "transparent";
      const [px, py, pw, ph] = caixa(pintura);
      g.fillStyle = "#4a4a4a";
      g.fillRect(px, py, pw, ph);
      g.filter = "grayscale(1) blur(2px)";
      g.globalAlpha = 0.3;
      g.drawImage(pintura, px, py, pw, ph);
      g.globalAlpha = 1;
      g.filter = "grayscale(1) brightness(1.9) contrast(1.15)";
      if (moldura.complete) g.drawImage(moldura, x, y, w, h);
      g.filter = "none";
      if (placa) {
        const [a, b, c, d] = caixa(placa);
        g.fillStyle = "#777";
        g.beginPath();
        g.roundRect(a, b, c, d, 9);
        g.fill();
        g.fillStyle = "#555";
        g.beginPath();
        g.roundRect(a + 4, b + 4, c - 8, d - 8, 6);
        g.fill();
      }
    });
    secao.querySelectorAll(".castical img").forEach((e) => {
      const [x, y, w, h] = caixa(e);
      if (w && e.complete) { g.filter = "brightness(1.6)"; g.drawImage(e, x, y, w, h); g.filter = "none"; }
    });
    gl.activeTexture(gl.TEXTURE0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mapa);
  }

  function medir() {
    const larg = secao.clientWidth, alt = secao.clientHeight;
    if (!larg || (larg === L && alt === A)) return;
    L = larg;
    A = alt;
    const escala = Math.min(devicePixelRatio || 1, 1) * (L > 900 ? 0.75 : 1);
    canvas.width = Math.round(L * escala);
    canvas.height = Math.round(A * escala);
    memo.width = Math.ceil(L / MEMO);
    memo.height = Math.ceil(A / MEMO);
    memo.getContext("2d").fillRect(0, 0, memo.width, memo.height);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.tela, L, A);
    gl.uniform1f(u.escala, canvas.width / L);
    marcarAlvos();
    desenharRelevo();
    memorizar();
    pintar(performance.now());
  }

  /* o que precisa ser visto: o texto (título e legenda) e cada um dos quatro quadros */
  function marcarAlvos() {
    const s = secao.getBoundingClientRect();
    const pontos = (rects, passo) => {
      const p = [];
      for (const r of rects) {
        const nx = Math.max(1, Math.round(r.width / passo)), ny = Math.max(1, Math.round(r.height / passo));
        for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) p.push({ x: r.left - s.left + ((i + 0.5) / nx) * r.width, y: r.top - s.top + ((j + 0.5) / ny) * r.height, vista: false });
      }
      return p;
    };
    const linhas = [...secao.querySelectorAll("h2, .sub")].flatMap((e) => { const f = document.createRange(); f.selectNodeContents(e); return [...f.getClientRects()]; });
    const antes = new Set(grupos.flatMap((g) => g.pontos).filter((p) => p.vista).map((p) => Math.round(p.x) + ":" + Math.round(p.y)));
    grupos = [{ minimo: 0.85, pontos: pontos(linhas, 40) }, ...[...secao.querySelectorAll(".tela-quadro")].map((q) => ({ minimo: 0.65, pontos: pontos([q.getBoundingClientRect()], 48) }))];
    grupos.forEach((g) => g.pontos.forEach((p) => (p.vista = antes.has(Math.round(p.x) + ":" + Math.round(p.y)))));
  }

  const raio = () => Math.max(150, Math.min(L, A) * 0.27);

  function memorizar() {
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, memo);
  }

  /* guarda por onde a luz passou e conta quanto da tela já foi visto */
  function lembrar(x, y) {
    const g = memo.getContext("2d"), R = raio();
    const de = anterior.x === null ? { x, y } : anterior;
    const passos = Math.max(1, Math.ceil(Math.hypot(x - de.x, y - de.y) / (R * 0.22)));
    for (let i = 1; i <= passos; i++) {
      const px = de.x + ((x - de.x) * i) / passos, py = de.y + ((y - de.y) * i) / passos;
      const cx = px / MEMO, cy = py / MEMO, r = R / MEMO;
      const gr = g.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 0.92);
      gr.addColorStop(0, "rgba(255,255,255,.55)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      g.globalCompositeOperation = "lighter";
      g.fillStyle = gr;
      g.fillRect(cx - r, cy - r, r * 2, r * 2);
      grupos.forEach((q) => q.pontos.forEach((c) => { if (!c.vista && Math.hypot(c.x - px, c.y - py) < R * 0.66) c.vista = true; }));
    }
    anterior.x = x;
    anterior.y = y;
    memorizar();
    if (origem && Math.hypot(x - origem.x, y - origem.y) > 50) origem = null;
    if (window.Corredor && !origem) {
      const s = secao.getBoundingClientRect();
      window.Corredor.retratos.forEach((r) => {
        const b = r.botao.getBoundingClientRect();
        r.luzSobre(x > b.left - s.left + 6 && x < b.right - s.left - 6 && y > b.top - s.top + 6 && y < b.bottom - s.top - 6);
      });
    }
    const feito = grupos.map((q) => q.pontos.filter((c) => c.vista).length / q.pontos.length);
    secao.dataset.vistas = feito.map((f) => Math.round(f * 100)).join(" ");
    // acende quando o texto foi lido e a luz já passou pelos quatro
    const todos = window.Corredor && window.Corredor.retratos.every((r) => r.acordado);
    if (grupos.length && todos && feito.every((f, i) => f >= grupos[i].minimo * (i ? 0.7 : 1))) aceso(false);
  }

  function pintar(agora) {
    const t = agora / 1000;
    // a chama treme: brilho e posição oscilam em ritmos que não se repetem juntos
    const treme = 1 + Math.sin(t * 13.1) * 0.025 + Math.sin(t * 7.3 + 1.7) * 0.035 + Math.sin(t * 23.7) * 0.018;
    gl.uniform2f(u.ponta, luz.x + Math.sin(t * 9.7) * 1.6 + Math.sin(t * 17.3) * 0.9, luz.y + Math.cos(t * 11.9) * 1.6);
    gl.uniform1f(u.raio, raio() * (0.97 + (treme - 1) * 0.8));
    gl.uniform1f(u.forca, forca * treme);
    gl.uniform1f(u.tempo, t);
    gl.uniform1f(u.revelar, revelar);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function quadro(agora) {
    if (!rodando) return;
    const dt = Math.min(0.05, (agora - ultimo) / 1000) || 0.016;
    ultimo = agora;
    forca += ((alvo.ligado ? 1 : 0) - forca) * Math.min(1, dt * 7);
    luz.x += (alvo.x - luz.x) * Math.min(1, dt * 22);
    luz.y += (alvo.y - luz.y) * Math.min(1, dt * 22);
    if (estado === "aceso") {
      revelar = Math.min(1, revelar + dt / 1.5);
      if (revelar >= 1) { canvas.hidden = true; rodando = false; return; }
    }
    pintar(agora);
    requestAnimationFrame(quadro);
  }
  function acordar() {
    if (rodando || canvas.hidden) return;
    rodando = true;
    ultimo = performance.now();
    requestAnimationFrame(quadro);
  }

  /* ---------- varinha e dedo ---------- */
  /* onde a varinha surgiu: ali ninguém acorda; só quando a luz sai andando */
  let origem = null;
  function apontar(clientX, clientY) {
    const s = secao.getBoundingClientRect();
    alvo.x = clientX - s.left;
    alvo.y = clientY - s.top;
    if (!alvo.ligado) { luz.x = alvo.x; luz.y = alvo.y; }
    alvo.ligado = true;
    varinha.style.translate = `${clientX}px ${clientY}px`;
    varinha.classList.add("visivel");
    lembrar(alvo.x, alvo.y);
  }
  const largar = () => { alvo.ligado = false; anterior.x = null; varinha.classList.remove("visivel"); };

  botao.addEventListener("click", (ev) => {
    // pelo teclado não há onde apontar: o corredor acende direto
    if (!ev.detail) { acordarTodos(); aceso(false); secao.querySelector("[data-retrato]").focus({ preventScroll: true }); return; }
    estado = "varinha";
    travar(false);
    marcarAlvos();
    secao.classList.add("com-varinha");
    secao.classList.remove("apagada");
    desenharRelevo();
    const s = secao.getBoundingClientRect();
    origem = { x: ev.clientX - s.left, y: ev.clientY - s.top };
    apontar(ev.clientX, ev.clientY);
    acordar();
  });
  secao.addEventListener("pointermove", (e) => { if (estado === "varinha" && e.pointerType !== "touch") apontar(e.clientX, e.clientY); }, { passive: true });
  secao.addEventListener("pointerleave", (e) => { if (estado === "varinha" && e.pointerType !== "touch") largar(); });
  // no toque a luz acompanha o dedo, e a página continua rolando
  const dedo = (e) => { if (estado === "varinha") apontar(e.touches[0].clientX, e.touches[0].clientY); };
  secao.addEventListener("touchstart", (e) => { anterior.x = null; dedo(e); }, { passive: true });
  secao.addEventListener("touchmove", dedo, { passive: true });
  secao.addEventListener("touchend", () => { anterior.x = null; if (estado === "varinha") varinha.classList.remove("visivel"); }, { passive: true });
  secao.addEventListener("focusin", (e) => {
    if (estado !== "aceso" && e.target !== botao && e.target.matches(":focus-visible")) { acordarTodos(); aceso(false); }
  });

  new IntersectionObserver(([e]) => {
    if (estado === "aceso") return;
    if (e.isIntersecting) { medir(); desenharRelevo(); pintar(performance.now()); if (estado === "varinha") acordar(); }
    else { rodando = false; largar(); }
  }).observe(secao);
  new ResizeObserver(() => { if (estado !== "aceso") medir(); }).observe(secao);
  addEventListener("load", () => { if (estado !== "aceso" && L) { desenharRelevo(); pintar(performance.now()); } });
})();

;
/* O corredor dos retratos. Todos dormem no escuro; a luz da varinha os acorda,
   irritados. No clique, cada um fala. Depois que os quatro falam, mandam seguir. */
(function () {
  const secao = document.querySelector("#quadros");
  if (!secao) return;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // olhos em pixels da pintura: cantos (l, r), alto e baixo da abertura (t, b), íris e raio
  const olho = (l, r, t, b, i, raio) => ({ l, r, t, b, i, raio });
  const GENTE = {
    tito: {
      recorte: [26, 78, 854],
      olhos: [olho([221, 488], [281, 492], 476, 510, [262, 492], 17), olho([384, 490], [459, 490], 473, 506, [432, 490], 19)],
      casa: {
        g: "Grifinória? Ótimo. Vocês sempre se oferecem para ir na frente quando eu quebro alguma coisa.",
        s: "Sonserina! Ensine-me a fazer essa cara de quem não sabe de nada.",
        c: "Corvinal? Que sorte a minha. Posso copiar? Brincadeira. Mais ou menos.",
        l: "Lufa-Lufa! Vocês dividem o lanche. Já somos melhores amigos.",
      },
    },
    ondina: {
      recorte: [157, 143, 652],
      olhos: [olho([404, 383], [432, 386], 376, 392, [418, 384], 6.7), olho([469, 388], [498, 388], 380, 396, [482, 387], 7.4)],
      casa: {
        g: "Grifinória, é? Coragem é muito bonito. Amarrar o sapato antes de correr também.",
        s: "Sonserina. Muito bem. Só não faça planos na minha frente, que eu espalho.",
        c: "Corvinal! Finalmente alguém que sabe que “à beça” leva crase.",
        l: "Lufa-Lufa, que bênção. Venha cá, você tem cara de quem escreve para a avó.",
      },
    },
    calixto: {
      recorte: [78, 91, 757],
      olhos: [olho([427, 458], [480, 457], 442, 468, [445, 455], 12.4), olho([553, 447], [594, 444], 433, 457, [568, 444], 12.4)],
      casa: {
        g: "Grifinória. Já deixei a ala hospitalar avisada, por precaução.",
        s: "Sonserina. Se quiser a patente de algum invento meu, primeiro lemos o contrato juntos.",
        c: "Corvinal! Enfim. Senta aqui que eu tenho quarenta e dois diagramas para mostrar.",
        l: "Lufa-Lufa. Ótimo: preciso de alguém paciente para segurar este parafuso até a primavera.",
      },
    },
    bras: {
      recorte: [91, 130, 718],
      olhos: [olho([342, 386], [382, 390], 375, 394, [364, 385], 10.5), olho([444, 389], [497, 389], 376, 396, [480, 386], 11)],
      casa: {
        g: "Grifinória! Fui um deles. Fugi de um ganso com enorme valentia.",
        s: "Sonserina. Excelente casa. Fica longe das cozinhas, o que é seu único defeito.",
        c: "Corvinal. Então diga: quantas tortas formam um banquete? A resposta é “mais uma”.",
        l: "Lufa-Lufa, ao lado das cozinhas! Traga-me alguma coisa. Qualquer coisa. Duas.",
      },
    },
  };

  const alvo = { x: innerWidth / 2, y: innerHeight / 2, quando: 0 };
  addEventListener("pointermove", (e) => Object.assign(alvo, { x: e.clientX, y: e.clientY, quando: performance.now() }), { passive: true });
  addEventListener("pointerdown", (e) => Object.assign(alvo, { x: e.clientX, y: e.clientY, quando: performance.now() }), { passive: true });

  const FALAS = {
    "tito": {
      "dorme": [
        "Apaga essa luz! Eu estava no melhor do sonho.",
        "Mais cinco minutos. Ou cinco séculos.",
        "Quem é o engraçadinho com a varinha?",
        "Se for o zelador, eu não estou aqui.",
        "Eu estava voando num sonho. Obrigado por me derrubar."
      ],
      "acordado": [
        "Agora já acordei. O que você veio fazer aqui?",
        "Anda de varinha acesa depois do toque de recolher? Gostei.",
        "Conheço um atalho para a cozinha. Cobro em doces.",
        "Não olha assim, que a detenção pega.",
        "Se vir uma inspetora, você não me viu."
      ]
    },
    "ondina": {
      "dorme": [
        "Luz na cara de uma senhora? Que modos!",
        "Abaixe isso imediatamente.",
        "Estou de olhos fechados porque estou pensando. Muito.",
        "Isso são horas? Vou anotar o seu nome.",
        "Apague, antes que eu acorde de verdade."
      ],
      "acordado": [
        "Pronto, acordei. E o que você veio fazer aqui?",
        "Sente direito. Mesmo em pé.",
        "Eu não faço fofoca. Eu mantenho registros.",
        "Seu cabelo estava assim quando saiu da cama?",
        "Pode falar baixo. Eu ouço tudo de qualquer jeito."
      ]
    },
    "calixto": {
      "dorme": [
        "Meus olhos são instrumentos de precisão. Apague.",
        "Hum... não... a engrenagem vai no outro lado...",
        "Quem ligou o sol? Eu não inventei o sol.",
        "Luz demais estraga a invenção. E o sono.",
        "Volte amanhã. Ou no século que vem."
      ],
      "acordado": [
        "Já que me acordou: quer testar uma invenção?",
        "Inventei um despertador que grita. Você fez o serviço dele.",
        "Sabe o que é isto na minha mão? Nem eu.",
        "Toda grande ideia nasce no escuro. Você estragou três.",
        "Fale rápido, tenho um relógio para desmontar."
      ]
    },
    "bras": {
      "dorme": [
        "Quem acendeu isso? Eu estava jantando. Em sonho, mas jantando.",
        "Não leve a torta... deixe a torta...",
        "Apague essa luz e traga um travesseiro.",
        "Estou em jejum de claridade.",
        "Só acordo se for sobremesa."
      ],
      "acordado": [
        "Agora acordei e estou com fome. A culpa é sua.",
        "Você veio até aqui sem trazer nada para comer?",
        "Antigamente os visitantes traziam bolo.",
        "O pintor me emagreceu. Quero que isso conste.",
        "Se for à cozinha, volte pelo mesmo corredor."
      ]
    }
  };
  const ADEUS = "Continua rolando, seu bruxo idiota!";
  const ouvidos = new Set();
  let calaTodos = 0, ultimaFala = -1e9;

  function retrato(botao) {
    const nome = botao.dataset.retrato, g = GENTE[nome];
    const canvas = botao.querySelector("canvas");
    const balao = botao.parentElement.querySelector(".balao");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const escala = 640 / g.recorte[2];
    // da pintura original para o recorte de 640 x 800
    const P = ([x, y]) => [(x - g.recorte[0]) * escala, (y - g.recorte[1]) * escala];
    let olhos = [], pronto = false, vez = 0, ultima = "";
    let acordado = parado, acordouEm = -1e9, bravoAte = 0, falandoAte = 0;
    let pisca = performance.now() + 1500 + Math.random() * 4000;
    const olhar = { x: 0, y: 0 };

    function preparar() {
      const tira = Object.assign(document.createElement("canvas"), { width: 640, height: 800 });
      const t = tira.getContext("2d", { willReadFrequently: true });
      t.drawImage(img, 0, 0, 640, 800);
      const media = (x, y) => {
        const d = t.getImageData(Math.round(x) - 2, Math.round(y) - 2, 5, 5).data, s = [0, 0, 0];
        for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) s[k] += d[i + k] / 25;
        return s;
      };
      const rgb = (s, f = 1) => `rgb(${s.map((v) => Math.round(v * f))})`;
      olhos = g.olhos.map((o, n) => {
        const [lx, ly] = P(o.l), [rx, ry] = P(o.r), [ix, iy] = P(o.i);
        const raio = o.raio * escala, meio = (ly + ry) / 2;
        const alto = 2 * P([0, o.t])[1] - meio, baixo = 2 * P([0, o.b])[1] - meio;
        const lado = Math.ceil(raio * 2.6);
        const iris = Object.assign(document.createElement("canvas"), { width: lado, height: lado });
        const c = iris.getContext("2d");
        c.drawImage(img, (ix - lado / 2) * (img.width / 640), (iy - lado / 2) * (img.height / 800), lado * (img.width / 640), lado * (img.height / 800), 0, 0, lado, lado);
        const m = c.createRadialGradient(lado / 2, lado / 2, raio * 0.8, lado / 2, lado / 2, raio * 1.18);
        m.addColorStop(0, "#000");
        m.addColorStop(1, "transparent");
        c.globalCompositeOperation = "destination-in";
        c.fillStyle = m;
        c.fillRect(0, 0, lado, lado);
        const branco = [rgb(media(Math.max(lx + 3, ix - raio * 1.5), iy + 1)), rgb(media(Math.min(rx - 3, ix + raio * 1.5), iy + 1))];
        // a pele da pálpebra: a mais clara entre a de cima e a de baixo do olho
        const a = media(ix, iy - (iy - alto) * 1.25 - 3), b = media(ix, iy + (baixo - iy) * 1.3 + 3);
        const pele = a[0] + a[1] > (b[0] + b[1]) * 0.9 ? a : b;
        return { lx, ly, rx, ry, ix, iy, raio, alto, baixo, iris, lado, branco, pele: [rgb(pele, 0.76), rgb(pele, 0.98), rgb(pele, 0.86)], dentro: n === 0 ? 1 : -1 };
      });
      pronto = true;
      ultima = "";
    }

    function abertura(o, folga = 0) {
      ctx.beginPath();
      ctx.moveTo(o.lx - folga, o.ly);
      ctx.quadraticCurveTo((o.lx + o.rx) / 2, o.alto - folga * 1.6, o.rx + folga, o.ry);
      ctx.quadraticCurveTo((o.lx + o.rx) / 2, o.baixo + folga * 1.2, o.lx - folga, o.ly);
      ctx.closePath();
    }

    function palpebra(o, fechado) {
      const folga = Math.max(1.5, o.raio * 0.22), meio = (o.ly + o.ry) / 2;
      // a borda desce da sobrancelha até um pouco abaixo do meio do olho
      const borda = o.alto + (meio + (o.baixo - meio) * 0.45 - o.alto) * fechado;
      ctx.save();
      abertura(o, folga);
      ctx.clip();
      if (fechado < 0.97) {
        ctx.beginPath();
        ctx.moveTo(o.lx - folga * 2, o.ly);
        ctx.quadraticCurveTo((o.lx + o.rx) / 2, borda, o.rx + folga * 2, o.ry);
        ctx.lineTo(o.rx + folga * 2, o.alto - 40);
        ctx.lineTo(o.lx - folga * 2, o.alto - 40);
        ctx.clip();
      }
      const gr = ctx.createLinearGradient(0, o.alto - folga, 0, o.baixo + folga);
      gr.addColorStop(0, o.pele[0]);
      gr.addColorStop(0.45, o.pele[1]);
      gr.addColorStop(1, o.pele[2]);
      ctx.fillStyle = gr;
      ctx.fillRect(o.lx - folga * 2, o.alto - folga * 3, o.rx - o.lx + folga * 4, o.baixo - o.alto + folga * 6);
      ctx.restore();
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(o.lx, o.ly);
      ctx.quadraticCurveTo((o.lx + o.rx) / 2, borda, o.rx, o.ry);
      ctx.strokeStyle = "rgba(46,20,9,.85)";
      ctx.lineWidth = Math.max(1.4, o.raio * 0.26);
      ctx.stroke();
    }

    /* sobrancelha de quem foi acordado: uma sombra que desce para o meio */
    function cenho(o, forca) {
      const largo = o.rx - o.lx, cima = o.alto - (o.baixo - o.alto) * 0.75;
      const de = o.dentro > 0 ? o.lx : o.rx, ate = o.dentro > 0 ? o.rx + largo * 0.12 : o.lx - largo * 0.12;
      ctx.save();
      ctx.filter = "blur(2px)";
      ctx.lineCap = "round";
      ctx.strokeStyle = `rgba(60,28,12,${0.55 * forca})`;
      ctx.lineWidth = Math.max(3, o.raio * 0.55);
      ctx.beginPath();
      ctx.moveTo(de, cima - largo * 0.08);
      ctx.quadraticCurveTo((de + ate) / 2, cima, ate, cima + largo * 0.2);
      ctx.stroke();
      ctx.restore();
    }

    function olhosVivos(fechado) {
      for (const o of olhos) {
        const dx = olhar.x * Math.min(o.raio * 0.55, (o.rx - o.lx) * 0.13), dy = olhar.y * o.raio * 0.28;
        const forca = Math.min(1, Math.hypot(dx, dy) / (o.raio * 0.22));
        if (forca > 0.05 && fechado < 0.9) {
          ctx.save();
          abertura(o);
          ctx.clip();
          ctx.globalAlpha = forca;
          const b = ctx.createLinearGradient(o.lx, 0, o.rx, 0);
          b.addColorStop(0.2, o.branco[0]);
          b.addColorStop(0.8, o.branco[1]);
          ctx.fillStyle = b;
          ctx.fillRect(o.lx, o.alto, o.rx - o.lx, o.baixo - o.alto);
          ctx.drawImage(o.iris, o.ix + dx - o.lado / 2, o.iy + dy - o.lado / 2);
          const s = ctx.createLinearGradient(0, (o.alto + o.ly) / 2, 0, o.iy);
          s.addColorStop(0, "rgba(40,18,8,.62)");
          s.addColorStop(1, "rgba(40,18,8,0)");
          ctx.fillStyle = s;
          ctx.fillRect(o.lx, o.alto, o.rx - o.lx, o.baixo - o.alto);
          ctx.restore();
        }
        if (fechado > 0.02) palpebra(o, fechado);
      }
    }

    function desenhar(agora) {
      if (!pronto) return;
      const dentro = (agora - pisca) / 190;           // piscada de 190 ms
      let fechado = dentro > 0 && dentro < 1 ? Math.sin(dentro * Math.PI) : 0;
      if (dentro >= 1) pisca = agora + 2200 + Math.random() * 4800;
      const bravo = acordado && agora < bravoAte ? Math.min(1, (bravoAte - agora) / 600) : 0;
      // ao acordar, as pálpebras sobem de uma vez e param meio cerradas de mau humor
      if (!acordado) fechado = 1;
      else {
        const abre = Math.min(1, (agora - acordouEm) / 320);
        fechado = Math.max(fechado, 1 - abre, bravo * 0.34);
      }
      const r = canvas.getBoundingClientRect();
      let mx = alvo.x, my = alvo.y;
      if (agora - alvo.quando > 4000) {
        const s = Math.floor(agora / 2300) + nome.length;
        mx = r.left + r.width / 2 + Math.sin(s * 91.7) * r.width * 1.6;
        my = r.top + r.height / 3 + Math.sin(s * 47.3) * r.height * 0.4;
      }
      const vx = acordado ? Math.max(-1, Math.min(1, (mx - (r.left + r.width / 2)) / (r.width * 1.2))) : 0;
      const vy = acordado ? Math.max(-1, Math.min(1, (my - (r.top + r.height * 0.36)) / (r.height * 0.9))) : 0;
      olhar.x += (vx - olhar.x) * 0.14;
      olhar.y += (vy - olhar.y) * 0.14;
      // dormindo, a respiração é lenta e funda
      const folego = Math.sin(agora / (acordado ? 760 : 1250) + nome.length);
      const chave = `${fechado.toFixed(2)}|${olhar.x.toFixed(2)}|${olhar.y.toFixed(2)}|${folego.toFixed(2)}|${bravo.toFixed(2)}`;
      if (chave === ultima) return;
      ultima = chave;
      const k = 1.008 + folego * (acordado ? (agora < falandoAte ? 0.011 : 0.006) : 0.009);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.translate(320, 800);
      ctx.scale(1 + (k - 1) * 0.5, k);
      ctx.translate(-320, -800);
      ctx.drawImage(img, 0, 0, 640, 800);
      olhosVivos(fechado);
      if (bravo) olhos.forEach((o) => cenho(o, bravo));
    }

    function dizer(texto, tempo) {
      // todo balão some sozinho
      const dura = Math.min(tempo || Math.max(2400, texto.length * 55), 4200);
      secao.querySelectorAll(".balao.falando").forEach((b) => b !== balao && b.classList.remove("falando"));
      balao.textContent = texto;
      balao.classList.add("falando");
      falandoAte = performance.now() + dura;
      clearTimeout(calaTodos);
      calaTodos = setTimeout(() => balao.classList.remove("falando"), dura);
    }

    let proximaD = 0, proximaA = 0, falouEm = -1e9, sobLuz = false;
    const escuro = () => !secao.classList.contains("acesa");
    function reclamar() {
      const agora = performance.now();
      // um balão por vez: ninguém atropela quem acabou de falar
      if (agora - falouEm < 1200 || agora - ultimaFala < 1400) return;
      falouEm = ultimaFala = agora;
      bravoAte = agora + 4200;
      dizer(FALAS[nome].dorme[proximaD++ % 5], 3200);
    }
    /* a varinha passando por cima: acorda e reclama; ao voltar, reclama de outra coisa */
    function luzSobre(sim) {
      if (sim && !sobLuz && escuro()) { acordar(true); reclamar(); }
      sobLuz = sim;
    }

    function acordar(quieto) {
      if (acordado) return;
      acordado = true;
      acordouEm = performance.now();
      bravoAte = acordouEm + 5200;
      botao.setAttribute("aria-label", botao.getAttribute("aria-label").replace("Toque para ouvir.", "Acordado e irritado. Toque para ouvir."));
      botao.classList.add("sobressalto");
      if (!quieto && escuro()) reclamar();
    }

    botao.addEventListener("click", () => {
      if (escuro()) { acordar(true); falouEm = -1e9; ultimaFala = -1e9; return reclamar(); }
      acordar(true);
      const casa = window.CasaSorteada;
      const falas = casa && g.casa ? [g.casa[casa], ...FALAS[nome].acordado] : FALAS[nome].acordado;
      const texto = falas[vez++ % falas.length];
      dizer(texto);
      ouvidos.add(nome);
      // ouvidos os quatro, o último manda seguir viagem
      if (ouvidos.size === 4 && !secao.dataset.adeus) {
        secao.dataset.adeus = "1";
        setTimeout(() => dizer(ADEUS, 5200), Math.max(2200, texto.length * 65));
      }
    });
    addEventListener("casa", () => { vez = 0; });

    return {
      botao,
      acordar,
      luzSobre,
      get acordado() { return acordado; },
      carregar() {
        img.onload = () => { preparar(); desenhar(performance.now()); };
        img.src = `assets/quadros/${nome}.webp`;
      },
      desenhar,
    };
  }

  const retratos = [...secao.querySelectorAll("[data-retrato]")].map(retrato);
  window.Corredor = { retratos };
  let rodando = false, antes = 0;
  function quadro(agora) {
    if (!rodando) return;
    if (agora - antes > 32) {              // 30 quadros por segundo bastam para um quadro na parede
      antes = agora;
      retratos.forEach((r) => r.desenhar(agora));
    }
    requestAnimationFrame(quadro);
  }
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { o.disconnect(); retratos.forEach((r) => r.carregar()); }
  }, { rootMargin: "250% 0px" }).observe(secao);
  new IntersectionObserver(([e]) => {
    secao.classList.toggle("na-tela", e.isIntersecting);
    const ligar = e.isIntersecting && !parado;
    if (ligar && !rodando) { rodando = true; requestAnimationFrame(quadro); }
    rodando = ligar;
  }).observe(secao);
})();

;
/* Digitar "lumos" apaga a luz e acende a ponta de uma varinha que segue o cursor.
   "nox" encerra. (Não há botões: no celular o único Lumos é o do corredor.) */
(function () {
  const raiz = document.documentElement;
  const breu = document.querySelector(".lumos");
  if (!breu) return;
  let aceso = false, x = innerWidth / 2, y = innerHeight / 2, pedido = 0, digitado = "";

  function pintar() {
    pedido = 0;
    breu.style.setProperty("--x", x + "px");
    breu.style.setProperty("--y", y + "px");
  }
  function mover(e) {
    x = e.clientX;
    y = e.clientY;
    if (aceso) pedido = pedido || requestAnimationFrame(pintar);
  }
  function acender(sim) {
    if (sim === aceso) return;
    aceso = sim;
    if (sim) pintar();
    raiz.classList.toggle("com-lumos", sim);
  }

  addEventListener("pointermove", mover, { passive: true });
  addEventListener("pointerdown", mover, { passive: true });
  // no toque, o dedo continua levando a luz mesmo enquanto a página rola
  addEventListener("touchmove", (e) => mover(e.touches[0]), { passive: true });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") return acender(false);
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || e.target.closest("input, textarea, [contenteditable]")) return;
    digitado = (digitado + e.key.toLowerCase()).slice(-5);
    if (digitado.endsWith("lumos")) acender(true);
    else if (digitado.endsWith("nox")) acender(false);
  });
})();
