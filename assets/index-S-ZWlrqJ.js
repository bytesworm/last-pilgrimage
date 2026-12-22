(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,N=33779,re=35840,P=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,F=2301,ct=2302,lt=2303,ut=2400,I=2401,dt=2402,L=3200,ft=`srgb`,pt=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=2e3;function bt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xt(e,t){let n=e.length;for(e.push(t);n>0;){let r=n-1>>1;if(e[r]<=t)break;e[n]=e[r],n=r}e[n]=t}function St(e){let t=e[0],n=e.pop(),r=e.length;if(r===0)return t;let i=0,a;for(;(a=2*i+1)<r&&(a+1<r&&e[a+1]<e[a]&&a++,!(e[a]>=n));)e[i]=e[a],i=a;return e[i]=n,t}function Ct(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tt(){let e=wt(`canvas`);return e.style.display=`block`,e}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Et||(Et[t]=!0,R(...e))}function rn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=1234567,ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t){return(e%t+t)%t}function pn(e,t,n){return(1-n)*e+n*t}function mn(e){return 2**Math.floor(Math.log2(e))}function hn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vn={DEG2RAD:ln,RAD2DEG:un,generateUUID:dn,clamp:B,euclideanModulo:fn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:pn,damp:function(e,t,n,r){return pn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(fn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cn=e);let t=cn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ln},radToDeg:function(e){return e*un},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:mn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:_n,denormalize:gn},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new H,xn=new yn,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new U,Cn=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tn=function(){let e={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=wt(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new H,cr=class e extends on{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=dn(),this.name=``,this.source=new ir(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1;var lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends cr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mr.setFromMatrixColumn(e,0).length(),i=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gr,e,_r)}lookAt(e,t,n){let r=this.elements;return br.subVectors(e,t),br.lengthSq()===0&&(br.z=1),br.normalize(),vr.crossVectors(n,br),vr.lengthSq()===0&&(Math.abs(n.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),vr.crossVectors(n,br)),vr.normalize(),yr.crossVectors(br,vr),r[0]=vr.x,r[4]=yr.x,r[8]=br.x,r[1]=vr.y,r[5]=yr.y,r[9]=br.y,r[2]=vr.z,r[6]=yr.z,r[10]=br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*te+c*N,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*te+f*N,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*te+g*N,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*te+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(r[0],r[1],r[2]).length(),o=mr.set(r[4],r[5],r[6]).length(),s=mr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hr.copy(this);let c=1/a,l=1/o,u=1/s;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=l,hr.elements[5]*=l,hr.elements[6]*=l,hr.elements[8]*=u,hr.elements[9]*=u,hr.elements[10]*=u,t.setFromRotationMatrix(hr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new H,hr=new W,gr=new H(0,0,0),_r=new H(1,1,1),vr=new H,yr=new H,br=new H,xr=new W,Sr=new yn,Cr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sr.setFromEuler(this),this.setFromQuaternion(Sr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER=`XYZ`;var wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tr=0,Er=new H,ei=new yn,ti=new W,ni=new H,ri=new H,ii=new H,ai=new yn,oi=new H(1,0,0),si=new H(0,1,0),ci=new H(0,0,1),li={type:`added`},ui={type:`removed`},di={type:`childadded`,child:null},fi={type:`childremoved`,child:null},pi=!0,mi=!0,hi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Cr,r=new yn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=pi,this.matrixWorldAutoUpdate=mi,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(oi,e)}rotateY(e){return this.rotateOnAxis(si,e)}rotateZ(e){return this.rotateOnAxis(ci,e)}translateOnAxis(e,t){return Er.copy(e).applyQuaternion(this.quaternion),this.position.add(Er.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oi,e)}translateY(e){return this.translateOnAxis(si,e)}translateZ(e){return this.translateOnAxis(ci,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ni.copy(e):ni.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ri,ni,this.up):ti.lookAt(ni,ri,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(ti),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,e,ii),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,ai,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mi=e}};hi.DEFAULT_UP=new H(0,1,0);var gi=class extends hi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_i={type:`move`},vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_i)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},bi={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ci=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tn.workingColorSpace){if(e=fn(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Si(i,r,e+1/3),this.g=Si(i,r,e),this.b=Si(i,r,e-1/3)}return Tn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=yi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Tn.workingToColorSpace(wi.copy(this),e),Math.round(B(wi.r*255,0,255))*65536+Math.round(B(wi.g*255,0,255))*256+Math.round(B(wi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tn.workingColorSpace){return Tn.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=ft){Tn.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(xi),bi.s===0&&(bi.h=xi.h),xi.s===0&&(xi.h=bi.h);let n=pn(bi.h,xi.h,t),r=pn(bi.s,xi.s,t),i=pn(bi.l,xi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new Ci;Ci.NAMES=yi;var Ti=class extends hi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new H,ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new H,oa=new H,sa=new H,ca=new H,la=new lr,ua=new lr,da=new lr,fa=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),!to(eo,_a,va,ya,wa)))return!1;ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return to(t,_a,va,ya,wa)?(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],to(t,_a,va,ya,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new H,new H,new H,new H,new H,new H,new H,new H],ha=new H,ga=new pa,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H,Ca=new H,wa=new H,Ta=new H,Ea=new H,eo=[1,0,0,0,1,0,0,0,1];function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=new H,ro=new V,io=0,ao=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},co=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=new pa,uo=new H,fo=new H,po=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fo)),this.expandByPoint(uo.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mo=0,ho=new W,go=new hi,_o=new H,vo=new pa,yo=new pa,bo=new H,xo=new H,So=new H,Co=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(bt(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new co(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(this.boundingBox.min,vo.min),So.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(xo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(vo.min,yo.min),So.addVectors(vo.max,yo.max),vo.expandByPoint(xo),vo.expandByPoint(So)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wo=new H,To=new H,Eo=new U,es=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wo.subVectors(n,t).cross(To.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eo.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ts=0,ns=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ci(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ci().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rs=new H,is=new H,as=new H,os=new H,ss=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){is.copy(e).add(t).multiplyScalar(.5),as.copy(t).sub(e).normalize(),os.copy(this.origin).sub(is);let i=e.distanceTo(t)*.5,a=-this.direction.dot(as),o=os.dot(this.direction),s=-os.dot(as),c=os.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(is).addScaledVector(as,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),r=rs.dot(rs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,P=E-ne*D,ie=O-M*k,ae=ee-ne*k,oe=A-M*j,se=te-ne*j,ce=oe*ae-se*ie,le=re*se-P*oe,ue=ie*P-ae*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=N*(ce*D+le*k+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cs=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Ci(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ls=new W,us=new ss,ds=new po,fs=new H,ps=new H,ms=new H,hs=new H,gs=new H,_s=new H,vs=new H,ys=new V,bs=new V,xs=new V,Ss=new lr,Cs=new lr,ws=new H,Ts=new H,Es=class extends hi{constructor(e=new Co,t=new cs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ss.fromBufferAttribute(a[e],t),o?Cs.addScaledVector(Ss,r):Cs.addScaledVector(Ss.sub(n),r))}n.add(Cs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(i),us.copy(e.ray).recast(e.near),ds.containsPoint(us.origin)===!1&&(us.intersectSphere(ds,fs)===null||us.origin.distanceToSquared(fs)>(e.far-e.near)**2)||(ls.copy(i).invert(),us.copy(e.ray).applyMatrix4(ls),(n.boundingBox===null||us.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=tc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=tc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=tc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=tc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ec(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ts.copy(s),Ts.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ts);return c<n.near||c>n.far?null:{distance:c,point:Ts.clone(),object:e}}function tc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ps),e.getVertexAttribute(`position`,c,ms),e.getVertexAttribute(`position`,l,hs);let u=ec(e,t,n,r,ps,ms,hs,ws);if(u){let t=new H;fa.getBarycoord(ws,ps,ms,hs,t),i&&(e.getVertexAttribute(`uv`,s,ys),e.getVertexAttribute(`uv`,c,bs),e.getVertexAttribute(`uv`,l,xs),u.uv=new V().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ys),e.getVertexAttribute(`uv1`,c,bs),e.getVertexAttribute(`uv1`,l,xs),u.uv1=new V().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z)),o&&(e.getVertexAttribute(`normal`,s,gs),e.getVertexAttribute(`normal`,c,_s),e.getVertexAttribute(`normal`,l,vs),u.normal=new H().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};fa.getNormal(ps,ms,hs,n.normal),u.face=n,u.barycoord=t}return u}var nc=new lr,rc=new lr,ic=new lr,ac=new lr,oc=new lr,sc=new H,cc=new po,lc=new W,uc=new ss,dc=class extends Es{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new po),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,sc),this.boundingSphere.expandByPoint(sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(r),e.ray.intersectsSphere(cc)!==!1&&(lc.copy(r).invert(),uc.copy(e.ray).applyMatrix4(lc),this.boundingBox===null||uc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,uc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(oc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,oc),n.x=oc.x,n.y=oc.y,n.z=oc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;rc.fromBufferAttribute(r.attributes.skinIndex,e),ic.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(nc.copy(t),t.set(0,0,0,0)):(nc.set(t.x,t.y,t.z,1),t.set(0,0,0)),nc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ic.getComponent(e);if(r!==0){let i=rc.getComponent(e);ac.copy(nc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ac,r)}}return t.isVector4&&(t.w=nc.w),t.applyMatrix4(this.bindMatrixInverse)}},fc=class extends hi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},pc=class extends cr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mc=new W,hc=new W,gc=class e{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:hc;mc.multiplyMatrices(i,t[r]),mc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new fc),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},_c=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vc=new W,yc=new W,bc=[],xc=new pa,Sc=new W,Cc=new Es,wc=new po,Tc=class extends Es{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Sc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vc),xc.copy(e.boundingBox).applyMatrix4(vc),this.boundingBox.union(xc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vc),wc.copy(e.boundingSphere).applyMatrix4(vc),this.boundingSphere.union(wc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cc.geometry=this.geometry,Cc.material=this.material,Cc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(n),e.ray.intersectsSphere(wc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vc),yc.multiplyMatrices(n,vc),Cc.matrixWorld=yc,Cc.raycast(e,bc);for(let e=0,n=bc.length;e<n;e++){let n=bc[e];n.instanceId=i,n.object=this,t.push(n)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ec=new po,el=new V(.5,.5),tl=new H,nl=class{constructor(e=new es,t=new es,n=new es,r=new es,i=new es,a=new es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ec.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ec.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ec)}intersectsSprite(e){return Ec.center.set(0,0,0),Ec.radius=.7071067811865476+el.distanceTo(e.center),Ec.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ec)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tl.x=r.normal.x>0?e.max.x:e.min.x,tl.y=r.normal.y>0?e.max.y:e.min.y,tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rl=new W,il=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nl),n[e].setFromProjectionMatrix(rl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function al(e,t){return e-t}function ol(e,t){return e.z-t.z}function sl(e,t){return t.z-e.z}var cl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},ll=new W,ul=new Ci(1,1,1),dl=new nl,fl=new il,pl=new pa,ml=new po,hl=new H,gl=new H,_l=new H,vl=new H,yl=new cl,bl=new Es,xl=[];function Sl(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function Cl(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var wl=class extends Es{constructor(e,t,n=t*2,r){super(new Co,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);return e=Math.ceil(e),new pc(new Uint32Array(e*e),e,e,ee,h)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new pc(new Float32Array(e*e*4),e,e,T,g);this._matricesTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new pc(new Float32Array(e*e*4).fill(1),e,e,T,g);t.colorSpace=Tn.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new ao(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ao(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,ll),this.getBoundingBoxAt(r,pl).applyMatrix4(ll),e.union(pl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,ll),this.getBoundingSphereAt(r,ml).applyMatrix4(ll),e.union(ml)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(n=St(this._availableInstanceIds),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;ll.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(ul.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex(),o;if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);return this._availableGeometryIds.length>0?(o=St(this._availableGeometryIds),i[o]=r):(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);Sl(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,xt(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,xt(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new pa,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(hl.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new po;this.getBoundingBoxAt(e,pl),pl.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),hl.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(hl))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(al);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);Cl(this._multiDrawCounts,r),Cl(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);Cl(this._mergedDrawCounts,a),Cl(this._mergedDrawStarts,o),Cl(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Cl(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),l.dispose(),this._initMatricesTexture(),Cl(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Cl(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Co,this._initializeGeometry(r));let i=this.geometry;r.index&&Cl(r.index.array,i.index.array);for(let e in r.attributes)Cl(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),e.ray.intersectsSphere(ml)!==!1){bl.material=this.material,bl.geometry.index=a.index,bl.geometry.attributes=a.attributes,bl.geometry.boundingBox===null&&(bl.geometry.boundingBox=new pa),bl.geometry.boundingSphere===null&&(bl.geometry.boundingSphere=new po);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];bl.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,bl.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,bl.geometry.boundingBox),this.getBoundingSphereAt(o,bl.geometry.boundingSphere),bl.raycast(e,xl);for(let e=0,n=xl.length;e<n;e++){let n=xl[e];n.object=this,n.batchId=a,t.push(n)}xl.length=0}bl.material=null,bl.geometry.index=null,bl.geometry.attributes={},bl.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,r=`multiDraw`,i=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;n.wireframe&&(s=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,h=this.perObjectFrustumCulled,g=i.image.data,_=e.isArrayCamera?fl:dl;h&&(e.isArrayCamera?_.setFromArrayCamera(e):(ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(ll,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){ll.copy(this.matrixWorld).invert(),gl.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ll),_l.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(ll);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,ll),this.getBoundingSphereAt(t,ml).applyMatrix4(ll);let n=!1;if(h&&(n=!_.intersectsSphere(ml)),!n){let n=m[t],r=vl.subVectors(ml.center,gl).dot(_l);yl.push(n.start,n.count,r,e)}}let t=yl.list,i=this.customSort;i===null?t.sort(n.transparent?sl:ol):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=n.index,v++}yl.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(h&&(this.getMatrixAt(e,ll),this.getBoundingSphereAt(t,ml).applyMatrix4(ll),n=!_.intersectsSphere(ml)),!n){let n=m[t],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=e,v++}}i.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},Tl=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},El=class extends cr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends Co{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends Co{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new co(i,3)),this.setAttribute(`normal`,new co(i.slice(),3)),this.setAttribute(`uv`,new co(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},iu=class e extends ru{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},au=class e extends Co{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new co(a,3)),this.setAttribute(`uv`,new co(o,2)),this.setAttribute(`normal`,new co(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ou=class e extends Co{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},su=class e extends Co{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(uu(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(uu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lu(e){let t={};for(let n=0;n<e.length;n++){let r=cu(e[n]);for(let e in r)t[e]=r[e]}return t}function uu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function du(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tn.workingColorSpace}var pu={clone:cu,merge:lu},mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gu=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cu(e.uniforms),this.uniformsGroups=du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Ci().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_u=class extends gu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vu=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=L,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yu=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Su=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cu=class extends Su{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case I:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case I:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wu=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Tu=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Eu=class extends Su{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nd(n,t,g,y,r);i[p]=ed(x,o,_,b,m)}return i}};function ed(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function td(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ed(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=td(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bu(t,this.TimeBufferType),this.values=bu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bu(e.times,Array),values:bu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xu(e.settings)&&(n.settings={inTangents:bu(e.settings.inTangents,Array),outTangents:bu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case F:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return F;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xu(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xu(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ct(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function id(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ad(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rd.prototype.ValueTypeName=``,rd.prototype.TimeBufferType=Float32Array,rd.prototype.ValueBufferType=Float32Array,rd.prototype.DefaultInterpolation=F;var od=class extends rd{constructor(e,t,n){super(e,t,n)}};od.prototype.ValueTypeName=`bool`,od.prototype.ValueBufferType=Array,od.prototype.DefaultInterpolation=st,od.prototype.InterpolantFactoryMethodLinear=void 0,od.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};sd.prototype.ValueTypeName=`color`;var cd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};cd.prototype.ValueTypeName=`number`;var ld=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ud=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}};ud.prototype.ValueTypeName=`quaternion`,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends rd{constructor(e,t,n){super(e,t,n)}};dd.prototype.ValueTypeName=`string`,dd.prototype.ValueBufferType=Array,dd.prototype.DefaultInterpolation=st,dd.prototype.InterpolantFactoryMethodLinear=void 0,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`vector`;var pd=new H,md=new yn,hd=new H,gd=class extends hi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pd,md,hd),hd.x===1&&hd.y===1&&hd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,hd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pd,md,hd),hd.x===1&&hd.y===1&&hd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,hd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_d=new H,vd=new V,yd=new V,bd=class extends gd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_d.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_d.x,_d.y).multiplyScalar(-e/_d.z),_d.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_d.x,_d.y).multiplyScalar(-e/_d.z)}getViewSize(e,t){return this.getViewBounds(e,vd,yd),t.subVectors(yd,vd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xd=class extends gd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sd=class extends Co{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cd=-90,wd=1,Td=class extends hi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bd(Cd,wd,e,t);r.layers=this.layers,this.add(r);let i=new bd(Cd,wd,e,t);i.layers=this.layers,this.add(i);let a=new bd(Cd,wd,e,t);a.layers=this.layers,this.add(a);let o=new bd(Cd,wd,e,t);o.layers=this.layers,this.add(o);let s=new bd(Cd,wd,e,t);s.layers=this.layers,this.add(s);let c=new bd(Cd,wd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ed=class extends bd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ef=RegExp(`[\\[\\]\\.:\\/]`,`g`),tf=`[^\\[\\]\\.:\\/]`,nf=`((?:WC+[\\/:])*)`.replace(`WC`,tf),rf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,tf),af=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,tf),of=RegExp(`^`+nf+`([^\\[\\]:\\/]+)?`+rf+af+`$`),sf=[`material`,`materials`,`bones`,`map`],cf=[`__proto__`,`constructor`,`prototype`],lf=class{constructor(e,t,n){let r=n||uf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},uf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ef,``)}static parseTrackName(e){let t=of.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cf.includes(r)||cf.includes(n.objectIndex)||cf.includes(i)||cf.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};uf.Composite=lf,uf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},uf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},uf.prototype.GetterByBindingType=[uf.prototype._getValue_direct,uf.prototype._getValue_array,uf.prototype._getValue_arrayElement,uf.prototype._getValue_toArray],uf.prototype.SetterByBindingTypeAndVersioning=[[uf.prototype._setValue_direct,uf.prototype._setValue_direct_setNeedsUpdate,uf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_array,uf.prototype._setValue_array_setNeedsUpdate,uf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_arrayElement,uf.prototype._setValue_arrayElement_setNeedsUpdate,uf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_fromArray,uf.prototype._setValue_fromArray_setNeedsUpdate,uf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function df(e,t,n,r){let i=ff(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ff(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function pf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},hf=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new gu({name:`CubemapFromEquirect`,uniforms:cu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Es(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Td(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Td(1,10,null),this._boxMesh=new Es(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _f(e,t,n){return new hf(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:pt,depthBuffer:n})}function vf(e,t,n){return new gu({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yf(e){return vf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bf(e){return vf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xf=256,Sf=256,Cf=512,wf=class{constructor(e){this._cubeMapGenerator=new gf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(mn(6/i),16),xf),o=Math.min(2*a,Sf),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_f(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tf());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mn(n),Sf),Cf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_f(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tf(){return vf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var K={common:{diffuse:{value:new Ci(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ci(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ci(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new Ci(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Ef={basic:{uniforms:lu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:lu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Ci(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:lu([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Ci(0)},specular:{value:new Ci(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:lu([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new Ci(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:lu([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new Ci(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:lu([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:lu([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:lu([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:lu([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:lu([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:lu([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:lu([K.common,K.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:lu([K.lights,K.fog,{color:{value:new Ci(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};Ef.physical={uniforms:lu([Ef.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new Ci(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new Ci(0)},specularColor:{value:new Ci(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var ep={r:0,b:0,g:0},tp=new W,np=new U;np.set(-1,0,0,0,1,0,0,0,1);function rp(e,t,n,r,i,a){let o=new Ci(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ep,fu(e)),n.buffers.color.setClear(ep.r,ep.g,ep.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Es(new nu(1,1,1),new gu({name:`BackgroundCubeMaterial`,uniforms:cu(Ef.backgroundCube.uniforms),vertexShader:Ef.backgroundCube.vertexShader,fragmentShader:Ef.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(np),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Es(new ou(2,2),new gu({name:`BackgroundMaterial`,uniforms:cu(Ef.background.uniforms),vertexShader:Ef.background.vertexShader,fragmentShader:Ef.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ip(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ap(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function op(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new es,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var cp=256,lp=3,up=20,dp=256,fp=16,pp=3,mp=new H,hp=new Ci,gp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hp));let h=new Td(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,mn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_f(e,!1,!1),n=Math.log2(e)-lp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_f(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_p(),this._integrationMaterial=vp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _p(){return vf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function vp(){return vf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function yp(){return vf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${up}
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
	`)}function bp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new gp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tp(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new fr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Ep(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var em={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tm(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Co;u.setAttribute(`position`,new co([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new co([0,2,0,0,2,0],2));let d=new _u({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Es(u,d),p=new xd(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new dr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=em[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nm=new cr,rm=new El(1,1),im=new eu(1),am=new fr,om=new pr,sm=new Tl,cm=[],lm=[],um=new Float32Array(16),dm=new Float32Array(9),fm=new Float32Array(4);function pm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cm[i];if(a===void 0&&(a=new Float32Array(i),cm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gm(e,t){let n=lm[t];n===void 0&&(n=new Int32Array(t),lm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _m(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2fv(this.addr,t),hm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mm(n,t))return;e.uniform3fv(this.addr,t),hm(n,t)}}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4fv(this.addr,t),hm(n,t)}}function xm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;fm.set(r),e.uniformMatrix2fv(this.addr,!1,fm),hm(n,r)}}function Sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;dm.set(r),e.uniformMatrix3fv(this.addr,!1,dm),hm(n,r)}}function Cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;um.set(r),e.uniformMatrix4fv(this.addr,!1,um),hm(n,r)}}function wm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2iv(this.addr,t),hm(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mm(n,t))return;e.uniform3iv(this.addr,t),hm(n,t)}}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4iv(this.addr,t),hm(n,t)}}function th(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2uiv(this.addr,t),hm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mm(n,t))return;e.uniform3uiv(this.addr,t),hm(n,t)}}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4uiv(this.addr,t),hm(n,t)}}function ah(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ah(rm):nm,n.setTexture2D(t||a,i)}function sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||om,i)}function ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ah(im):sm,n.setTextureCube(t||a,i)}function lh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||am,i)}function uh(e){switch(e){case 5126:return _m;case 35664:return vm;case 35665:return ym;case 35666:return bm;case 35674:return xm;case 35675:return Sm;case 35676:return Cm;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Em;case 35669:case 35673:return eh;case 5125:return th;case 36294:return nh;case 36295:return rh;case 36296:return ih;case 35678:case 36198:case 36298:case 36306:case 35682:return oh;case 35679:case 36299:case 36307:return sh;case 35680:case 36300:case 36308:case 36293:return ch;case 36289:case 36303:case 36311:case 36292:return lh}}function dh(e,t){e.uniform1fv(this.addr,t)}function fh(e,t){let n=pm(t,this.size,2);e.uniform2fv(this.addr,n)}function ph(e,t){let n=pm(t,this.size,3);e.uniform3fv(this.addr,n)}function mh(e,t){let n=pm(t,this.size,4);e.uniform4fv(this.addr,n)}function hh(e,t){let n=pm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gh(e,t){let n=pm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _h(e,t){let n=pm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vh(e,t){e.uniform1iv(this.addr,t)}function yh(e,t){e.uniform2iv(this.addr,t)}function bh(e,t){e.uniform3iv(this.addr,t)}function xh(e,t){e.uniform4iv(this.addr,t)}function Sh(e,t){e.uniform1uiv(this.addr,t)}function Ch(e,t){e.uniform2uiv(this.addr,t)}function wh(e,t){e.uniform3uiv(this.addr,t)}function Th(e,t){e.uniform4uiv(this.addr,t)}function Eh(e,t,n){let r=this.cache,i=t.length,a=gm(n,i),o;mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ah(rm):nm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function eg(e,t,n){let r=this.cache,i=t.length,a=gm(n,i);mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||om,a[e])}function tg(e,t,n){let r=this.cache,i=t.length,a=gm(n,i),o;mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ah(im):sm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ng(e,t,n){let r=this.cache,i=t.length,a=gm(n,i);mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||am,a[e])}function rg(e){switch(e){case 5126:return dh;case 35664:return fh;case 35665:return ph;case 35666:return mh;case 35674:return hh;case 35675:return gh;case 35676:return _h;case 5124:case 35670:return vh;case 35667:case 35671:return yh;case 35668:case 35672:return bh;case 35669:case 35673:return xh;case 5125:return Sh;case 36294:return Ch;case 36295:return wh;case 36296:return Th;case 35678:case 36198:case 36298:case 36306:case 35682:return Eh;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}var ig=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uh(t.type)}},ag=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rg(t.type)}},og=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sg=/(\w+)(\])?(\[|\.)?/g;function cg(e,t){e.seq.push(t),e.map[t.id]=t}function lg(e,t,n){let r=e.name,i=r.length;for(sg.lastIndex=0;;){let a=sg.exec(r),o=sg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cg(n,l===void 0?new ig(s,e,t):new ag(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new og(s),cg(n,e)),n=e}}}var ug=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fg=37297,pg=0;function mg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hg=new U;function gg(e){Tn._getMatrix(hg,Tn.workingColorSpace,e);let t=`mat3( ${hg.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _g(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+mg(e.getShaderSource(t),r)}return i}var vg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},yg=new H;function bg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Sg(e){return e!==``}function Cg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eg(e){return e.replace(Tg,e_)}function e_(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Eg(n)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n_(e){return e.replace(t_,r_)}function r_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function i_(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var a_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},o_={302:`ENVMAP_MODE_REFRACTION`},s_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function c_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return a_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:o_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:s_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sg).join(`
`),p=bg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sg).join(`
`)).length>0&&(g+=`
`)):(h=[i_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sg).join(`
`),g=[i_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=vg[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=gg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(yg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${yg.x.toFixed(4)}, ${yg.y.toFixed(4)}, ${yg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sg).join(`
`)),o=Eg(o),o=Cg(o,n),o=wg(o,n),s=Eg(s),s=Cg(s,n),s=wg(s,n),o=n_(o),s=n_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dg(i,i.VERTEX_SHADER,v),x=dg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_g(i,b,`vertex`),n=_g(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ug(i,m),w=xg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var l_=0,u_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d_(e),t.set(e,n)),n}},d_=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function f_(e,t,n,r,i,a){let o=new wr,s=new u_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ef[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,F=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,I=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(I=e.toneMapping);let dt=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,L={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?dt.length-1:null,envMapSize:P?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:F,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:F&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||F),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ef[t];n=pu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new c_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function p_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function m_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||m_),r.length>1&&r.sort(t||h_),i.length>1&&i.sort(t||h_)}}}function __(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new g_,e.set(t,[i])):n>=r.length?(i=new g_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function v_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new Ci};break;case`SpotLight`:n={position:new H,direction:new H,color:new Ci,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new Ci,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new Ci,groundColor:new Ci};break;case`RectAreaLight`:n={color:new Ci,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function y_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var b_=0;function x_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function S_(e){let t=new v_,n=y_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(x_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=b_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function C_(e){let t=new S_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function w_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new C_(e),t.set(n,[a])):r>=i.length?(a=new C_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],t1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],n1=new W,r1=new H,i1=new H;function a1(e,t,n){let r=new nl,a=new V,o=new V,c=new lr,l=new vu,u=new yu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new gu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:T_,fragmentShader:E_}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Co;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Es(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new dr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new hf(a.x),p.map.depthTexture=new eu(a.x,h)):(p.map=new dr(a.x,a.y),p.map.depthTexture=new El(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),r1.setFromMatrixPosition(d.matrixWorld),e.position.copy(r1),i1.copy(e.position),i1.add(e1[t]),e.up.copy(t1[t]),e.lookAt(i1),e.updateMatrixWorld(),n.makeTranslation(-r1.x,-r1.y,-r1.z),n1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(n1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function o1(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Ci(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new lr().fromArray(ne),P=new lr().fromArray(N);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Ci(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function s1(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):wt(`canvas`)}function O(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?mt:Tn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ie(e.target)}function P(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),N(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,P),N(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ce(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ie(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function fe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let pe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},me={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&nn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,pe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,pe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,pe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,me[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,me[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,he[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ue(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ve(r.start,n.width,4),c=ve(t.start,n.width,4);r.start<=i+1&&s===c&&ve(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function be(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=_e(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Tn.getPrimaries(Tn.workingColorSpace),r=n.colorSpace===``?null:Tn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=nt(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=te(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);ge(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=M(n,c);if(n.isDepthTexture)f=j(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&ye(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=df(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=df(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=rt(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=rt(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r){if(n.image.length!==6)return;let i=_e(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Tn.getPrimaries(Tn.workingColorSpace),s=n.colorSpace===``?null:Tn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=nt(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h),C;if(ge(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=j(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=rt(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),tt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,et(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;tt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);tt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?fe(n.depthTexture,0):de(n.depthTexture,0);let s=a.__webglTexture,c=et(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)tt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)tt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)we(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(n.__webglFramebuffer[0],t,0):we(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Ce(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(p.maxSamples,e.samples)}function tt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=le;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=de,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=fe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Se(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Te(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,P),ne(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&tt(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=et(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ge(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Se(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ge(s,i),Se(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ge(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Se(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=A(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(tt(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function c1(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,d1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gu({vertexShader:l1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Es(new ou(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f1=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new d1,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new V,ee=null,k=null,A=new bd;A.viewport=new lr;let te=new bd;te.viewport=new lr;let j=[A,te],M=new Ed,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new dr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new dr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new pf;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new bd,o.layers.enable(n),o.viewport=new lr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},p1=new W,m1=new U;m1.set(-1,0,0,0,1,0,0,0,1);function h1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(m1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function g1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),v1=null;function y1(){return v1===null&&(v1=new pc(_1,16,16,k,_),v1.name=`DFG_LUT`,v1.minFilter=s,v1.magFilter=s,v1.wrapS=n,v1.wrapT=n,v1.generateMipmaps=!1,v1.needsUpdate=!0),v1}var b1=class{constructor(e={}){let{canvas:t=Tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([te,A,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,j=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,P=null,ie=null,ae=null,oe=null;this._outputColorSpace=ft;let se=0,ce=0,le=null,ue=-1,de=null,fe=new lr,pe=new lr,me=null,he=new Ci(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new lr(0,0,_e,ve),Ce=new lr(0,0,_e,ve),we=!1,Te=new nl,Ee=new il,et=!1,tt=!1,nt=new W,rt=new H,it=new lr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let F=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,I,dt,L,pt,mt,ht,gt,_t,vt,bt,xt,St,Ct,wt,Et,tn,nn,an,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,B,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),F===null){let t=`webgl2`;if((F=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),z(`WebGLRenderer: `+e.message),e}function ln(){lt=new xp(F),lt.init(),on=new c1(F,lt),ut=new op(F,lt,e,on),I=new o1(F,lt),ut.reversedDepthBuffer&&m&&I.buffers.depth.setReversed(!0),ie=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),dt=new wp(F),L=new p_,pt=new s1(F,lt,I,L,ut,on,dt),mt=new bp(N),ht=new mf(F),sn=new ip(F,ht),gt=new Sp(F,ht,dt,sn),_t=new Ep(F,gt,ht,sn,dt),tn=new Tp(F,ut,pt),Ct=new sp(L),vt=new f_(N,mt,lt,ut,sn,Ct),bt=new h1(N,L),xt=new __,St=new w_(lt),Et=new rp(N,mt,I,_t,x,s),wt=new a1(N,_t,ut),cn=new g1(F,dt,ut,I),nn=new ap(F,lt,dt),an=new Cp(F,lt,dt),dt.programs=vt.programs,N.capabilities=ut,N.extensions=lt,N.properties=L,N.renderLists=xt,N.shadowMap=wt,N.state=I,N.info=dt}S!==1009&&(ne=new tm(S,t.width,t.height,o,r,i));let un=new f1(N,F);this.xr=un,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){un.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=C.has(t)}if(e){let e=le.texture.type,t=w.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),ne!==null&&ne.dispose(),Et.dispose(),xt.dispose(),St.dispose(),pt.dispose(),L.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),sn.dispose(),cn.dispose(),vt.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,gn),un.removeEventListener(`sessionend`,_n),vn.stop()};function dn(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),re=!0}function B(){en(`WebGLRenderer: Context Restored.`),re=!1;let e=dt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;ln(),dt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function fn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=tr(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;sn.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=ht.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*st()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*st()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),et===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),k=St.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),P!==null&&P.updateLights(k.state.lightsArray),tt=this.localClippingEnabled,(et=Ct.init(this.clippingPlanes,tt))===!0&&Ct.setGlobalState(this.clippingPlanes,t),P!==null&&wt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),k=M.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new pf;vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,un.setAnimationLoop(e),e===null?vn.stop():vn.start()},un.addEventListener(`sessionstart`,gn),un.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;P!==null&&P.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=ne!==null&&(le===null||n)&&ne.begin(N,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,le),k=St.get(e,M.length),k.init(t),k.state.textureUnits=pt.getTextureUnits(),M.push(k),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,yt,t.reversedDepth),tt=this.localClippingEnabled,et=Ct.init(this.clippingPlanes,tt),O=xt.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&V(e,t,-1/0,N.sortObjects)}V(e,t,0,N.sortObjects),O.finish(),P!==null&&P.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(be,xe),(ot=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&Et.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&Ct.beginShadows();let i=k.state.shadowsArray;if(wt.render(i,e,t),et===!0&&Ct.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);ot&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(O,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),ot&&Et.render(e),yn(O,e,t)}le!==null&&ce===0&&(pt.updateMultisampleRenderTarget(le),pt.updateRenderTargetMipmap(le)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),sn.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(k=M[M.length-1],pt.setTextureUnits(k.state.textureUnits),et===!0&&Ct.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,P!==null&&P.renderEnd()};function V(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=_t.update(e),a=e.material;a.visible&&O.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,it.z,s,t)}}else a.visible&&O.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)V(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),et===!0&&Ct.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),(ge=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ot&&Et.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),et===!0&&Ct.setGlobalState(N.clippingPlanes,r),xn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,U(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&U(o,t,n,s,l,c)}}function U(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=at);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=vt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ug.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e,t,n,r,i){t.isScene!==!0&&(t=at),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?N.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=k.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;Ct.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wn(r,t,i,s,h):Cn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(T=w=C=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,pt),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,pt),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,pt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=y1()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&nr(O,T),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,ye,ve,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}ug.upload(F,En(v),O,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ug.upload(F,En(v),O,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,S),cn.bind(n,S)}}return S}function nr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=ie),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function rr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rn(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,I.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}},x1=25165824,S1={f32:Float32Array,u32:Uint32Array,u16:Uint16Array,u8:Uint8Array,i8:Int8Array,i16:Int16Array},C1=async(e,t)=>{let n=await fetch(`${e}.${t}.bin`);if(!n.ok)throw Error(`${e}.${t}.bin: ${n.status}. Run "npm run bake" first.`);return new Response(n.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()};async function w1(e){let t=await C1(e,0),n=new DataView(t).getUint32(0,!0),r=4+n,i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),a=Math.ceil((r+i.bytes)/x1);if(a>1){let n=new Uint8Array(r+i.bytes);n.set(new Uint8Array(t)),await Promise.all(Array.from({length:a-1},async(t,r)=>n.set(new Uint8Array(await C1(e,r+1)),(r+1)*x1))),t=n.buffer}return{...i,read:e=>new S1[e.type](t,r+e.offset,e.length)}}async function T1(e){let{meta:t,meshes:n,read:r}=await w1(e),i={};for(let[e,t]of Object.entries(n)){let n=new Co;for(let[e,i]of Object.entries(t)){let t=new ao(r(i),i.size,i.normalized);e===`index`?n.setIndex(t):n.setAttribute(e,t)}n.computeBoundingSphere(),n.computeBoundingBox(),i[e]=n}return{meta:t,geometries:i}}var E1={MAIN:0,WATER:1,FX:2,SHADOW:3,MIRROR:4},e0=e=>({value:e}),q={uTime:e0(0),uWrapZ:e0(0),uCam:e0(new H),uSunDir:e0(new H(-.735,.405,-.545).normalize()),uSunCol:e0(new H(1,1,.97).multiplyScalar(3.1)),uShadowMat:e0(new W),uShadowTexel:e0(1/4096),tShadow:e0(null),uFocus:e0(new H),uFlash:e0(0),uFlashDir:e0(new H(0,.3,-1)),uReflect:e0(0),tNoise:e0(null),tFogNoise:e0(null),uAmber:e0(Array.from({length:8},()=>new lr(0,-1e3,0,0))),uAmberLevel:e0(1),uCrowd:e0(0),uCrack:e0(0),uDark:e0(0),uEyes:e0(1),uHero:e0(new lr(0,0,231,1)),uDust:e0(Array.from({length:14},()=>new lr(0,-9e3,0,1))),uDustK:e0(Array.from({length:14},()=>new lr)),uDustN:e0(0),tDepth:e0(null),uDepthInv:e0(new W),uRes:e0(new V(1,1))};function t0(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function n0(e,t,n,r=0){let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff)^Math.imul(r,0x4bf19f61);return i=Math.imul(i^i>>>13,0x4bf19f61),i^=i>>>16,(((i=Math.imul(i,0x85ebca77))^i>>>13)>>>0)/4294967296}var r0=e=>e*e*e*(e*(e*6-15)+10);function i0(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=r0(e-i),c=r0(t-a),l=r0(n-o),u=n0(i,a,o,r),d=n0(i+1,a,o,r),f=n0(i,a+1,o,r),p=n0(i+1,a+1,o,r),m=n0(i,a,o+1,r),h=n0(i+1,a,o+1,r),g=n0(i,a+1,o+1,r),_=n0(i+1,a+1,o+1,r),v=u+(d-u)*s,y=f+(p-f)*s,b=m+(h-m)*s,x=g+(_-g)*s,S=v+(y-v)*c;return(S+(b+(x-b)*c-S)*l)*2-1}function a0(e,t,n,r=4,i=0){let a=.5,o=0;for(let s=0;s<r;s++){o+=a*i0(e,t,n,i+s);let r=1.62*e+1.18*n,c=-1.18*e+1.62*n;e=r+.7*t,t=1.88*t-.3*e+3.1,n=c+1.7,a*=.5}return o}function o0(e,t,n,r=4,i=0){let a=.5,o=0;for(let s=0;s<r;s++){let r=1-Math.abs(i0(e,t,n,i+s));o+=a*r*r;let c=1.7*e+1.1*n,l=-1.1*e+1.7*n;e=c,t=2.03*t+1.3,n=l,a*=.5}return o}var s0={f1:0,f2:0,id:0,x:0,y:0,z:0};function c0(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=9,c=9,l=0,u=0,d=0,f=0;for(let p=-1;p<=1;p++)for(let m=-1;m<=1;m++)for(let h=-1;h<=1;h++){let g=i+h,_=a+m,v=o+p,y=g+.12+.76*n0(g,_,v,r)-e,b=_+.12+.76*n0(g,_,v,r+11)-t,x=v+.12+.76*n0(g,_,v,r+23)-n,S=y*y+b*b+x*x;S<s?(c=s,s=S,u=y,d=b,f=x,l=n0(g,_,v,r+37)):S<c&&(c=S)}return s0.f1=Math.sqrt(s),s0.f2=Math.sqrt(c),s0.id=l,s0.x=u,s0.y=d,s0.z=f,s0}var l0=(e,t=0,n=1)=>e<t?t:e>n?n:e,J=(e,t,n)=>{let r=l0((n-e)/(t-e));return r*r*(3-2*r)},Y=4.6,u0=2584,d0=[0,181,2],f0=[1,-1],p0=e=>e>0?`L`:`R`,m0=(()=>{let e={torso:[0,132,0],chest:[0,132,48],pelvis:[0,130,-58],neck1:[0,146,82],neck2:[0,141,108],neck3:[0,128,131],head:[0,115,152],jaw:[0,104,160],tail1:[0,134,-92],tail2:[0,118,-114],tail3:[0,92,-130],tail4:[0,62,-139]};for(let t of f0){let n=p0(t);e[`scap`+n]=[t*30,168,50],e[`hum`+n]=[t*41,122,77],e[`fore`+n]=[t*43,85,47],e[`hand`+n]=[t*42,33,62],e[`thigh`+n]=[t*30,126,-66],e[`shin`+n]=[t*41,75,-45],e[`foot`+n]=[t*39,30,-75]}return e})(),h0=Object.keys(m0),g0=Object.fromEntries(h0.map((e,t)=>[e,t])),_0={foreL:{x:42,z:68,toe:19,heel:-15,phase:.25,front:!0,s:1},foreR:{x:-42,z:68,toe:19,heel:-15,phase:.75,front:!0,s:-1},hindL:{x:39,z:-68,toe:18,heel:-14,phase:0,front:!1,s:1},hindR:{x:-39,z:-68,toe:18,heel:-14,phase:.5,front:!1,s:-1}},v0=0,y0=1,b0=function(){let e=h0.map(e=>({name:e,prims:[]})),t=(t,n,r,i,a,o=4)=>e[g0[t]].prims.push({t:v0,a:n,b:r,r1:i,r2:a,k:o}),n=(t,n,r,i=0,a=5,o=0)=>e[g0[t]].prims.push({t:y0,a:n,r,k:a,cx:Math.cos(i),sx:Math.sin(i),cz:Math.cos(o),sz:Math.sin(o)});n(`torso`,[0,127,20],[39,42,58],.12,6),n(`torso`,[0,124,-24],[35,33,50],-.1,12),t(`torso`,[0,160,44],[0,154,-52],21,18,12),t(`torso`,[-14,156,36],[-15,148,-44],17,15,9),t(`torso`,[14,156,36],[15,148,-44],17,15,9),t(`torso`,[0,90,50],[0,96,-34],13,9,10),t(`torso`,[26,104,30],[22,104,-44],11,8,9),t(`torso`,[-26,104,30],[-22,104,-44],11,8,9),n(`chest`,[0,122,56],[34,40,34],.1,8),n(`chest`,[0,160,56],[25,25,34],.05,9),t(`chest`,[0,96,78],[0,88,48],15,13,9),t(`chest`,[0,110,88],[0,94,80],13,12,8),n(`pelvis`,[0,128,-66],[33,33,32],.1,8),t(`pelvis`,[0,152,-56],[0,138,-96],14,11,9);for(let e of f0)t(`pelvis`,[e*19,154,-52],[e*33,139,-74],8,6.5,6),t(`pelvis`,[e*33,139,-74],[e*24,122,-100],6.5,8,7);for(let e of f0){let i=p0(e);n(`scap`+i,[e*33,143,58],[12,34,22],-.28,8,e*.12),t(`scap`+i,[e*34,171,44],[e*47,124,73],6.4,9.8,3.2),t(`scap`+i,[e*24,172,62],[e*36,146,74],9,9,8),t(`hum`+i,[e*41,122,77],[e*43,87,48],19.5,13,8),n(`hum`+i,[e*47,117,72],[11,18,14],-.4,6),n(`hum`+i,[e*41,107,44],[11,24,13],-.35,6),n(`hum`+i,[e*45,100,69],[9,18,9],.6,5),t(`hum`+i,[e*20,104,82],[e*37,104,72],13,12,9),t(`fore`+i,[e*43,85,48],[e*42,40,60],13.5,8.4,6),t(`fore`+i,[e*43.5,97,32],[e*43,76,42],6.6,7.4,3),n(`fore`+i,[e*47,71,56],[8.5,18,9],-.25,4),n(`fore`+i,[e*38,69,52],[8,17,9],-.25,4),t(`fore`+i,[e*42.5,62,43],[e*42,38,50.5],4.2,4.8,2.6),n(`fore`+i,[e*42,35.5,61.5],[11.4,9,11.4],0,4),t(`fore`+i,[e*42,39,71],[e*42,33,72],5.5,5,3),t(`hand`+i,[e*42,31,62],[e*42,13,66],9.4,13.6,5),n(`hand`+i,[e*42,6.5,67],[18.5,8.5,19],0,5),r(`hand`+i,e,42,67,19,5,7),t(`thigh`+i,[e*29,126,-67],[e*40,78,-46],24,13.5,9),n(`thigh`+i,[e*31,126,-80],[15,27,22],.25,8),n(`thigh`+i,[e*41,100,-47],[11,26,13],.3,6),t(`thigh`+i,[e*33,112,-92],[e*39,70,-61],11,6,6),t(`thigh`+i,[e*22,104,-64],[e*35,82,-52],13,9,8),n(`thigh`+i,[e*42,76,-36.5],[8.5,9.5,7],.2,4),t(`shin`+i,[e*41,75,-46],[e*39,32,-73],13,7.2,5),n(`shin`+i,[e*40,60,-67],[9.5,17,10.5],.45,5),n(`shin`+i,[e*45,60,-53],[6.5,17,8],.5,4),t(`shin`+i,[e*39,56,-76],[e*38.5,36,-89],4,4.2,2.4),n(`shin`+i,[e*39,31,-75],[9.8,8.6,10.5],.2,4),t(`shin`+i,[e*38.5,39,-88],[e*38.5,29,-83],5.8,6,3),t(`foot`+i,[e*39,29,-75],[e*39,12,-70],8.4,12.4,5),n(`foot`+i,[e*39,6,-68],[16.5,8,18],0,5),r(`foot`+i,e,39,-68,18,4,6.6)}function r(e,n,r,i,a,o,s){for(let c=0;c<o;c++){let l=c/(o-1)*2-1,u=l*1.12+n*.08,d=Math.sin(u),f=Math.cos(u),p=1-.18*Math.abs(l);t(e,[n*r+d*a*.42,9.5,i+f*a*.42],[n*r+d*a*.9,5.4,i+f*a*.9],s*p,s*.86*p,2.2),t(e,[n*r+d*a*1.02,5.2,i+f*a*1.02],[n*r+d*a*1.2,1.9,i+f*a*1.2],s*.62*p,s*.36*p,.9)}}t(`neck1`,[0,146,76],[0,142,106],27,21.5,11),t(`neck1`,[0,163,70],[0,156,104],13,9,9),t(`neck1`,[0,116,84],[0,117,112],13,10,9),t(`neck2`,[0,142,106],[0,129,131],20.5,17.5,9),t(`neck2`,[0,156,104],[0,143,131],9,8,7),t(`neck2`,[0,117,112],[0,106,134],9.5,6.5,7),t(`neck3`,[0,129,131],[0,117,152],17.5,16,8),t(`neck3`,[0,143,131],[0,130,153],8,8.5,6),t(`neck3`,[0,106,134],[0,99,156],6.5,6,6);for(let e of f0)t(`neck1`,[e*24,160,66],[e*13,150,106],12,8,8),t(`neck1`,[e*21,118,88],[e*15,120,110],8,6,5),t(`neck2`,[e*13,150,106],[e*11,137,132],8,7,5),t(`neck2`,[e*15,120,110],[e*12,110,134],6,5,4),t(`neck3`,[e*12,110,134],[e*12,103,154],5,4.6,4);n(`head`,[0,117,163],[16,14.5,18],.35,6),t(`head`,[0,104,154],[0,100,170],12,9,7),t(`head`,[0,113,170],[0,87,204],13.2,8.6,6),t(`head`,[0,122,170],[0,97,207],5.2,3.6,4),t(`head`,[0,86,203],[0,81,208],8.8,7.2,4);for(let e of f0)t(`head`,[e*4,126,176],[e*18.5,119,175],5,5.4,2.2),t(`head`,[e*18.5,119,175],[e*20.5,107,163],5.4,4.2,2.6),t(`head`,[e*17.5,103,176],[e*13,110,157],4.8,6,3),t(`head`,[e*15.5,101,180],[e*6.5,86,202],5,3.8,4),t(`head`,[e*5.5,91,209],[e*2.5,85,212],3.4,2.6,2),t(`head`,[e*17,113,155],[e*27,107,149],4.6,1.6,2.5);let i=(e,n)=>{for(let r=0;r<n.length-1;r++){let[i,a]=[n[r],n[r+1]];t(`head`,[e*i[0],i[1],i[2]],[e*a[0],a[1],a[2]],i[3],a[3],r===0?3:1.2)}},a=[[11,126,163,8.4],[21,133,158,7.9],[32,136,150,7.4],[42,133,142,6.8],[49,125,136,6.2],[53,114,134,5.6],[54,103,137,5],[52,93,144,4.3],[49,87,153,3.5],[46.5,85,162,2.6],[45.5,87,171,1.2]];i(1,a),i(-1,a.slice(0,6)),n(`jaw`,[0,95,168],[11,9,14],.6,6);for(let e of f0)n(`jaw`,[e*12.5,101,163],[5.4,11,9],.5,4),t(`jaw`,[e*12.5,97,165],[e*5,76,196],6.4,5,4);t(`jaw`,[0,78,194],[0,73,200],6.6,5.6,4);for(let[e,n,r,i,a]of[[0,72,199,30,3.4],[4,74,195,22,2.8],[-4.5,74,196,25,2.9],[7,80,187,17,2.4],[-7,80,188,19,2.5],[0,76,189,21,2.7],[9,87,177,13,2.2],[-9,87,178,15,2.2],[3,82,180,15,2.2],[-3,83,179,12,2.1]])t(`jaw`,[e,n,r],[e*1.05,n-i*.5,r-1.2],a,a*.62,2.4),t(`jaw`,[e*1.05,n-i*.5,r-1.2],[e*1.02,n-i,r-3.2],a*.62,.35,.6);t(`tail1`,[0,136,-88],[0,120,-113],14,10.5,9),t(`tail2`,[0,120,-113],[0,93,-130],10.5,8,5),t(`tail3`,[0,93,-130],[0,63,-139],7.4,4.8,4),t(`tail4`,[0,63,-139],[0,36,-140],4.8,3.2,3),n(`tail4`,[0,27,-140],[6.6,12,6.6],.05,3);for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t(`tail4`,[Math.cos(n)*4,24,-140+Math.sin(n)*4],[Math.cos(n)*6.4,9+e%3*2.5,-140+Math.sin(n)*6.4],2.6,.5,1.6)}for(let t of e){let e=0,n=[0,0,0];for(let r of t.prims)for(let t of r.t===v0?[r.a,r.b]:[r.a])n[0]+=t[0],n[1]+=t[1],n[2]+=t[2],e++;t.c=n.map(t=>t/e),t.R=0;for(let e of t.prims){let n=(e,n)=>Math.hypot(e[0]-t.c[0],e[1]-t.c[1],e[2]-t.c[2])+n;t.R=Math.max(t.R,e.t===v0?Math.max(n(e.a,e.r1),n(e.b,e.r2)):n(e.a,Math.max(...e.r)))}for(let e of t.prims)if(e.t===v0){let t=e.b[0]-e.a[0],n=e.b[1]-e.a[1],r=e.b[2]-e.a[2],i=t*t+n*n+r*r,a=e.r1-e.r2;Object.assign(e,{bx:t,by:n,bz:r,l2:i,rr:a,a2:i-a*a,il2:1/i})}}return e}();function x0(e=6.5){let t=[],n=[];for(let e=0;e<20;e++){let t=1-2*(e+.5)/20,r=Math.sqrt(1-t*t),i=e*2.39996;n.push([Math.cos(i)*r,t,Math.sin(i)*r])}for(let r of b0)for(let i of r.prims)if(i.t===v0){if(Math.max(i.r1,i.r2)<e)continue;t.push({bone:r.name,points:n.flatMap(e=>[[i.a,i.r1],[i.b,i.r2]].flatMap(([t,n])=>[t[0]+e[0]*n,t[1]+e[1]*n,t[2]+e[2]*n]))})}else{if(Math.cbrt(i.r[0]*i.r[1]*i.r[2])<e)continue;t.push({bone:r.name,points:n.flatMap(e=>{let t=e[0]*i.r[0],n=e[1]*i.r[1],r=e[2]*i.r[2],a=i.cx*n-i.sx*r,o=i.sx*n+i.cx*r;return[i.a[0]+i.cz*t-i.sz*a,i.a[1]+i.sz*t+i.cz*a,i.a[2]+o]})})}return t}function S0(e,t,n,r){let i=t-e.a[0],a=n-e.a[1],o=r-e.a[2],s=i*e.bx+a*e.by+o*e.bz,c=s-e.l2,l=i*e.l2-e.bx*s,u=a*e.l2-e.by*s,d=o*e.l2-e.bz*s,f=l*l+u*u+d*d,p=s*s*e.l2,m=c*c*e.l2,h=Math.sign(e.rr)*e.rr*e.rr*f;return Math.sign(c)*e.a2*m>h?Math.sqrt(f+m)*e.il2-e.r2:Math.sign(s)*e.a2*p<h?Math.sqrt(f+p)*e.il2-e.r1:(Math.sqrt(f*e.a2*e.il2)+s*e.rr)*e.il2-e.r1}function C0(e,t,n,r){let i=t-e.a[0],a=n-e.a[1],o=r-e.a[2];if(e.sz!==0){let t=e.cz*i+e.sz*a;a=-e.sz*i+e.cz*a,i=t}if(e.sx!==0){let t=e.cx*a+e.sx*o;o=-e.sx*a+e.cx*o,a=t}let s=e.r,c=i/s[0],l=a/s[1],u=o/s[2],d=Math.sqrt(c*c+l*l+u*u);if(d<1e-4)return-Math.min(s[0],s[1],s[2]);let f=c/s[0],p=l/s[1],m=u/s[2];return d*(d-1)/Math.sqrt(f*f+p*p+m*m)}function w0(e,t,n){let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*r*n*(1/6)}var T0=new Float64Array(h0.length);function E0(e,t,n){let r=1e3;for(let i=0;i<b0.length;i++){let a=b0[i],o=Math.hypot(e-a.c[0],t-a.c[1],n-a.c[2])-a.R;if(o>r+14&&o>22){T0[i]=o;continue}let s=1e3;for(let r of a.prims)s=w0(s,r.t===v0?S0(r,e,t,n):C0(r,e,t,n),r.k);T0[i]=s,r=w0(r,s,6)}let i=Math.abs(e);if(n>140){let e=Math.hypot((i-17.6)*.72,(t-111)*.95,(n-178)*.72)-5.6;r=-w0(-r,e,1.6);let a=Math.hypot(i-4.2,t-86.5,n-213)-2.6;r=-w0(-r,a,1.4);let o=(n-166)/40,s=93.5-o*14.5,c=Math.max(Math.abs(t-s)-(.5+1.3*o),166-n,i-14);o>0&&(r=-w0(-r,c,1.2))}return r}function ev(e,t,n){let r=E0(e,t,n);if(r>7||r<-9)return r;let i=J(140,158,n)*J(34,22,Math.abs(e)),a=J(17,24,Math.abs(e))*J(128,134,n)*J(80,84,t),o=J(24,8,t),s=J(26,34,Math.abs(e))*J(84,96,t)*J(150,132,t)*J(-52,-40,n)*J(48,34,n);if(s>0){let i=n+(t-120)*.32+i0(e*.05,t*.04,n*.05,9)*2;r-=s*((.5+.5*Math.cos(Math.PI*2/10.6*i))**1.6*1.7-.6)}let c=e+7*i0(e*.045,t*.045,n*.045,1),l=t+7*i0(e*.045,t*.045,n*.045,2),u=n+7*i0(e*.045,t*.045,n*.045,3),d=(1-.72*i)*(1-a)*(1-.4*o),f=(e,t,n)=>{let r=e.id*61.7,i=Math.cos(e.id*97.3),a=Math.sqrt(1-i*i);return(e.x*Math.cos(r)*a+e.y*i+e.z*Math.sin(r)*a)*t*n},p=J(-.45,.35,i0(e*.05,t*.05,n*.05,33)),m=c0(c/17,l/23,u/17,5),h=m.f2-m.f1;r+=d*(2.3*p*(1-J(0,.075,h))-(m.id-.5)*2.4+f(m,17,.17));let g=J(-.05,.5,i0(e*.026,t*.026,n*.026,44));m=c0(c/6.4+3.1,l/8.2,u/6.4,17),h=m.f2-m.f1,r+=d*(.7*p*(1-J(0,.08,h))-(m.id-.5)*.8+f(m,6.4,.24))*(.12+.88*g)*(1-.5*i),m=c0(e/2.7,t/3.1,n/2.7,29),r+=d*(f(m,2.7,.26)-(m.id-.5)*.24)*(.1+.9*g)*(1-.8*i);let _=(t*.93+e*.16-n*.24+13*a0(e*.022,t*.022,n*.022,3,60))/5.4,v=_-Math.floor(_);if(r+=(1-.6*i)*(1-a)*.75*J(-.05,.5,i0(e*.024+7,t*.03,n*.024,61))*(J(0,.5,v)-J(.82,1,v)-.35),a>0){let i=Math.atan2(t-110,n-150);r+=a*((.2+.5*i0(e*.07,t*.07,n*.07,71))*(.5+.5*Math.sin(i*27+i0(e*.12,t*.12,n*.12)*4))**3-.1+.9*o0(e*.12,t*.12,n*.12,2,70)-.25),e<0&&t<118&&(r+=a*3.2*l0(i0(e*.3,t*.3,n*.3,8)+.35))}return r-=(.55+.6*g)*a0(e*.075,t*.075,n*.075,5,80)*(1-.6*i),r+=(.18+.42*g)*(o0(e*.22,t*.14,n*.22,3,90)-.5)*(1-.7*i)}new Float64Array(h0.length);function tv(e,t,n=200,r=E0){let i=0;for(let a=0;a<160&&i<n;a++){let n=r(e[0]+t[0]*i,e[1]+t[1]*i,e[2]+t[2]*i);if(n<.05)return i;i+=Math.max(n*.8,.1)}return null}var nv=`
#define PI 3.14159265359
#define WATER_Y ${Y.toFixed(2)}
#define saturate(x) clamp(x, 0.0, 1.0)
uniform float uTime, uWrapZ, uFlash, uReflect, uShadowTexel, uAmberLevel, uCrack, uDark, uEyes;
uniform vec4 uHero;
uniform vec3 uCam, uSunDir, uSunCol, uFlashDir, uFocus;
uniform mat4 uShadowMat;
uniform highp sampler2DShadow tShadow;
uniform sampler2D tNoise;

const vec3 AMBER = vec3(1.0, 0.47, 0.135);

float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 worldTex(vec3 p) { return vec3(p.x, p.y, p.z + uWrapZ); }

/** Overcast dusk without cloud detail. Also used as blurred specular environment. */
vec3 skyBase(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0), up = max(d.y, 0.0);
  vec3 c = mix(vec3(0.076, 0.098, 0.121), vec3(0.013, 0.020, 0.031), 1.0 - exp(-up * 3.0));
  c += vec3(0.60, 0.62, 0.59) * (0.16 * pow(mu, 5.0) + 0.42 * pow(mu, 30.0)) * exp(-up * 0.6);
  c = mix(c, vec3(0.030, 0.038, 0.044), smoothstep(0.02, -0.25, d.y));
  float f = max(dot(d, uFlashDir), 0.0);
  c += uFlash * vec3(0.55, 0.68, 0.95) * (0.10 + 0.8 * pow(f, 6.0));
  return c;
}

/** Breaks in the overcast: slow bands of light that become god rays inside the fog. */
float gobo(vec3 p) {
  vec3 q = p - uSunDir * (p.y / max(uSunDir.y, 0.05));
  vec2 uv = (q.xz + vec2(0.0, uWrapZ)) / 980.0 + vec2(0.0016, 0.0010) * uTime;
  // few, separate openings: many small ones average out along the view ray and never read as shafts
  float a = textureLod(tNoise, uv, 1.0).r, b = textureLod(tNoise, uv * 2.7 + 0.37, 1.0).r;
  float g = mix(0.04, 3.6, smoothstep(0.46, 0.58, a) * smoothstep(0.47, 0.57, b));
  // one opening always follows the pilgrimage
  vec2 h = p.xz - uSunDir.xz * ((p.y - 150.0) / max(uSunDir.y, 0.05)) - uFocus.xz - uHero.xy;
  return mix(g, uHero.w, smoothstep(uHero.z + 17.0, uHero.z - 17.0, length(h)));
}

float shadowTap(vec3 p) {
  vec3 s = (uShadowMat * vec4(p, 1.0)).xyz;
  vec2 e = abs(s.xy - 0.5);
  if (max(e.x, e.y) > 0.497 || s.z > 1.0) return 1.0;
  return mix(texture(tShadow, s), 1.0, smoothstep(0.44, 0.497, max(e.x, e.y)));
}

/* ---- fog: a deep haze plus a thin mist that clings to the water ---- */
const vec2 FOG_B = vec2(0.00088, 0.0021);
const vec2 FOG_H = vec2(150.0, 8.0);
vec2 fogDensity(float y) { return FOG_B * exp(-max(y - WATER_Y, -4.0) / FOG_H); }
float fogDepth(vec3 ro, vec3 rd, float t) {
  float y = rd.y; y = abs(y) < 1e-4 ? 1e-4 : y;
  vec2 k = y / FOG_H;
  vec2 o = FOG_B * exp(-max(ro.y - WATER_Y, -4.0) / FOG_H) * (1.0 - exp(-clamp(k * t, -30.0, 30.0))) / k;
  return max(o.x + o.y, 0.0);
}
float phaseSun(float mu) {
  float g = 0.60, h = 0.15;
  float a = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5);
  float b = (1.0 - h * h) / pow(1.0 + h * h - 2.0 * h * mu, 1.5);
  return 0.024 * a + 0.050 * b;
}
vec3 fogAmbient(vec3 rd) {
  float f = max(dot(rd, uFlashDir), 0.0);
  return vec3(0.0235, 0.0325, 0.0425) + uFlash * vec3(0.5, 0.64, 0.95) * (0.08 + 0.4 * f * f * f);
}
/** Cheap closed-form fog for mirrored and transparent geometry. */
vec3 fogApply(vec3 c, vec3 ro, vec3 p) {
  vec3 d = p - ro; float t = length(d); d /= t;
  float T = exp(-fogDepth(ro, d, t));
  return c * T + (fogAmbient(d) + uSunCol * phaseSun(dot(d, uSunDir)) * 0.42) * (1.0 - T);
}
`,rv=`
#define SURF_SUN 0.80
float shadowPCF(vec3 p, vec3 n) {
  float ndl = dot(n, uSunDir);
  vec3 q = p + n * (0.55 + 0.9 * (1.0 - saturate(ndl))) + uSunDir * 0.25;
  vec3 s = (uShadowMat * vec4(q, 1.0)).xyz;
  vec2 e = abs(s.xy - 0.5);
  float edge = max(e.x, e.y);
  if (edge > 0.497 || s.z > 1.0) return 1.0;
  float phi = ign(gl_FragCoord.xy) * 6.2831853, r = 2.1 * uShadowTexel, sum = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i), a = fi * 2.39996 + phi, l = sqrt((fi + 0.5) / 5.0);
    sum += texture(tShadow, vec3(s.xy + vec2(cos(a), sin(a)) * l * r, s.z));
  }
  return mix(sum / 5.0, 1.0, smoothstep(0.44, 0.497, edge));
}
vec3 skyIrradiance(vec3 n) {
  float up = n.y * 0.5 + 0.5;
  vec3 c = mix(vec3(0.020, 0.023, 0.025), vec3(0.098, 0.122, 0.148), up * up * (3.0 - 2.0 * up));
  float w = dot(n, normalize(vec3(uSunDir.x, 0.18, uSunDir.z))) * 0.5 + 0.5;
  c += vec3(0.150, 0.158, 0.158) * w * w * w;
  // a second, colder opening in the cloud on the far side models the forms that face away from the sun
  float k = saturate(dot(n, vec3(0.700, 0.424, 0.575)) * 0.82 + 0.18);
  c += vec3(0.262, 0.330, 0.412) * k * sqrt(k);
  c += uFlash * vec3(0.45, 0.58, 0.9) * (0.12 + 0.75 * pow(saturate(dot(n, uFlashDir) * 0.6 + 0.4), 2.0));
  return c;
}
struct Surface { vec3 p, n, albedo; float rough, metal, ao, amber; vec3 emissive; };
vec3 shade(Surface s) {
  vec3 v = normalize(uCam - s.p);
  if (uReflect > 0.5) v = normalize(cameraPosition - s.p);
  float ndv = max(dot(s.n, v), 1e-3), a = max(s.rough * s.rough, 0.012);
  vec3 f0 = mix(vec3(0.034), s.albedo, s.metal), dif = s.albedo * (1.0 - s.metal);
  // sun
  float ndl = dot(s.n, uSunDir);
  vec3 col = vec3(0.0);
  if (ndl > 0.0) {
    float sh = shadowPCF(s.p, s.n);
    if (sh > 0.0) {
      vec3 h = normalize(uSunDir + v);
      float ndh = saturate(dot(s.n, h)), vdh = saturate(dot(v, h)), a2 = a * a;
      float d = ndh * ndh * (a2 - 1.0) + 1.0; float D = a2 / (d * d);
      float V = 0.5 / (ndl * sqrt(ndv * ndv * (1.0 - a2) + a2) + ndv * sqrt(ndl * ndl * (1.0 - a2) + a2));
      vec3 F = f0 + (max(vec3(1.0 - s.rough), f0) - f0) * pow(1.0 - vdh, 5.0);
      // Oren-Nayar: rough stone back-scatters, which is what keeps it from looking like wax
      float sg = 0.95 * s.rough, sg2 = sg * sg, q = dot(uSunDir, v) - ndl * ndv, tt = q > 0.0 ? max(ndl, ndv) : 1.0;
      float on = 1.0 - 0.5 * sg2 / (sg2 + 0.33) + 0.45 * sg2 / (sg2 + 0.09) * q / tt;
      col += (dif * (1.0 - F) * max(on, 0.0) * 1.25 + D * V * F) * uSunCol * SURF_SUN * ndl * sh * min(gobo(s.p), 1.2) * mix(1.0, s.ao, 0.45);
    }
  }
  // sky
  vec3 r = reflect(-v, s.n);
  vec4 q = s.rough * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a004 = min(q.x * q.x, exp2(-9.28 * ndv)) * q.x + q.y;
  vec2 ab = vec2(-1.04, 1.04) * a004 + q.zw;
  float so = saturate(pow(ndv + s.ao, 1.0 + 3.0 * a) - 1.0 + s.ao);
  vec3 env = mix(skyBase(r), skyIrradiance(r), saturate(s.rough * 1.35));
  col += dif * skyIrradiance(s.n) * s.ao + env * (f0 * ab.x + ab.y) * so;
  // window light, baked
  col += (dif + f0 * 0.6) * AMBER * s.amber * uAmberLevel;
  return col + s.emissive;
}
`,iv=`
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,av=`
uniform sampler2D tDepth; uniform mat4 uDepthInv; uniform vec2 uRes;
vec3 worldAt(vec2 uv, float d) { vec4 p = uDepthInv * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`,ov=(e,t,n={})=>new dr(e,t,{type:_,format:T,depthBuffer:!1,minFilter:s,magFilter:s,...n}),sv=class{constructor(e){this.r=e,this.scene=new Ti,this.scene.matrixWorldAutoUpdate=!1,this.camera=new bd(40,1,.3,9e3),this.camera.layers.enable(E1.WATER),this.casters=[],this.lods=[],this.tick=0,this.scale=1,this.focus=q.uFocus.value,this.timings={};let t=4096;this.shadow=ov(t,t,{type:u,depthBuffer:!0,minFilter:i,magFilter:i});let n=new El(t,t,h);n.compareFunction=515,n.minFilter=n.magFilter=s,this.shadow.depthTexture=n,q.tShadow.value=n,q.uShadowTexel.value=1/t,this.sun=new xd(-1,1,1,-1,10,2600),this.sun.layers.set(E1.SHADOW),this.mirrorCam=new bd,this.mirrorCam.layers.set(E1.MIRROR),this.mirrorMatrix={value:new W},this.tMirror={value:null},this.quadCam=new xd(-1,1,1,-1,0,1),this.quad=new Es(new ou(2,2)),this.quad.frustumCulled=!1,this.quadScene=new Ti,this.quadScene.add(this.quad),this.fade={value:0},this.eyeA=ov(1,1),this.eyeB=ov(1,1),this.meterSrc=ov(8,4),this.eyeRate=.03,this.snapEye=!0,this.uExposure={value:1},this.#r()}solid(e,t,{mirror:n=!0}={}){return n&&e.layers.enable(E1.MIRROR),t&&(e.layers.enable(E1.SHADOW),this.casters.push({mesh:e,lit:e.material,depth:t})),e}levels(e,t,n){let r=e[e.length-1];r.layers.set(E1.MIRROR),t&&(r.layers.enable(E1.SHADOW),this.casters.push({mesh:r,lit:r.material,depth:t})),this.lods.push({meshes:e,reach:n,at:-1})}#e(){let e=this.camera.position.distanceTo(this.focus);for(let t of this.lods){let n=0;for(;n<t.reach.length&&e>t.reach[n]*(t.at>n?.96:1.04);)n++;n!==t.at&&(t.at=n,t.meshes.forEach((e,t)=>t===n?e.layers.enable(E1.MAIN):e.layers.disable(E1.MAIN)))}}fx(e,{mirror:t=!1}={}){return e.layers.set(E1.FX),t&&e.layers.enable(E1.MIRROR),e}resize(e,t,n=this.scale){this.scale=n;let r=Math.max(2,Math.round(e*n)),a=Math.max(2,Math.round(t*n));if(r===this.W&&a===this.H)return;this.W=r,this.H=a,this.r.setPixelRatio(1),this.r.setSize(r,a,!1);for(let e of this.targets??[])e.dispose();let o=Math.ceil(r/2),s=Math.ceil(a/2);this.main=ov(r,a,{samples:4,depthBuffer:!0}),this.main.depthTexture=new El(r,a,h),this.main.depthTexture.minFilter=this.main.depthTexture.magFilter=i,this.lin=ov(o,s,{type:g,format:O,minFilter:i,magFilter:i}),this.ao=ov(o,s,{type:u}),this.ao2=ov(o,s,{type:u}),this.fog=ov(o,s),this.fog2=ov(o,s),this.comp=ov(r,a),this.ldr=ov(r,a,{type:u});let c=Math.ceil(r*.6),d=Math.ceil(a*.6);this.mirror=ov(c,d,{depthBuffer:!0,generateMipmaps:!0,minFilter:l}),this.bloom=[];let f=o,p=s;for(let e=0;e<7;e++)this.bloom.push(ov(f,p)),f=Math.max(2,f>>1),p=Math.max(2,p>>1);this.targets=[this.main,this.lin,this.ao,this.ao2,this.fog,this.fog2,this.comp,this.ldr,this.mirror,...this.bloom],this.camera.aspect=e/t,q.uRes.value.set(r,a),q.tDepth.value=this.main.depthTexture,this.tMirror.value=this.mirror.texture}pass(e,t,n={}){for(let t in n)e.uniforms[t].value=n[t];this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.quadScene,this.quadCam)}#t(){let e=this.sun,t=q.uSunDir.value;e.left=e.bottom=-430,e.right=e.top=430;let n=860/4096,r=new H(this.focus.x-t.x*90,120,this.focus.z-t.z*90);e.position.copy(r).addScaledVector(t,1200),e.up.set(0,1,0),e.lookAt(r),e.updateMatrixWorld();let i=r.clone().applyMatrix4(e.matrixWorldInverse.copy(e.matrixWorld).invert()),a=e.matrixWorld.elements,o=i.x-Math.round(i.x/n)*n,s=i.y-Math.round(i.y/n)*n;e.position.x+=a[0]*o+a[4]*s,e.position.y+=a[1]*o+a[5]*s,e.position.z+=a[2]*o+a[6]*s,e.updateMatrixWorld(),e.updateProjectionMatrix(),e.matrixWorldInverse.copy(e.matrixWorld).invert(),q.uShadowMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse)}#n(){let e=this.camera,t=this.mirrorCam,n=Y;e.updateMatrixWorld();let r=new H().setFromMatrixPosition(e.matrixWorld),i=e.getWorldDirection(new H),a=new H(0,1,0).applyQuaternion(e.quaternion);t.position.set(r.x,2*n-r.y,r.z),t.up.set(a.x,-a.y,a.z),t.lookAt(r.x+i.x,2*n-(r.y+i.y),r.z+i.z),t.updateMatrixWorld(),t.projectionMatrix.copy(e.projectionMatrix),t.matrixWorldInverse.copy(t.matrixWorld).invert(),this.mirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse);let o=new es(new H(0,1,0),-(n-.12)).applyMatrix4(t.matrixWorldInverse),s=t.projectionMatrix.elements,c=new lr((Math.sign(o.normal.x)+s[8])/s[0],(Math.sign(o.normal.y)+s[9])/s[5],-1,(1+s[10])/s[14]),l=new lr(o.normal.x,o.normal.y,o.normal.z,o.constant);l.multiplyScalar(2/l.dot(c)),s[2]=l.x,s[6]=l.y,s[10]=l.z+1,s[14]=l.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}render(e=null){let{r:t,scene:n,camera:r,m:i}=this;if(n.updateMatrixWorld(!0),r.updateProjectionMatrix(),r.updateMatrixWorld(),q.uCam.value.setFromMatrixPosition(r.matrixWorld),q.uDepthInv.value.multiplyMatrices(r.matrixWorld,r.projectionMatrixInverse),this.#n(),this.#e(),t.autoClear=!0,this.tick++%2==0){this.#t();for(let e of this.casters)e.mesh.material=e.depth;t.setRenderTarget(this.shadow),t.render(n,this.sun);for(let e of this.casters)e.mesh.material=e.lit}r.position.y<4.6||(q.uReflect.value=1,t.setRenderTarget(this.mirror),t.render(n,this.mirrorCam),q.uReflect.value=0),t.setRenderTarget(this.main),t.render(n,r),this.pass(i.lin,this.lin),this.pass(i.ao,this.ao,{tLin:this.lin.texture}),this.pass(i.aoBlur,this.ao2,{t:this.ao.texture,tLin:this.lin.texture,uDir:new V(1,0)}),this.pass(i.aoBlur,this.ao,{t:this.ao2.texture,tLin:this.lin.texture,uDir:new V(0,1)}),this.pass(i.fog,this.fog,{tLin:this.lin.texture}),this.pass(i.fogBlur,this.fog2,{t:this.fog.texture,tLin:this.lin.texture,uDir:new V(1,0)}),this.pass(i.fogBlur,this.fog,{t:this.fog2.texture,tLin:this.lin.texture,uDir:new V(0,1)}),this.pass(i.comp,this.comp,{tScene:this.main.texture,tAO:this.ao.texture,tFog:this.fog.texture,tLin:this.lin.texture});let a=r.layers.mask;r.layers.set(E1.FX),t.autoClear=!1,t.setRenderTarget(this.comp),t.render(n,r),t.autoClear=!0,r.layers.mask=a;let o=this.bloom;this.pass(i.down,o[0],{t:this.comp.texture,uFirst:1});for(let e=1;e<o.length;e++)this.pass(i.down,o[e],{t:o[e-1].texture,uFirst:0});this.pass(i.down,this.meterSrc,{t:o[o.length-1].texture,uFirst:0}),t.autoClear=!1;for(let e=o.length-1;e>0;e--)this.pass(i.up,o[e-1],{t:o[e].texture,uK:.85});t.autoClear=!0,this.pass(i.meter,this.eyeB,{t:this.meterSrc.texture,tPrev:this.eyeA.texture,uRate:this.snapEye?1:this.eyeRate}),[this.eyeA,this.eyeB]=[this.eyeB,this.eyeA],this.snapEye=!1,this.pass(i.grade,this.ldr,{t:this.comp.texture,tBloom:o[0].texture,tEye:this.eyeA.texture}),this.pass(i.fxaa,e,{t:this.ldr.texture})}#r(){let e=(e,t={},n={})=>new gu({vertexShader:iv,fragmentShader:`precision highp float; precision highp sampler3D;
varying vec2 vUv;
${e}`,uniforms:{...q,...t},depthTest:!1,depthWrite:!1,...n}),t=(e=null)=>({value:e}),n=`uniform sampler2D tLin; float lin(vec2 uv) { return textureLod(tLin, uv, 0.0).r; }`;this.m={lin:e(`${av} uniform vec3 uCam; void main() {
        vec2 t = 0.5 / uRes; float a = texture2D(tDepth, vUv + t * vec2(-1.0, -1.0)).r, b = texture2D(tDepth, vUv + t * vec2(1.0, 1.0)).r;
        float k = mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0); float d = k < 0.5 ? min(a, b) : max(a, b);
        gl_FragColor = vec4(d >= 1.0 ? 1e5 : length(worldAt(vUv, d) - uCam), 0.0, 0.0, 1.0); }`),ao:e(`${av} ${n} uniform vec3 uCam; uniform float uTan, uAspect;
        #define saturate(x) clamp(x, 0.0, 1.0)
        float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
        vec3 ray(vec2 uv) { return normalize(worldAt(uv, 0.5) - uCam); }
        vec3 P(vec2 uv) { return ray(uv) * lin(uv); }
        void main() {
          float d = lin(vUv); if (d > 2500.0) { gl_FragColor = vec4(1.0); return; }
          vec2 px = 2.0 / uRes; vec3 p = P(vUv);
          vec3 l = p - P(vUv - vec2(px.x, 0.0)), r = P(vUv + vec2(px.x, 0.0)) - p, b = p - P(vUv - vec2(0.0, px.y)), t = P(vUv + vec2(0.0, px.y)) - p;
          vec3 dx = dot(l, l) < dot(r, r) ? l : r, dy = dot(b, b) < dot(t, t) ? b : t;
          vec3 n = normalize(cross(dx, dy)); if (dot(n, p) > 0.0) n = -n;
          float R = clamp(d * 0.035, 0.35, 9.0), scr = R / (d * uTan), sum = 0.0, rot = ign(gl_FragCoord.xy) * 6.28318;
          const int N = 10;
          for (int i = 0; i < N; i++) {
            float f = (float(i) + 0.5) / float(N), a = f * 6.28318 * 5.0 + rot;
            vec2 o = vec2(cos(a) * uAspect, sin(a)) * f * scr;
            vec3 v = P(vUv + o) - p; float vv = dot(v, v), vn = dot(v, n);
            float fall = max(0.0, 1.0 - vv / (R * R));
            sum += fall * fall * max(0.0, vn - 0.012 * d * 0.12 - 0.02) / (sqrt(vv) + 0.02);
          }
          gl_FragColor = vec4(saturate(1.0 - 2.6 * sum / float(N))); }`,{tLin:t(),uTan:t(1),uAspect:t(1)}),aoBlur:e(`${n} uniform sampler2D t; uniform vec2 uDir, uRes; void main() {
        float d = lin(vUv), s = 0.0, w = 0.0; vec2 px = uDir * 2.0 / uRes;
        for (int i = -3; i <= 3; i++) { vec2 q = vUv + px * float(i); float k = exp(-abs(lin(q) - d) / (d * 0.012 + 0.05)); s += texture2D(t, q).r * k; w += k; }
        gl_FragColor = vec4(s / w); }`,{t:t(),tLin:t(),uDir:t()}),fog:e(`${nv} ${n} ${av} uniform sampler3D tFogNoise; uniform vec4 uAmber[8], uDust[14], uDustK[14]; uniform int uDustN;
        const int N = 24; const float FAR = 1500.0;
        void main() {
          float dist = min(lin(vUv), 9000.0); vec3 rd = normalize(worldAt(vUv, 0.5) - uCam);
          float mu = dot(rd, uSunDir), ph = phaseSun(mu), end = min(dist, FAR);
          if (rd.y > 0.0) end = min(end, max(60.0, 620.0 / max(rd.y, 1e-3)));
          vec3 amb = fogAmbient(rd), acc = vec3(0.0); float T = 1.0, t0 = 0.0, j = ign(gl_FragCoord.xy);
          for (int i = 0; i < N; i++) {
            float f = (float(i) + 1.0) / float(N); float t1 = end * f * mix(f, 1.0, 0.25), dt = t1 - t0, t = t0 + dt * j;
            vec3 p = uCam + rd * t; vec2 den = fogDensity(p.y);
            float hn = 0.0;
            if (p.y < 420.0) {
              vec3 q = worldTex(p); q.x += uTime * 1.6; q.z -= uTime * 0.7;
              float a = texture(tFogNoise, q / vec3(230.0, 120.0, 230.0)).r, b = p.y < 60.0 ? texture(tFogNoise, q / vec3(61.0, 26.0, 61.0) + 0.3).r : 0.5;
              den.x *= 0.55 + 0.95 * a; den.y *= smoothstep(0.18, 0.95, a * 0.55 + b * 0.55) * 2.1; hn = a;
            }
            float s = den.x + den.y, sh = shadowTap(p) * gobo(p);
            vec3 L = amb * (0.75 + 0.5 * saturate(p.y / 260.0)) + uSunCol * (ph + 0.012) * sh;
            float e = exp(-s * dt); acc += T * L * (1.0 - e); T *= e; t0 = t1;
          }
          if (dist > end) { float od = fogDepth(uCam + rd * end, rd, dist - end), e = exp(-od); acc += T * (amb + uSunCol * ph * 0.45) * (1.0 - e); T *= e; }
          // airlight around clusters of windows: closed-form single scattering
          for (int i = 0; i < 8; i++) {
            vec3 q = uAmber[i].xyz - uCam; float b = dot(q, rd), h = sqrt(max(dot(q, q) - b * b, 30.0));
            float a = (atan((dist - b) / h) + atan(b / h)) / h;
            acc += AMBER * uAmber[i].w * a * uAmberLevel * exp(-fogDepth(uCam, rd, clamp(b, 0.0, dist)) * 0.8);
          }
          // dust of falling masonry: its own march, bracketed to the clouds that this ray actually crosses
          if (uDustN > 0) {
            float a0 = 1e9, a1 = 0.0;
            for (int i = 0; i < uDustN; i++) { vec3 q = uDust[i].xyz - uCam; float b = dot(q, rd), h = dot(q, q) - b * b, r2 = uDust[i].w * uDust[i].w; if (h < r2) { float w = sqrt(r2 - h); a0 = min(a0, max(b - w, 0.0)); a1 = max(a1, b + w); } }
            a1 = min(a1, dist);
            if (a1 > a0) {
              const int M = 22; float dt = (a1 - a0) / float(M), Td = 1.0, tm = 0.0, wm = 1e-4; vec3 Sd = vec3(0.0);
              for (int k = 0; k < M; k++) {
                float t = a0 + dt * (float(k) + j); vec3 p = uCam + rd * t; float den = 0.0, lift = 0.0, warm = 0.0;
                for (int i = 0; i < uDustN; i++) {
                  vec3 q = (p - uDust[i].xyz) / uDust[i].w; float d = dot(q, q); if (d > 1.0) continue;
                  float n = texture(tFogNoise, q * 0.42 + uDustK[i].y + vec3(0.0, -uDustK[i].z * 0.018, 0.0)).r * 0.62 + texture(tFogNoise, q * 1.35 + uDustK[i].y * 3.0 + vec3(0.0, -uDustK[i].z * 0.035, 0.0)).r * 0.46;
                  float c = saturate((1.0 - d) * 1.55 - (1.0 - n) * 1.25) * uDustK[i].x; den += c; lift += c * (dot(q, uSunDir) * 0.5 + 0.5); warm += c * uDustK[i].w;
                }
                if (den > 1e-5) {
                  lift /= den; warm /= den; float sh = shadowTap(p) * min(gobo(p), 1.3), e = exp(-den * dt);
                  vec3 L = mix(vec3(0.86, 0.90, 0.94), vec3(1.0, 0.93, 0.82), warm) * (amb * 3.4 + uSunCol * (ph * 0.95 + 0.050) * sh * (0.25 + 0.95 * lift) + AMBER * 0.05 * (1.0 - uDark) * warm);
                  Sd += Td * L * (1.0 - e); tm += t * Td * (1.0 - e); wm += Td * (1.0 - e); Td *= e;
                }
              }
              tm /= wm; float Tf = exp(-fogDepth(uCam, rd, tm));
              acc = acc * mix(1.0, Td, Tf) + Sd * Tf; T *= Td;
            }
          }
          gl_FragColor = vec4(acc, T); }`,{tLin:t()}),fogBlur:e(`${n} uniform sampler2D t; uniform vec2 uDir, uRes; void main() {
        float d = lin(vUv), w = 0.0; vec4 s = vec4(0.0); vec2 px = uDir * 2.0 / uRes;
        for (int i = -3; i <= 3; i++) { vec2 q = vUv + px * float(i) * 1.3; float k = exp(-abs(lin(q) - d) / (d * 0.03 + 0.5)) * exp(-float(i * i) * 0.10); s += texture2D(t, q) * k; w += k; }
        gl_FragColor = s / w; }`,{t:t(),tLin:t(),uDir:t()}),comp:e(`${av} ${n} uniform vec3 uCam; uniform sampler2D tScene, tAO, tFog;
        void main() {
          float z = texture2D(tDepth, vUv).r, d = z >= 1.0 ? 1e5 : length(worldAt(vUv, z) - uCam);
          vec3 c = texture2D(tScene, vUv).rgb;
          // joint bilateral upsample of the half-resolution buffers
          vec2 hr = ceil(uRes * 0.5), g = vUv * hr - 0.5, b = floor(g), f = g - b; vec4 fog = vec4(0.0); float ao = 0.0, w = 0.0;
          for (int i = 0; i < 4; i++) { vec2 o = vec2(float(i & 1), float(i >> 1)), q = (b + o + 0.5) / hr;
            float k = (mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) + 0.01) / (0.002 + abs(lin(q) - d) / (d + 1.0));
            fog += texture2D(tFog, q) * k; ao += texture2D(tAO, q).r * k; w += k; }
          fog /= w; ao /= w;
          float l = dot(c, vec3(0.3, 0.6, 0.1)); if (d < 9e4) c *= mix(ao, 1.0, smoothstep(0.35, 1.4, l));
          gl_FragColor = vec4(c * fog.a + fog.rgb, 1.0); }`,{tScene:t(),tAO:t(),tFog:t(),tLin:t()}),down:e(`uniform sampler2D t; uniform float uFirst; void main() {
        vec2 e = 1.0 / vec2(textureSize(t, 0)); 
        #define S(x, y) texture2D(t, vUv + e * vec2(x, y)).rgb
        vec3 a = S(-2., 2.), b = S(0., 2.), c = S(2., 2.), d = S(-2., 0.), m = S(0., 0.), f = S(2., 0.), g = S(-2., -2.), h = S(0., -2.), i = S(2., -2.), j = S(-1., 1.), l = S(1., 1.), n = S(-1., -1.), o = S(1., -1.);
        vec3 g0 = (j + l + n + o) * 0.25, g1 = (a + b + d + m) * 0.25, g2 = (b + c + m + f) * 0.25, g3 = (d + m + g + h) * 0.25, g4 = (m + f + h + i) * 0.25;
        #define K(x) (1.0 / (1.0 + uFirst * dot(x, vec3(0.3, 0.6, 0.1))))
        float w0 = 0.5 * K(g0), w1 = 0.125 * K(g1), w2 = 0.125 * K(g2), w3 = 0.125 * K(g3), w4 = 0.125 * K(g4);
        gl_FragColor = vec4(min((g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4), vec3(40.0)), 1.0); }`,{t:t(),uFirst:t(0)}),up:e(`uniform sampler2D t; uniform float uK; void main() {
        vec2 e = 1.0 / vec2(textureSize(t, 0)); vec3 c = vec3(0.0);
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += texture2D(t, vUv + e * vec2(x, y)).rgb * float((2 - abs(x)) * (2 - abs(y))) / 16.0;
        gl_FragColor = vec4(c * uK, 1.0); }`,{t:t(),uK:t(1)},{transparent:!0,blending:2}),meter:e(`uniform sampler2D t, tPrev; uniform float uRate; void main() {
        float s = 0.0, w = 0.0;
        for (int y = 0; y < 4; y++) for (int x = 0; x < 8; x++) { vec2 q = (vec2(x, y) + 0.5) / vec2(8.0, 4.0), c = q - 0.5; float k = exp(-dot(c, c) * 4.0);
          s += log(max(dot(texture2D(t, q).rgb, vec3(0.2126, 0.7152, 0.0722)), 1e-4)) * k; w += k; }
        float e = clamp(0.094 / exp(s / w), 0.5, 2.3); e = pow(e, 0.72);
        gl_FragColor = vec4(mix(texture2D(tPrev, vec2(0.5)).r, e, uRate), 0.0, 0.0, 1.0); }`,{t:t(),tPrev:t(),uRate:t(1)}),grade:e(`uniform sampler2D t, tBloom, tEye; uniform float uTime, uFade, uExposure; uniform vec2 uRes;
        float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        vec3 filmic(vec3 x) { const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14; return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0); }
        void main() {
          vec2 q = vUv - 0.5; float r2 = dot(q * vec2(1.0, 0.8), q * vec2(1.0, 0.8));
          vec2 ca = q * r2 * 0.0035;
          vec3 c = vec3(texture2D(t, vUv + ca).r, texture2D(t, vUv).g, texture2D(t, vUv - ca).b);
          vec3 b = texture2D(tBloom, vUv).rgb / 4.6;
          c = mix(c, b, 0.115) + b * vec3(0.045, 0.030, 0.018);
          c *= texture2D(tEye, vec2(0.5)).r * uExposure * uFade * mix(1.0, 0.42, smoothstep(0.08, 0.62, r2));
          c = max(c - 0.0085, 0.0) * 1.03; // printer's black: haze must not lift the deepest shadows
          // contrast-preserving desaturation, then film curve applied half per channel, half on luminance
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          vec3 pc = filmic(c), lc = c * (filmic(vec3(l)).r / max(l, 1e-4));
          c = mix(clamp(lc, 0.0, 1.0), pc, 0.62);
          l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float warm = smoothstep(0.02, 0.22, c.r - c.b);
          c = mix(vec3(l), c, mix(0.80, 1.06, warm));
          // split tone: slate-teal shadows, bone highlights
          c *= mix(mix(vec3(0.86, 0.985, 1.10), vec3(1.035, 1.0, 0.945), smoothstep(0.05, 0.75, l)), vec3(1.0), warm);
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.32);
          c = pow(max(c, 0.0), vec3(1.0 / 2.2));
          c += (hash(gl_FragCoord.xy + fract(uTime * 7.13) * 311.0) - 0.5) * 0.020 * (1.0 - 0.6 * l) * step(0.001, uFade);
          gl_FragColor = vec4(c, dot(c, vec3(0.299, 0.587, 0.114))); }`,{t:t(),tBloom:t(),tEye:t(),uFade:this.fade,uExposure:this.uExposure}),fxaa:e(`uniform sampler2D t; uniform vec2 uRes; void main() {
        vec2 e = 1.0 / uRes; vec4 m = texture2D(t, vUv);
        float nw = texture2D(t, vUv + e * vec2(-1., -1.)).a, ne = texture2D(t, vUv + e * vec2(1., -1.)).a, sw = texture2D(t, vUv + e * vec2(-1., 1.)).a, se = texture2D(t, vUv + e * vec2(1., 1.)).a;
        float lo = min(m.a, min(min(nw, ne), min(sw, se))), hi = max(m.a, max(max(nw, ne), max(sw, se)));
        vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se));
        float red = max((nw + ne + sw + se) * 0.03125, 0.0078125), rc = 1.0 / (min(abs(d.x), abs(d.y)) + red);
        d = clamp(d * rc, -8.0, 8.0) * e;
        vec3 a = 0.5 * (texture2D(t, vUv + d * (1.0 / 3.0 - 0.5)).rgb + texture2D(t, vUv + d * (2.0 / 3.0 - 0.5)).rgb);
        vec3 b = a * 0.5 + 0.25 * (texture2D(t, vUv - d * 0.5).rgb + texture2D(t, vUv + d * 0.5).rgb);
        float lb = dot(b, vec3(0.299, 0.587, 0.114));
        vec3 c = hi - lo < max(0.03, hi * 0.10) ? m.rgb : (lb < lo || lb > hi ? a : b);
        // a touch of unsharp to give the stone back its bite
        vec3 n4 = 0.25 * (texture2D(t, vUv + vec2(e.x, 0.)).rgb + texture2D(t, vUv - vec2(e.x, 0.)).rgb + texture2D(t, vUv + vec2(0., e.y)).rgb + texture2D(t, vUv - vec2(0., e.y)).rgb);
        c += clamp((m.rgb - n4) * 0.35, -0.03, 0.03);
        gl_FragColor = vec4(c, 1.0); }`,{t:t()})}}syncLens(){let e=Math.tan(this.camera.fov*Math.PI/360)*2;this.m.ao.uniforms.uTan.value=e,this.m.ao.uniforms.uAspect.value=1/this.camera.aspect}},cv=class{constructor(e,t,n=60){this.r=e,this.stage=t,this.target=1e3/n,this.scale=0,this.locked=!1,this.cpu=0,this.interval=0,this.wait=3,this.patience=6,this.stable=0,this.times=[]}resize(e,t){this.w=e,this.h=t,this.max=Math.min(devicePixelRatio||1,2),this.min=Math.min(this.max,.62),this.scale=Math.min(this.max,this.scale||Math.sqrt(23e5/(e*t))),this.stage.resize(e,t,this.scale),this.wait=2}begin(){this.t0=performance.now(),this.r.info.reset()}end(e){this.cpu+=(performance.now()-this.t0-this.cpu)*.05;let t=e*1e3;if(this.locked||t<=0||document.hidden||(this.times.push(t),this.times.length<45))return;let n=this.times.sort((e,t)=>e-t)[22];this.interval=n;let r=this.times.reduce((e,t)=>e+t,0)/1e3;this.times=[],(this.wait-=r)>0||(n>this.target*1.14?(this.probed&&(this.patience=Math.min(60,this.patience*2)),this.#e(this.scale*Math.max(.8,Math.sqrt(this.target/n))),this.stable=0,this.wait=.8,this.probed=!1):(this.stable+=r)>this.patience&&this.scale<this.max&&(this.#e(this.scale*1.09),this.stable=0,this.wait=.8,this.probed=!0))}#e(e){e=Math.min(this.max,Math.max(this.min,e)),Math.abs(e-this.scale)<.012||(this.scale=e,this.stage.resize(this.w,this.h,e))}},lv=`
precision highp float;
varying vec2 vUv;
uint uh(uint x) { x ^= x >> 16u; x *= 0x7feb352du; x ^= x >> 15u; x *= 0x846ca68bu; x ^= x >> 16u; return x; }
vec4 h4(ivec2 p, int per, int s) {
  p = ((p % per) + per) % per;
  uint a = uh(uint(p.x) + uh(uint(p.y) + uh(uint(s) + 17u)));
  uint b = uh(a + 1u), c = uh(b + 1u), d = uh(c + 1u);
  return vec4(a, b, c, d) / 4294967295.0;
}
float perlin(vec2 p, int per, int s) {
  ivec2 i = ivec2(floor(p)); vec2 f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float r[4];
  for (int k = 0; k < 4; k++) { ivec2 o = ivec2(k & 1, k >> 1); float a = h4(i + o, per, s).x * 6.2831853; r[k] = dot(vec2(cos(a), sin(a)), f - vec2(o)); }
  return mix(mix(r[0], r[1], u.x), mix(r[2], r[3], u.x), u.y) * 1.5;
}
float fbm(vec2 p, int per, int oct, int s) { float a = 0.5, r = 0.0; for (int i = 0; i < oct; i++) { r += a * perlin(p, per, s + i); p *= 2.0; per *= 2; a *= 0.5; } return r; }
float ridge(vec2 p, int per, int oct, int s) { float a = 0.5, r = 0.0; for (int i = 0; i < oct; i++) { float n = 1.0 - abs(perlin(p, per, s + i)) * 1.4; r += a * n * n; p *= 2.0; per *= 2; a *= 0.5; } return r; }
vec3 worley(vec2 p, int per, int s) {
  ivec2 i = ivec2(floor(p)); vec2 f = fract(p); vec3 r = vec3(9.0, 9.0, 0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec4 h = h4(i + ivec2(x, y), per, s); vec2 d = vec2(x, y) + h.xy - f; float l = dot(d, d);
    if (l < r.x) { r.y = r.x; r.x = l; r.z = h.z; } else if (l < r.y) r.y = l;
  }
  return vec3(sqrt(r.xy), r.z);
}
`,uv={rock:{size:2048,bump:42,body:`
    vec2 w = vec2(fbm(uv * 5.0, 5, 4, 1), fbm(uv * 5.0, 5, 4, 9)) * 0.10;
    vec3 a = worley((uv + w) * 6.0, 6, 3), b = worley((uv + w * 0.7) * 17.0, 17, 5);
    float h = 0.55 + 0.42 * fbm(uv * 4.0, 4, 8, 20);
    h += (a.z - 0.5) * 0.26 - 0.30 * (1.0 - smoothstep(0.0, 0.07, a.y - a.x));
    h += (b.z - 0.5) * 0.10 - 0.10 * (1.0 - smoothstep(0.0, 0.09, b.y - b.x));
    h += 0.16 * (ridge(uv * 14.0, 14, 5, 40) - 0.5);
    float pits = worley(uv * 70.0, 70, 8).x; h -= 0.07 * smoothstep(0.30, 0.05, pits) * smoothstep(0.0, 0.3, fbm(uv * 6.0, 6, 3, 77));
    return vec2(h, 0.5 + 0.9 * fbm(uv * 3.0 + 3.7, 3, 6, 60));`},mason:{size:2048,bump:26,body:`
    vec2 wob = vec2(fbm(uv * 9.0, 9, 3, 4), fbm(uv * 9.0, 9, 3, 6)) * 0.006;
    vec2 p = uv + wob; float R = 11.0; float row = floor(p.y * R); float fy = fract(p.y * R);
    float n = 6.0; vec4 hr = h4(ivec2(int(row), 3), 11, 2);
    float x = p.x * n + hr.x * 5.0; float i = floor(x), fx = fract(x);
    float j0 = (h4(ivec2(int(i), int(row)), 66, 5).x - 0.5) * 0.5, j1 = (h4(ivec2(int(mod(i + 1.0, n)) , int(row)), 66, 5).x - 0.5) * 0.5;
    float k = mod(i, n); j0 = (h4(ivec2(int(k), int(row)), 66, 5).x - 0.5) * 0.5;
    if (fx < j0) { k = mod(i - 1.0 + n, n); } else if (fx > 1.0 + j1) { k = mod(i + 1.0, n); }
    float dx = min(abs(fx - j0), abs(1.0 + j1 - fx)); 
    float ex = dx * (9.0 / n), ey = min(fy, 1.0 - fy) * (9.0 / R);
    vec4 id = h4(ivec2(int(k), int(row)), 66, 8);
    float chip = 0.05 * smoothstep(0.1, 0.5, fbm(uv * 24.0, 24, 4, 31)) + 0.012;
    float e = min(ex, ey) - chip;
    float face = smoothstep(0.0, 0.055, e);
    float h = 0.30 + face * (0.36 + 0.16 * (id.x - 0.5)) ;
    h += 0.10 * fbm(uv * 26.0, 26, 6, 12) + 0.05 * (ridge(uv * 40.0, 40, 3, 50) - 0.5);
    h += face * ((fx - 0.5) * (id.y - 0.5) + (fy - 0.5) * (id.z - 0.5)) * 0.09;
    float gone = step(0.965, id.w); h -= gone * 0.28 * face;
    return vec2(h, mix(0.12, 0.25 + 0.75 * id.x, face) * (1.0 - gone * 0.6));`},slate:{size:1024,bump:26,body:`
    float R = 22.0; float row = floor(uv.y * R), fy = fract(uv.y * R); float n = 16.0;
    float x = uv.x * n + 0.5 * mod(row, 2.0); float i = mod(floor(x), n); float fx = fract(x);
    vec4 id = h4(ivec2(int(i), int(row)), 352, 3);
    float low = 0.10 + 0.10 * id.x + 0.05 * fbm(uv * 30.0, 30, 3, 2);
    float gap = smoothstep(0.0, 0.05, min(fx, 1.0 - fx));
    float h = 0.35 + (1.0 - fy) * 0.35 + 0.14 * (id.y - 0.5); h = mix(0.22, h, gap * step(low * 0.6, fy));
    h += 0.06 * fbm(uv * vec2(60.0, 24.0), 24, 4, 7); if (id.w > 0.95) h -= 0.22;
    return vec2(h, id.z * gap + 0.1 * fbm(uv * 8.0, 8, 4, 9));`},bronze:{size:1024,bump:12,body:`
    float a = fbm(uv * 6.0, 6, 7, 3), b = ridge(uv * vec2(9.0, 9.0), 9, 5, 9), c = worley(uv * 40.0, 40, 4).x;
    float pat = smoothstep(-0.12, 0.22, a + 0.35 * (b - 0.5));
    return vec2(0.5 + 0.25 * a + 0.12 * pat - 0.10 * smoothstep(0.25, 0.0, c) * pat, pat);`},crack:{size:1024,bump:9,body:`
    vec2 w = vec2(fbm(uv * 6.0, 6, 5, 1), fbm(uv * 6.0, 6, 5, 9)) * 0.085;
    vec3 a = worley((uv + w) * 4.0, 4, 3), b = worley((uv + w * 1.4) * 11.0, 11, 7);
    float e = min(a.y - a.x, (b.y - b.x) * 0.8 + 0.05 + 0.35 * step(0.55, b.z));
    return vec2(e, a.z * 0.6 + b.z * 0.4);`},water:{size:1024,bump:22,body:`
    float h = 0.0, a = 0.5; float f = 5.0;
    for (int i = 0; i < 6; i++) { vec2 q = uv * f + vec2(float(i) * 0.37, float(i) * 0.71); float n = perlin(q + 0.35 * vec2(perlin(q.yx, int(f), i + 40), perlin(q, int(f), i + 50)), int(f), i); h += a * (1.0 - abs(n) * 1.5); a *= 0.52; f *= 2.0; }
    return vec2(h * 0.6, fbm(uv * 4.0, 4, 5, 90) + 0.5);`}},dv=class{constructor(e){this.r=e,this.cam=new xd(-1,1,1,-1,0,1),this.quad=new Es(new ou(2,2)),this.quad.frustumCulled=!1,this.scene=new Ti().add(this.quad),this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy())}target(e,n,r){return new dr(e,e,{format:T,type:n,depthBuffer:!1,wrapS:t,wrapT:t,minFilter:r?l:s,magFilter:s,generateMipmaps:r,anisotropy:r?this.aniso:1})}pass(e,t,n={}){let r=new gu({vertexShader:iv,fragmentShader:t,uniforms:n,depthTest:!1,depthWrite:!1});this.quad.material=r,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam),r.dispose()}bake({size:e,bump:t,body:n}){let r=this.target(e,_,!1),i=this.target(e,u,!0);return this.pass(r,`${lv} vec2 f(vec2 uv) { ${n} } void main() { gl_FragColor = vec4(f(fract(vUv)), 0.0, 1.0); }`),this.pass(i,`precision highp float; varying vec2 vUv; uniform sampler2D t; uniform float e, k;
      void main() { vec4 c = texture2D(t, vUv);
        float dx = texture2D(t, vUv + vec2(e, 0.0)).r - texture2D(t, vUv - vec2(e, 0.0)).r, dy = texture2D(t, vUv + vec2(0.0, e)).r - texture2D(t, vUv - vec2(0.0, e)).r;
        gl_FragColor = vec4(clamp(-vec2(dx, dy) * k, -1.0, 1.0) * 0.5 + 0.5, clamp(c.r, 0.0, 1.0), clamp(c.g, 0.0, 1.0)); }`,{t:{value:r.texture},e:{value:1/e},k:{value:e/2048*t}}),r.dispose(),i.texture}all(){let e=this.r.getRenderTarget(),t=Object.fromEntries(Object.entries(uv).map(([e,t])=>[e,this.bake(t)])),n=this.target(512,u,!0);return this.pass(n,`${lv} void main() { vec2 uv = vUv; vec3 w = worley(uv * 9.0, 9, 3);
      gl_FragColor = clamp(vec4(0.5 + 0.85 * fbm(uv * 4.0, 4, 6, 1), ridge(uv * 5.0, 5, 5, 11), w.x, 0.5 + 0.9 * fbm(uv * 16.0, 16, 5, 21)), 0.0, 1.0); }`),t.noise=n.texture,this.r.setRenderTarget(e),this.quad.geometry.dispose(),t}};function fv(e=48){let n=(e,t,n,r,i)=>{e=(e%r+r)%r,t=(t%r+r)%r,n=(n%r+r)%r;let a=Math.imul(e+1,374761393)^Math.imul(t+7,668265263)^Math.imul(n+13,0x4bf19f61)^Math.imul(i+1,0x41c64e6d);return(((a=Math.imul(a^a>>>13,0x4bf19f61))^a>>>16)>>>0)/4294967296},r=new Uint8Array(e**3),i=e=>e*e*(3-2*e),a=0;for(let t=0;t<e;t++)for(let o=0;o<e;o++)for(let s=0;s<e;s++){let c=0,l=.55,u=4;for(let r=0;r<3;r++){let a=s/e*u,d=o/e*u,f=t/e*u,p=Math.floor(a),m=Math.floor(d),h=Math.floor(f),g=i(a-p),_=i(d-m),v=i(f-h),y=0;for(let e=0;e<8;e++)y+=n(p+(e&1),m+(e>>1&1),h+(e>>2),u,r)*(e&1?g:1-g)*(e&2?_:1-_)*(e&4?v:1-v);c+=l*y,l*=.5,u*=2}r[a++]=Math.min(255,Math.max(0,(c/.9625*1.7-.35)*255))}let o=new pr(r,e,e,e);return o.format=O,o.minFilter=o.magFilter=s,o.wrapS=o.wrapT=o.wrapR=t,o.unpackAlignment=1,o.needsUpdate=!0,o}var pv={tRock:{value:null},tMason:{value:null},tSlate:{value:null},tBronze:{value:null},tCrack:{value:null}},mv=`
#include <common>
#include <batching_pars_vertex>
#include <skinning_pars_vertex>
attribute vec4 aBake;
varying vec3 vP, vL, vLN;
varying vec4 vB, vR0, vR1;
#ifdef SWAY
  uniform vec3 uPivot; uniform vec2 uBend; uniform float uReach;
#endif
#ifdef INST_DATA
  attribute vec4 aInst; varying vec4 vI;
#endif
uniform float uTime;
#ifdef CHUNK
  attribute float aChunk; uniform highp sampler2D tChunk; // rows: position + light still inside, quaternion, rest-pose centre
  varying float vLit;
#endif
#ifdef SHED
  attribute vec4 aShed; uniform sampler2D tShed;
#endif
VERT_PARS
void main() {
  vec3 pos = position, nor = normal;
  vB = aBake; vLN = nor; vL = pos;
  mat4 m = modelMatrix;
  #ifdef INST_DATA
    vI = aInst;
  #endif
  VERT_BODY
  #ifdef CHUNK
    int row = int(aChunk + 0.5);
    vec4 ct = texelFetch(tChunk, ivec2(0, row), 0), cq = texelFetch(tChunk, ivec2(1, row), 0);
    vL = pos + texelFetch(tChunk, ivec2(2, row), 0).xyz;
    vec3 q2 = cq.xyz + cq.xyz, qx = cq.x * q2, qw = cq.w * q2; float yy = cq.y * q2.y, yz = cq.y * q2.z, zz = cq.z * q2.z;
    vLit = ct.w; vB.z *= vLit;
    m = mat4(vec4(1.0 - yy - zz, qx.y + qw.z, qx.z - qw.y, 0.0), vec4(qx.y - qw.z, 1.0 - qx.x - zz, yz + qw.x, 0.0), vec4(qx.z + qw.y, yz - qw.x, 1.0 - qx.x - yy, 0.0), vec4(ct.xyz, 1.0));
  #endif
  #ifdef SHED
    if (aShed.x > 0.5 && texelFetch(tShed, ivec2(int(aShed.x + 0.5), 0), 0).r > 0.5) pos = vec3(0.0);
  #endif
  #ifdef SWAY
    float hh = clamp((pos.y - uPivot.y) / uReach, 0.0, 1.2);
    pos.xz += uBend * pow(hh, 1.7);
  #endif
  #ifdef USE_BATCHING
    m = m * getBatchingMatrix(getIndirectIndex(gl_DrawID));
    vL = pos + 37.0 * fract(vec3(m[3].x, 0.0, m[3].z) * 0.0137);
  #endif
  #ifdef USE_INSTANCING
    m = m * instanceMatrix;
  #endif
  #ifdef USE_SKINNING
    m = m * (skinWeight.x * getBoneMatrix(skinIndex.x) + skinWeight.y * getBoneMatrix(skinIndex.y) + skinWeight.z * getBoneMatrix(skinIndex.z) + skinWeight.w * getBoneMatrix(skinIndex.w));
  #endif
  vec4 w = m * vec4(pos, 1.0);
  #ifdef HANG
    // strands lag behind the body and stir in the wind; tone is the distance from the root
    float hg = aBake.y * aBake.y, hp = pos.x * 0.31 + pos.z * 0.23;
    w.xyz += hg * (vec3(sin(uTime * 0.93 + hp), 0.0, cos(uTime * 0.71 + hp * 1.7)) * 0.85 + vec3(0.7, 0.35, -1.0) * (0.5 + 0.5 * sin(uTime * 0.37 + hp * 0.3)));
  #endif
  vP = w.xyz;
  vec3 c0 = m[0].xyz, c1 = m[1].xyz; float hand = sign(dot(cross(c0, c1), m[2].xyz));
  vR0 = vec4(normalize(c0), hand); vR1 = vec4(normalize(c1), 0.0);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,hv=`
precision highp float;
${nv}
${rv}
uniform sampler2D tRock, tMason, tSlate, tBronze, tCrack;
varying vec3 vP, vL, vLN;
varying vec4 vB, vR0, vR1;
#ifdef INST_DATA
  varying vec4 vI;
#endif
#ifdef CHUNK
  varying float vLit;
#endif

vec4 tri(sampler2D t, vec3 p, vec3 w, float s, inout vec3 g, float k) {
  vec4 x = texture2D(t, p.zy * s), y = texture2D(t, p.xz * s), z = texture2D(t, p.xy * s);
  vec2 a = x.rg * 2.0 - 1.0, b = y.rg * 2.0 - 1.0, c = z.rg * 2.0 - 1.0;
  g += k * (w.x * vec3(0.0, a.y, a.x) + w.y * vec3(b.x, 0.0, b.y) + w.z * vec3(c.x, c.y, 0.0));
  return x * w.x + y * w.y + z * w.z;
}

void main() {
  vec3 ln = normalize(vLN);
  mat3 R = mat3(vR0.xyz, vR1.xyz, cross(vR0.xyz, vR1.xyz) * vR0.w);
  vec3 wn = normalize(R * ln);
  if (!gl_FrontFacing) { ln = -ln; wn = -wn; }
  Surface s; s.p = vP; s.metal = 0.0; s.emissive = vec3(0.0);
  s.ao = vB.x; s.amber = vB.z * vB.z * 4.0; s.amber *= 0.24 + 0.50 * s.amber; // tight, hot spill at the reveals, little beyond
  float flick = 0.86 + 0.14 * sin(uTime * 5.3 + vL.x * 0.21) * sin(uTime * 3.1 + vL.z * 0.17) + 0.06 * sin(uTime * 13.0 + vL.y * 0.3);
  s.amber *= flick * AMBER_GAIN;
  #ifndef CLOTH
    s.amber *= 1.0 - smoothstep(0.12, 0.98, uDark);
  #endif
  vec3 g = vec3(0.0);
  float dist = length(vP - cameraPosition);

#ifdef BODY
  // --- living rock: three octaves of the same fracture field
  vec3 w = pow(abs(ln), vec3(5.0)); w /= w.x + w.y + w.z;
  float head = smoothstep(138.0, 156.0, vL.z) * smoothstep(80.0, 92.0, vL.y);
  vec4 a = tri(tRock, vL, w, 1.0 / 47.0, g, 0.62);
  vec4 b = tri(tRock, vL + 13.7, w, 1.0 / 13.0, g, (0.16 + 0.62 * smoothstep(0.46, 0.66, a.a)) * (1.0 - 0.55 * head));
  vec4 c = tri(tRock, vL + 5.1, w, 1.0 / 3.1, g, (0.20 + 0.70 * smoothstep(0.35, 0.65, b.a)) * (1.0 - 0.3 * head) * smoothstep(420.0, 60.0, dist));
  float cav = vB.y, n1 = a.a, h = a.b * 0.45 + b.b * 0.35 + c.b * 0.2;
  vec4 nz = texture2D(tNoise, vL.zy / 120.0 + vL.x / 210.0), n2 = texture2D(tNoise, vec2(vL.x + vL.z, vL.y * 0.16) / 46.0);
  vec3 col = mix(vec3(0.250, 0.262, 0.270), vec3(0.440, 0.434, 0.412), smoothstep(0.25, 0.75, h * 0.5 + n1 * 0.5));
  float bed = texture2D(tNoise, vec2(vL.y * 0.93 + vL.x * 0.16 - vL.z * 0.24, 7.0) / 74.0 + nz.r * 0.05).r;
  col *= mix(vec3(0.74, 0.78, 0.84), vec3(1.18, 1.10, 0.98), smoothstep(0.35, 0.65, bed));
  // iron bleeding out of the cracks, then rain streaks
  col = mix(col, col * vec3(1.35, 0.82, 0.52), 0.65 * smoothstep(0.55, 0.8, nz.g) * smoothstep(0.55, 0.35, cav));
  float streak = smoothstep(0.42, 0.72, n2.r) * (1.0 - saturate(wn.y));
  col *= 1.0 - 0.42 * streak;
  col *= mix(0.46, 1.34, smoothstep(0.22, 0.78, cav)) * mix(0.74, 1.16, smoothstep(0.3, 0.7, b.b * 0.6 + c.b * 0.4));
  // crystalline speckle, two grain sizes
  vec4 sp = texture2D(tNoise, (w.x > max(w.y, w.z) ? vL.zy : w.y > w.z ? vL.xz : vL.xy) / 5.7), sq = texture2D(tNoise, (w.x > max(w.y, w.z) ? vL.zy : w.y > w.z ? vL.xz : vL.xy) / 1.3);
  col *= mix(0.72, 1.30, sp.a) * mix(1.0, mix(0.70, 1.32, sq.a), smoothstep(260.0, 40.0, dist));
  // pale lichen on exposed faces, moss wherever water can rest
  float lic = smoothstep(0.60, 0.74, nz.a * 0.55 + b.a * 0.45) * smoothstep(0.4, 0.6, cav);
  col = mix(col, vec3(0.34, 0.355, 0.30), lic * 0.34);
  float moss = smoothstep(0.18, 0.62, wn.y + 0.55 * (nz.r - 0.5) + 0.35 * (0.5 - cav) + 0.25 * (b.b - 0.5)) * smoothstep(10.0, 34.0, vL.y);
  col = mix(col, mix(vec3(0.030, 0.040, 0.016), vec3(0.090, 0.100, 0.040), c.b * 0.6 + n2.a * 0.4), moss * 0.88);
  g *= 1.0 - 0.45 * moss;
  s.rough = 0.98 - 0.10 * streak * (1.0 - moss);
  // votive candles left deep inside the orbits
  vec3 eye = vec3(abs(vL.x), vL.yz) - vec3(13.6, 111.0, 176.8);
  s.emissive += AMBER * vec3(1.0, 1.1, 1.0) * 2.4 * exp(-dot(eye, eye) / 5.0) * flick * uEyes;
  float soak = smoothstep(17.0, 3.0, vL.y + 5.0 * (n2.r - 0.5)) * smoothstep(0.75, 0.35, b.b * 0.5 + c.b * 0.5);
  // wherever the body has sunk into the flood: a dark, wet margin above the waterline
  if (vL.y > 20.0) soak = max(soak, smoothstep(6.5, 0.6, vP.y - WATER_Y + 3.2 * (n2.r - 0.5) + 1.6 * (b.b - 0.5)));
#else
  // --- worked surfaces; vB.w selects ashlar, slate/timber or bronze
  vec3 al = abs(ln);
  bool flat_ = al.y > 0.72, sideX = al.x > al.z;
  vec2 uv = flat_ ? vL.xz : (sideX ? vec2(vL.z, vL.y) : vec2(vL.x, vL.y));
  vec3 dx = dFdx(vL), dy = dFdy(vL);
  vec2 gx = flat_ ? dx.xz : (sideX ? dx.zy : dx.xy), gy = flat_ ? dy.xz : (sideX ? dy.zy : dy.xy);
  float mat = vB.w * 8.0, tone = vB.y;
  vec4 nz = texture2D(tNoise, uv / 41.0 + vL.zx * 0.004), n2 = texture2D(tNoise, vec2(uv.x, uv.y * 0.14) / 17.0);
  vec4 grain = textureGrad(tRock, uv / 2.9, gx / 2.9, gy / 2.9);
  vec4 t; vec3 col; float bump = 0.7, soak = 0.0;
  if (mat < 0.5) {
    #ifdef CLOTH
      t = vec4(0.5, 0.5, 0.5, 0.5);
      col = mix(vec3(0.045, 0.043, 0.044), vec3(0.13, 0.115, 0.10), fract(vI.x * 7.31)) * (0.7 + 0.6 * nz.a);
      s.rough = 0.95; bump = 0.0;
    #else
      // centuries of repair: patches of wall relaid with a different block
      float ms = float(MASON_SCALE) * (nz.a > 0.52 ? 1.0 : 1.55);
      t = textureGrad(tMason, uv / ms, gx / ms, gy / ms);
      col = mix(vec3(0.150, 0.150, 0.147), vec3(0.390, 0.375, 0.342), saturate(t.a * 0.65 + tone * 0.5 - 0.08));
      col *= mix(0.70 + 0.24 * nz.r, 1.08, smoothstep(0.28, 0.62, t.b)) * mix(0.65, 1.2, grain.b);
      // soot and rain: dark curtains below every ledge, paler where the wind scours
      float streak = smoothstep(0.40, 0.70, n2.r * 0.75 + nz.g * 0.25);
      col *= 1.0 - 0.42 * streak * (1.0 - saturate(wn.y));
      col = mix(col, col * vec3(1.22, 0.92, 0.66), 0.5 * smoothstep(0.55, 0.8, nz.b));
      s.rough = 0.90 - 0.12 * streak;
      float lic = smoothstep(0.62, 0.78, nz.a * 0.6 + grain.a * 0.4);
      col = mix(col, vec3(0.31, 0.325, 0.27), lic * 0.35);
    #endif
  } else if (mat < 1.5) {
    t = textureGrad(tSlate, uv / 7.0, gx / 7.0, gy / 7.0);
    col = mix(vec3(0.040, 0.046, 0.054), vec3(0.115, 0.122, 0.130), t.a * 0.7 + tone * 0.3) * mix(0.45, 1.1, t.b);
    col = mix(col, vec3(0.105, 0.080, 0.055), 0.45 * smoothstep(0.55, 0.8, nz.g));
    s.rough = 0.62 + 0.2 * nz.a; bump = 0.8;
  } else if (mat > 6.5) {
    // lime plaster, stained and flaking down to the lath
    t = textureGrad(tRock, uv / 6.0, gx / 6.0, gy / 6.0);
    float flake = smoothstep(0.60, 0.68, nz.g * 0.5 + grain.b * 0.3 + n2.a * 0.3);
    col = mix(mix(vec3(0.330, 0.310, 0.270), vec3(0.215, 0.190, 0.160), nz.r), vec3(0.115, 0.095, 0.075), flake) * (0.6 + 0.45 * tone);
    col *= 1.0 - 0.45 * smoothstep(0.42, 0.7, n2.r);
    s.rough = 0.95; bump = 0.22 + 0.5 * flake;
  } else if (mat > 5.5) {
    // forged iron, rusted through
    t = textureGrad(tBronze, uv / 2.1, gx / 2.1, gy / 2.1);
    col = mix(vec3(0.050, 0.046, 0.043), mix(vec3(0.085, 0.045, 0.026), vec3(0.150, 0.082, 0.045), grain.a), saturate(t.a * 0.8 + 0.1)) * mix(0.6, 1.1, t.b);
    s.metal = 0.35; s.rough = 0.72; bump = 0.7;
  } else if (mat > 4.5) {
    // hanging moss: tone runs from root to tip
    float fib = texture2D(tNoise, vec2(vL.x + vL.z, vL.y * 0.06) * 0.55).a;
    col = mix(vec3(0.028, 0.036, 0.016), vec3(0.120, 0.125, 0.062), fib * 0.7 + tone * 0.35) * (0.6 + 0.5 * tone);
    t = vec4(0.5); s.rough = 1.0; bump = 0.0;
  } else if (mat > 3.5) {
    // sculpted or freshly broken stone: no joints, just grain and weather
    t = textureGrad(tRock, uv / 8.5, gx / 8.5, gy / 8.5);
    col = mix(vec3(0.115, 0.117, 0.116), vec3(0.315, 0.308, 0.288), smoothstep(0.25, 0.78, t.b * 0.6 + grain.b * 0.25 + nz.r * 0.25));
    float streak = smoothstep(0.42, 0.70, n2.r * 0.8 + nz.g * 0.2);
    col *= 1.0 - 0.55 * streak * (1.0 - saturate(wn.y));
    s.rough = 0.94; bump = 0.8;
    col = mix(col, vec3(0.31, 0.325, 0.27), 0.4 * smoothstep(0.60, 0.76, nz.a * 0.6 + grain.a * 0.4));
  } else if (mat > 2.5) {
    // weathered oak: grain follows the vertical, silvered on the faces, rotten in the splits
    vec2 q = vec2(vL.x + vL.z * 0.8, vL.y * 0.10) * 0.42;
    t = texture2D(tRock, q); vec4 f = texture2D(tNoise, vec2(q.x * 5.0, q.y * 2.0));
    col = mix(vec3(0.030, 0.026, 0.023), vec3(0.150, 0.138, 0.122), smoothstep(0.3, 0.75, t.b * 0.6 + f.a * 0.4)) * (0.7 + 0.5 * tone);
    s.rough = 0.93; bump = 0.9;
  } else {
    t = textureGrad(tBronze, uv / 3.4, gx / 3.4, gy / 3.4);
    float pat = saturate(t.a * 0.85 + 0.35 * n2.r - 0.12);
    col = mix(vec3(0.30, 0.185, 0.085), mix(vec3(0.055, 0.135, 0.115), vec3(0.17, 0.31, 0.265), grain.a), pat);
    col *= mix(0.55, 1.1, t.b);
    s.metal = mix(0.92, 0.12, pat); s.rough = mix(0.36, 0.82, pat); bump = 0.5;
  }
  vec2 sl = (t.rg * 2.0 - 1.0) * bump + (grain.rg * 2.0 - 1.0) * 0.40 * smoothstep(180.0, 30.0, dist);
  g = flat_ ? vec3(sl.x, 0.0, sl.y) : (sideX ? vec3(0.0, sl.y, sl.x) : vec3(sl.x, sl.y, 0.0));
  #ifdef CITY
    // tide marks, algae, creeping moss
    float tide = vP.y - WATER_Y + 1.6 * (nz.r - 0.5);
    soak = smoothstep(3.4, 0.3, tide);
    col = mix(col, vec3(0.045, 0.055, 0.026) * (0.6 + 0.8 * grain.b), 0.75 * smoothstep(2.4, 0.4, tide) * (mat < 1.6 || abs(mat - 4.0) < 0.5 ? 1.0 : 0.0));
    float moss = smoothstep(0.35, 0.8, wn.y + 0.7 * (nz.r - 0.5) + 0.3 * (0.5 - t.b)) + 0.7 * smoothstep(0.60, 0.76, nz.g * 0.6 + nz.a * 0.4) * smoothstep(0.65, 0.35, t.b);
    moss = saturate(moss) * (mat < 1.6 || abs(mat - 4.0) < 0.5 ? 1.0 : 0.0);
    col = mix(col, mix(vec3(0.030, 0.038, 0.017), vec3(0.082, 0.090, 0.040), grain.b), moss * 0.85);
    s.rough = mix(s.rough, 0.96, moss);
  #elif !defined(CLOTH)
    // structural failure: hairlines open into fissures and the light inside leaks out
    if (uCrack > 0.001 && (mat < 0.5 || mat > 6.5)) {
      vec4 ck = textureGrad(tCrack, uv / 27.0, gx / 27.0, gy / 27.0);
      float open = smoothstep(ck.a * 0.75, ck.a * 0.75 + 0.35, uCrack * 1.12), wd = 0.075 * open * uCrack + 0.012 * open;
      float line = smoothstep(wd, wd * 0.25, ck.b) * open, lip = smoothstep(wd * 3.0, wd, ck.b) * open;
      col = mix(col, vec3(0.42, 0.405, 0.37) * (0.6 + 0.6 * grain.b), lip * 0.45); col *= 1.0 - 0.94 * line; s.ao *= 1.0 - 0.75 * line;
      g += (sideX ? vec3(0.0, ck.g * 2.0 - 1.0, ck.r * 2.0 - 1.0) : vec3(ck.r * 2.0 - 1.0, ck.g * 2.0 - 1.0, 0.0)) * lip * 0.8;
      #ifdef CHUNK
        line *= vLit;
      #endif
      s.emissive += AMBER * line * line * 0.95 * uCrack * uAmberLevel * flick * (1.0 - smoothstep(0.1, 0.8, uDark)) * smoothstep(0.35, 0.75, nz.b);
    }
    float moss = smoothstep(0.55, 0.95, wn.y + 0.75 * (nz.r - 0.5)) * step(mat, 1.5);
    col = mix(col, vec3(0.055, 0.062, 0.028) * (0.6 + 0.8 * grain.b), moss * 0.7);
  #endif
#endif
  FRAG_BODY
  soak = saturate(soak);
  col *= 1.0 - 0.55 * soak; s.rough = mix(s.rough, 0.42, soak);
  #if defined(BODY) || defined(CITY)
    // a pale lip of foam where water works at the stone
    float lip = vP.y - WATER_Y - 0.10 * sin(vP.x * 1.7 + uTime * 1.3) * sin(vP.z * 1.3 - uTime * 0.9);
    col = mix(col, vec3(0.42, 0.44, 0.43), smoothstep(0.26, 0.06, abs(lip - 0.05)) * 0.55 * smoothstep(0.35, 0.6, nz.a * 0.5 + 0.3));
  #endif
  vec3 pn = normalize(ln + g);
  s.n = normalize(R * pn);
  s.albedo = col;
  vec3 o = shade(s);
  #ifdef BODY
    // light scattering through moss, dust and spray along the contour lifts the silhouette off the haze
    vec3 vd = normalize(cameraPosition - vP); float edge = 1.0 - saturate(abs(dot(wn, vd)));
    float lee = saturate(dot(wn, normalize(vec3(uSunDir.x, 0.75, uSunDir.z))) * 0.62 + 0.42);
    o += (vec3(0.40, 0.44, 0.47) + uFlash * vec3(0.5, 0.65, 1.0)) * edge * edge * (0.35 + 0.65 * edge) * lee * lee * sqrt(vB.x) * (0.30 + 1.2 * h) * 1.4;
  #endif
  if (uReflect > 0.5) o = fogApply(o, vec3(vP.x, WATER_Y, vP.z) + (cameraPosition - vP) * 0.5, vP);
  gl_FragColor = vec4(min(o, vec3(60.0)), 1.0);
}`,gv=`void main() { gl_FragColor = vec4(1.0); }`;function _v(e,{sway:t=null,inst:n=!1,hang:r=!1,chunk:i=null,shed:a=null,side:o=0,vertPars:s=``,vertBody:c=``,fragBody:l=``,uniforms:u={},masonScale:d=9,amberGain:f=1}={}){let p={MASON_SCALE:d.toFixed(2),AMBER_GAIN:f.toFixed(2)};e===`body`&&(p.BODY=1),e===`city`&&(p.CITY=1),e===`cloth`&&(p.CLOTH=1),n&&(p.INST_DATA=1),r&&(p.HANG=1),i&&(p.CHUNK=1,u={...u,tChunk:i}),a&&(p.SHED=1,u={...u,tShed:a});let m={...u};t&&(p.SWAY=1,Object.assign(m,{uPivot:{value:new H(...t.pivot)},uReach:{value:t.height},uBend:t.bend}));let h=mv.replace(`VERT_PARS`,s).replace(`VERT_BODY`,c);return{lit:new gu({defines:p,vertexShader:h,fragmentShader:hv.replace(`FRAG_BODY`,l),uniforms:{...q,...pv,...m},side:o}),depth:new gu({defines:p,vertexShader:h,fragmentShader:gv,uniforms:{uTime:q.uTime,...m},side:2,colorWrite:!1})}}var vv=mv.replace(`attribute vec4 aBake;`,`attribute vec4 aGlass; varying vec4 vG;`).replace(`vB = aBake;`,`vB = vec4(0.0); vG = aGlass;`).replace(`VERT_PARS`,``).replace(`VERT_BODY`,``),yv=`
precision highp float;
${nv}
varying vec3 vP, vL, vLN; varying vec4 vG, vR0, vR1;
#ifdef CHUNK
  varying float vLit;
#endif
void main() {
  mat3 R = mat3(vR0.xyz, vR1.xyz, cross(vR0.xyz, vR1.xyz) * vR0.w);
  vec3 n = normalize(R * vLN), v = normalize(cameraPosition - vP);
  float dist = length(vP - cameraPosition);
  // quarries of leaded glass, some of them painted
  vec2 q = vG.xy * mat2(0.7071, -0.7071, 0.7071, 0.7071) * 2.6;
  vec2 id = floor(q), f = abs(fract(q) - 0.5);
  float px = fwidth(q.x) + fwidth(q.y);
  float lead = mix(smoothstep(0.5, 0.5 - 0.06 - px, max(f.x, f.y)), 0.8, saturate(px * 0.9));
  float r = hash12(id + vG.z * 91.0), r2 = hash12(id * 1.7 + vG.z * 37.0 + 4.0);
  vec3 stain = r < 0.15 ? vec3(0.95, 0.12, 0.05) : r < 0.25 ? vec3(0.16, 0.30, 0.62) : r < 0.31 ? vec3(0.20, 0.42, 0.18) : AMBER * vec3(1.0, 1.05, 1.0);
  vec3 tint = mix(stain, AMBER, saturate(0.10 + px * 1.5));
  float grime = texture2D(tNoise, vG.xy * 0.11 + vG.z).a;
  // candles behind the panes: brighter low down, breathing slowly, each window on its own
  float fl = 0.80 + 0.13 * sin(uTime * (1.7 + 2.0 * vG.z) + vG.z * 60.0) + 0.07 * sin(uTime * (7.0 + 5.0 * vG.z) + vG.z * 17.0);
  // dying: the back of the nave first, the great rose last; each pane gutters before it goes
  float th = fract(vG.z * 7.13) * 0.60 + 0.30 * smoothstep(-75.0, 52.0, vL.z);
  if (length(vL - vec3(0.0, 210.5, 49.0)) < 7.5) th = 0.96;
  if (vL.z > 140.0) th = 1.02;
  float alive = 1.0 - smoothstep(th, th + 0.025, uDark);
  alive *= 1.0 - 0.75 * smoothstep(th - 0.10, th, uDark) * step(0.45, hash11(floor(uTime * 11.0) + vG.z * 91.0));
  #ifdef CHUNK
    alive *= vLit; // whatever burned inside is blown out as the walls open
  #endif
  fl *= alive;
  float lit = vG.w * fl * mix(0.55, 1.45, r2 * 0.5 + grime * 0.5) * (0.42 + 1.0 * exp(-vG.y * 0.22));
  tint = mix(tint * vec3(1.0, 0.72, 0.5), tint, smoothstep(0.1, 0.7, vG.w));
  vec3 c = tint * lit * lead * 4.3 * uAmberLevel;
  // unlit panes are black mirrors of the sky
  float fr = 0.05 + 0.95 * pow(1.0 - saturate(dot(n, v)), 5.0);
  c += skyBase(reflect(-v, normalize(n + (vec3(r, r2, r) - 0.5) * 0.08))) * fr * lead * 0.35;
  if (uReflect > 0.5) c = fogApply(c, vec3(vP.x, WATER_Y, vP.z) + (cameraPosition - vP) * 0.5, vP);
  gl_FragColor = vec4(c, 1.0);
}`;function bv({sway:e=null,chunk:t=null}={}){let n={},r={};return t&&(n.CHUNK=1,r.tChunk=t),e&&(n.SWAY=1,Object.assign(r,{uPivot:{value:new H(...e.pivot)},uReach:{value:e.height},uBend:e.bend})),new gu({defines:n,vertexShader:vv,fragmentShader:yv,uniforms:{...q,...r},side:2})}function xv(){let e=[],t=[],n=(...n)=>n.forEach(([n,r,i,a=0])=>{e.push(n,r,i),t.push(a)}),r=[[0,0,.62],[.07,.02,.36],[.11,0,.02],[.05,.01,-.36],[0,0,-.44]];for(let e of[1,-1]){for(let t=0;t<4;t++){let[i,a,o]=r[t],[s,c,l]=r[t+1];for(let r of[.09,-.08]){let u=r*Math.sin((t+0)/4*Math.PI),d=r*Math.sin((t+1)/4*Math.PI);n([e*i,a,o],[e*s,c,l],[0,d,l]),n([e*i,a,o],[0,d,l],[0,u,o])}}let t=(t,n,r=0)=>[e*t,r,n,e*t];n(t(.07,.26),t(.52,.34),t(.46,-.1)),n(t(.07,.26),t(.46,-.1),t(.08,-.16)),n(t(.52,.34),t(.92,.2),t(.74,-.12)),n(t(.52,.34),t(.74,-.12),t(.46,-.1)),n(t(.92,.2),t(1.26,0),t(.9,.06)),n(t(.92,.16),t(1.18,-.16),t(.84,-.02)),n(t(.88,.08),t(1.02,-.27),t(.76,-.09)),n([0,0,-.36],[e*.05,0,-.4],[e*.17,0,-.74]),n([0,0,-.36],[e*.17,0,-.74],[0,0,-.78])}let i=new Sd;return i.setAttribute(`position`,new ao(new Float32Array(e),3)),i.setAttribute(`aW`,new ao(new Float32Array(t),1)),i}var Sv=0,Cv=1,wv=2,Tv=3,Ev=class{constructor(e,t,n){this.c=t,this.r=t0(77);let r=this.r;this.flocks=[];for(let e=0;e<4;e++)this.flocks.push({kind:`spire`,n:[46,30,38,24][e],i:e,state:wv,t:r()*100,c:new H});n.perches.forEach((e,t)=>this.flocks.push({kind:`roost`,n:26,i:t,p:e,state:Sv,t:0,c:new H(e.x,e.y,e.z)})),this.n=this.flocks.reduce((e,t)=>e+t.n,0),this.pos=new Float32Array(this.n*3),this.vel=new Float32Array(this.n*3),this.seed=new Float32Array(this.n*4);for(let e=0;e<this.n*4;e++)this.seed[e]=r();let i=xv();this.aP=new _c(new Float32Array(this.n*4),4).setUsage(vt),this.aD=new _c(new Float32Array(this.n*4),4).setUsage(vt),i.setAttribute(`aP`,this.aP),i.setAttribute(`aD`,this.aD),i.instanceCount=this.n,this.mesh=new Es(i,new gu({uniforms:{...q},side:2,vertexShader:`attribute float aW; attribute vec4 aP, aD; varying vec3 vP; varying float vN;
        void main() { vec3 p = position; float w = abs(aW), s = sign(aW), a = aP.w, fold = aD.w;
          p.x *= 1.0 - 0.72 * fold; if (w > 0.0) { p.z -= fold * w * 0.45; p.y += sin(a) * min(w, 0.52) + sin(a - 0.65) * max(w - 0.52, 0.0) * 1.35 + 0.05 * w; p.x -= s * w * 0.20 * abs(sin(a)); }
          vec3 f = normalize(aD.xyz), x = normalize(cross(vec3(0.0, 1.0, 0.0), f)), y = cross(f, x); vec3 q = aP.xyz + (x * p.x + y * p.y + f * p.z) * 1.75; vP = q; vN = y.y;
          gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0); }`,fragmentShader:`precision highp float; ${nv} varying vec3 vP; varying float vN; void main() { vec3 c = vec3(0.012, 0.013, 0.015) * (0.6 + 0.8 * vN) + uFlash * 0.02; if (uReflect > 0.5) c = fogApply(c, vec3(vP.x, WATER_Y, vP.z), vP); gl_FragColor = vec4(c, 1.0); }`})),this.mesh.frustumCulled=!1,e.scene.add(this.mesh),e.solid(this.mesh,null),this.t=0,this.#e()}#e(){let e=0;for(let t of this.flocks)for(let n=0;n<t.n;n++,e++){let n=e*4;t.kind===`roost`?this.pos.set([t.p.x+(this.seed[n]-.5)*t.p.w,t.p.y,t.p.z+(this.seed[n+1]-.5)*t.p.d],e*3):this.pos.set([(this.seed[n]-.5)*160,250+90*this.seed[n+1],(this.seed[n+2]-.5)*160],e*3),this.vel.set([0,0,1],e*3)}}shift(e){for(let t=2;t<this.pos.length;t+=3)this.pos[t]+=e}alarm(e,t,n){for(let r of this.flocks)r.kind===`roost`&&r.state===Sv&&Math.hypot(r.wx-e,r.wz-t)<n*(.75+.5*this.r())&&(r.state=Cv,r.t=0)}panic(){this.fled=0;for(let e of this.flocks)e.kind===`roost`&&e.state===Sv&&(e.state=Cv,e.t=-this.r()*2.5)}snapshot(){return{pos:this.pos.slice(),vel:this.vel.slice(),t:this.t,flocks:this.flocks.map(e=>({state:e.state,t:e.t,turns:e.turns,wz:e.wz,wx:e.wx,c:e.c.clone()}))}}rewind(e){this.pos.set(e.pos),this.vel.set(e.vel),this.t=e.t,this.fled=null,this.flocks.forEach((t,n)=>Object.assign(t,e.flocks[n],{c:e.flocks[n].c.clone()}))}update(e,t,n){this.fled!=null&&(this.fled+=t);let r=u0,i=Math.min(t,.05);this.t+=i;let{pos:a,vel:o,seed:s}=this,c=this.c.center,l=0;for(let t of this.flocks){if(t.t+=i,t.kind===`spire`){let n=e*(.1+.03*t.i)+t.i*1.9;if(t.c.set(Math.cos(n)*(52+26*t.i),262-34*t.i+16*Math.sin(e*.13+t.i),c-5+Math.sin(n)*(46+16*t.i)),this.fled!=null){let e=this.fled,n=1+e*.05;t.c.set(t.c.x*n+e*e*.8,t.c.y+e*6,c+(t.c.z-c)*n+e*e*1.1)}}else{let n=t.p.z+r*Math.round((c+120-t.p.z)/r);if(t.wz!==void 0&&Math.abs(n-t.wz)>1&&t.state===Sv)for(let e=0;e<t.n;e++)a[(l+e)*3+2]+=n-t.wz;if(t.wz=n,t.wx=t.p.x,this.fled!=null&&this.fled>15){this.aP.setXYZW(l,0,-500,0,0);for(let e=0;e<t.n;e++,l++)this.aP.setXYZW(l,0,-500,0,0);continue}t.state===Cv&&t.t>7&&(t.state=wv,t.t=0,t.turns=26+14*this.r()),t.state===wv&&t.t>t.turns&&(t.state=Tv,t.t=0),t.state===Tv&&t.t>22&&(t.state=Sv,t.t=0);let i=e*.16+t.i*2.3,o=Math.sign(t.p.x);t.state===Cv?t.c.set(t.p.x+o*26,t.p.y+18+t.t*11,n+24):t.state===wv?t.c.set(t.p.x*.6+Math.cos(i)*95,165+35*Math.sin(i*.7),n+30+Math.sin(i)*105):t.c.set(t.p.x,t.p.y,n)}for(let r=0;r<t.n;r++,l++){let r=l*3,c=l*4,u=s[c],d=s[c+1],f=s[c+2],p=s[c+3],m=a[r],h=a[r+1],g=a[r+2];if(t.kind===`roost`&&Math.abs(t.wz-n.z)>1e3){this.aP.setXYZW(l,0,-500,0,0);continue}let _=t.state===Tv||t.state===Sv;if(t.state===Sv||t.state===Cv&&t.t<u*1.6){let e=t.p.x+(u-.5)*t.p.w,n=t.wz+(d-.5)*t.p.d,s=1-Math.exp(-i*5);a[r]+=(e-m)*s,a[r+1]+=(t.p.y+.25-h)*s,a[r+2]+=(n-g)*s,o[r]*=.9,o[r+1]=0,o[r+2]*=.9;let c=f*6.28;this.aP.setXYZW(l,a[r],a[r+1],a[r+2],.05),this.aD.setXYZW(l,Math.cos(c),.12,Math.sin(c),1);continue}let v=e*((.35+.5*d)*(f>.5?1:-1)*.55)+u*6.28,y=_?2:12+40*p*(t.state===Cv?.6:1),b=t.c.x+Math.cos(v)*y,x=t.c.y+(_?.3:(d-.5)*34+7*Math.sin(v*1.7)),S=t.c.z+Math.sin(v)*y,C=i0(m*.035,h*.035,e*.35+u*3),w=i0(g*.035,h*.035+9,e*.35+d*3),T=i0(m*.035+30,g*.035,e*.3),E=t.state===Cv?.55:.3,D=(b-m)*E+C*13,O=(x-h)*E*1.1+T*6,ee=(S-g)*E+w*13,k=Math.hypot(D,O,ee),A=t.state===Cv?24:13;k>A&&(D*=A/k,O*=A/k,ee*=A/k);let te=o[r]+D*i,j=o[r+1]+O*i,M=o[r+2]+ee*i,ne=Math.hypot(te,j,M)||1,N=_?3:9,re=(t.state===Cv?21:15.5)*(this.fled==null?1:1.7),P=ne<N?N/ne:ne>re?re/ne:1;te*=P,j*=P*(Math.abs(j)>9?.96:1),M*=P,o[r]=te,o[r+1]=j,o[r+2]=M,a[r]=m+te*i,a[r+1]=h+j*i,a[r+2]=g+M*i;let ie=Math.min(1,Math.max(.12,.45+j*.14)),ae=9+7*p,oe=Math.sin(e*.6+u*40)>.25&&ie<.6?.18:1;this.aP.setXYZW(l,a[r],a[r+1],a[r+2],Math.sin(e*ae+f*20)*.95*Math.max(.4,ie)*oe+.12),this.aD.setXYZW(l,te,j*.6,M,0)}}this.aP.needsUpdate=this.aD.needsUpdate=!0}};function ey(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Co;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ty(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ty(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ty(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var ny=1/90;function ry(e,t,n,r,i){let a=e.attributes.position.count,o=new Float32Array(a*4);for(let e=0;e<a;e++)o.set([t,n,r,i/8],e*4);return e.setAttribute(`aBake`,new ao(o,4)),e.deleteAttribute(`uv`),e}function iy(){let e=new su(.44,.17,9,22),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,t.getY(e)+Math.sign(t.getY(e))*.28*Math.min(1,Math.abs(t.getY(e))*8));return e.computeVertexNormals(),ry(e,.85,.35,0,6)}function ay(e,t,n,r){let i=[new au([[e,-t/2],[e+n*.6,-t/2],[e+n,-t*.36],[e+n*.72,-t*.28],[e+n*.72,t*.28],[e+n,t*.36],[e+n*.6,t/2],[e,t/2]].map(e=>new V(...e)),64)];for(let t=0;t<r;t++){let a=t/r*Math.PI*2,o=new au([[.01,n*.55],[n*.35,n*.4],[n*.5,0]].map(e=>new V(...e)),8);o.rotateX(Math.PI/2),o.rotateY(-a+Math.PI/2),o.translate(Math.cos(a)*(e+n*.7),0,Math.sin(a)*(e+n*.7)),i.push(o)}let a=new su(n*1.1,n*.34,8,18);return a.rotateY(Math.PI/2),a.translate(0,0,-(e+n*1.7)),i.push(a),ry(ey(i.map(e=>(e.deleteAttribute(`uv`),e))),.8,.5,0,2)}function oy(){return ry(new au([[.01,-3.2],[.5,-3.1],[1.15,-2.5],[1.3,-2.1],[1.2,-2],[1.05,-1.9],[1.05,-.5],[1.3,-.4],[1.25,-.2],[.7,.5],[.25,1],[.2,1.3],[.01,1.35]].map(e=>new V(...e)),8).toNonIndexed(),.8,.5,.75,2)}var sy=class{constructor(e,t){this.c=t,this.ropes=[],this.lanterns=[];let n=t0(99),r=(e,t)=>{let n=tv(e,t,120,ev);return n===null?e:e.map((e,r)=>e+t[r]*(n+.6))},i=(e,t,n,r,i={})=>this.ropes.push({bone:e,p:t,n:n+1,size:r,...i});for(let[e,t,n,a]of[[17,34,17,2.7],[-19,26,13,2.7],[21,-18,15,2.5],[-16,-28,19,2.5],[4,62,12,2.9]])i(`torso`,r([e,40,t],[0,1,0]),n,a);for(let[e,t,n]of[[1,24,12],[1,2,17],[1,-22,10],[-1,18,15],[-1,-6,9],[-1,-30,14]])i(`torso`,[e*37.2,158-n%3*3,t],n,1.7,{lantern:!0});for(let e of[1,-1]){let t=r([e*60,128,119],[-e,0,0]),n=r([e*26,60,78],[0,1,0]);i(`neck2`,t,Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])*1.22/2.5),2.5,{end:[`chest`,n]})}for(let e of[1,-1])i(`neck3`,r([e*40,118,143],[-e,0,0]),9+(e>0?6:0),2.1,{lantern:e>0});i(`head`,[45.6,88,170],6,1.5,{lantern:!0}),i(`head`,[-53,113,134],11,1.5,{}),this.bands=[];let a=(e,t,n,r,a,o)=>{if(this.bands.push({bone:e,q:t,r0:n,h:r,rx:a}),o){let r=-(n+3.2),s=Math.cos(a),c=Math.sin(a);i(e,[t[0],t[1]-c*r,t[2]+s*r],o,2.6)}};a(`foreL`,[42.3,48,57.2],10.9,6.6,-.33,15),a(`foreR`,[-42.3,49,57],10.9,6.6,-.33,9),a(`shinL`,[39.6,44,-65.6],10.8,6,.52,8),a(`neck2`,[0,135,119],25.5,8,.44-Math.PI/2+.05,0),this.total=this.ropes.reduce((e,t)=>e+t.n-1,0);let o=_v(`arch`,{});this.links=new Tc(iy(),o.lit,this.total),this.links.frustumCulled=!1,e.scene.add(this.links),e.solid(this.links,o.depth);let s=_v(`arch`,{fragBody:`s.emissive = AMBER * 5.5 * smoothstep(-1.95, -1.75, vL.y) * smoothstep(-0.45, -0.65, vL.y) * step(0.32, fract(atan(vL.z, vL.x) * 1.27324 + 0.16)) * flick * uAmberLevel * (1.0 - smoothstep(0.55, 0.75, uDark)) * step(WATER_Y + 0.5, vP.y);`});this.lampCount=this.ropes.filter(e=>e.lantern).length,this.lamps=new Tc(oy(),s.lit,this.lampCount),this.lamps.frustumCulled=!1,e.scene.add(this.lamps),e.solid(this.lamps,s.depth),this.rings=new gi,e.scene.add(this.rings);for(let t of this.bands){let n=ay(t.r0,t.h,1.5,18),r=new Es(n,o.lit);n.rotateX(t.rx),n.translate(...t.q),r.matrixAutoUpdate=!1,r.frustumCulled=!1,t.mesh=r,this.rings.add(r),e.solid(r,o.depth)}for(let e of this.ropes)e.x=new Float64Array(e.n*3),e.o=new Float64Array(e.n*3),e.a=new H,e.b=e.end?new H:null,e.twist=n()*3,e.lampPos=new H;this.acc=0,this.ready=!1,this.m=new W,this.q=new yn,this.v=new H,this.d=new H,this.s=new H,this.e=new H,this.f=new H}#e(e){this.c.world(e.bone,e.p,e.a),e.end&&this.c.world(e.end[0],e.end[1],e.b)}#t(){for(let e of this.ropes){this.#e(e);for(let t=0;t<e.n;t++){let n=t/(e.n-1),r=t*3;e.end?(e.x[r]=e.a.x+(e.b.x-e.a.x)*n,e.x[r+1]=e.a.y+(e.b.y-e.a.y)*n-Math.sin(Math.PI*n)*e.n*e.size*.3,e.x[r+2]=e.a.z+(e.b.z-e.a.z)*n):(e.x[r]=e.a.x,e.x[r+1]=e.a.y-t*e.size,e.x[r+2]=e.a.z-.02*t*t)}e.o.set(e.x)}this.ready=!0}snap(e,t=`any`){let n=this.ropes.filter(e=>!e.cut&&(t!==`tether`||e.end)).sort((e,t)=>+!!t.end-!!e.end||e.twist-t.twist);for(let t of n.slice(0,e)){let e=t.end?Math.floor(t.n*(.35+.3*(t.twist/3))):t.twist<1.4?0:1+Math.floor((t.n-3)*.45*(t.twist/3));t.cut=e+1;for(let n=0;n<t.n;n++){let r=n<=e?e-n:n-e-1,i=Math.exp(-r*.35)*(t.end?.2:.09),a=n<=e?-1:1,o=n*3,s=Math.min(t.n-1,Math.max(0,n+a))*3,c=t.x[s]-t.x[o],l=t.x[s+1]-t.x[o+1],u=t.x[s+2]-t.x[o+2],d=Math.hypot(c,l,u)||1;t.o[o]-=c/d*i+Math.sin(t.twist*9+n)*i*.7,t.o[o+1]-=l/d*i+i*.5,t.o[o+2]-=u/d*i+Math.cos(t.twist*7+n)*i*.7}this.onSnap?.(new H(t.x[e*3],t.x[e*3+1],t.x[e*3+2]),t)}}snapshot(){return this.ropes.map(e=>({x:e.x.slice(),o:e.o.slice()}))}rewind(e){this.ropes.forEach((t,n)=>{t.x.set(e[n].x),t.o.set(e[n].o),t.cut=0,this.#e(t)}),this.acc=0}shift(e){for(let t of this.ropes)for(let n=2;n<t.x.length;n+=3)t.x[n]+=e,t.o[n]+=e}update(e){this.ready||this.#t(),this.acc=Math.min(this.acc+e,.12);let t=Math.floor(this.acc/ny);this.acc-=t*ny;for(let e of this.ropes){let{x:n,o:r,n:i,size:a}=e,o=e.a.clone(),s=e.b?.clone();this.#e(e);for(let c=1;c<=t;c++){let l=c/t;for(let e=0;e<i;e++){let t=e*3,i=n[t+1]<4.6?.9:.9988;n[t+1]<.4&&(n[t+1]=.4,r[t]+=(n[t]-r[t])*.6,r[t+2]+=(n[t+2]-r[t+2])*.6);for(let e=0;e<3;e++){let a=(n[t+e]-r[t+e])*i;r[t+e]=n[t+e],n[t+e]+=a}n[t+1]-=9.81*ny*ny*(n[t+1]<4.6?.35:1)}for(let t=0;t<9;t++){if(n[0]=o.x+(e.a.x-o.x)*l,n[1]=o.y+(e.a.y-o.y)*l,n[2]=o.z+(e.a.z-o.z)*l,e.b){let t=(i-1)*3;n[t]=s.x+(e.b.x-s.x)*l,n[t+1]=s.y+(e.b.y-s.y)*l,n[t+2]=s.z+(e.b.z-s.z)*l}for(let t=0;t<i-1;t++){if(e.cut===t+1)continue;let r=t*3,o=n[r+3]-n[r],s=n[r+4]-n[r+1],c=n[r+5]-n[r+2],l=Math.hypot(o,s,c)||1e-6,u=t===0?0:1,d=e.b&&t===i-2?0:e.lantern&&t===i-2?.35:1,f=(l-a)/l/Math.max(u+d,1e-6);n[r]+=o*f*u,n[r+1]+=s*f*u,n[r+2]+=c*f*u,n[r+3]-=o*f*d,n[r+4]-=s*f*d,n[r+5]-=c*f*d}}}}this.#n()}#n(){let e=0,t=0,{m:n,q:r,v:i,d:a,s:o,e:s,f:c}=this;for(let l of this.ropes){let{x:u}=l;c.set(.72,0,.69);for(let t=0;t<l.n-1;t++){let d=t*3;if(l.cut===t+1){this.links.setMatrixAt(e++,n.makeScale(0,0,0));continue}a.set(u[d+3]-u[d],u[d+4]-u[d+1],u[d+5]-u[d+2]).normalize(),c.addScaledVector(a,-c.dot(a)).normalize(),s.crossVectors(c,a);let f=t%2?1:0;n.makeBasis(f?c:s,a,f?s.clone().negate():c),r.setFromRotationMatrix(n),i.set((u[d]+u[d+3])/2,(u[d+1]+u[d+4])/2,(u[d+2]+u[d+5])/2);let p=l.size;this.links.setMatrixAt(e++,n.compose(i,r,o.set(p,p,p)))}if(l.lantern){let e=(l.n-1)*3;r.setFromUnitVectors(this.up??=new H(0,1,0),a.negate()),i.set(u[e],u[e+1],u[e+2]).addScaledVector(a,-1.35),this.lamps.setMatrixAt(t++,n.compose(i,r,o.set(1,1,1))),l.lampPos.copy(i).addScaledVector(a,-1.2)}}this.links.instanceMatrix.needsUpdate=this.lamps.instanceMatrix.needsUpdate=!0;for(let e of this.bands)e.mesh.matrix.copy(this.c.rig.bone(e.bone)),e.mesh.matrixWorldNeedsUpdate=!0}glow(e,t=1){for(let n of this.ropes)n.lantern&&n.lampPos.y>5.6&&e.add(n.lampPos.x,n.lampPos.y,n.lampPos.z,1.3,n.twist,.34*t)}},cy=Math.PI/2,ly=[-80,88],uy=new H(0,1,0),dy={nave:[24,34],facade:[17,56],towerA:[9,74],towerB:[8,108],block:[22,34],blockB:[17,36],viaduct:[30,56],colonnade:[16,20],plinth:[12,12],saint:[8,54],rubble:[8,6],tree:[6,20],minster:[34,150],causeway:[0,0]},fy=class{period=u0;constructor(e,{geometries:t,meta:n}){this.causewayY=n.causewayY,this.items=[],this.perches=[],this.#e();let r=0,i=0;for(let e of Object.values(t))r+=e.attributes.position.count,i+=e.index.count;let a=_v(`city`,{masonScale:11});this.mesh=new wl(this.items.length,r,i,a.lit),this.mesh.frustumCulled=!1,this.mesh.sortObjects=!1,this.mesh.perObjectFrustumCulled=!0,this.ids={};for(let[e,n]of Object.entries(t))this.ids[e]=this.mesh.addGeometry(n);for(let e of this.items)e.id=this.mesh.addInstance(this.ids[e.kind+`1`]),e.lod=1,e.wrap=NaN;e.scene.add(this.mesh);let o=Object.entries(t).filter(([e])=>e.endsWith(`1`));this.low=new wl(this.items.length,o.reduce((e,[,t])=>e+t.attributes.position.count,0),o.reduce((e,[,t])=>e+t.index.count,0),a.lit),this.low.frustumCulled=!1,this.low.sortObjects=!1,this.low.perObjectFrustumCulled=!0;let s=Object.fromEntries(o.map(([e,t])=>[e,this.low.addGeometry(t)]));for(let e of this.items)e.low=this.low.addInstance(s[e.kind+`1`]);e.scene.add(this.low),e.levels([this.mesh,this.low],a.depth,[1/0]),this.m=new W,this.q=new yn,this.v=new H,this.s=new H}#e(){let e=t0(4711),t=u0,n=(e,n,r,i=0,a=1,o=0,s=a,c=250)=>{let l={kind:e,x:n,y:o,z:(r%t+t)%t,ry:i,s:a,sy:s,near:c};return this.items.push(l),l},r=(t,n)=>t+(n-t)*e(),i=t=>{let n=e()*Object.values(t).reduce((e,t)=>e+t,0);for(let[e,r]of Object.entries(t))if((n-=r)<=0)return e},a=t/38;for(let t=0;t<a;t++)n(`causeway`,ly[0],(t+.5)*38,t%2?Math.PI:0,1,0,1,170),t%11!=4&&t%17!=9?n(`causeway`,ly[1],(t+.5)*38,t%3?0:Math.PI,1,0,1,170):n(`rubble`,ly[1]+r(-4,4),(t+.5)*38+r(-8,8),e()*6,.9,.5);let o=[310,1130,1985];for(let t of o){n(`viaduct`,-111,t,0,1,0,1,330),n(`viaduct`,-188.5,t,Math.PI,1,0,1,330),n(`viaduct`,119,t,Math.PI,1,0,1,330),n(`viaduct`,196.5,t,0,1,0,1,330);for(let e of[-1,1])this.perches.push({x:e*118,y:59.5,z:t,w:26,d:2.2});for(let i=0;i<4;i++)n(`rubble`,r(-1,1)>0?r(66,72):r(-71,-66),t+r(-18,18),e()*6,r(.35,.6),.6)}let s=(e,n)=>o.every(r=>Math.abs((e-r+t*1.5)%t-t/2)>n);for(let i=0;i<17;i++)for(let a of[-1,1]){let o=(i+(a>0?.5:0))*(t/17);if(!s(o,34))continue;let c=a*(a>0?120:112),l=(i*7+(a>0?3:0))%9==0;n(`plinth`,c,o,e()*6,1,0,1,260),l?n(`rubble`,c,o,e()*6,1.1,11):(n(`saint`,c,o,-a*cy+r(-.12,.12),1,0,1,300),i%3==0&&this.perches.push({x:c,y:53.2,z:o,w:2,d:2}))}let c=[{x:160,step:74,jit:7,near:{nave:2,facade:1.6,block:3,blockB:2.4,towerA:1.5,towerB:1.2,colonnade:.8},s:[.95,1.15]},{x:232,step:82,jit:12,near:{nave:1.5,block:3,blockB:3,towerA:1.5,towerB:1.5,facade:1},s:[1,1.3]},{x:318,step:92,jit:20,near:{block:2,blockB:2,towerA:2,towerB:1.6,nave:1,facade:.7},s:[1.05,1.35]},{x:430,step:118,jit:30,near:{towerA:2,towerB:2,blockB:1.4,nave:1},s:[1.1,1.4]},{x:575,step:150,jit:45,near:{towerA:1.6,towerB:1.6,minster:.7},s:[1.2,1.6]},{x:790,step:210,jit:70,near:{minster:1,towerB:1.2,towerA:.6},s:[1.3,1.75]}];for(let a of[-1,1])for(let o of c){let c=Math.round(t/o.step);for(let l=0;l<c;l++){let u=(l+.5)*(t/c)+r(-.14,.14)*o.step;if(o.x<240&&!s(u,42))continue;let d=i(o.near),f=d===`minster`?r(.82,1.08):r(...o.s),p=d===`nave`&&e()<.5?0:-a*cy,m=a*(o.x+r(-1,1)*o.jit+(d===`facade`?-8:0));n(d,m,u,p+r(-.13,.13),f,r(-2.5,0),f*r(.92,1.12),o.x<200?300:210),o.x<170&&(d===`towerA`||d===`facade`)&&this.perches.push({x:m,y:(d===`towerA`?66:60)*f,z:u,w:5,d:9}),o.x<330&&e()<.6&&n(`rubble`,m+r(-26,26),u+r(-30,30),e()*6,r(.8,1.7),r(-.5,1))}}for(let i=0;i<74;i++){let i=(e()<.5?-1:1)*r(138,205),a=e()*t;s(a,16)&&(n(`tree`,i,a,e()*6,r(.9,1.9),1,r(.9,1.9),210),n(`rubble`,i,a,e()*6,r(.5,.9),.4))}for(let i=0;i<15;i++){let i=e()<.5?-1:1,a=e()*t;s(a,40)&&n(`colonnade`,i*r(134,142),a,r(-.1,.1),r(.9,1.1),r(-3,0))}for(let i=0;i<46;i++)n(`rubble`,(e()<.5?-1:1)*r(66,73),e()*t,e()*6,r(.22,.5),r(1.4,2.6))}obstruction(e,t){let n=0;for(let r of this.items){let[i,a]=dy[r.kind],o=i*r.s+3,s=a*r.sy+r.y;if(!i)continue;let c=r.z+Math.round((e.z-r.z)/u0)*u0,l=r.x-e.x,u=c-e.z,d=Math.hypot(l,u);if(!(d>700)){if(d<o+3&&e.y<s+2)return 1e3;d<150&&s>e.y+14&&(n+=.5*(1-d/150));for(let[r,i]of t){let t=r.x-e.x,a=r.z-e.z,c=t*t+a*a,f=(l*t+u*a)/c;if(f<=.01||f>=.97)continue;let p=Math.hypot(l-t*f,u-a*f),m=e.y+(r.y-e.y)*f;p<o&&m<s&&(n+=i*(1+o/(d+10)))}}}return n}muffle(e,t){let n=t.x-e.x,r=t.z-e.z,i=n*n+r*r,a=Math.sqrt(i),o=0;if(a<20)return 0;for(let s of this.items){let[c,l]=dy[s.kind],u=c*s.s,d=l*s.sy+s.y;if(!c||d<9)continue;let f=s.x-e.x,p=s.z+Math.round((e.z-s.z)/u0)*u0-e.z,m=(f*n+p*r)/i;if(m<.02||m>.98||Math.abs(m*a-a)<u)continue;let h=Math.abs(f*r-p*n)/a,g=e.y+(t.y-e.y)*m;h<u&&g<d&&(o+=Math.min(1,(d-g)/24)*Math.min(1,1.4*(u-h)/u)*Math.min(1,u/14))}return 1-Math.exp(-1.1*o)}nearest(e,t,n){let r=null,i=340;for(let a of this.items){if(Math.sign(a.x)!==t||!n.includes(a.kind))continue;let o=a.z+Math.round((e.z-a.z)/u0)*u0,s=Math.hypot(a.x-e.x,o-e.z);s<i&&(i=s,r=new H(a.x,dy[a.kind][1]*a.sy*.7,o))}return r}update(e){let t=u0;for(let n of this.items){let r=Math.round((e.z-n.z)/t);r!==n.wrap&&(n.wrap=r,this.q.setFromAxisAngle(uy,n.ry),this.m.compose(this.v.set(n.x,n.y,n.z+r*t),this.q,this.s.set(n.s,n.sy,n.s)),this.mesh.setMatrixAt(n.id,this.m),this.low.setMatrixAt(n.low,this.m));let i=Math.hypot(n.x-e.x,n.z+r*t-e.z,e.y*.7),a=i<1250;if(a!==n.show&&(n.show=a,this.mesh.setVisibleAt(n.id,a),this.low.setVisibleAt(n.low,a&&i<900+1e9*(n.kind===`minster`))),!a)continue;let o=i<n.near*(n.lod?.94:1.06)?0:1;o!==n.lod&&(n.lod=o,this.mesh.setGeometryIdAt(n.id,this.ids[n.kind+o]))}}},py=`modulepreload`,my=function(e,t){return new URL(e,t).href},hy={},gy={},_y=function(e){return e.pathname.endsWith(`.css`)},vy=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},yy=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=my(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=_y(i);return vy(hy,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?gy[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:py,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete gy[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(gy[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},by=9.81,xy=1/60,Sy={BODY:1,STONE:2,BELL:4,WORLD:8},Cy=(e,t)=>e<<16|t,wy=[[[0,8,-6],[14,8,45]],[[0,26.7,-5],[8.2,10.7,45]],[[0,43,-5],[4.6,5.6,45]],[[0,18.5,-14],[25,18.5,7.7]],[[0,44,-14],[23,6,4.2]],[[0,53,-14],[7.7,17,7.7]],[[-13.6,36,41.2],[7,36,7]],[[13.6,17,41.2],[7,17,7]],[[0,22,46],[6.7,22,1.4]],[[0,-20,-5],[26.6,20,61]],[[0,-14,-14],[31.6,14,13]],[[29,-28,-4],[4.4,10.6,31]],[[-29,-28,-4],[4.4,10.6,31]]],Ty={bellTower:{base:[d0[0]+13.6,d0[1]+36,d0[2]+41.2],dir:[.74,0,.67],edge:5.6,reach:46,seed:5,let:(e,t)=>e<7?.035+.1*t:e<17?.24+.2*t:e<43?.37+.2*t:.44+.26*t},spire:{base:[d0[0],d0[1]+107,d0[2]-14],dir:[-.86,0,-.51],edge:2.2,reach:20,seed:9,let:(e,t)=>e<5?.05+.12*t:.34+.35*t}},Ey=()=>new H,e2=()=>new yn,t2=Ey(),n2=e2(),r2=Ey(),i2=new W,a2=new W,o2=Ey(),s2=new H(1,1,1),c2=class{constructor(e,t,n){let{geometries:r,meta:a}=t;this.c=n,this.meta=a,this.stage=e,this.rand=t0(1);let o=this.n=a.chunks.length;this.rows=new Float32Array(o*12),this.tex=new pc(this.rows,3,o,T,g),this.tex.minFilter=this.tex.magFilter=i,this.tex.needsUpdate=!0;let s={value:this.tex},c=_v(`arch`,{chunk:s});this.towers=new Es(r.chunks,c.lit),this.panes=new Es(r.panes,bv({chunk:s}));for(let t of[this.towers,this.panes])t.frustumCulled=!1,t.visible=!1,e.scene.add(t);e.solid(this.towers,c.depth),e.solid(this.panes,null),this.chunks=a.chunks.map((e,t)=>(this.rows.set([0,0,0,1,0,0,0,1,...e.com],t*12),{i:t,tower:e.t,fixed:e.fixed,com:new H(...e.com),vol:e.vol,r:Math.cbrt(e.vol*.75/Math.PI)+.5,hull:Float32Array.from(e.hull,e=>e*.93),body:null,pos:Ey(),quat:e2(),last:Ey(),lastQ:e2()})),this.shed=n.shed,this.ornaments=Object.entries(a.sheds).flatMap(([e,t])=>t.map((t,n)=>({...t,mesh:e,id:n+1,rest:new W().fromArray(t.m),gone:!1})));let l=(t,n)=>{let r=_v(`arch`,{}),i=new Tc(t,r.lit,n);return i.instanceMatrix.setUsage(vt),i.frustumCulled=!1,i.count=0,i.visible=!1,e.scene.add(i),e.solid(i,r.depth),{mesh:i,cap:n,items:[]}};this.kinds={pinnacle:l(r.pinnacle,90),block0:l(r.block0,170),block1:l(r.block1,170),block2:l(r.block2,170)},this.world=null,this.acc=0,this.on=!1,this.onSplash=null,this.onClang=null,this.onKnock=null,this.onTear=null}async load(){let e=(await yy(async()=>{let{default:e}=await import(`./rapier-Mmp5lvCU.js`);return{default:e}},[],import.meta.url)).default;await e.init(),this.R=e}arm(){let{R:e}=this;this.disarm(),this.rand=t0(20261222);let t=this.world=new e.World({x:0,y:-9.81,z:0});t.timestep=xy;let n=this.c.rig.bodyZ,r=Cy(Sy.WORLD,Sy.STONE|Sy.BELL),i=(n,i,a,o,s,c)=>t.createCollider(e.ColliderDesc.cuboid(n,i,a).setTranslation(o,s,c).setFriction(.95).setCollisionGroups(r));i(700,4,700,0,-3,n);for(let e of ly)i(4.7,3.6,600,e,3.7,n);this.limbs=h0.map((e,t)=>({i:t,body:null,name:e}));let a=Cy(Sy.BODY,Sy.STONE|Sy.BELL),o=(n,r)=>{let i=this.limbs[h0.indexOf(n)];i.body||=(this.c.rig.bone(n).decompose(t2,n2,r2),t.createRigidBody(e.RigidBodyDesc.kinematicPositionBased().setTranslation(t2.x,t2.y,t2.z).setRotation(n2))),t.createCollider(r.setFriction(.8).setRestitution(.08).setCollisionGroups(a),i.body)};for(let t of x0()){let n=e.ColliderDesc.convexHull(Float32Array.from(t.points));n&&o(t.bone,n)}for(let[t,n]of wy)o(`torso`,e.ColliderDesc.cuboid(...n).setTranslation(t[0]+d0[0],t[1]+d0[1],t[2]+d0[2]));this.live=[],this.tilt=Object.fromEntries(Object.keys(Ty).map(e=>{let t=Ty[e];return[e,{...t,a:0,w:0,go:!1,axis:new H(t.dir[2],0,-t.dir[0]).normalize(),pivot:new H(t.base[0]+t.dir[0]*t.edge,t.base[1],t.base[2]+t.dir[2]*t.edge),m:new W,l:new W}]}));let s=this.rand;for(let e of this.chunks)e.body=null,e.wet=!1,e.lets=e.fixed?1/0:this.tilt[e.tower].let(e.com.y-this.tilt[e.tower].base[1],s()),e.primed=!1;for(let e of Object.values(this.tilt))e.held=0;for(let e of this.chunks)e.fixed||this.tilt[e.tower].held++;for(let e of this.ornaments)e.gone=!1;for(let e of Object.values(this.shed))e.value.image.data.fill(0),e.value.needsUpdate=!0;for(let e of Object.values(this.kinds))e.items.length=0,e.mesh.count=0,e.mesh.visible=!0;this.towers.visible=this.panes.visible=!0,this.c.showTowers(!1),this.bell=null,this.acc=0,this.on=!0,this.clock=0,this.#n(0),this.#o()}disarm(){if(this.on){this.on=!1,this.world.free(),this.world=null,this.towers.visible=this.panes.visible=!1;for(let e of Object.values(this.kinds))e.mesh.visible=!1;for(let e of Object.values(this.shed))e.value.image.data.fill(0),e.value.needsUpdate=!0;this.c.showTowers(!0)}}fail(e,t=.012){let n=this.tilt[e];n.go=!0,n.w=Math.max(n.w,t)}#e(e,t,n){let r={body:e,item:t,r:Math.cbrt(n*.75/Math.PI)+.35,wet:!1,age:0,v:Ey()};return t.body=e,this.live.push(r),r}#t(e,t,n,r,i,{density:a=2.4,group:o=Cy(Sy.STONE,Sy.STONE|Sy.BELL|Sy.BODY|Sy.WORLD),friction:s=.75,bounce:c=.12}={}){let{R:l,world:u}=this,d=u.createRigidBody(l.RigidBodyDesc.dynamic().setTranslation(e.x,e.y,e.z).setRotation(t).setLinvel(n.x,n.y,n.z).setAngvel(r).setLinearDamping(.045).setAngularDamping(.08));return u.createCollider(i.setDensity(a).setFriction(s).setRestitution(c).setCollisionGroups(o),d),d}#n(e){let t=this.c.rig.bone(`torso`);for(let n of Object.values(this.tilt)){if(n.go&&n.held>0&&e>0){let r=t.elements,i=[-r[1],-r[5],-r[9]],a=i[0]*n.dir[0]+i[2]*n.dir[2];n.w+=1.5*by/n.reach*.44*Math.sin(n.a+Math.max(.02,a))*e,n.a+=n.w*e}a2.makeRotationAxis(n.axis,n.a),t2.copy(n.pivot).applyMatrix4(a2).negate().add(n.pivot),n.l.copy(a2).setPosition(t2),n.m.multiplyMatrices(t,n.l)}for(let n of this.chunks){if(n.body)continue;let r=this.tilt[n.tower],i=n.fixed?t:r.m;n.last.copy(n.pos),n.lastQ.copy(n.quat),n.pos.copy(n.com).applyMatrix4(i),n.quat.setFromRotationMatrix(i),!n.fixed&&n.primed&&e>0&&r.a>n.lets&&this.#r(n,e),n.primed=!0}}#r(e,t){let n=e.pos.clone().sub(e.last).divideScalar(t),r=e.quat.clone().multiply(e.lastQ.clone().invert());r.w<0&&r.set(-r.x,-r.y,-r.z,-r.w);let i=new H(r.x,r.y,r.z).multiplyScalar(2/t),a=this.rand,o=this.tilt[e.tower],s=+(e.com.y-o.base[1]<7);n.x+=(a()-.5)*(.8+2.6*s)+s*o.dir[0]*2.4,n.y+=(a()-.5)*.7,n.z+=(a()-.5)*(.8+2.6*s)+s*o.dir[2]*2.4,i.x+=(a()-.5)*(.35+s),i.y+=(a()-.5)*(.35+s),i.z+=(a()-.5)*(.35+s);let{R:c}=this,l=e.hull.length>11&&c.ColliderDesc.convexHull(e.hull)||c.ColliderDesc.ball(e.r*.8);this.#e(this.#t(e.pos,e.quat,n,i,l),e,Math.max(e.vol,4)),o.held--,e.freed=this.clock,this.onTear?.(e.pos,e.r,n,e.tower)}shedOrnament(e,t=1){if(e.gone)return;e.gone=!0;let n=this.shed[e.mesh].value;n.image.data[e.id]=255,n.needsUpdate=!0;let r=this.c.rig.bone(`torso`),i=this.rand;if(i2.multiplyMatrices(r,e.rest),e.kind===`pinnacle`){let[n,r]=e.size,a=this.kinds.pinnacle;if(a.items.length>=a.cap)return;i2.decompose(t2,n2,r2);let o=new H(0,r*.38,0).applyQuaternion(n2).add(t2),s=this.#i(o).add(o2.set((i()-.5)*2,i()*.6,(i()-.5)*2).multiplyScalar(t)),c=new H(o.x,0,o.z-this.c.rig.bodyZ-10).normalize();s.addScaledVector(c,.8+i());let l={scale:new H(n,r/6.6,n),off:new H(0,-r*.38,0)};a.items.push(l),this.#e(this.#t(o,n2.clone(),s,{x:c.z*(.25+.4*i()),y:(i()-.5)*.4,z:-c.x*(.25+.4*i())},this.R.ColliderDesc.cuboid(n*.42,r*.42,n*.42)),l,n*n*r*.5)}else{let[t,n,r,a,o]=e.size;for(let e=0;e<7;e++){let s=(e+.5)/7;this.block(new H(t+(r-t)*s,n+(a-n)*s-.8-2.6*Math.sin(s*3)*(1-s),(i()-.5)*.3).applyMatrix4(i2),1.3+.7*i(),null,o)}}}block(e,t,n=null){let r=this.rand,i=this.kinds[`block`+Math.floor(r()*3)];if(i.items.length>=i.cap)return;let a=new H(t*(.9+.5*r()),t*(.75+.3*r()),t*(.8+.3*r())),o=this.#i(e);n&&o.add(n),n2.set(r()-.5,r()-.5,r()-.5,r()-.5).normalize();let s={scale:a,off:null};i.items.push(s),this.#e(this.#t(e,n2.clone(),o,{x:(r()-.5)*2,y:(r()-.5)*2,z:(r()-.5)*2},this.R.ColliderDesc.cuboid(a.x*.42,a.y*.3,a.z*.38)),s,a.x*a.y*a.z*.5)}#i(e){let t=this.limbs[0].body;if(!t)return Ey();let n=t.linvel(),r=t.angvel(),i=t.translation(),a=e.x-i.x,o=e.y-i.y,s=e.z-i.z;return new H(n.x+r.y*s-r.z*o,n.y+r.z*a-r.x*s,n.z+r.x*o-r.y*a)}freeBell(e,t,n){let{R:r}=this,i=[];for(let[e,t]of[[4,0],[3.65,.9],[2.8,2.8],[2.4,5.3],[2.05,6.4],[.8,7.3]])for(let n=0;n<10;n++)i.push(Math.cos(n*Math.PI/5)*e*.97,t-9.2+5.8,Math.sin(n*Math.PI/5)*e*.97);e.decompose(t2,n2,r2);let a=new H(0,-5.8,0).applyQuaternion(n2).add(t2),o=Cy(Sy.BELL,Sy.WORLD|Sy.BODY),s=this.#t(a,n2.clone(),t,n,r.ColliderDesc.convexHull(Float32Array.from(i)),{density:9,group:o,friction:.35,bounce:.28});s.setLinearDamping(0),s.setAngularDamping(.02);for(let e of this.live){let t=e.body.translation(),n=t.x-a.x,r=t.z-a.z,i=Math.hypot(n,r)||1;if(i<13&&Math.abs(t.y-a.y)<22){let t=e.body.linvel(),a=5.5*(1-i/16);e.body.setLinvel({x:t.x+n/i*a,y:t.y+1.5,z:t.z+r/i*a},!0),e.v.set(t.x+n/i*a,t.y+1.5,t.z+r/i*a)}}this.bell={body:s,m:new W,age:0,wet:!1,r:4,v:new H().copy(t),off:new H(0,5.8,0)}}update(e){if(!this.on||e<=0)return;this.acc+=e;let t=Math.min(4,Math.floor(this.acc/xy+1e-6));this.acc=Math.max(0,this.acc-t*xy);for(let e=0;e<t;e++){this.clock+=xy;let n=1/(t-e);for(let e of this.limbs)if(e.body){if(this.c.rig.M[e.i].decompose(t2,n2,r2),n<1){let t=e.body.translation(),r=e.body.rotation();t2.lerp(o2.set(t.x,t.y,t.z),1-n),n2.slerp(new yn(r.x,r.y,r.z,r.w),1-n)}e.body.setNextKinematicTranslation(t2),e.body.setNextKinematicRotation(n2)}this.world.step(),this.#a()}this.#n(t?e:0),this.#o()}#a(){for(let e of this.live){let t=e.body.translation(),n=e.body.linvel();e.age+=xy;let r=Math.hypot(n.x-e.v.x,n.y-e.v.y+by*xy,n.z-e.v.z);!e.wet&&e.age>.2&&r>5&&e.r>1.1&&this.onKnock?.(t,e.r,r),e.v.set(n.x,n.y,n.z),!e.wet&&t.y<4.6+e.r*.4&&(e.wet=!0,e.body.setLinearDamping(2.4),e.body.setAngularDamping(2.6),e.body.setGravityScale(.45,!0),this.onSplash?.(t,e.r,Math.max(0,-n.y),n))}let e=this.bell;if(!e)return;let t=e.body.translation(),n=e.body.linvel();e.age+=xy,!e.open&&e.age>2.2&&(e.open=!0,e.body.collider(0).setCollisionGroups(Cy(Sy.BELL,Sy.WORLD|Sy.BODY|Sy.STONE)));let r=Math.hypot(n.x-e.v.x,n.y-e.v.y+by*xy,n.z-e.v.z);!e.wet&&r>2.5&&e.age>.1&&this.onClang?.(t,r),e.v.set(n.x,n.y,n.z),!e.wet&&t.y<7.1&&(e.wet=!0,e.body.setLinearDamping(2.6),e.body.setAngularDamping(1.7),e.body.setGravityScale(.6,!0),this.onSplash?.(t,e.r,Math.max(0,-n.y),n,!0))}#o(){for(let e of this.chunks){if(e.body){let t=e.body.translation(),n=e.body.rotation();e.pos.set(t.x,t.y,t.z),e.quat.set(n.x,n.y,n.z,n.w)}let t=e.i*12,n=this.rows;n[t]=e.pos.x,n[t+1]=e.pos.y,n[t+2]=e.pos.z,n[t+3]=e.body?Math.max(0,1-(this.clock-e.freed)/.7):1,n[t+4]=e.quat.x,n[t+5]=e.quat.y,n[t+6]=e.quat.z,n[t+7]=e.quat.w}this.tex.needsUpdate=!0;for(let{mesh:e,items:t}of Object.values(this.kinds))t.forEach((t,n)=>{let r=t.body.translation(),i=t.body.rotation();n2.set(i.x,i.y,i.z,i.w),t2.set(r.x,r.y,r.z),t.off&&t2.add(o2.copy(t.off).applyQuaternion(n2)),e.setMatrixAt(n,i2.compose(t2,n2,t.scale))}),e.count=t.length,e.instanceMatrix.needsUpdate=!0;if(this.bell){let e=this.bell.body.translation(),t=this.bell.body.rotation();n2.set(t.x,t.y,t.z,t.w),t2.set(e.x,e.y,e.z).add(o2.copy(this.bell.off).applyQuaternion(n2)),this.bell.m.compose(t2,n2,s2)}}};function l2(){let e=new pc(new Uint8Array(256),256,1,O,u);return e.minFilter=e.magFilter=i,e.needsUpdate=!0,e}var u2=.752,d2=Math.PI*2,f2=new H(1,0,0),p2=new H(0,1,0),m2=new H(0,0,1),h2=Object.fromEntries(Object.entries(m0).map(([e,t])=>[e,new H(...t)])),g2=e=>e-Math.floor(e),_2={front:27,hind:23},v2=e=>6.13*e**1.5*(1-e)**1.15,y2=e=>e*e*(3-2*e)*.72+.28*e*e*e*(e*(6*e-15)+10);function b2(e,t,n={}){let r=t-e.phase,i=Math.floor(r),a=r-i,o=t=>76*(e.phase+t)+e.z+u2*76/2+e.toe;if(n.x=e.x,n.y=0,n.u=a,n.down=a<u2,n.step=i,a<.752)n.z=o(i),n.pitch=.42*J(.622,u2,a)**1.4,n.swing=0;else{let t=(a-u2)/.248,r=e.front?_2.front:_2.hind;n.swing=t,n.z=o(i)+76*y2(t),n.y=r*v2(t),n.x=e.x+e.s*3.2*Math.sin(Math.PI*t);let s=e.front?.95:.62;n.pitch=.42*(1-J(0,.3,t))+s*J(0,.3,t)*(1-J(.36,.8,t))-.16*J(.55,.82,t)*(1-J(.86,1,t))}return n}var x2=e=>{let t=0;for(let n=0;n<4;n++){let r=g2(e-n*.25)*18;t-=Math.exp(-r/.75)*Math.sin(r*4.6)*1.35}return t},S2=new W,C2=new W,w2=new yn,T2=new yn,E2=new H,e4=new H,t4=new H,n4=new H,r4=1.97,i4=[0,0,0,0],a4={foreL:0,foreR:1,hindL:2,hindR:3},o4=class{constructor(){this.M=h0.map(()=>new W),this.feet=Object.fromEntries(Object.keys(_0).map(e=>[e,{}])),this.bodyZ=0}bone(e){return this.M[g0[e]]}chain(e,t,n,r,i,a=null){let o=h2[e];return w2.setFromAxisAngle(p2,r),T2.setFromAxisAngle(f2,n),w2.multiply(T2),T2.setFromAxisAngle(m2,i),w2.multiply(T2),S2.makeRotationFromQuaternion(w2),S2.setPosition(E2.copy(o).applyMatrix4(C2.copy(S2).setPosition(0,0,0)).negate().add(o)),a&&(S2.elements[12]+=a[0],S2.elements[13]+=a[1],S2.elements[14]+=a[2]),this.bone(e).multiplyMatrices(this.bone(t),S2)}segment(e,t,n,r,i,a,o){let s=(e,t,n,r)=>{let i=e4.subVectors(t,e).normalize(),a=t4.crossVectors(i,n).normalize(),o=n4.crossVectors(a,i);return r.makeBasis(a,i,o)};s(i,a,o,S2),s(t,n,r,C2);let c=this.bone(e).multiplyMatrices(S2,C2.transpose());e4.copy(t).applyMatrix4(c),c.setPosition(i.x-e4.x,i.y-e4.y,i.z-e4.z)}pose(e,t=null){let n=u0/76,r=t?t.gait:e,i=r/18%n,a=d2*i;this.phase=i,this.laps=Math.floor(r/18/n);let o=76*i;this.bodyZ=o;let s=t?1-t.calm:1,c=Math.cos(2*d2*(i-.125)),l=Math.cos(4*d2*(i-.135)),u=o-1.9*c,d=-6.2*Math.cos(a)*(.25+.75*s),f=-5+(1.9*l+x2(i))*s,p=-.04*Math.cos(a+.18)*s,m=(.021*c+.01*Math.sin(4*d2*i+.6))*s,h=-.014*Math.sin(a+.4)*s;t&&(u+=t.z,d+=t.jx,f+=t.jy-t.sink,p+=t.roll+t.jr,m+=t.pitch+t.jp);let g=this.bone(`torso`);w2.setFromAxisAngle(p2,h),T2.setFromAxisAngle(f2,m),w2.multiply(T2),T2.setFromAxisAngle(m2,p),w2.multiply(T2),g.makeRotationFromQuaternion(w2),E2.copy(h2.torso).applyMatrix4(C2.copy(g).setPosition(0,0,0)),g.setPosition(d+h2.torso.x-E2.x,f+h2.torso.y-E2.y,u+h2.torso.z-E2.z);let _=Math.sin(e*.52)*(t?t.breath:1),v=t?.neck??i4;this.chain(`chest`,`torso`,.008*_+.012*c,-.046*Math.sin(a),-.012*Math.cos(a)),this.chain(`pelvis`,`torso`,-.012*c,-.05*Math.cos(a),.028*Math.cos(a));let y=(Math.sin(e*.071)+.6*Math.sin(e*.043+2))*(t?t.wander:1),b=e=>Math.sin(2*d2*(i-.06*e)+.9)*s,x=e=>Math.sin(a-.55*e+.5)*(.2+.8*s);this.chain(`neck1`,`chest`,v[0]+.03*b(0),.03*x(0)+.02*y,.014*x(0)),this.chain(`neck2`,`neck1`,v[1]+.034*b(1),.036*x(1)+.028*y,.016*x(1)),this.chain(`neck3`,`neck2`,v[2]+.03*b(2),.034*x(2)+.03*y,.018*x(1)),this.chain(`head`,`neck3`,v[3]-.046*b(1.2)+.03*Math.sin(e*.11)*(t?t.wander:1),.026*x(3)+.03*y,.034*x(2)),this.chain(`jaw`,`head`,.035+(t?t.jaw:0)+.03*Math.sin(e*.52-.8)*(t?t.breath*.6:1)+.018*Math.max(0,l)*s,0,0);for(let e=1;e<=4;e++)this.chain(`tail`+e,e===1?`pelvis`:`tail`+(e-1),.022*b(2+e)-.01+(t?t.tail:0),.055*Math.sin(a-.75*e)*(.7+.25*e),.02*Math.sin(a-.6*e));for(let[e,n]of Object.entries(_0)){let r=this.feet[e],a=e.slice(-1);b2(n,i,r);let s=a4[e];r.knee=t&&n.front?t[a===`L`?`kneeL`:`kneeR`]:0,r.knee>0&&(r.pitch+=r.knee*(r4-r.pitch),r.z-=.62*r.knee*Math.max(0,r.z-n.toe-n.z-o)),t&&!n.front&&(r.pitch+=.34*J(20,62,t.sink)*J(-30,10,t.z+o-(r.z-n.toe-n.z)-8));let c=r.z-n.toe-n.z-o,l=n.front?`hand`+a:`foot`+a,u=n.front?`hum`+a:`thigh`+a,d=n.front?`fore`+a:`shin`+a,f=this.bone(l),p=E2.set(n.x,0,n.z+n.toe);f.makeRotationX(r.pitch);let m=e4.copy(p).applyMatrix4(f);f.setPosition(r.x-m.x,r.y-m.y,r.z-m.z);let h=new H().copy(h2[l]).applyMatrix4(f),_;if(n.front){let e=Math.max(-1,Math.min(1,c/38)),t=Math.sin(Math.PI*r.swing)*2.6;this.chain(`scap`+a,`chest`,-.085*e*(1-.6*r.knee),0,n.s*-.02*Math.sin(Math.PI*r.swing),[0,t,0]),_=new H().copy(h2[u]).applyMatrix4(this.bone(`scap`+a))}else _=new H().copy(h2[u]).applyMatrix4(this.bone(`pelvis`));let v=h2[u],y=h2[d],b=h2[l],x=v.distanceTo(y),S=y.distanceTo(b),C=new H().subVectors(h,_),w=C.length();C.divideScalar(w);let T=Math.min(w,(x+S)*.9985);this.stretch=Math.max(this.stretch??0,w/(x+S));let E=new H(n.s*(n.front?.16+.42*r.knee:.22+(t?.5*J(20,70,t.sink):0))+(t?t.leg[s]:0),0,n.front?-1:1).transformDirection(g),D=E.clone().addScaledVector(C,-E.dot(C)).normalize(),O=(x*x+T*T-S*S)/(2*x*T),ee=new H().copy(_).addScaledVector(C,x*O).addScaledVector(D,x*Math.sqrt(Math.max(0,1-O*O))),k=new H().subVectors(b,v).normalize(),A=new H(n.s*(n.front?.16:.22),0,n.front?-1:1);A.addScaledVector(k,-A.dot(k)).normalize(),this.segment(u,v,y,A,_,ee,D),this.segment(d,y,b,A,ee,h,D)}return this}},s4=[235,640],c4=class{constructor(e,t,n){this.rig=new o4,this.bones=h0.map((e,t)=>{let n=new fc;return n.name=e,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld=this.rig.M[t],n}),this.skeleton=new gc(this.bones,h0.map(()=>new W)),this.group=new gi,this.torso=new gi,this.torso.matrixAutoUpdate=!1,this.group.add(this.torso),e.scene.add(this.group);let r=(e,t)=>{let n=new dc(e,t);return n.bind(this.skeleton,new W),n.frustumCulled=!1,this.group.add(n),n},i=(e,t)=>{let n=new Es(e,t);return this.torso.add(n),n},a=_v(`body`,{amberGain:.75}),o=t.geometries;e.levels([o.body,o.bodyMid,o.bodyFar].map(e=>r(e,a.lit)),a.depth,[250,640]);let{geometries:s,meta:c}=n;this.sway={},this.shed={main:{value:l2()},brokenTower:{value:l2()}},this.hollow=[];for(let[t,n]of Object.entries(c.sway)){let r=n&&{...n,bend:{value:new V}};r&&(this.sway[t]={...r,x:0,z:0,vx:0,vz:0,w:t===`spire`?1.75:2.05,prev:null});let a=_v(`arch`,{sway:r,shed:this.shed[t]}),o=bv({sway:r}),c=[``,`Mid`,`Far`].map(e=>i(s[t+e],a.lit)),l=[``,`Mid`,`Far`].map(e=>i(s[t+`Glass`+e],o));e.levels(c,a.depth,s4),e.levels(l,null,s4),(t===`bellTower`||t===`spire`)&&this.hollow.push(...c,...l)}let l=_v(`arch`,{}),u=bv();e.levels([``,`Mid`,`Far`].map(e=>r(s[`settlement`+e],l.lit)),l.depth,s4),e.levels([``,`Mid`,`Far`].map(e=>r(s[`settlementGlass`+e],u)),null,s4);let d=_v(`arch`,{hang:!0,side:2});e.solid(r(s.growth,d.lit),null,{mirror:!1}),this.bellPivot=new gi,this.bell=new gi,this.clapper=new gi;let f=_v(`arch`,{}),p=new Es(s.bell,f.lit),m=new Es(s.clapper,f.lit);this.bell.add(p),this.clapper.add(m),this.bellPivot.position.set(...c.bell.pivot),this.bellPivot.add(this.bell,this.clapper),this.belfry=new gi,this.belfry.matrixAutoUpdate=!1,this.belfry.add(this.bellPivot),this.torso.add(this.belfry),e.solid(p,f.depth),e.solid(m,f.depth),this.pendulum={a:.34,v:0,c:.1,cv:0,prev:null,vel:new H},this.onToll=null,this.time=-1}get center(){return this.rig.bodyZ}showTowers(e){for(let t of this.hollow)t.visible=e}dropBell(e){e.add(this.bell,this.clapper),this.bell.position.set(0,0,0),this.bell.rotation.set(0,0,0),this.clapper.position.set(0,0,0),this.loose=!0}hangBell(){this.bellPivot.add(this.bell,this.clapper),this.loose=!1}snapshot(){return{sway:Object.fromEntries(Object.entries(this.sway).map(([e,t])=>[e,{x:t.x,z:t.z,vx:t.vx,vz:t.vz,prev:t.prev?.clone(),vel:t.vel?.clone()}])),pendulum:{...this.pendulum,prev:this.pendulum.prev?.clone(),vel:this.pendulum.vel.clone()}}}rewind(e){for(let[t,n]of Object.entries(e.sway))Object.assign(this.sway[t],n,{prev:n.prev?.clone()??null,vel:n.vel?.clone()});Object.assign(this.pendulum,e.pendulum,{prev:e.pendulum.prev?.clone()??null,vel:e.pendulum.vel.clone()}),this.belfry.matrix.identity()}world(e,t,n=new H){return n.set(...t).applyMatrix4(this.rig.bone(e))}update(e,t,n=null){if(this.rig.pose(e,n),this.torso.matrix.copy(this.rig.bone(`torso`)),this.torso.matrixWorldNeedsUpdate=!0,t<=0)return;let r=new W().extractRotation(this.rig.bone(`torso`)).transpose(),i=Math.max(1,Math.ceil(t/.012)),a=t/i;for(let e of Object.values(this.sway)){let o=this.world(`torso`,[e.pivot[0],e.pivot[1]+e.height*.7,e.pivot[2]]);if(o.z-=this.rig.bodyZ,e.prev){let n=o.clone().sub(e.prev).divideScalar(t),s=e.vel?n.clone().sub(e.vel).divideScalar(t).clampLength(0,6).applyMatrix4(r):new H;e.vel=n;for(let t=0;t<i;t++)e.vx+=(-e.w*e.w*e.x-.34*e.vx-s.x*2)*a,e.vz+=(-e.w*e.w*e.z-.34*e.vz-s.z*2)*a,e.x+=e.vx*a,e.z+=e.vz*a}if(e.prev=o,n&&e!==this.sway.brokenTower){let r=Math.exp(-t*1.1*Math.max(0,Math.min(1,(n.s+6)/3)));e.x*=r,e.z*=r,e.vx*=r,e.vz*=r}e.bend.value.set(Math.max(-5,Math.min(5,e.x)),Math.max(-5,Math.min(5,e.z)))}let o=this.pendulum,s=this.sway.bellTower,c=this.bellPivot.position.clone().applyMatrix4(this.rig.bone(`torso`));if(c.z-=this.rig.bodyZ,o.prev){let e=c.clone().sub(o.prev).divideScalar(t),n=o.has?e.clone().sub(o.vel).divideScalar(t).clampLength(0,6).applyMatrix4(r):new H;o.vel.copy(e),o.has=!0;for(let e=0;e<i;e++){let e=-n.z*.075+.035*Math.sign(o.v)*(.4-Math.abs(o.a));o.v+=(-1.56*Math.sin(o.a)-.035*o.v+e)*a,o.a+=o.v*a,o.a=Math.max(-.62,Math.min(.62,o.a)),o.cv+=(-1.05*Math.sin(o.c)-.03*o.cv-n.z*.12)*a,o.c+=o.cv*a;let t=o.c-o.a,r=.36;if(Math.abs(t)>r){let e=Math.abs(o.cv-o.v);o.c=o.a+Math.sign(t)*r,o.cv=o.v-(o.cv-o.v)*.25,e>.12&&this.onToll?.(e)}}}if(o.prev=c,this.loose){this.clapper.rotation.x=Math.max(-.36,Math.min(.36,o.c-o.a));return}let l=Math.min(1,(this.bellPivot.position.y-s.pivot[1])/s.height)**1.7;this.bell.position.set(s.bend.value.x*l,0,s.bend.value.y*l),this.clapper.position.copy(this.bell.position),this.bell.rotation.x=o.a,this.clapper.rotation.x=o.c}},l4=`
uniform sampler2D tDepth; uniform mat4 uDepthInv; uniform vec2 uRes;
float softness(vec3 p, float fade) {
  if (uReflect > 0.5) return step(WATER_Y, p.y);
  vec2 uv = gl_FragCoord.xy / uRes; vec4 w = uDepthInv * vec4(vec3(uv, texture2D(tDepth, uv).r) * 2.0 - 1.0, 1.0);
  return saturate((length(w.xyz / w.w - uCam) - length(p - uCam)) / fade);
}`,u4={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205};function d4(e,t){let n=new Sd,r=new ou(1,1);n.index=r.index,n.setAttribute(`position`,r.attributes.position);for(let[r,i]of Object.entries(t))n.setAttribute(r,new _c(new Float32Array(e*i),i).setUsage(vt));return n.instanceCount=e,n}var f4=class{constructor(e){let t=t0(8);for(let[n,r,i,a]of[[2600,46,.008,.022],[2600,260,.05,.13]]){let o=d4(n,{aSeed:4});for(let e=0;e<n*4;e++)o.attributes.aSeed.array[e]=t();let s=new Es(o,new gu({uniforms:{...q},...u4,vertexShader:`attribute vec4 aSeed; varying vec2 vQ; varying vec3 vP; varying float vK; uniform float uTime, uWrapZ; uniform vec3 uCam;
          void main() { float B = ${r.toFixed(1)}, t = uTime; vec3 p = aSeed.xyz * B;
            p += vec3(2.1, -0.75 - 0.6 * aSeed.w, -0.9) * t + vec3(sin(t * 0.7 + aSeed.x * 40.0), 0.6 * sin(t * 0.9 + aSeed.y * 40.0), cos(t * 0.6 + aSeed.z * 40.0)) * 1.4;
            vec3 c = uCam + vec3(0.0, 0.0, uWrapZ); p = mod(p - c, B) - B * 0.5 + uCam; vP = p; vQ = position.xy * 2.0; vK = aSeed.w;
            float s = mix(${i.toFixed(3)}, ${a.toFixed(3)}, fract(aSeed.w * 17.3)), a = t * (1.0 + 3.0 * aSeed.x) + aSeed.y * 6.0;
            vec4 v = viewMatrix * vec4(p, 1.0); vec2 q = position.xy * vec2(1.0, 0.35 + 0.65 * abs(sin(a))); float ca = cos(a * 0.6), sa = sin(a * 0.6);
            v.xy += mat2(ca, sa, -sa, ca) * q * s * 2.0; gl_Position = projectionMatrix * v; }`,fragmentShader:`precision highp float; ${nv} ${l4} varying vec2 vQ; varying vec3 vP; varying float vK;
          void main() { float d = length(vP - uCam), rag = texture2D(tNoise, vQ * 0.09 + vK * 31.0).a, a = smoothstep(0.95, 0.70, length(vQ) + (rag - 0.5) * 0.9) * smoothstep(${(r*.5).toFixed(1)}, ${(r*.32).toFixed(1)}, d) * smoothstep(4.5, 9.0, d) * softness(vP, 0.3);
            if (a < 0.01) discard; vec3 dir = normalize(vP - uCam); float ember = step(0.985, vK);
            vec3 c = vec3(0.16, 0.165, 0.17) * (fogAmbient(dir) * 5.0 + uSunCol * phaseSun(dot(dir, uSunDir)) * 1.2);
            c = mix(c, AMBER * 5.0 * (0.6 + 0.4 * sin(uTime * 9.0 + vK * 900.0)), ember); a *= 0.62; gl_FragColor = vec4(c * a, a); }`}));s.frustumCulled=!1,e.fx(s),e.scene.add(s)}}},p4=0,m4=1,h4=2,g4=3,_4=4,v4=class{constructor(e,t=24e3){this.cap=t,this.head=0,this.r=t0(55),this.g=d4(t,{aP:4,aV:4,aK:4}),this.g.attributes.aP.array.fill(-1e4),this.dirty=[t,0],this.mesh=new Es(this.g,new gu({uniforms:{...q},...u4,vertexShader:`attribute vec4 aP, aV, aK; varying vec2 vQ; varying vec3 vP; varying vec4 vK; flat varying int vKind; varying float vA; uniform float uTime;
        void main() { float t = uTime - aP.w, u = t / aK.x; vQ = position.xy * 2.0; vK = aK; vKind = int(aK.y + 0.5); vA = u; vP = aP.xyz;
          if (u < 0.0 || u >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          bool cloud = aK.y < 0.5 || abs(aK.y - 2.0) < 0.5; float drag = cloud ? 0.55 : 0.10, g = aK.y == 0.0 ? 2.3 : aK.y == 2.0 ? 1.5 : 9.8;
          float e = (1.0 - exp(-drag * t)) / drag; vec3 p = aP.xyz + aV.xyz * e - vec3(0.0, g * (t - e) / drag, 0.0);
          if (cloud) p += vec3(1.6, 0.0, -0.7) * t * u; else if (p.y < ${Y.toFixed(2)}) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          vP = p; vec4 v = viewMatrix * vec4(p, 1.0); float s = aV.w * (cloud ? 0.45 + 2.2 * sqrt(u) : 1.0);
          if (cloud) { float a = aK.z * 6.28 + t * (aK.z - 0.5) * 0.5; v.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * s; }
          else { vec3 vel = aV.xyz * exp(-drag * t) - vec3(0.0, g * t, 0.0); vec2 d = (viewMatrix * vec4(vel, 0.0)).xy; float l = length(d); d /= max(l, 1e-3);
            float str = aK.y == 1.0 ? 1.0 + min(l * 0.05, 1.8) : aK.y == 4.0 ? 1.15 + min(l * 0.045, 1.3) : 1.0; if (aK.y > 3.5) { float w = sin(aK.z * 90.0) * 0.5 + (aK.z - 0.5) * t * 0.9; d = mat2(cos(w), sin(w), -sin(w), cos(w)) * d; } s *= aK.y == 4.0 ? 1.15 + 1.6 * u : 1.0; v.xy += (d * position.y * str + vec2(d.y, -d.x) * position.x * (aK.y == 4.0 ? 0.85 : 1.0)) * s; }
          gl_Position = projectionMatrix * v; }`,fragmentShader:`precision highp float; ${nv} ${l4} varying vec2 vQ; varying vec3 vP; varying vec4 vK; flat varying int vKind; varying float vA;
        void main() { vec3 dir = normalize(vP - uCam); float r = length(vQ), a; vec3 c;
          float sun = shadowTap(vP) * gobo(vP); vec3 L = vec3(0.235, 0.275, 0.315) + uFlash * vec3(0.4, 0.5, 0.8) + uSunCol * (0.16 + 1.4 * phaseSun(dot(dir, uSunDir))) * sun;
          if (vKind == 0 || vKind == 2) { vec2 q = vQ * 0.16 + vK.z * 7.0; float n = texture2D(tNoise, q + vA * 0.06).a * 0.55 + texture2D(tNoise, q * 2.7).r * 0.55;
            a = smoothstep(1.0, 0.1, r + (0.52 - n) * 1.5) * vK.w * smoothstep(0.0, 0.22, vA) * pow(1.0 - vA, 1.4) * softness(vP, 5.0); c = L * (vKind == 0 ? vec3(0.60, 0.64, 0.66) : vec3(0.24, 0.228, 0.21)); }
          else if (vKind == 4) { // torn sheet of water: ragged along its flight, thinning as it falls
            vec2 q = vQ * vec2(0.22, 0.10) + vK.z * 9.0; float n = texture2D(tNoise, q).a * 0.6 + texture2D(tNoise, q * 3.3).g * 0.5;
            a = smoothstep(1.0, 0.05, r + (0.55 - n) * 0.95) * vK.w * 0.62 * smoothstep(0.0, 0.07, vA) * pow(1.0 - vA, 1.25) * softness(vP, 1.6); c = (L * 1.20 + vec3(0.02, 0.028, 0.036)) * mix(0.45, 1.30, n) * mix(0.62, 1.08, smoothstep(5.0, 46.0, vP.y)); }
          else { a = smoothstep(1.0, 0.3, r) * vK.w * (vKind == 1 ? 0.6 : 1.0) * softness(vP, 0.4) * smoothstep(1.0, 0.8, vA); c = vKind == 1 ? L * 0.95 : L * vec3(0.10, 0.098, 0.09); }
          if (a < 0.004) discard; c = fogApply(c, uCam, vP); gl_FragColor = vec4(c * a, a); }`})),this.mesh.frustumCulled=!1,e.fx(this.mesh),e.scene.add(this.mesh)}emit(e,t,n,r,i,a,o,s,c,l,u){let d=this.head,f=this.g.attributes;this.head=(d+1)%this.cap,f.aP.setXYZW(d,t,n,r,e),f.aV.setXYZW(d,i,a,o,s),f.aK.setXYZW(d,c,l,this.r(),u),this.dirty[0]=Math.min(this.dirty[0],d),this.dirty[1]=Math.max(this.dirty[1],d+1)}footfall(e,t,n,r,i,a=.55){let o=this.r;for(let s=0;s<420*i;s++){let s=o()*6.283,c=r*(.95+.25*o()),l=(10+30*o()**1.5)*i*a,u=(5+13*o())*i*(.4+.6*a);this.emit(e+o()*.12,t+Math.cos(s)*c,Y+.2,n+Math.sin(s)*c,Math.cos(s)*u,l,Math.sin(s)*u,.2+.5*o()**2,2.4+3*o(),m4,.7)}for(let a=0;a<150*i;a++){let a=o()*6.283,s=r*(.9+.35*o()),c=(4+9*o())*i;this.emit(e+o()*.35,t+Math.cos(a)*s,Y+.5+o()*2,n+Math.sin(a)*s,Math.cos(a)*c,(1.5+8*o())*i,Math.sin(a)*c,6+11*o(),3.6+5.4*o(),p4,.13+.15*o())}}crown(e,t,n,r,i,a=1){let o=this.r;for(let s=0;s<460*i*a;s++){let a=o()*6.283,s=r*(1+.12*o()),c=.62+.38*Math.sin(a*7+t)*Math.sin(a*3+n),l=(12+34*o())*i*c,u=(6+9*o())*i*(.6+.4*c);this.emit(e+o()*.16,t+Math.cos(a)*s,Y+.3,n+Math.sin(a)*s,Math.cos(a)*u,l,Math.sin(a)*u,2.4+5.6*o()**2,2.8+3.4*o(),_4,.7+.3*o())}}plop(e,t,n,r,i){let a=this.r,o=Math.min(1.5,i/45*Math.sqrt(r/2.4)),s=Math.ceil(10+26*o*Math.min(r,3));for(let i=0;i<s;i++){let i=a()*6.283,s=(5+22*a())*o,c=(1.5+5*a())*o;this.emit(e+a()*.08,t+Math.cos(i)*r*.8,Y+.2,n+Math.sin(i)*r*.8,Math.cos(i)*c,s,Math.sin(i)*c,(.7+1.5*a())*Math.min(1.6,.5+r*.32),1.2+2.4*a(),_4,.5+.3*a())}for(let r=0;r<s*.8;r++){let r=a()*6.283,i=(3+9*a())*o;this.emit(e+a()*.1,t,Y+.4,n,Math.cos(r)*i,(8+24*a())*o,Math.sin(r)*i,.14+.34*a(),1.6+2.6*a(),m4,.7)}if(r>1.5)for(let i=0;i<4;i++)this.emit(e+a()*.3,t+(a()-.5)*r*2,Y+1,n+(a()-.5)*r*2,(a()-.5)*5,2+5*a()*o,(a()-.5)*5,3+r*1.6,3.5+2.5*a(),p4,.16)}geyser(e,t,n,r){let i=this.r;for(let a=0;a<620*r;a++){let a=i()*6.283,o=i(),s=1.2+4.5*(1-o)+i()*2;this.emit(e+i()*.5,t+(i()-.5)*6,Y,n+(i()-.5)*6,Math.cos(a)*s,(16+38*o)*Math.sqrt(r),Math.sin(a)*s,2.4+4.2*i(),3.4+4.4*i(),_4,.6+.3*i())}for(let a=0;a<420*r;a++){let a=i()*6.283,o=2+9*i();this.emit(e+i()*.6,t,Y,n,Math.cos(a)*o,(18+40*i())*Math.sqrt(r),Math.sin(a)*o,.25+.5*i(),4+4*i(),m4,.75)}for(let a=0;a<90*r;a++){let a=i()*6.283,o=2+8*i();this.emit(e+.2+i()*1.4,t+Math.cos(a)*5,Y+4+26*i()*r,n+Math.sin(a)*5,Math.cos(a)*o,2+9*i(),Math.sin(a)*o,8+12*i(),5+5*i(),p4,.16)}}flank(e,t,n,r){let i=this.r;for(let a of[-1,1]){for(let o=0;o<1100;o++){let o=n+(r-n)*i(),s=1-Math.abs(2*(o-n)/(r-n)-1)**3,c=.6+.4*Math.sin(o*.19+a),l=(8+26*i())*c*s;this.emit(e+i()*.35,a*(t+3*i()),Y,o,a*(7+13*i())*(.5+.5*c),l,(i()-.5)*7,2.6+5*i()**2,2.8+3.4*i(),_4,.55+.3*i())}for(let o=0;o<700;o++){let o=n+(r-n)*i();this.emit(e+i()*.4,a*(t+4*i()),Y,o,a*(6+18*i()),8+27*i()**1.4,(i()-.5)*9,.22+.45*i(),3+3*i(),m4,.7)}for(let o=0;o<70;o++){let o=n+(r-n)*i();this.emit(e+.3+i()*1.4,a*(t+8*i()),Y+1+5*i(),o,a*(5+12*i()),2+8*i(),(i()-.5)*6,9+13*i(),5+6*i(),p4,.13)}let o=a>0?r:n;for(let n=0;n<520;n++){let r=(i()-.5)*2*t,s=.55+.45*Math.sin(r*.17+a*2);this.emit(e+.08+i()*.3,r,Y,o+a*3*i(),(i()-.5)*9,(7+22*i())*s,a*(8+14*i()),2.6+4.6*i()**2,2.6+3*i(),n%3?_4:m4,.65)}}}surf(e,t,n,r,i){let a=this.r;for(let o=0;o<620;o++){let s=[-75.2,83.2][o%2],c=n+(a()-.5)*420,l=Math.hypot(s-t,c-n),u=r*Math.min(1,55/l)**.8;if(u<.16)continue;let d=Math.sign(t-s);this.emit(e+l/i+a()*.5,s+d*.4,Y+.3,c,d*(1+3*a()),(4+13*a())*Math.sqrt(u),(a()-.5)*4,1+1.9*a(),1.4+1.6*a(),o%5?_4:p4,o%5?.6:.13)}}clear(){let e=this.g.attributes.aP;e.array.fill(-1e4),e.clearUpdateRanges(),e.needsUpdate=!0,this.dirty=[this.cap,0]}pour(e,t,n,r,i,a){let o=this.r;for(let s=0;s<a/12;s++){let a=o()*6.283,s=i*Math.sqrt(o());this.emit(e,t+Math.cos(a)*s,n-1,r+Math.sin(a)*s,0,-2-3*o(),2.5,.9+1.3*o(),2.2,_4,.22)}for(let s=0;s<a;s++){let a=o()*6.283,s=i*Math.sqrt(.35+.65*o());this.emit(e,t+Math.cos(a)*s,n+o()*5,r+Math.sin(a)*s,(o()-.5)*1.6,-o()*2,(o()-.5)*1.6+2,.12+.26*o(),3.2,m4,.5)}o()<.5&&this.emit(e,t+(o()-.5)*i,n-1,r+(o()-.5)*i,0,-5,1,4+5*o(),2.6,p4,.1)}shed(e,t,n){let r=this.r;for(let i=0;i<n;i++)this.emit(e+r()*.8,t.x+(r()-.5)*5,t.y,t.z+(r()-.5)*5,(r()-.5)*2,-r()*1.5,(r()-.5)*2+3,.1+.34*r(),4+2.5*r(),g4,.95),i%5==0&&this.emit(e+r()*.6,t.x+(r()-.5)*4,t.y-1,t.z+(r()-.5)*4,(r()-.5)*2,-1.5-r()*2,2.5,3+5*r(),4+3*r(),h4,.16)}shift(e){let t=this.g.attributes.aP;for(let n=0;n<this.cap;n++)t.array[n*4+2]+=e;t.needsUpdate=!0}flush(){if(this.dirty[1]<=this.dirty[0])return;let[e,t]=this.dirty;for(let n of[`aP`,`aV`,`aK`]){let r=this.g.attributes[n];r.clearUpdateRanges(),r.addUpdateRange(e*4,(t-e)*4),r.needsUpdate=!0}this.dirty=[this.cap,0]}},y4=class{constructor(e,t){this.cap=t,this.n=0,this.g=d4(t,{aP:4,aF:3}),this.pool=d4(t,{aP:4,aF:3}),this.pool.attributes.aP=this.g.attributes.aP,this.pool.attributes.aF=this.g.attributes.aF;let n=new Es(this.g,new gu({uniforms:{...q},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec4 aP; attribute vec3 aF; varying vec2 vQ; varying vec3 vP; varying vec2 vF; varying float vS;
        void main() { vQ = position.xy * 2.0; vF = aF.xy; vS = aP.w; vP = aP.xyz; vec4 v = viewMatrix * vec4(aP.xyz, 1.0); v.xy += position.xy * aP.w * 9.0; gl_Position = projectionMatrix * v; }`,fragmentShader:`precision highp float; ${nv} ${l4} varying vec2 vQ; varying vec3 vP; varying vec2 vF; varying float vS;
        void main() { float t = uTime * 1.3 + vF.x * 50.0; vec2 q = vQ * 4.5; // unit = flame height
          float fl = 0.82 + 0.18 * sin(t * 9.0) * sin(t * 5.3 + 1.0);
          float n = texture2D(tNoise, vec2(q.x * 0.10 + vF.x, q.y * 0.075 - t * 0.33)).a - 0.5, n2 = texture2D(tNoise, vec2(q.x * 0.23 + vF.x * 3.0, q.y * 0.16 - t * 0.6)).r - 0.5;
          vec2 f = vec2(q.x + (n * 0.9 + n2 * 0.5) * smoothstep(-0.4, 1.2, q.y), q.y + 0.2); float w = 0.30 * smoothstep(-0.32, 0.05, f.y) * smoothstep(1.15, 0.05, f.y);
          float core = smoothstep(w, w * 0.25, abs(f.x)) * step(0.001, w);
          vec3 c = (AMBER * 4.2 + vec3(2.6, 1.5, 0.35) * core * smoothstep(0.4, 0.0, f.y)) * core * (0.75 + 1.1 * (n + 0.5)) * 1.25;
          float r2 = dot(q, q); float halo = (0.055 / (r2 + 0.06) + 0.012 * exp(-r2 * 0.22)) * smoothstep(1.0, 0.55, length(vQ));
          c += AMBER * halo * 2.1 * fl; float d = length(vP - uCam);
          c *= vF.y * exp(-fogDepth(uCam, (vP - uCam) / d, d) * 0.75) * softness(vP, vS * 1.2);
          gl_FragColor = vec4(c * uAmberLevel, 1.0); }`})),r=new Es(this.pool,new gu({uniforms:{...q},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec4 aP; attribute vec3 aF; varying vec3 vL, vP; varying vec3 vF;
        void main() { vF = aF; vL = aP.xyz; float R = aF.z * 4.2; vP = vec3(aP.x + position.x * 2.0 * R, aP.y - aF.z, aP.z + position.y * 2.0 * R); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:`precision highp float; ${nv} uniform sampler2D tDepth; uniform mat4 uDepthInv; uniform vec2 uRes; varying vec3 vL, vP; varying vec3 vF;
        void main() { vec2 uv = gl_FragCoord.xy / uRes; vec4 w = uDepthInv * vec4(vec3(uv, texture2D(tDepth, uv).r) * 2.0 - 1.0, 1.0); vec3 s = w.xyz / w.w;
          vec3 l = vL - s; float d2 = dot(l, l), R = vF.z * 4.2, k = saturate(1.0 - d2 / (R * R)); if (k <= 0.0 || abs(s.y - vP.y) > 1.3) discard;
          float d = length(s - uCam); vec4 g = texture2D(tNoise, s.xz * 0.33);
          float e = max(l.y, 0.0) / (d2 * sqrt(d2) + 0.6) * vF.z * vF.z * k * k;
          gl_FragColor = vec4(AMBER * e * 0.30 * vF.y * (0.35 + 1.1 * g.a) * (0.86 + 0.14 * sin(uTime * 11.0 + vF.x * 90.0)) * exp(-fogDepth(uCam, (s - uCam) / d, d)), 1.0); }`,side:2}));for(let t of[r,n])t.frustumCulled=!1,e.scene.add(t);e.fx(r),e.fx(n,{mirror:!0}),n.renderOrder=5}begin(){this.n=0}add(e,t,n,r,i,a=1,o=0){this.n>=this.cap||(this.g.attributes.aP.setXYZW(this.n,e,t,n,r),this.g.attributes.aF.setXYZ(this.n,i,a,o),this.n++)}end(){this.g.instanceCount=this.pool.instanceCount=this.n,this.g.attributes.aP.needsUpdate=this.g.attributes.aF.needsUpdate=!0}},b4=660,x4=new H(0,1,0),S4=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},C4=`
  float ph = uCrowd * aInst.y + aInst.x * 60.0, k = smoothstep(0.95, 0.0, pos.y);
  pos.z += sign(pos.x) * smoothstep(0.02, 0.10, abs(pos.x)) * sin(ph) * 0.11 * k;
  pos.x += sin(ph) * 0.022 * (0.4 + pos.y); pos.y += abs(cos(ph)) * 0.035;
  // everyone carries their weight differently
  float bow = fract(aInst.x * 13.7), turn = (fract(aInst.x * 5.3) - 0.5) * 0.5;
  pos.z += bow * 0.085 * pos.y * pos.y; pos.x += turn * 0.14 * pos.y; pos.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * pos.xz;
  pos.xz *= 0.92 + 0.2 * fract(aInst.x * 9.1);
  pos.xz += vec2(sin(uTime * 1.9 + aInst.x * 30.0), cos(uTime * 1.4 + aInst.x * 50.0)) * 0.018 * k;
`,w4=class{constructor(e,t,n,r){this.flames=r,this.y=n.causewayY;let i=t0(321),a=(t,n,r,i)=>[t,n].map(t=>{let n=_v(`cloth`,{inst:!0,vertPars:`uniform float uCrowd;`,uniforms:{uCrowd:q.uCrowd},vertBody:i?C4:``,fragBody:`s.amber *= vI.z;`,amberGain:1.5}),a=t.clone();a.setAttribute(`aInst`,new _c(new Float32Array(r*4),4));let o=new Tc(a,n.lit,r);return o.frustumCulled=!1,o.count=0,e.scene.add(o),e.solid(o,n.depth),o});this.lapZ=0,this.walkers=[];let o=(e,t,n)=>{let r=0;for(let a=0;a<t;a++)r+=i()<.13?9+16*i():.9+2.3*i(),this.walkers.push({x:ly[e]+(i()-.5)*5.4,s:r,v:n*(1.02+.1*i()),seed:i(),h:.92+.16*i(),torch:i()<.9,cw:e});let a=r;for(let t of this.walkers)t.cw===e&&(t.s=t.s/a*b4)};o(0,210,1),o(1,74,1),this.kneelers=[];for(let e=0;e<92;e++){let e=i()<.72?0:1,t=e?-1:1;this.kneelers.push({x:ly[e]+t*(2.6+1*i()),z:i()*u0,ry:t*Math.PI/2+(i()-.5)*.5,seed:i(),h:.92+.16*i(),torch:i()<.7})}this.boats=[];for(let e=0;e<26;e++){let t=i()<.6?-1:1;this.boats.push({x:t*(96+7*i()),z:(e+i()*.6)*(u0/26),v:.5+.35*i(),seed:i()})}this.walk=a(t.pilgrim0,t.pilgrim1,340,!0),this.kneel=a(t.kneeler0,t.kneeler1,400,!1);let s=_v(`city`,{});this.boat=new Tc(t.boat0,s.lit,this.boats.length),this.boat.frustumCulled=!1,e.scene.add(this.boat),e.solid(this.boat,s.depth),this.lamps=[];for(let e=0;e<u0/38;e++)this.lamps.push({i:e,z:(e+.5)*38});this.m=new W,this.q=new yn,this.v=new H,this.s=new H}#e(e,t,n,r,i,a,o,s,c,l){let u=Math.hypot(n-t.x,r-t.y,i-t.z)<48?e[0]:e[1],d=u.count++;this.q.setFromAxisAngle(x4,a),u.setMatrixAt(d,this.m.compose(this.v.set(n,r,i),this.q,this.s.set(o,o,o))),u.geometry.attributes.aInst.setXYZW(d,s,c,l?1:.06,0)}update(e,t,n,r=null){let i=this.flames,a=u0;for(let e of[...this.walk,...this.kneel])e.count=0;let o=n-b4*.42;for(let n of this.walkers){let a=o+((n.s+n.v*(r?r.crowd:e)-o-this.lapZ)%b4+b4)%b4,s=S4(0,30,a-o)*S4(b4,630,a-o),c=n.x+.35*Math.sin(a*.07+n.seed*9),l=.1*Math.cos(a*.07+n.seed*9),u=r?S4(0,1.1,r.s-6.2-11*(n.seed*7.7%1)):0;if(u>.62){let e=(n.cw?-1:1)*(Math.PI/2-.5+.7*n.seed),r=n.h*s,o=Math.cos(e),l=Math.sin(e),u=.48*r,d=.4*r;this.#e(this.kneel,t,c,this.y,a,e,r,n.seed,0,n.torch),n.torch&&i.add(c+u*o+d*l,this.y+2*r,a-u*l+d*o,.34,n.seed,s,2*r);continue}let d=1-.45*u;this.#e(this.walk,t,c,this.y,a,l,n.h*(.3+.7*s)*d,n.seed,4.9*n.v,n.torch),n.torch&&i.add(c+.29*n.h+.42*n.h*Math.sin(l),this.y+2.02*n.h*d,a+.42*n.h,.34,n.seed,s,2.02*n.h*d)}let s=e=>e+a*Math.round((t.z-e)/a);for(let e of this.kneelers){let n=s(e.z);if(!(Math.abs(n-t.z)>520)&&(this.#e(this.kneel,t,e.x,this.y,n,e.ry,e.h,e.seed,0,e.torch),e.torch)){let t=Math.cos(e.ry),r=Math.sin(e.ry),a=.48*e.h,o=.4*e.h;i.add(e.x+a*t+o*r,this.y+2*e.h,n-a*r+o*t,.34,e.seed,1,2*e.h)}}this.boats.forEach((n,r)=>{let a=s(n.z+n.v*e),o=.08*Math.sin(e*.9+n.seed*20),c=.12*Math.sin(e*.05+n.seed*30),l=n.x+4*Math.sin(e*.02+n.seed*12);this.q.setFromAxisAngle(x4,c),this.boat.setMatrixAt(r,this.m.compose(this.v.set(l,Y+.05+o,a),this.q,this.s.set(1.15,1.15,1.15))),Math.abs(a-t.z)>520||(this.#e(this.walk,t,l-3*Math.sin(c),Y+.42+o,a-3*Math.cos(c),c,1,n.seed,0,!0),i.add(l-3*Math.sin(c)+.29,Y+2.45+o,a-2.58*Math.cos(c),.36,n.seed),i.add(l+4.4*Math.sin(c),Y+1.55+o,a+4.4*Math.cos(c),.26,n.seed*.7,.8))});for(let e of this.lamps){let n=s(e.z);if(Math.abs(n-t.z)>620)continue;let r=e.i%2?-1:1;e.i%5!=3&&i.add(ly[0]+r*4.4,this.y+6,n-r*9.5,.5,e.i*.37%1,1.25,6),e.i%4!=1&&i.add(ly[0]-r*4.4,this.y+6,n+r*9.5,.5,e.i*.71%1,1.25,6)}for(let e of[...this.walk,...this.kneel])e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.aInst.needsUpdate=!0;this.boat.instanceMatrix.needsUpdate=!0}},T4=`
precision highp float;
${nv}
varying vec3 vD;
void main() {
  vec3 d = normalize(vD);
  vec3 c = skyBase(d);
  if (d.y > -0.02) {
    float y = max(d.y, 0.0) + 0.09; vec2 p = d.xz / y;
    vec2 w = vec2(0.0042, 0.0026) * uTime;
    vec2 warp = (texture2D(tNoise, p * 0.045 + w * 0.3).ra - 0.5) * 0.22;
    float a = texture2D(tNoise, p * 0.062 + w * 0.6 + warp).r, b = texture2D(tNoise, p * 0.17 + w + warp * 1.7).g, e = texture2D(tNoise, p * 0.49 + w * 1.9 + warp * 2.0).a;
    float den = a * 0.62 + b * 0.30 + e * 0.13;
    float cover = smoothstep(0.38, 0.74, den);
    // relief: compare density toward the sun
    vec2 toSun = normalize(uSunDir.xz) * 0.06;
    float a2 = texture2D(tNoise, (p + toSun) * 0.062 + w * 0.6 + warp).r, b2 = texture2D(tNoise, (p + toSun) * 0.17 + w + warp * 1.7).g;
    float edge = clamp((den - (a2 * 0.62 + b2 * 0.30 + e * 0.13)) * 5.0, -1.0, 1.0);
    float mu = max(dot(d, uSunDir), 0.0), k = smoothstep(0.0, 0.16, d.y);
    vec3 dark = c * vec3(0.40, 0.43, 0.48), lightc = c * 1.7 + vec3(0.26, 0.27, 0.26) * pow(mu, 9.0);
    vec3 cl = mix(lightc, dark, cover); cl *= 1.0 + 0.55 * edge * (0.35 + mu);
    c = mix(c, cl, k * 0.92);
    float f = max(dot(d, uFlashDir), 0.0);
    c += uFlash * vec3(0.55, 0.68, 1.0) * pow(f, 9.0) * (0.25 + 1.9 * (1.0 - cover) * b) * k;
  }
  gl_FragColor = vec4(c, 1.0);
}`,E4=class{constructor(e){this.mesh=new Es(new iu(1,4),new gu({vertexShader:`varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:T4,uniforms:{...q},side:1,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.layers.enable(E1.MIRROR),e.scene.add(this.mesh),this.boltGeo=new Co,this.cap=900,this.boltGeo.setAttribute(`position`,new ao(new Float32Array(this.cap*12),3)),this.boltGeo.setAttribute(`aSide`,new ao(new Float32Array(this.cap*4),1));let t=new Uint16Array(this.cap*6);for(let e=0;e<this.cap;e++)t.set([0,1,2,2,1,3].map(t=>e*4+t),e*6);this.boltGeo.setIndex(new ao(t,1)),this.bolt=new Es(this.boltGeo,new gu({vertexShader:`attribute float aSide; varying float vS; void main() { vS = aSide; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp float; ${nv} varying float vS; uniform float uBolt; uniform sampler2D tDepth; uniform vec2 uRes;
        void main() { if (uReflect < 0.5 && texture2D(tDepth, gl_FragCoord.xy / uRes).r < 1.0) discard; float a = 1.0 - abs(vS); gl_FragColor = vec4(vec3(0.62, 0.74, 1.0) * uBolt * (a * a * 1.6 + smoothstep(0.75, 0.95, a) * 7.0), 1.0); }`,uniforms:{...q,uBolt:{value:0}},transparent:!0,blending:2,depthWrite:!1,side:2})),this.bolt.frustumCulled=!1,e.fx(this.bolt,{mirror:!0}),e.scene.add(this.bolt),this.rand=t0(2024),this.next=6,this.start=-100,this.power=0,this.pattern=[],this.onThunder=null}strike(e,t,n=null){let r=this.rand,i=n??Math.atan2(q.uSunDir.value.x,q.uSunDir.value.z)+(r()-.5)*4.4;q.uFlashDir.value.set(Math.sin(i),.16+r()*.2,Math.cos(i)).normalize(),this.start=e,this.power=.45+.75*r(),this.pattern=Array.from({length:3+Math.floor(r()*3)},(e,t)=>[t*(.07+.1*r()),.4+.6*r(),9+12*r()]),this.visible=r()<.6||n!==null,this.visible&&this.#e(t,i),this.next=e+7+r()*17,this.onThunder?.(this.power,2.5+r()*4,this.visible)}#e(e,t){let n=this.rand,r=this.boltGeo.attributes.position,i=this.boltGeo.attributes.aSide,a=2600,o=new H(e.position.x+Math.sin(t)*a,0,e.position.z+Math.cos(t)*a),s=new H(Math.cos(t),0,-Math.sin(t)),c=0,l=(e,t,n)=>{if(c>=this.cap)return;let a=t.clone().sub(e),o=s.clone().multiplyScalar(a.y).add(new H(0,-a.dot(s),0)).normalize().multiplyScalar(n);[[e,-1],[e,1],[t,-1],[t,1]].forEach(([e,t],n)=>{r.setXYZ(c*4+n,e.x+o.x*t,e.y+o.y*t,e.z+o.z*t),i.setX(c*4+n,t)}),c++},u=(e,t,r,i,a)=>{let o=e.clone(),c=Math.floor(r/26);for(let e=0;e<c;e++){let d=o.clone().addScaledVector(t,26).addScaledVector(s,(n()-.5)*34);if(d.y+=(n()-.5)*10,l(o,d,i*(1-e/c*(a?.8:.3))),n()<(a?.05:.13)&&a<3&&u(d,t.clone().multiplyScalar(.7).addScaledVector(s,(n()-.5)*1.8).normalize(),r*(.15+.25*n()),i*.5,a+1),(o=d).y<0)break}};u(o.clone().setY(1050),new H(0,-1,0).addScaledVector(s,(n()-.5)*.6).normalize(),1200,6.5,0),this.boltGeo.setDrawRange(0,c*6),r.needsUpdate=i.needsUpdate=!0}update(e,t){e>this.next&&this.strike(e,t);let n=e-this.start,r=0;for(let[e,t,i]of this.pattern)n>e&&(r+=t*Math.exp(-(n-e)*i));r+=.35*Math.exp(-n*3.2)*(n<2),q.uFlash.value=r*this.power,this.bolt.visible=this.visible&&n<.6,this.bolt.material.uniforms.uBolt.value=r*this.power*2.2}},e3=1024,t3=680,n3=t3/e3;function r3(e=400){let t=t3/2-2,n=7e3,r=[],i=[];for(let n=0;n<=e;n++)for(let i=0;i<=e;i++)r.push(-338+2*t*i/e,0,-338+2*t*n/e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*(e+1)+n;i.push(r,r+e+1,r+1,r+1,r+e+1,r+e+2)}for(let[e,a,o,s]of[[-7e3,-7e3,n,-338],[-7e3,t,n,n],[-7e3,-338,-338,t],[t,-338,n,t]]){let t=r.length/3;r.push(e,0,a,o,0,a,e,0,s,o,0,s),i.push(t,t+2,t+1,t+1,t+2,t+3)}let a=new Co;return a.setAttribute(`position`,new ao(Float32Array.from(r),3)),a.setIndex(new ao(Uint32Array.from(i),1)),a}var i3=class{constructor(e,t){let r={type:_,format:T,depthBuffer:!1,minFilter:s,magFilter:s,wrapS:n,wrapT:n};this.a=new dr(e3,e3,r),this.b=new dr(e3,e3,r),this.center=new V,this.feet=Array.from({length:4},()=>new lr(0,0,0,0)),this.drops=Array.from({length:8},()=>new lr(0,0,0,0)),this.queue=[],this.surges=[],this.acc=0,this.sim=new gu({vertexShader:iv,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uShift:{value:new V},uCenter:{value:this.center},uFeet:{value:this.feet},uDrops:{value:this.drops}},fragmentShader:`precision highp float; varying vec2 vUv; uniform sampler2D t; uniform vec2 uShift, uCenter; uniform vec4 uFeet[4], uDrops[8];
        float saturate2(float x) { return clamp(x, 0.0, 1.0); }
        float pow2(float x) { return x * x; }
        // cheap turbulent pattern in world space, used to tear waves and foam apart
        float torn(vec2 p) { p += 2.3 * vec2(sin(p.y * 0.31 + 1.7), sin(p.x * 0.27)); vec2 q = p + 1.1 * vec2(sin(p.y * 0.83), sin(p.x * 0.97 + 2.0)); return 0.5 + 0.5 * sin(q.x * 0.61 + 0.7 * sin(q.y * 1.3)) * sin(q.y * 0.53 + 0.8 * sin(q.x * 1.1)); }
        void main() {
          vec2 e = vec2(1.0 / ${e3}.0), uv = vUv + uShift;
          vec4 c = texture2D(t, uv);
          float l = texture2D(t, uv - vec2(e.x, 0.0)).r, r = texture2D(t, uv + vec2(e.x, 0.0)).r, d = texture2D(t, uv - vec2(0.0, e.y)).r, u = texture2D(t, uv + vec2(0.0, e.y)).r;
          float dl = texture2D(t, uv - e).r + texture2D(t, uv + e).r + texture2D(t, uv + vec2(e.x, -e.y)).r + texture2D(t, uv + vec2(-e.x, e.y)).r;
          float lap = (l + r + d + u) * 0.2 * 1.0 + dl * 0.05 - c.r;
          float h = c.r, v = c.g + lap * 0.62; v *= 0.9965; h = (h + v) * 0.9992;
          vec2 p = uCenter + (vUv - 0.5) * ${t3}.0; float tn = torn(p), t2 = torn(p.yx * 0.43 + 40.0);
          // foam rides the slope of passing waves and a slow eddying current
          vec2 drift = (vec2(r - l, u - d) * 2.6 + vec2(t2 - 0.5, tn - 0.5) * 0.22) * e, fu = uv + drift;
          float fc = texture2D(t, fu).b;
          float foam = mix(fc, 0.25 * (texture2D(t, fu - vec2(e.x, 0.0)).b + texture2D(t, fu + vec2(e.x, 0.0)).b + texture2D(t, fu - vec2(0.0, e.y)).b + texture2D(t, fu + vec2(0.0, e.y)).b), 0.05) * 0.9970;
          foam += smoothstep(0.06, 0.22, abs(v)) * 0.035;
          for (int i = 0; i < 4; i++) { vec4 f = uFeet[i]; float q = length(p - f.xy) / max(f.z, 0.1);
            float rq = (q - 1.12) * 3.6, ring = exp(-rq * rq); v += f.w * ring * 0.055 * (0.55 + 0.9 * tn); foam += (abs(f.w) * ring * 0.09 + (f.z > 0.5 ? ring * 0.0016 : 0.0)) * tn * t2 * 1.7;
            if (f.z > 0.5 && q < 0.92) { h *= 0.86; v *= 0.7; } }
          for (int i = 0; i < 8; i++) { vec4 f = uDrops[i]; if (f.w == 0.0) continue; vec2 r2 = p - f.xy; float an = atan(r2.y, r2.x), q = length(r2) / f.z;
            // no two sides of a splash travel equally far: lobes, tongues, gaps
            float lobe = 0.5 + 0.5 * sin(an * 3.0 + f.x * 0.1) * sin(an * 5.0 + f.y * 0.07), rag = saturate2(lobe + 0.35 * sin(an * 13.0 + f.y) * (tn - 0.3));
            if (f.z > 6.0) q /= 0.72 + 0.75 * saturate2(lobe);
            h += f.w * (1.0 - q * q) * exp(-q * q) * (f.z > 6.0 ? 0.6 + 0.8 * t2 : 1.0); foam += f.z > 6.0 ? min(abs(f.w), 1.2) * 0.42 * exp(-pow2(q - 1.0) * 1.5) * smoothstep(0.30, 0.80, tn * 0.6 + t2 * 0.4) * (0.35 + 0.9 * rag) : 0.0; }
          float m = smoothstep(0.5, 0.46, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
          if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) { h = 0.0; v = 0.0; foam = 0.0; }
          gl_FragColor = vec4(clamp(h, -12.0, 12.0) * m, clamp(v, -5.0, 5.0) * m, clamp(foam, 0.0, 1.6) * m, 1.0); }`}),this.simScene=new Ti,this.quad=new Es(new ou(2,2),this.sim),this.quad.frustumCulled=!1,this.simScene.add(this.quad),this.simCam=new xd(-1,1,1,-1,0,1),this.tSim={value:this.a.texture};let i=new ou(2,2);i.rotateX(-Math.PI/2),this.mesh=new Es(i,new gu({uniforms:{...q,tMirror:e.tMirror,uMirror:e.mirrorMatrix,tWater:{value:t},tSim:this.tSim,uCenter:{value:this.center}},vertexShader:`varying vec3 vP; uniform vec3 uCam; void main() { vec3 p = position; p.xz *= 7000.0; p.xz += uCam.xz; p.y = ${Y.toFixed(2)}; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`
        precision highp float;
        ${nv}
        ${rv}
        uniform sampler2D tMirror, tWater, tSim; uniform mat4 uMirror; uniform vec2 uCenter;
        varying vec3 vP;
        vec2 slope(vec2 uv) { return texture2D(tWater, uv).rg * 2.0 - 1.0; }
        void main() {
          vec3 v = uCam - vP; float dist = length(v); v /= dist;
          vec2 p = vP.xz + vec2(0.0, uWrapZ); float t = uTime;
          // cat's-paws: sheltered glassy patches drift between ruffled ones
          float gust = texture2D(tNoise, p / 420.0 + vec2(0.004, 0.002) * t).r;
          float calm = smoothstep(0.36, 0.64, gust);
          vec2 s = slope(p / 7.3 + vec2(0.021, 0.035) * t) * 0.34 + slope(p.yx / 17.0 + vec2(-0.016, 0.019) * t) * 0.42;
          s = (s + slope(p / 2.6 + vec2(-0.05, 0.07) * t) * 0.30 * smoothstep(70.0, 8.0, dist)) * smoothstep(520.0, 30.0, dist);
          s += slope(p / 61.0 + vec2(0.006, -0.008) * t) * 0.50 + slope(p.yx / 190.0 - vec2(0.002, 0.003) * t) * 0.45;
          s *= mix(0.045, 0.150, calm);
          // simulated wake
          vec2 suv = (vP.xz - uCenter) / ${t3}.0 + 0.5; float foam = 0.0;
          vec2 q = abs(suv - 0.5);
          if (max(q.x, q.y) < 0.495) {
            float e = 1.0 / ${e3}.0;
            float l = texture2D(tSim, suv - vec2(e, 0.0)).r, r = texture2D(tSim, suv + vec2(e, 0.0)).r, d = texture2D(tSim, suv - vec2(0.0, e)).r, u = texture2D(tSim, suv + vec2(0.0, e)).r;
            s += vec2(l - r, d - u) / ${(2*n3).toFixed(4)} * 1.6;
            s /= 1.0 + 0.5 * length(s); // steep faces roll over instead of turning into facets
            foam = texture2D(tSim, suv).b;
          }
          float far = saturate(dist / 1400.0);
          vec3 n = normalize(vec3(s.x, 1.0, s.y));
          // mirror lookup: displaced by slope and stretched vertically the way rough water smears a light
          vec4 m = uMirror * vec4(vP.x, WATER_Y, vP.z, 1.0); vec2 uv = m.xy / m.w;
          float ndv = max(v.y, 0.0), amp = 0.42 / (1.0 + dist * 0.0032);
          vec2 off = vec2(dot(n.xz, normalize(vec2(-v.z, v.x) + 1e-5)), dot(n.xz, normalize(v.xz + 1e-5))) * vec2(0.55, 1.25) * amp;
          vec2 base = clamp(uv + off, 0.002, 0.998);
          float lod = 0.2 + 2.0 * calm * saturate(dist / 260.0), str = (0.010 + 0.030 * calm) * saturate(dist / 120.0);
          vec3 refl = vec3(0.0); float w = 0.0;
          for (int i = -2; i <= 2; i++) { float k = exp(-float(i * i) * 0.35); refl += textureLod(tMirror, clamp(base + vec2(0.0, float(i) * str), 0.002, 0.998), lod).rgb * k; w += k; }
          refl /= w;
          float cosi = saturate(dot(n, v)), fr = 0.02 + 0.98 * pow(1.0 - cosi, 5.0);
          fr = mix(fr, fr * 0.72 + 0.03, calm * far);
          float sh = shadowTap(vP) * min(gobo(vP), 1.4);
          // peat-dark body with a little suspended silt catching the light
          vec3 body = vec3(0.0060, 0.0100, 0.0105) + vec3(0.012, 0.018, 0.018) * uSunCol * sh * uSunDir.y + uFlash * vec3(0.004, 0.006, 0.009);
          vec3 c = mix(body, refl, fr);
          // sun glitter
          vec3 h = normalize(uSunDir + v); float a = mix(0.05, 0.16, calm) + far * 0.08, a2 = a * a * a * a; a2 = max(a2, 2e-5);
          vec3 ng = normalize(vec3(s.x * 1.7, 1.0, s.y * 1.7)); float ndh = saturate(dot(ng, h)), dd = ndh * ndh * (a2 - 1.0) + 1.0;
          float spec = a2 / (dd * dd) * 0.25 * (0.02 + 0.98 * pow(1.0 - saturate(dot(v, h)), 5.0));
          c += uSunCol * min(spec, 14.0) * sh * uSunDir.y;
          // foam torn into lace
          vec4 fn = texture2D(tNoise, p / 19.0 + s * 0.4), f2 = texture2D(tNoise, p / 5.3 - s * 0.2);
          vec4 f3 = texture2D(tNoise, p / 1.9 + s); float cell = fn.b * 0.55 + f2.b * 0.45 + f3.b * 0.35; // nested bubble cells
          float th = 1.06 - 0.66 * saturate(foam);
          float lace = smoothstep(th, th + 0.22, cell) * smoothstep(0.02, 0.35, foam) * (0.30 + 0.9 * f3.a);
          c = mix(c, vec3(0.36, 0.385, 0.385) * (skyIrradiance(vec3(0.0, 1.0, 0.0)) + uSunCol * sh * uSunDir.y * 0.8), saturate(lace) * 0.8);
          // drowned leaves, ash scum
          float scum = smoothstep(0.63, 0.80, texture2D(tNoise, p / 83.0).g * 0.6 + f2.a * 0.45) * (1.0 - calm) * smoothstep(260.0, 60.0, dist);
          c = mix(c, vec3(0.030, 0.032, 0.026) * (0.8 + uSunCol * sh * 0.25), scum * 0.55);
          gl_FragColor = vec4(c, 1.0);
        }`})),this.mesh.frustumCulled=!1,this.mesh.layers.set(E1.WATER),e.scene.add(this.mesh);let a=this.mesh.material;this.swell=new Es(r3(),new gu({uniforms:a.uniforms,fragmentShader:a.fragmentShader,vertexShader:`varying vec3 vP; uniform sampler2D tSim; uniform vec2 uCenter;
        void main() { vec2 q = position.xz; vP = vec3(q.x + uCenter.x, ${Y.toFixed(2)}, q.y + uCenter.y); float e = max(abs(q.x), abs(q.y));
          if (e < ${(t3/2-4).toFixed(1)}) { vec2 t = q / ${t3}.0 + 0.5, o = vec2(2.2, 0.0) / ${t3}.0; vP.y += 0.2 * (texture2D(tSim, t).r + texture2D(tSim, t + o).r + texture2D(tSim, t - o).r + texture2D(tSim, t + o.yx).r + texture2D(tSim, t - o.yx).r) * smoothstep(${(t3/2-5).toFixed(1)}, ${(t3/2-40).toFixed(1)}, e); }
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`})),this.swell.frustumCulled=!1,this.swell.visible=!1,this.swell.layers.set(E1.WATER),e.scene.add(this.swell),this.r=e.r}splash(e,t,n,r){this.queue.push([e,t,n,r])}surge(e,t,n,r,i=.5){this.surges.push({x:e,z:t,radius:n,amp:r,dur:i,t:0})}heave(e){this.mesh.visible=!e,this.swell.visible=e}still(){for(let e of[this.a,this.b])this.r.setRenderTarget(e),this.r.clear();this.queue.length=this.surges.length=0,this.acc=0}shift(e){this.center.y+=e;for(let t of this.queue)t[1]+=e;for(let t of this.surges)t.z+=e}update(e,t,n,r){this.acc=Math.min(this.acc+e,.1);let i=1/60;for(;this.acc>=i;){this.acc-=i;let e=Math.round(t/n3)*n3,a=Math.round(n/n3)*n3;if(this.sim.uniforms.uShift.value.set((e-this.center.x)/t3,(a-this.center.y)/t3),this.center.set(e,a),r.forEach((e,t)=>this.feet[t].set(e.x,e.z,e.r,e.push)),this.surges.length){for(let e of this.surges)e.t+=i,this.queue.unshift([e.x,e.z,e.radius*(.8+.35*Math.min(1,e.t/e.dur)),e.amp*i/e.dur]);this.surges=this.surges.filter(e=>e.t<e.dur)}for(let e of this.drops){let t=this.queue.shift();t?e.set(...t):e.set(0,0,0,0)}this.sim.uniforms.t.value=this.a.texture,this.r.setRenderTarget(this.b),this.r.render(this.simScene,this.simCam),[this.a,this.b]=[this.b,this.a]}this.tSim.value=this.a.texture}},a3={buckle:3.4,kneeL:4.9,kneeR:7.2,tower:8.1,hind:18.7,belly:22.4,bow:23.7,rest:30.9,dark:32,end:35.4},o3=.3,s3=(e,t,n,r=2.1)=>l0((e-t)/(n-t))**r,c3=(e,t,n,r=4.6,i=.75)=>e<=t?0:-n*Math.exp(-(e-t)/i)*Math.sin((e-t)*r);function l3(e){let t=4.5,n=Math.ceil((e+2.9)/t)*t+.02,r=n-e,i=8+1.5*(r-2.9)/t,a=r/i,o=6*a-4-2*o3,s=3.9-6*a;return{stop:i,land:n,gait:t=>{let n=l0(t/i);return e+i*(n+o*n*n/2+s*n*n*n/3)}}}function u3(e,t,n={}){let r=t-e.stop,i=a3,a=J,o=7*a(.3,i.buckle,r)+19*s3(r,i.buckle,i.kneeL)+22*s3(r,i.kneeL+.45,i.kneeR,1.9)+4*a(8,i.hind,r)+22*s3(r,i.hind+1.3,i.belly,2.4),s=5*a(.3,i.buckle,r)+4*a(5,8,r)+4*a(9,i.hind,r)+60*s3(r,i.hind,i.belly-.25,2.5);n.gait=e.gait(t),n.s=r;let c=76/18*o3*.8;n.z=r<=0?0:c*(1-Math.exp(-r/.8))+3*a(0,4,r)+9*s3(r,i.buckle,i.kneeR)+3*a(7,i.hind,r)+5*s3(r,i.hind,i.belly),n.calm=a(-3,4.5,r);let l=c3(r,0,1.6)+c3(r,i.kneeL,2.6,5.2,.7)+c3(r,i.kneeR,3,3.9,.95)+c3(r,i.belly,3.8,3.1,1.2);n.sink=s+(o-s)*(66/143)-l,n.pitch=Math.asin(l0((o-s)/143,-.4,.4))+.006*c3(r,i.kneeR,1,3.9,.95),n.roll=-.075*s3(r,i.buckle,i.kneeL)*(1-.72*a(i.kneeR-.9,i.kneeR+.6,r))-.055*s3(r,i.hind,i.hind+2.2)*(1-.8*a(i.belly-.9,i.belly+1.2,r)),n.kneeL=s3(r,i.buckle+.1,i.kneeL,1.6),n.kneeR=s3(r,i.kneeL+.2,i.kneeR,1.6);let u=a(-6,2,r)*(1-a(i.buckle-.4,i.kneeL+.6,r)),d=a(i.buckle-.2,i.kneeR-.1,r),f=a(7.6,10.2,r)*(1-a(12.2,16.6,r)),p=a(i.hind+.6,i.belly,r),m=a(i.bow,i.rest,r)**1.12,h=.095*c3(r,i.belly,1,2,1.5)+.03*c3(r,i.kneeR,1,3,1.1),g=d*(.66+.4*f)*(1-.52*p)*(1-m);n.neck=[.03*u-.25*g+h-.03*m,.04*u-.27*g+h-.012*m,.045*u-.25*g+h*.8,.06*u-.21*g+.012*m];let _=a(i.rest+1.5,i.rest+3.4,r);n.neck[2]+=.022*_,n.neck[3]+=.04*_,n.jaw=.34*a(7.9,9.4,r)*(1-a(12.2,14.5,r))-.05*m,n.breath=(1+2.6*a(-4,3,r))*(1-a(25,i.rest,r)),n.wander=1-a(-4,3,r),n.tail=a(3,7,r)*.06+.3*s3(r,i.hind,i.belly+1,1.4);let v=.55*a(-4.5,-.5,r)*(1-a(6.7,8,r))+.75*a(0,2.6,r)*(1-a(i.kneeR,i.kneeR+1.2,r))+.55*a(8,10,r)*(1-a(i.hind+1,i.belly,r))+.8*a(i.hind-2.6,i.hind,r)*(1-a(i.hind+1,i.belly,r)),y=(e,n)=>i0(t*n,e*7.7,3.1);return n.shiver=v,n.jx=v*.42*y(1,3.1),n.jy=v*.3*y(2,3.7),n.jr=v*.0032*y(3,2.9),n.jp=v*.0026*y(4,3.3),n.leg=[v*.15*y(5,3.4),v*.15*y(6,3.8),v*.17*y(7,3.2),v*.17*y(8,3.6)],n}var d3=()=>new Promise(e=>setTimeout(e,4));async function f3(e){let t={};for(let n of e){let{meta:e,meshes:r,read:i}=await w1(n),a=0;for(let[n,{pcm:o}]of Object.entries(r)){let{sr:r,loop:s}=e.sounds[n],c=i(o),l=o.length/o.size,u=new AudioBuffer({numberOfChannels:o.size,length:l,sampleRate:r}),d=Array.from({length:o.size},(e,t)=>u.getChannelData(t));for(let e=0;e<l;){let t=performance.now(),n=Math.min(l,e+6e4);for(let t=0;t<d.length;t++){let r=d[t],i=d.length;for(let a=e;a<n;a++)r[a]=c[a*i+t]/32768}e=n,(a+=performance.now()-t)>3&&(a=0,await d3())}u.loop=s,(t[n.replace(/\d+$/,``)]??=[]).push(u)}}return t}var p3=48e3,m3=.03,h3=[14,46],g3=e=>10**(e/20),_3=(e,t)=>e+(t-e)*Math.random(),v3=Float32Array.from({length:33},(e,t)=>Math.sin(t/32*Math.PI/2)),y3=v3.slice().reverse(),b3=new H,x3=new H,S3={level:1,ref:30,roll:1,street:.3,nave:0,open:2e4,cover:1,flat:!1,plain:!1,front:!1,dull:null},C3=class{constructor(e,t){let n=e.ctx;this.e=e,Object.assign(this,S3,t),this.at?.isVector3&&(this.at=this.at.clone()),this.p=new H,this.last=[NaN,NaN,NaN,NaN,NaN,NaN,NaN],this.age=0,this.hid=this.want=0,this.look=_3(.05,.15),this.in=n.createBiquadFilter(),this.in.type=`lowpass`,this.in.Q.value=0,this.in.frequency.automationRate=`k-rate`,this.gain=n.createGain(),this.in.connect(this.gain),this.nodes=[this.in,this.gain];let r=this.front?e.front:e.world;if(this.flat)this.gain.connect(r);else{let e=this.pan=n.createPanner();e.panningModel=this.plain?`equalpower`:`HRTF`,e.rolloffFactor=0,this.gain.connect(e).connect(r),this.nodes.push(e)}this.sends=[`street`,`nave`].map(t=>{if(!(this[t]>0))return null;let r=n.createGain();return this.in.connect(r).connect(e.rooms[t]),this.nodes.push(r),r}),this.place(0,!0)}#e(e,t,n,r,i){Math.abs(n-this.last[e])<=r||(this.last[e]=n,i?t.value=n:t.setTargetAtTime(n,this.e.ctx.currentTime,m3))}#t(e,t,n,r){let i=this.last;if(Math.abs(e-i[2])+Math.abs(t-i[3])+Math.abs(n-i[4])<=r)return;i[2]=e,i[3]=t,i[4]=n;let a=this.pan;a.positionX.value=e,a.positionY.value=t,a.positionZ.value=n}place(e,t=!1){let{e:n,p:r}=this;this.at.isVector3?r.copy(this.at):this.at(r),this.age+=e;let i=r.x-n.ear.x,a=r.y-n.ear.y,o=r.z-n.ear.z,s=Math.max(.5,Math.hypot(i,a,o));this.cover>0&&(t?this.hid=this.want=n.shade(r):((this.look-=e)<0&&(this.look=_3(.1,.16),this.want=n.shade(r)),this.hid+=(this.want-this.hid)*(1-Math.exp(-e*6))));let c=l0(this.hid*this.cover+(this.dull?this.dull(this.age):0)),l=this.ref/(this.ref+this.roll*Math.max(0,s-this.ref)),u=this.level*l*g3(-10*c),d=this.level*l**.55*g3(-4*c);this.#e(0,this.in.frequency,Math.min(this.open,22e3/(1+s/170))**(1-c)*400**c,25,t),this.#e(1,this.gain.gain,u,u*.01,t),this.pan&&this.#t(i,a,o,t?-1:s*.008),this.sends[0]&&this.#e(5,this.sends[0].gain,d*this.street,d*.01,t),this.sends[1]&&this.#e(6,this.sends[1].gain,d*this.nave,d*.01,t),this.loud=u+d*(this.street+this.nave)}drop(){for(let e of this.nodes)e.disconnect()}},w3=class extends C3{constructor(e,t,n){super(e,n);let r=e.ctx,i=this.src=r.createBufferSource(),a=this.env=r.createGain(),o=r.currentTime,s=n.rate??1;i.buffer=t,i.playbackRate.value=s,e.clock.connect(i.detune),i.connect(a).connect(this.in),this.nodes.push(a),n.fade&&(a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(1,o+n.fade)),this.span=(t.duration-(n.offset??0))/s,i.onended=()=>e.free(this),i.start(o,n.offset??0)}get weight(){return this.loud*Math.exp(-3*this.age/this.span)*(this.keep?100:1)}stop(e=.06){if(this.ending)return;this.ending=!0;let t=this.e.ctx.currentTime,n=this.env.gain;n.cancelAndHoldAtTime?n.cancelAndHoldAtTime(t):n.cancelScheduledValues(t),n.setTargetAtTime(0,t,e/4),this.src.stop(t+e*1.5)}},T3=class extends C3{constructor(e,t,n){super(e,{level:0,len:[9,17],cross:2.8,spread:.05,...n}),this.takes=e.bank[t],this.next=0,this.quiet=9,this.i=Math.floor(_3(0,this.takes.length))}tick(e){this.place(e),this.quiet=this.level>4e-4?0:this.quiet+e;let t=this.e.ctx,n=t.currentTime;if(this.quiet>1||n<this.next)return;this.takes.length>1&&(this.i=(this.i+1+Math.floor(_3(0,this.takes.length-1)))%this.takes.length);let r=this.takes[this.i],i=this.cross,a=r.loop?_3(...this.len):Math.min(r.duration*.93,_3(...this.len)),o=t.createBufferSource(),s=t.createGain();o.buffer=r,o.loop=r.loop,o.playbackRate.value=_3(1-this.spread,1+this.spread)*(this.rate??1),this.e.clock.connect(o.detune);let c=this.next<n-i;s.gain.setValueCurveAtTime(v3,n,c?.35:i),s.gain.setValueCurveAtTime(y3,n+a-i,i),o.connect(s).connect(this.in),o.start(n,r.loop?_3(0,r.duration):_3(0,r.duration-a)),o.stop(n+a+.02),o.onended=()=>s.disconnect(),this.next=n+a-i}},E3=class{constructor(e,t,n){this.ctx=e,this.bank=t,this.shade=n,this.ear=new H,this.head=new yn(0,0,0,0),this.voices=new Set,this.room=h3[1],this.beds=[],this.recent={};let r=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r};this.mute=r(1,e.destination),this.lid=r(0,this.mute);let i=e.createWaveShaper(),a=4097,o=new Float32Array(a),s=.72;for(let e=0;e<a;e++){let t=(e/4096*2-1)*2,n=Math.abs(t);o[e]=Math.sign(t)*(n<s?n:s+.21999999999999997*Math.tanh((n-s)/.21999999999999997))}i.curve=o,i.oversample=`2x`,i.connect(this.lid);let c=r(.5*g3(-4.6),i),l=this.glue=e.createDynamicsCompressor();l.threshold.value=-12,l.knee.value=12,l.ratio.value=2,l.attack.value=.015,l.release.value=.45,l.connect(c);let u=e.createBiquadFilter();u.type=`highshelf`,u.frequency.value=3800,u.gain.value=3,u.connect(l),this.mix=r(1,u),this.front=r(1,this.mix),this.world=r(1,this.mix),this.score=r(1,this.mix);let d=e.createBiquadFilter();d.type=`highpass`,d.frequency.value=95,d.Q.value=-3,d.connect(r(.72,this.mix)),this.rooms=Object.fromEntries([`street`,`nave`].map(n=>{let r=e.createConvolver();return r.normalize=!1,r.buffer=t6(t[n][0]),r.connect(d),[n,r]})),this.clock=e.createConstantSource(),this.clock.offset.value=0,this.clock.start()}play(e,t){let n=this.bank[e],r=this.ctx.currentTime,i=this.recent[e]??={t:-9,v:-1};if(t.gap&&r-i.t<t.gap)return null;(t={...S3,...t}).at.isVector3?b3.copy(t.at):t.at(b3);let a=t.ref/(t.ref+t.roll*Math.max(0,b3.distanceTo(this.ear)-t.ref)),o=t.level*(a+a**.55*(t.street+t.nave));if(o<.0012)return null;if(this.voices.size>=this.room){let e=null;for(let t of this.voices)!t.ending&&(!e||t.weight<e.weight)&&(e=t);if(!t.keep&&e&&e.weight>o)return null;e?.stop(.04)}i.t=r,i.v=t.v??(n.length>1?(i.v+1+Math.floor(_3(0,n.length-1)))%n.length:0);let s=new w3(this,n[i.v],t);return this.voices.add(s),s}bed(e,t){let n=new T3(this,e,t);return this.beds.push(n),n}free(e){this.voices.delete(e)&&e.drop()}hush(e,t){this.world.gain.setTargetAtTime(e,this.ctx.currentTime,t/3)}clear(e){this.hush(1,e);for(let t of this.voices)t.stop(e)}shift(e){for(let t of[...this.voices,...this.beds])t.at.isVector3&&(t.at.z+=e)}watch(){let e=this.ctx.currentTime,t=performance.now()/1e3,n=this.since??={t:e,p:t};if(!(t-n.p<1)){if(t-n.p<1.5&&(e-n.t)/(t-n.p)<.96){this.room=Math.max(h3[0],Math.round(this.room*.7));let e=[...this.voices].filter(e=>!e.ending).sort((e,t)=>e.weight-t.weight);for(let t of e.slice(0,e.length-this.room))t.stop(.1)}n.t=e,n.p=t}}update(e,t,n){if(this.ear.copy(t),Math.abs(n.dot(this.head))<.999998){let e=this.ctx.listener,t=b3.set(0,0,-1).applyQuaternion(this.head.copy(n)),r=x3.set(0,1,0).applyQuaternion(n);e.forwardX?(e.forwardX.value=t.x,e.forwardY.value=t.y,e.forwardZ.value=t.z,e.upX.value=r.x,e.upY.value=r.y,e.upZ.value=r.z):e.setOrientation(t.x,t.y,t.z,r.x,r.y,r.z)}for(let t of this.voices)t.place(e);for(let t of this.beds)t.tick(e)}},e6=1-Math.exp(-2*Math.PI*500/p3);function t6(e){let t=new AudioBuffer({numberOfChannels:e.numberOfChannels,length:e.length,sampleRate:e.sampleRate});for(let n=0;n<e.numberOfChannels;n++){let r=e.getChannelData(n),i=t.getChannelData(n),a=0,o=0;for(let e of r)o+=(e-o)*e6,a+=o*o;let s=Math.sqrt(e6/(2-e6)/a);for(let e=0;e<r.length;e++)i[e]=r[e]*s}return t}var n6=[`procession`,`drowned`],r6=[16,30],i6=13.2,a6={procession:1.05,drowned:1.15,dread:1.05,fall:.94},o6=.07,s6=class{constructor(e){this.e=e,this.now=null,this.wait=2.5,this.turn=0,this.lost=0}#e(e,t,n,r){this.#t(r);let{ctx:i,bank:a,clock:o,score:s}=this.e,c=a[e][0];if(t>=c.duration-.2)return;let l=i.createBufferSource(),u=i.createGain(),d=i.currentTime;l.buffer=c,o.connect(l.detune),l.connect(u).connect(s),u.gain.setValueAtTime(0,d),u.gain.linearRampToValueAtTime(a6[e],d+n),l.start(d,t);let f=this.now={name:e,s:l,g:u,at:t,t:d};l.onended=()=>{u.disconnect(),this.now===f&&(this.now=null,this.wait=r6[0]+Math.random()*(r6[1]-r6[0]))}}#t(e){let t=this.now;if(!t)return;this.now=null;let n=this.e.ctx.currentTime,r=t.g.gain;r.cancelAndHoldAtTime?r.cancelAndHoldAtTime(n):r.cancelScheduledValues(n),r.setTargetAtTime(0,n,e/4),t.s.stop(n+e*1.6)}reset(){this.#t(.5),this.wait=6,this.lost=0}update(e,t,n){let r=this.now,i=this.e.ctx.currentTime;r&&(r.at+=(i-r.t)*t,r.t=i),n===null?!r&&(this.wait-=e)<=0&&this.#e(n6[this.turn++%n6.length],0,.02,1):n<-.02?r?.name!==`dread`&&n>-13.2&&this.#e(`dread`,i6+n,1.6,4):r?.name===`fall`?(this.lost=Math.abs(r.at-n)>o6?this.lost+1:0,this.lost>6&&(this.lost=0,this.#e(`fall`,n,.05,.08))):n<this.e.bank.fall[0].duration-1&&this.#e(`fall`,Math.max(0,n),n<.3?.004:.5,1.2)}},c6=(e=0,t=0,n=0)=>new H(e,t,n),X=(e,t)=>e+(t-e)*Math.random(),l6=e=>Math.random()<e,u6=[d0[0]+13.6,d0[1]+62,d0[2]+41],d6=[0,205,0],f6=[0,104,176],p6=[[`foreL`,`hum`],[`foreR`,`hum`],[`hindL`,`thigh`],[`hindR`,`thigh`]].map(([e,t])=>{let n=e.slice(-1),r=(t===`hum`?`fore`:`shin`)+n;return{foot:e,upper:t+n,low:r,joint:m0[r],bend:null}}),m6=class{constructor(e){this.w=e,this.on=!0,this.flow=1,this.later=[],this.tmp=c6(),this.a=c6(),this.b=c6(),this.inv=new W;let t=()=>this.#e();for(let e of[`pointerdown`,`pointerup`,`touchend`])addEventListener(e,t);addEventListener(`keydown`,e=>{e.metaKey||e.ctrlKey||e.altKey||(e.code===`KeyM`&&!e.repeat&&this.engine&&(this.on=!this.on,this.engine.mute.gain.setTargetAtTime(+!!this.on,this.ctx.currentTime,.12)),t())}),document.addEventListener(`visibilitychange`,()=>{this.live&&(document.hidden?this.ctx.suspend():this.flow>0&&this.ctx.resume())})}async load(e){this.bank=await f3([`${e}baked/sounds`,`${e}baked/music`]),this.ctx&&this.attach(this.ctx)}#e(){this.ctx||(this.ctx=new AudioContext({sampleRate:p3,latencyHint:.015}),this.live=!0,this.bank&&this.attach(this.ctx)),this.live&&this.ctx.state===`suspended`&&this.flow>0&&!document.hidden&&this.ctx.resume()}attach(e){this.ctx=e;let t=this.engine=new E3(e,this.bank,e=>this.#u(e));this.music=new s6(t),t.lid.gain.setTargetAtTime(1,e.currentTime,this.w.fall.active?.12:.8),this.#t(0);let n=this.w.colossus,r=(e,t)=>r=>n.world(e,t,r),i=c6();this.wind=[.6,2.2,3.7,5.3].map((e,n)=>t.bed(`wind`,{at:r=>r.copy(t.ear).add(i.set(Math.sin(e)*45,9+n%2*7,Math.cos(e)*45)),ref:60,street:.1,cover:0,len:[14,24],cross:4,spread:.1})),this.howl=[-1,1,0].map(e=>{let n=t.bed(`howl`,{at:e?c6(e*160,45,t.ear.z):r(`torso`,d6),ref:85,street:.5,nave:e?0:.5,len:[12,20],cross:4,cover:.6,spread:.12});return n.side=e,n}),this.lap=[0,1,2].map(e=>t.bed(`lap`,{at:e<2?n=>n.set(ly[e]+(e?-5:5),Y,t.ear.z+7*(e?1:-1)):e=>e.set(t.ear.x+3,Y-1,t.ear.z-6),ref:e<2?12:8,street:.16,cover:0,len:[9,16]})),this.ember=t.bed(`ember`,{at:e=>e.set(t.ear.x>0?84:-77,8.6,t.ear.z+3),ref:5,street:.05,cover:0,plain:!0}),this.joints=p6.map(e=>t.bed(`grind`,{at:r(e.low,e.joint),plain:!0,ref:48,street:.4,cover:.6,len:[7,12],cross:1.2,spread:.12})),this.pour=p6.map(e=>{let r=n.rig.feet[e.foot];return t.bed(`pour`,{at:t=>t.set(r.x,Math.max(Y,r.y*.5),r.z-_0[e.foot].toe),plain:!0,ref:34,street:.25,cover:.5,len:[6,9],cross:.8,spread:.12})}),this.stress=t.bed(`stress`,{at:r(`torso`,[0,178,6]),plain:!0,ref:90,street:.4,nave:.25,cover:.5,len:[8,14],cross:2,spread:.08}),this.chain=[0,1,2,3].map(()=>{let e=c6();return t.bed(`rattle`,{at:t=>t.copy(e),where:e,ref:26,street:.35,cover:.6,len:[6,10],cross:.9,spread:.14})}),this.next={crow:2,far:9,drip:1,moan:14,howl:0},this.steps={},this.state=new Map,this.rush=null,this.cries=[],this.energy=this.w.chains.ropes.map(()=>0)}update(e,t){this.flow=t;let n=this.engine;if(!n)return;if(this.live){if(t===0){this.ctx.state===`running`&&this.ctx.suspend(),n.since=null;return}if(this.ctx.state===`suspended`&&!document.hidden&&this.ctx.resume(),this.ctx.state!==`running`){n.since=null;return}}if(t!==this.ran){let e=this.ctx.currentTime;n.clock.offset.setTargetAtTime(1200*Math.log2(Math.max(t,1/32)),e,.008),n.lid.gain.setTargetAtTime(J(.03,.7,t),e,this.ran===void 0?.8:.02),this.ran=t}this.live&&n.watch();let r=e*t,i=this.w.fall,a=i.active?i.s:null;this.inv.copy(this.w.colossus.rig.bone(`torso`)).invert();for(let e of this.later)e.t-=r;for(let e of this.later.filter(e=>e.t<=0))e.fn();this.later=this.later.filter(e=>e.t>0);let o=a===null?1:1-.5*J(-6,.5,a),s=a===null?1:1-J(a3.belly+4,a3.dark,a),c=a===null?0:J(a3.end+3,a3.end+15,a);this.alive=o*s,this.#i(r,this.alive,c),this.#a(r,a),this.#s(r,s),this.#c(r,a),this.music.update(r,Math.max(t,1/32),a),this.#t(e)}#t(e){let t=this.w.stage.camera;this.engine.update(e,t.position,t.quaternion)}#n(e,t){this.engine&&this.later.push({t:e,fn:t})}#r(e,t,n,r){return this.engine?this.engine.play(e,{at:t,level:n,...r}):null}#i(e,t,n){let r=this.engine,i=this.w.time,a=r.ear,o=J(40,260,a.y-Y),s=this.next,c=this.w;if(this.wind.forEach((e,r)=>{let a=.62+.75*i0(i*.07,r*9.1,2.2);e.level=(.07+.058*o)*Math.max(.15,a)*(t+.75*n),e.open=1500+3800*o+2500*Math.max(0,a-.6)+2600*n}),this.howl.forEach((e,r)=>{let s=Math.max(0,i0(i*.045,r*5.3+40,7.7)+.12);if(e.level=.17*s**1.3*(.6+.6*o)*(t+.5*n),e.side&&s===0&&i>(e.moved??0)){e.moved=i+4;let t=c.city.nearest(a,e.side,[`towerA`,`towerB`,`facade`,`nave`]);t&&e.at.copy(t)}}),this.lap.forEach((e,r)=>{e.level=(r<2?.17:.09)*t+.1*n*(r===2)}),this.ember.level=.16*t,(s.far-=e)<0){s.far=X(15,36);let e=X(0,6.28),n=X(220,520);t>.4&&this.#r(`far`,c6(a.x+Math.sin(e)*n,X(10,60),a.z+Math.cos(e)*n),.24,{ref:120,street:.6})}if((s.drip-=e)<0){s.drip=X(.25,2.2)*(1+3*n);let e=X(0,6.28),r=X(5,32);this.#r(`drip`,c6(a.x+Math.sin(e)*r,Y,a.z+Math.cos(e)*r),X(.1,.34)*(t+.8*n),{ref:9,street:.7,cover:0,rate:X(.75,1.3)})}}#a(e,t){if(e<=0)return;let n=this.w.colossus,r=this.next,i=t===null?1:1-J(a3.belly+2,a3.rest,t);p6.forEach((r,a)=>{let o=n.rig.bone(r.upper).elements,s=n.rig.bone(r.low).elements,c=Math.acos(l0(o[4]*s[4]+o[5]*s[5]+o[6]*s[6],-1,1)),l=r.bend===null?0:Math.abs(c-r.bend)/e;r.bend=c,this.joints[a].level+=((.34*J(.02,.3,l)+(t===null?0:.35*J(a3.buckle-.4,a3.kneeR,t)*J(.02,.2,l)))*i-this.joints[a].level)*(1-Math.exp(-e*6));let u=n.rig.feet[r.foot],d=this.steps[r.foot];d&&!u.down&&d.down&&this.#r(`lift`,c6(u.x,Y,u.z-_0[r.foot].toe),.42,{ref:40,street:.3,cover:.5}),this.steps[r.foot]={down:u.down},this.pour[a].level=u.down?0:.4*J(.04,.16,u.swing)*(1-J(.35,.95,u.swing))**1.3});let a=this.w.fall.overlay,o=t===null?.035:.05+.5*a.shiver+.5*J(a3.kneeR,a3.kneeR+.4,t)*(1-J(12,17,t))+.55*J(a3.hind-1,a3.belly,t)*(1-J(a3.belly,a3.belly+6,t));this.stress.level=.62*o*i,t===null&&(r.moan-=e)<0&&(r.moan=X(34,60),this.#r(`moan`,e=>n.world(`head`,f6,e),.22,{ref:80,street:.7,cover:.5}))}#o(e){return l0((this.energy[e]-1.15)/3.4)}#s(e,t){if(e<=0)return;let n=this.w.chains.ropes,r=this.engine.ear,i=[];n.forEach((n,a)=>{let{x:o,o:s,n:c}=n,l=0,u=0,d=0,f=0;for(let e=0;e<c;e++){let t=e*3,n=o[t]-s[t],r=o[t+1]-s[t+1],i=o[t+2]-s[t+2];e&&o[t+1]>4.6&&(l+=Math.hypot(n-u,r-d,i-f)),u=n,d=r,f=i}let p=l*90/c;this.energy[a]+=(p-this.energy[a])*(1-Math.exp(-e*(p>this.energy[a]?14:3)));let m=Math.min(c-1,Math.round(c*.6))*3,h=Math.hypot(o[m]-r.x,o[m+1]-r.y,o[m+2]-r.z),g=this.#o(a);if(i.push([(g+.02)*n.size*Math.min(1,40/(h+15)),a,m]),l6(e*5*g)){let e=Math.floor(X(1,c))*3;o[e+1]>4.6&&this.#r(`clink`,c6(o[e],o[e+1],o[e+2]),(.11+.46*g)*X(.4,1)*(.2+.8*t),{ref:26,street:.4,cover:.6,rate:X(.8,1.25)*(2.3/n.size)**.5,gap:.07})}}),i.sort((e,t)=>t[0]-e[0]);let a=i.slice(0,4);for(let r of this.chain){let i=a.find(e=>e[1]===r.rope),o=n[r.rope];if(i){let{x:n}=o;r.where.set(n[i[2]],n[i[2]+1],n[i[2]+2]),r.level+=(1.15*this.#o(r.rope)*(.2+.8*t)-r.level)*(1-Math.exp(-e*9));continue}if(r.level*=Math.exp(-e*9),r.level>.002)continue;let s=a.find(e=>!this.chain.some(t=>t.rope===e[1]));if(s){r.rope=s[1];let{x:e}=n[r.rope];r.where.set(e[s[2]],e[s[2]+1],e[s[2]+2]),r.last.fill(NaN)}}}#c(e,t){let n=this.w.birds,r=this.engine.ear,i=0,a=[];for(let e of n.flocks){let t=i;i+=e.n;let o=this.state.get(e);this.state.set(e,e.state);let s=Math.hypot(n.pos[t*3]-r.x,n.pos[t*3+2]-r.z);if(s<620&&a.push([e,t]),e.kind===`roost`&&o===0&&e.state===1&&s<600){let n=t+Math.floor(X(0,e.n));this.#r(`flock`,this.#l(n),.24,{ref:45,street:.4,rate:X(.92,1.08),gap:.25});for(let n=0;n<3;n++)this.#n(X(.2,3),()=>this.#r(`crow`,this.#l(t+Math.floor(X(0,e.n))),X(.07,.15),{ref:45,street:.5,rate:X(.9,1.12)}))}}let o=t===null?0:J(a3.kneeR+6,a3.kneeR+14,t);if((this.next.crow-=e)<0){this.next.crow=l6(.3)?X(.4,1.1):X(2.5,9);let e=a[Math.floor(X(0,a.length))];e&&o<1&&this.#r(`crow`,this.#l(e[1]+Math.floor(X(0,e[0].n))),X(.1,.23)*(1-o),{ref:55,street:.55,rate:X(.86,1.12)});let t=Math.floor(X(0,n.n));Math.hypot(n.pos[t*3]-r.x,n.pos[t*3+1]-r.y,n.pos[t*3+2]-r.z)<70&&this.state.size&&this.#r(`flap`,this.#l(t),.3,{ref:14,street:.15})}}#l(e){let t=this.w.birds.pos;return n=>n.fromArray(t,e*3)}#u(e){let t=this.engine.ear,n=this.w.city.muffle(t,e),r=this.a.copy(t).applyMatrix4(this.inv),i=this.b.copy(e).applyMatrix4(this.inv),a=r.distanceTo(i);if(a>14&&Math.max(r.z,i.z)>-130&&Math.min(r.z,i.z)<230&&Math.min(r.y,i.y)<230){let e=Math.min(14,Math.ceil(a/9)),t=a/e,o=0;for(let n=0;n<e;n++){let s=(n+.5)/e;if((1-s)*a<10||s*a<3)continue;let c=r.x+(i.x-r.x)*s,l=r.y+(i.y-r.y)*s,u=r.z+(i.z-r.z)*s;Math.abs(c)>75||l<0||u<-130||u>230||(l>181?Math.abs(c)<24&&l<226&&Math.abs(u)<50:E0(c,l,u)<-1)&&(o+=t*(l>181?.5:1))}n=1-(1-n)*Math.exp(-o/26)}return n}footfall(e,t){if(!this.engine)return;let n=this.w.colossus,r={ref:62,cover:.45};this.#r(`step_sub`,e,1.15*t,{...r,ref:80,flat:!0,cover:.1,street:.12,rate:X(.92,1.05),keep:!0}),this.#r(`step_stone`,e,1.05*t,{...r,street:.55,rate:X(.88,1.05),keep:!0}),this.#r(`step_water`,e,.8*t,{...r,street:.35,rate:X(.88,1.06),keep:!0});let i=c6(e.x>0?ly[1]-5:ly[0]+5,Y,e.z),a=(Math.abs(i.x-e.x)-18)/9;this.#n(a,()=>this.#r(`wave`,i,.42*t,{ref:22,street:.3}));let o=p6.find(n=>(n.foot.endsWith(`L`)?1:-1)===Math.sign(e.x)&&n.foot.startsWith(`fore`)===t>.9)??p6[0];this.#n(X(.12,.3),()=>this.#r(`grit`,e=>n.world(o.low,o.joint,e),.34*t,{ref:42,street:.35,cover:.6})),l6(.55)&&this.#n(X(.3,1),()=>this.#r(`groan`,e=>n.world(`torso`,[X(-30,30),135,X(-40,50)],e),X(.2,.42),{ref:75,street:.5,cover:.45,rate:X(.85,1.1),gap:4})),l6(.5)&&this.#n(X(.15,1.6),()=>this.crack(null,X(.08,.2)))}toll(e){let t=this.w.colossus;t.loose||this.#r(`bell`,e=>t.world(`torso`,t.bellPivot.position.toArray(),e),.13+.34*l0(e*1.2),{v:e<.25?0:e<.42?1:2,ref:70,street:.35,nave:.45,cover:.35,keep:!0,gap:.4})}thunder(e,t,n){let r=q.uFlashDir.value,i=this.engine?.ear;i&&this.#n(n?.35+t*.22:.9+t*.4,()=>this.#r(`thunder`,e=>e.copy(i).addScaledVector(r,900),l0(.08+.15*e)*this.alive**.6,{v:n&&e>.7?Math.floor(X(0,2)):2+Math.floor(X(0,3)),ref:900,street:.35,cover:.2,rate:X(.86,1.04),open:n?9e3:2600}))}restore(){let e=this.engine;if(e){e.clear(.4),this.later.length=0,this.rush=null,this.music.reset(),this.next.moan=X(12,25);for(let e of p6)e.bend=null}}crack(e,t){let n=this.w.colossus,r=[d0[0]+X(-24,24),d0[1]+X(-20,45),d0[2]+X(-50,45)];this.#r(`crack`,e??(e=>n.world(`torso`,r,e)),.85*t,{ref:85,street:.6,nave:.25,cover:.45,rate:X(.78,1.15),gap:.03})}rupture(e,t,n){let r=this.w.colossus;this.#r(`rupture`,n=>r.world(e,t,n),n,{ref:95,street:.6,nave:.2,cover:.35,rate:X(.85,1.05),keep:!0})}groan(e){let t=this.w.colossus,n=[X(-20,20),135,X(-30,60)];this.#r(`groan`,e=>t.world(`torso`,n,e),e,{ref:95,street:.6,cover:.35,rate:X(.78,.98),keep:!0})}knee(e,t){this.#r(`step_sub`,e,1.7*t,{ref:210,flat:!0,cover:0,street:.2,rate:.82,keep:!0}),this.#r(`step_stone`,e,1.5*t,{ref:210,street:.7,cover:.3,rate:.74,keep:!0}),this.#r(`deluge`,e,.85*t,{v:0,ref:180,street:.45,cover:.3,keep:!0});for(let n=0;n<7;n++)this.#n(.12+X(0,1.8),()=>this.#r(`debris`,c6(e.x+X(-24,24),Y,e.z+X(-20,30)),X(.15,.5)*t,{v:2+Math.floor(X(0,6)),ref:60,street:.4}));this.#n(2.4,()=>{for(let n of[ly[0]+5,ly[1]-5])this.#r(`wave`,c6(n,Y,e.z),.7*t,{ref:40,street:.35,rate:X(.8,.95)})})}lament(){let e=this.w.colossus;this.#r(`lament`,t=>e.world(`head`,f6,t),.42,{ref:150,street:.6,cover:.25,keep:!0})}collapse(e){let t=this.w.colossus,n=c6(),r=c6(62,6,t.rig.bodyZ+92),i=null;this.#r(`collapse`,a=>{i??=this.w.fall.s;let o=l0((this.w.fall.s-i)/e);return t.world(`torso`,u6,n),a.lerpVectors(n,r,o**2)},.36,{ref:120,street:.5,cover:.3,keep:!0})}bellFree(e,t){for(let e of this.engine?.voices??[])e.span>20&&e.stop(1.2);this.#r(`clang`,e,.46,{ref:95,street:.5,nave:.3,cover:.2,keep:!0}),this.#r(`snap`,e,.5,{ref:80,street:.5,cover:.2});let n=this.w.fall,r=t=>t.copy(n.bellPos??e),i=this.bank?.rush[0].duration??7;this.#n(t-1.3,()=>this.engine.hush(.3,1.1)),this.rush=this.#r(`rush`,r,.62,{ref:60,street:.25,cover:.2,front:!0,offset:Math.max(0,i-t-.04),fade:.4,keep:!0})}clang(e,t){this.#r(`clang`,c6(e.x,e.y,e.z),.25+.6*l0(t/16),{ref:80,street:.5,cover:.3,rate:X(.94,1.06),gap:.12})}bellWater(e){this.rush?.stop(.05),this.rush=null,this.engine?.hush(1,2.5);let t=this.w.fall;this.#r(`lastbell`,n=>n.copy(t.bellPos??e),1.1,{ref:240,street:.8,nave:1,cover:0,front:!0,dull:e=>.35*J(2,12,e),keep:!0}),this.#r(`step_sub`,e,1.2,{ref:170,flat:!0,front:!0,cover:0,street:.2,rate:.9,keep:!0}),this.#n(.05,()=>this.#r(`deluge`,e,.72,{v:1,ref:110,street:.5,cover:0,front:!0,keep:!0})),this.#n(1.3,()=>this.#r(`deluge`,e,.45,{v:0,ref:90,street:.45,cover:0,rate:1.12})),[[1.15,150,.34],[2.5,-190,.27],[4.3,260,.2],[6.9,-330,.13]].forEach(([t,n,r],i)=>this.#n(t,()=>this.#r(`lastbell`,c6(n,40,e.z+60-70*i),r,{ref:240,street:.8,cover:0,open:1900-380*i,fade:.05+.04*i})))}belly(e){this.#r(`step_sub`,e,2.2,{ref:320,flat:!0,cover:0,street:.25,rate:.7,keep:!0}),this.#r(`step_sub`,e,1.1,{ref:320,flat:!0,cover:0,street:.2,rate:.98,keep:!0}),this.#r(`step_stone`,e,1.9,{ref:300,street:.7,cover:.2,rate:.62,keep:!0}),this.rupture(`torso`,[0,150,0],1.1),this.#r(`deluge`,c6(e.x,e.y,e.z+40),1.5,{v:1,ref:300,street:.5,cover:.2,rate:.86,keep:!0}),this.#n(.35,()=>this.#r(`deluge`,c6(e.x,e.y,e.z-70),1.1,{v:0,ref:300,street:.5,cover:.2,rate:.78,keep:!0})),this.#n(.5,()=>this.#r(`collapse`,c6(e.x,60,e.z),.42,{ref:200,street:.6,cover:.2,offset:3.5,fade:.6,rate:.9}));for(let t=0;t<6;t++)this.#n(2.2+t*.7,()=>this.#r(`wave`,c6(t%2?ly[1]-5:ly[0]+5,Y,e.z+X(-120,120)),.75-.09*t,{ref:60,street:.4,rate:X(.72,.95)}))}splash(e,t,n){let r=l0(n/45*(t/3),.04,1.3),i=l0(Math.round(t*1.1-.6),0,4);this.#r(`plop`,c6(e.x,Y,e.z),.14+.5*r,{v:i,plain:!0,ref:55,street:.35,rate:X(.84,1.14),gap:.035}),t>3.6&&n>25&&this.#r(`deluge`,c6(e.x,Y,e.z),.26*r,{ref:70,street:.4,rate:X(1.1,1.3),gap:.5})}stone(e,t,n){this.#r(`debris`,c6(e.x,e.y,e.z),l0(.08+n/45,0,.8),{v:l0(Math.round(t*1.7),0,7),plain:!0,ref:60,street:.45,rate:X(.84,1.16),gap:.03})}tear(e){this.#r(l6(.3)?`crack`:`debris`,e,X(.14,.36),{ref:80,street:.5,nave:.15,cover:.3,rate:X(.7,1.05),gap:.07})}snap(e,t){let{x:n,n:r}=t,i=Math.min(r-1,t.cut+1)*3;this.#r(`snap`,e=>e.set(n[i],n[i+1],n[i+2]),.85,{ref:60,street:.55,nave:.1,cover:.35,rate:X(.86,1.1)*(2.3/t.size)**.4,gap:.05,keep:!0})}exodus(){let e=this.w.colossus,t=(t,n)=>{let r=[X(-3,3),t,n];return t=>e.world(`torso`,r,t)};[[0,1,215,20,.7],[1.6,0,222,-20,.6],[3.9,1,228,10,.6],[6,0,235,0,.45]].forEach(([e,n,r,i,a])=>this.#n(e,()=>this.#r(`flock`,t(r,i),.45*a,{v:n,ref:85,street:.5,cover:.2,rate:X(.92,1.06)})));for(let e=0;e<11;e++)this.#n(X(.1,7.5),()=>this.#r(`crow`,t(X(215,250),X(-40,40)),X(.16,.34),{ref:85,street:.55,cover:.2,rate:X(.86,1.14)}))}chin(e){this.#r(`step_sub`,e,.2,{ref:150,flat:!0,cover:0,street:.2,rate:.8}),this.#r(`plop`,e,.42,{v:4,ref:110,street:.5,cover:0,rate:.66}),this.#n(.3,()=>this.#r(`wave`,e,.26,{ref:90,street:.5,cover:0,rate:.7}))}farewell(e){this.#r(`lastbell`,e,.12,{ref:240,street:.9,nave:.5,cover:0,open:620,fade:.09,rate:.94,keep:!0})}breath(){let e=this.w.colossus;this.#r(`expire`,t=>e.world(`head`,[0,88,214],t),.3,{ref:160,street:.5,cover:0,rate:.88,keep:!0})}shift(e){this.engine?.shift(e)}},Z=(e,t,n)=>new H(e,t,n),h6=e=>e*e*(3-2*e),g6=vn.lerp,_6=(e,t,n)=>{let r=_0[e],i=t/76,a=Math.ceil(i+n-r.phase);return 76*(r.phase+a)+u2*76/2+r.z},v6=[{name:`arrival`,len:18,scout:[6,3,46],f:(e,t,n)=>({p:Z(g6(-68,-58,e),g6(9.8,15,h6(e)),n+560-30*e),t:Z(g6(-40,-4,h6(e)),g6(92,156,h6(e)),t+60),fov:g6(43,40,e)})},{name:`footfall`,len:13,scout:[5,1.5,26],init:e=>{let t=_6(`foreL`,e,.2),n=_6(`foreR`,e,.2);return{s:Math.min(t,n),k:t<n?1:-1}},f:(e,t,n,r)=>({p:Z(r.k*g6(71,68,e),8.4,r.s+166),t:Z(r.k*g6(30,20,e),g6(66,104,h6(e)),r.s-20),fov:60})},{name:`nave`,len:16,f:(e,t)=>{let n=g6(1.05,.3,h6(e));return{p:Z(Math.sin(n)*385,g6(196,252,e),t+8+Math.cos(n)*385),t:Z(0,g6(166,186,e),t+40),fov:46}}},{name:`procession`,len:14,scout:[2.5,.8,44],f:(e,t,n)=>({p:Z(-82.6,10.9+1.2*e,n+360+9*e),t:Z(g6(-60,-30,h6(e)),g6(50,142,h6(e)),t+40),fov:52})},{name:`bell`,len:11,f:(e,t)=>({p:Z(g6(50,24,h6(e)),g6(236,241,e),t+g6(112,92,e)),t:Z(13.6,251,t+43),fov:34})},{name:`rooftops`,len:16,scout:[34,40,110],f:(e,t,n)=>({p:Z(g6(388,352,e),g6(92,108,e),n+205-40*e),t:Z(0,150,t+26),fov:52})},{name:`face`,len:13,f:(e,t)=>({p:Z(g6(-128,-92,h6(e)),g6(84,98,e),t+g6(312,324,e)),t:Z(4,g6(120,156,e),t+110),fov:56})},{name:`under`,len:14,scout:[12,0,10],f:(e,t,n)=>({p:Z(g6(-8,4,e),8.6,n+262),t:Z(0,g6(118,98,e),t+g6(70,40,e)),fov:64})},{name:`heights`,len:16,f:(e,t)=>{let n=g6(-1.75,-.95,e);return{p:Z(Math.sin(n)*480,g6(330,236,h6(e)),t+20+Math.cos(n)*480),t:Z(0,158,t+30),fov:45}}}],y6=.55,b6=class{constructor(e,t,n){this.cam=e,this.stage=n,this.dom=t,this.mode=`cinema`,this.shot=0,this.t=0,this.z0=null,this.state=null,this.keys=new Set,this.shake=0,this.clock=0,this.orbit={az:.6,el:.12,r:520,taz:.6,tel:.12,tr:520,target:Z(0,140,20),ttarget:Z(0,140,20)},this.fly={yaw:0,pitch:0,tyaw:0,tpitch:0,vel:Z(0,0,0),speed:60},this.settle=1,this.from=new yn,this.onToggle=this.onFall=this.onReplay=this.onReturn=null,this.veil=1,this.sight=null,this.nudge=Z(0,0,0),this.rand=t0(12),this.pos=Z(0,0,0),this.quat=new yn,this.#e()}#e(){let e=this.dom,t=null;e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,n=>{t={x:n.clientX,y:n.clientY,b:n.button},e.setPointerCapture(n.pointerId),this.auto&&this.toOrbit()}),e.addEventListener(`pointerup`,()=>{t=null}),e.addEventListener(`pointercancel`,()=>{t=null}),e.addEventListener(`pointermove`,e=>{if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.mode===`fly`){this.fly.tyaw-=n*.0026,this.fly.tpitch=vn.clamp(this.fly.tpitch-r*.0026,-1.5,1.5);return}let i=this.orbit;if(t.b===2||e.shiftKey){let e=i.r*.0011,t=Z(Math.cos(i.az),0,-Math.sin(i.az));i.ttarget.addScaledVector(t,-n*e),i.ttarget.y=vn.clamp(i.ttarget.y+r*e,Y+2,330)}else i.taz-=n*.0048,i.tel=vn.clamp(i.tel+r*.0042,-.42,1.45)}),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.auto&&this.toOrbit();let t=Math.exp(vn.clamp(e.deltaY,-120,120)*.0016);this.mode===`fly`?this.fly.speed=vn.clamp(this.fly.speed/t,4,400):this.orbit.tr=vn.clamp(this.orbit.tr*t,24,1500)},{passive:!1}),addEventListener(`keydown`,e=>{if(!(e.metaKey||e.ctrlKey||e.altKey)){if(e.code===`Space`)e.preventDefault(),e.repeat||this.onToggle?.();else if(e.code===`KeyE`)e.repeat||this.onFall?.();else if(e.code===`KeyR`)e.repeat||this.onReplay?.();else if(e.code===`KeyC`)this.onReturn?.()||this.toCinema();else{if(e.code===`KeyO`)return this.toOrbit();/^(Key[WASDQF]|Arrow\w+|Shift\w+)$/.test(e.code)&&(this.keys.add(e.code),this.mode!==`fly`&&!e.code.startsWith(`Shift`)&&this.toFly(),e.code.startsWith(`Arrow`)&&e.preventDefault())}}}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.keys.clear())}get auto(){return this.mode===`cinema`||this.mode===`fall`}toFall(e=this.script){this.script=e,this.mode=`fall`,this.t=0}#t(e,t){let n=Z(0,0,0),r=1/0;if(!e.scout||!this.sight)return n;let[i,a,o]=e.scout;for(let s=0;s<60;s++){let c=s===0?Z(0,0,0):Z(i*(2*this.rand()-1),a*this.rand(),o*(2*this.rand()-1)),l=c.length()*.004;for(let n of[.15,.5,.85]){let r=t+n*e.len*4.222222222222222,i=e.f(n,r,t,this.state),a=[[Z(0,112,r+170),1.4],[Z(0,130,r+60),1],[Z(0,235,r),1.2],[Z(0,120,r-60),.7],[Z(40,25,r+66),.8],[Z(-40,25,r+66),.8],[Z(0,25,r-68),.5]];l+=this.sight(i.p.add(c),a)}l<r&&(r=l,n=c)}return n}toCinema(e=this.shot+1){this.mode=`cinema`,this.shot=e%v6.length,this.t=0,this.z0=null}toOrbit(){if(this.mode===`orbit`)return;let e=this.orbit,t=this.z,n=Z(0,0,-1).applyQuaternion(this.quat),r=Math.max(20,-(this.pos.x*n.x+(this.pos.z-t-20)*n.z)/Math.max(n.x**2+n.z**2,.05)),i=this.pos.clone().addScaledVector(n,Math.min(r,900));e.ttarget.set(vn.clamp(i.x,-30,30),vn.clamp(i.y,30,260),vn.clamp(i.z-t,-80,150)),e.target.copy(e.ttarget);let a=this.pos.clone().sub(e.target).sub(Z(0,0,t));e.r=e.tr=a.length(),e.az=e.taz=Math.atan2(a.x,a.z),e.el=e.tel=Math.asin(a.y/e.r),this.from.copy(this.quat),this.settle=0,this.mode=`orbit`}toFly(){let e=new Cr().setFromQuaternion(this.quat,`YXZ`),t=this.fly;t.yaw=t.tyaw=e.y,t.pitch=t.tpitch=e.x,t.vel.set(0,0,0),this.mode=`fly`}shift(e){this.pos.z+=e,this.z0!==null&&(this.z0+=e),this.state?.s&&(this.state.s+=e)}jolt(e,t=0){this.shake=Math.min(2.6,this.shake+e*(.35+.65*Math.exp(-t/240)))}impact(e){this.shake=Math.min(1.4,this.shake+1.1*Math.exp(-e/160))}update(e,t){this.z=t,this.clock+=e;let n=1,r=45;if(this.mode===`cinema`){let i=v6[this.shot];this.z0===null&&(this.stage.snapEye=!0,this.z0=t,this.state=i.init?.(t)??null,this.nudge=this.#t(i,t)),this.t+=e;let a=i.f(Math.min(1,this.t/i.len),t,this.z0,this.state),o=this.clock;a.p.add(this.nudge),this.pos.copy(a.p);let s=.0022*a.p.distanceTo(a.t);a.t.x+=s*i0(o*.33,1,0),a.t.y+=s*i0(o*.29,5,0),a.t.z+=s*i0(o*.31,9,0),this.quat.setFromRotationMatrix(new W().lookAt(a.p,a.t,Z(.012*i0(o*.2,13,0),1,0))),r=a.fov,n=h6(vn.clamp(this.t/(this.first===void 0?3.2:y6),0,1))*h6(vn.clamp((i.len-this.t)/y6,0,1)),this.t>=i.len&&(this.first=!1,this.toCinema())}else if(this.mode===`fall`){let t=this.script.frame(e),n=this.clock;this.t+=e,t.cut&&(this.stage.snapEye=!0,this.shake*=.4),this.pos.copy(t.p);let i=.0026*t.p.distanceTo(t.t);t.t.x+=i*i0(n*.36,1,0),t.t.y+=i*i0(n*.31,5,0),t.t.z+=i*i0(n*.33,9,0),this.quat.setFromRotationMatrix(new W().lookAt(t.p,t.t,Z(.014*i0(n*.2,13,0),1,0))),r=t.fov}else if(this.mode===`orbit`){let n=this.orbit,r=1-Math.exp(-e*7);n.az+=(n.taz-n.az)*r,n.el+=(n.tel-n.el)*r,n.r+=(n.tr-n.r)*r,n.target.lerp(n.ttarget,r);let i=Z(n.target.x,n.target.y,n.target.z+t);this.pos.set(Math.sin(n.az)*Math.cos(n.el),Math.sin(n.el),Math.cos(n.az)*Math.cos(n.el)).multiplyScalar(n.r).add(i),this.pos.y=Math.max(this.pos.y,Y+1.2),this.quat.setFromRotationMatrix(new W().lookAt(this.pos,i,Z(0,1,0))),this.settle=Math.min(1,this.settle+e/.9),this.settle<1&&this.quat.copy(this.from.clone().slerp(this.quat,h6(this.settle)))}else{let t=this.fly,n=1-Math.exp(-e*14),i=this.keys,a=(...e)=>+!!e.some(e=>i.has(e));t.yaw+=(t.tyaw-t.yaw)*n,t.pitch+=(t.tpitch-t.pitch)*n,this.quat.setFromEuler(new Cr(t.pitch,t.yaw,0,`YXZ`));let o=Z(a(`KeyD`,`ArrowRight`)-a(`KeyA`,`ArrowLeft`),0,a(`KeyS`,`ArrowDown`)-a(`KeyW`,`ArrowUp`));o.lengthSq()&&o.normalize(),o.applyQuaternion(this.quat),o.y+=a(`KeyF`)-a(`KeyQ`),o.multiplyScalar(t.speed*(a(`ShiftLeft`,`ShiftRight`)?3.5:1)),t.vel.lerp(o,1-Math.exp(-e*4.5)),this.pos.addScaledVector(t.vel,e),this.pos.y=vn.clamp(this.pos.y,Y+.7,900),this.pos.x=vn.clamp(this.pos.x,-1100,1100),r=55}let i=this.cam;if(i.position.copy(this.pos),i.quaternion.copy(this.quat),this.shake*=Math.exp(-e*1.7),this.shake>.002){let e=this.clock*13,t=this.shake*.0062;i.quaternion.multiply(new yn().setFromEuler(new Cr(t*i0(e,0,1),t*.6*i0(e,7,1),t*.5*i0(e,3,1)))),i.position.y+=this.shake*.12*i0(e*.8,21,1)}i.fov+=(r-i.fov)*(this.auto?1:1-Math.exp(-e*4)),i.near=.3,i.updateProjectionMatrix(),this.stage.fade.value=n*this.veil,this.stage.syncLens()}},x6=(e,t,n)=>new H(e,t,n),Q=vn.lerp,S6=e=>Math.min(1,Math.max(0,e)),C6=e=>(e=S6(e))*e*(3-2*e),w6=class{constructor(e,t){this.fall=e,this.world=t,this.i=-1,this.look=x6(0,0,0)}reset(){this.i=-1}#e(){let e=this.fall,t=a3,n=(t,n)=>e.world.colossus.world(t,n),r=e.world.colossus.rig.bodyZ,i=e.bellAt??11.6,a=e.waterAt??e.waterDue??i+6;return[{to:-1.4,scout:[5,3,50],f:e=>({p:x6(Q(-66,-57,e),Q(10.5,13,e),r+Q(430,372,C6(e))),t:x6(Q(-22,-4,e),Q(104,122,e),r+66),fov:Q(46,40,C6(e))})},{to:t.buckle+.3,scout:[5,1,10],f:e=>({p:x6(Q(-10,-16,e),8.2,r+Q(226,214,e)),t:x6(Q(16,8,e),Q(58,70,C6(e)),r+78),fov:54})},{to:t.kneeR+1.9,scout:[46,56,90],f:e=>({p:x6(Q(322,300,e),Q(100,88,e),r+Q(236,214,e)),t:x6(6,Q(112,80,C6(e*1.15)),r+Q(56,74,e)),fov:53})},{to:i+1.15,f:e=>{let t=n(`torso`,[d0[0]+13.6,d0[1]+52,d0[2]+41]);return{p:x6(t.x+Q(66,58,e),t.y+Q(10,-6,e),t.z+Q(108,112,e)),t:x6(t.x+Q(1,7,C6(e)),t.y+Q(8,2,e),t.z+2),fov:47}}},{to:Math.max(i+2.4,a-2.4),f:(t,n)=>{let a=e.bellPos??x6(40,190,r+100),o=n-i-1.15;return{p:x6(a.x+Q(19,22,t),a.y+Q(-6,3,C6(t))-.35*o*o,a.z+Q(29,27,t)),t:x6(a.x-1,a.y+Q(1,0,t),a.z),fov:Q(38,44,t)}}},{to:a+2.9,f:(t,n)=>{let i=e.bellEnd??x6(62,4,r+90),o=e.bellPos??i,s=C6((n-a)/1.5),c=o.clone();return c.y=n>a?Q(9,30,s):Math.max(o.y,9),{p:x6(Q(58,55,t),Q(11.5,9.5,t),i.z+Q(78,86,t)),t:c,fov:Q(40,60,s),track:n>a?3.5:14}}},{to:t.belly+3.3,scout:[8,8,46],f:e=>({p:x6(Q(50,44,e),Q(21,27,e),r-Q(322,300,e)),t:x6(Q(2,-2,e),Q(112,84,C6(e)),r-6),fov:51})},{to:1/0,scout:[6,2,24],f:(e,n)=>{let i=C6((n-t.belly-3.3)/(t.dark+.5-t.belly-3.3)),a=C6((n-t.end-1)/22);return{p:x6(Q(-64,-40,i)-22*a,Q(18,9.5,i)+68*a,r+Q(388,322,i)+165*a),t:x6(Q(-6,1,i),Q(68,32,i)+40*a,r+Q(140,196,i)-75*a),fov:Q(44,37,i)+6*a}}}]}#t(e){let t=x6(0,0,0);if(!e.scout)return t;let n=this.world.colossus.rig.bodyZ,r=[[x6(0,96,n+176),1.5],[x6(0,100,n+60),1],[x6(0,210,n+10),1],[x6(38,26,n+90),.9],[x6(-38,26,n+90),.9],[x6(0,70,n-60),.7]],i=t,a=1/0;for(let n=0;n<70;n++){let o=e=>{let t=Math.sin(n*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)},s=n?x6(e.scout[0]*(2*o(1)-1),e.scout[1]*o(2),e.scout[2]*(2*o(3)-1)):t,c=s.length()*.004;for(let t of[.1,.6])c+=this.world.city.obstruction(e.f(t,this.fall.s).p.add(s),r);c<a&&(a=c,i=s)}return i}frame(e){let t=this.fall.s,n=this.#e(),r=0;for(;t>=n[r].to;)r++;let i=r!==this.i;i&&(this.i=r,this.s0=t,this.off=this.#t(n[r]));let a=n[r],o=S6((t-this.s0)/Math.max(.5,(a.to===1/0?this.s0+14:a.to)-this.s0)),s=a.f(o,t);return s.p.add(this.off),a.track&&!i?this.look.lerp(s.t,1-Math.exp(-e*a.track)):this.look.copy(s.t),s.t=this.look.clone(),s.cut=i,s}},T6=14,E6=class{constructor(){this.puffs=[],this.n=0}puff(e,t,n,r,i,a,o=1){this.puffs.length>60&&this.puffs.shift(),this.puffs.push({p:e.clone(),v:t.clone(),r0:n,r1:r,d:i,life:a,t:0,warmth:o,seed:this.n++*.377%1})}clear(){this.puffs.length=0,q.uDustN.value=0}update(e){for(let t of this.puffs){t.t+=e;let n=Math.exp(-e*.55);t.v.multiplyScalar(n),t.v.x+=.9*e,t.v.z-=.35*e,t.v.y+=(.25-t.v.y)*e*.25,t.p.addScaledVector(t.v,e);let r=t.t/t.life;t.r=t.r0+(t.r1-t.r0)*(1-Math.exp(-3.2*r)),t.p.y<t.r*.35&&(t.p.y+=(t.r*.35-t.p.y)*Math.min(1,e*2)),t.k=t.d*Math.min(1,t.t*3)*(t.r0/t.r)**1.15*(1-Math.min(1,r))**1.3}this.puffs=this.puffs.filter(e=>e.t<e.life);let t=this.puffs.slice().sort((e,t)=>t.k*t.r-e.k*e.r).slice(0,T6);t.forEach((e,t)=>{q.uDust.value[t].set(e.p.x,e.p.y,e.p.z,e.r),q.uDustK.value[t].set(e.k,e.seed*7,e.t,e.warmth)}),q.uDustN.value=t.length}},eb=class{constructor(e,t,n=5200){this.n=n,this.city=t;let r=xv();this.aO=new _c(new Float32Array(n*4),4),this.aH=new _c(new Float32Array(n*4),4),this.aS=new _c(new Float32Array(n*4),4),r.setAttribute(`aO`,this.aO),r.setAttribute(`aH`,this.aH),r.setAttribute(`aS`,this.aS),r.instanceCount=n,this.mesh=new Es(r,new gu({uniforms:{...q},side:2,vertexShader:`attribute float aW; attribute vec4 aO, aH, aS; uniform float uTime; varying vec3 vP; varying float vN;
        vec3 path(float t) {
          // explode off the stone, bend upward, then join one long stream back the way they all came
          float b = 1.0 - exp(-t * 0.55); vec3 p = aO.xyz + aH.xyz * aH.w * b / 0.55;
          float s = max(t - 1.6, 0.0), k = s * s / (s + 4.0);
          vec3 stream = normalize(vec3(0.30 + 0.34 * (aS.x - 0.5), 0.52 + 0.26 * aS.y, -0.72 + 0.36 * (aS.z - 0.5)));
          p += stream * k * (15.0 + 7.0 * aS.w);
          float a = t * (0.55 + 0.6 * aS.y) * (aS.x > 0.5 ? 1.0 : -1.0) + aS.z * 6.283, r = (5.0 + 24.0 * aS.w) * (1.0 - exp(-t * 0.35));
          p += vec3(cos(a), 0.0, sin(a)) * r + vec3(sin(t * 1.7 + aS.x * 40.0), sin(t * 1.3 + aS.y * 40.0), cos(t * 1.5 + aS.z * 40.0)) * 1.6 * b;
          return p;
        }
        void main() { float t = uTime - aO.w; if (t < 0.0 || t > 12.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          vec3 c = path(t), f = normalize(path(t + 0.06) - c); vec3 p = position; float w = abs(aW), s = sign(aW);
          float a = sin(t * (11.0 + 6.0 * aS.w) + aS.x * 30.0) * mix(1.05, 0.55, smoothstep(2.0, 9.0, t)) + 0.12;
          if (w > 0.0) { p.y += sin(a) * min(w, 0.52) + sin(a - 0.65) * max(w - 0.52, 0.0) * 1.35 + 0.05 * w; p.x -= s * w * 0.20 * abs(sin(a)); }
          f.y *= 0.6; f = normalize(f); vec3 x = normalize(cross(vec3(0.0, 1.0, 0.0), f)), y = cross(f, x);
          vec3 q = c + (x * p.x + y * p.y + f * p.z) * 1.75 * smoothstep(0.0, 0.25, t) * smoothstep(12.5, 8.5, t); vP = q; vN = y.y; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0); }`,fragmentShader:`precision highp float; ${nv} varying vec3 vP; varying float vN; void main() { vec3 c = vec3(0.012, 0.013, 0.015) * (0.6 + 0.8 * vN) + uFlash * 0.02; if (uReflect > 0.5) c = fogApply(c, vec3(vP.x, WATER_Y, vP.z), vP); gl_FragColor = vec4(c, 1.0); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.scene.add(this.mesh),e.solid(this.mesh,null)}prepare(e,t,n){let r=t0(808),i=this.aO,a=this.aH,o=this.aS;this.pending=[],this.mesh.visible=!0;for(let s=0;s<this.n;s++){let c=r(),l=0;for(;l<n.length-1&&(c-=n[l].share)>0;)l++;let u=n[l],d=e+u.at+u.spread*r()**1.6,f,p,m;if(u.from===`city`){let e=this.city.perches[Math.floor(r()*this.city.perches.length)],n=this.city.period,i=e.z+n*Math.round((t+60-e.z)/n);f=e.x+(r()-.5)*(e.w+18),p=e.y*(.55+.45*r()),m=i+(r()-.5)*(e.d+26),Math.abs(m-t)>620&&(m=t+(r()-.5)*900)}else{let e=r();f=(r()<.5?-1:1)*(4+24*r()),m=-60+115*r(),p=e<.55?181+40*r():e<.8?226+60*r():150+30*r(),e>=.55&&e<.8&&(f*=.5),p-=u.sunk,m+=t+6+u.lean*(p-90)}let h=Math.atan2(m-t-10,f)+(r()-.5)*1.5,g=.25+.75*r();i.setXYZW(s,f,p,m,d),a.setXYZW(s,Math.cos(h)*Math.cos(g),Math.sin(g),Math.sin(h)*Math.cos(g),9+13*r()),o.setXYZW(s,r(),r(),r(),r())}i.needsUpdate=a.needsUpdate=o.needsUpdate=!0}hide(){this.mesh.visible=!1}},$=(e=0,t=0,n=0)=>new H(e,t,n),tb=17,nb=class{constructor(e,t){this.world=e,this.state=`idle`,this.tau=0,this.s=-99,this.overlay=null,this.rubble=new c2(e.stage,t,e.colossus),this.dust=new E6,this.exodus=new eb(e.stage,e.city),this.camera=new w6(this,e),this.bellGroup=new gi,this.bellGroup.matrixAutoUpdate=!1,e.stage.scene.add(this.bellGroup),this.ready=this.rubble.load(),this.rubble.onSplash=(e,t,n,r,i)=>i?this.#h(e):this.#m(e,t,n),this.rubble.onTear=(e,t,n)=>this.#f(e,t,n),this.rubble.onKnock=(e,t,n)=>this.#p(e,t,n),this.rubble.onClang=(t,n)=>{e.sound.clang(t,n),e.director.jolt(.25,this.#e(t))}}warm(e){let t=[this.rubble.towers,this.rubble.panes,...Object.values(this.rubble.kinds).map(e=>(e.mesh.count=1,e.mesh)),this.exodus.mesh,this.world.water.swell];for(let e of t)e.visible=!0;e();for(let e of t)e.visible=!1;for(let e of Object.values(this.rubble.kinds))e.mesh.count=0}get active(){return this.state!==`idle`}#e(e){return Math.hypot(e.x-this.world.stage.camera.position.x,e.y-this.world.stage.camera.position.y,e.z-this.world.stage.camera.position.z)}trigger(){if(this.active||!this.rubble.R)return!1;let e=this.world;return this.kept=e.snapshot(),this.#t(),!0}#t(){let e=this.world;this.plan=l3(e.time),this.tau=0,this.state=`run`,this.rand=t0(4242),this.start=e.time,this.bellAt=this.waterAt=this.waterDue=this.bellPos=this.bellEnd=null,this.knocks=0,this.overlay=u3(this.plan,0,{}),this.s=-this.plan.stop,this.camera.reset(),this.cues=this.#n(),e.director.toFall(this.camera),e.sound.groan(.5)}restore(){let e=this.world;this.rubble.disarm(),this.dust.clear(),this.exodus.hide(),e.water.heave(!1),e.water.still(),e.spray.clear(),this.bellFree&&=(e.colossus.hangBell(),!1),Object.assign(this,{state:`idle`,overlay:null,s:-99,tau:0}),q.uCrack.value=q.uDark.value=0,q.uEyes.value=1,q.uHero.value.set(0,0,231,1),e.sound.restore(),e.rewind(this.kept)}before(e){this.active&&(this.tau+=e,this.s=this.tau-this.plan.stop,u3(this.plan,this.tau,this.overlay))}#n(){let e=a3,t=this.world,n=this.rand,r=[],i=(e,t)=>r.push({s:e,fn:t}),a=(e,t=()=>!0,n=1)=>{let r=this.rubble.ornaments.filter(e=>!e.gone&&t(e));for(let t=0;t<e&&r.length;t++)this.rubble.shedOrnament(r.splice(Math.floor(this.rand()*r.length),1)[0],n)},o=e=>e.kind===`pinnacle`,s=e=>o(e)&&e.size[1]>5;i(-5.5,()=>t.sound.groan(.6)),i(.5,()=>t.sound.groan(.7)),i(1.2,()=>{this.rubble.arm(),t.water.heave(!0)}),i(1.4,()=>{t.sound.crack(null,.6),this.#r(.25)});for(let e=0;e<6;e++)i(1.9+e*.62+.3*n(),()=>{a(1,s),t.sound.crack(null,.35+.4*n()),this.#i(1)});return i(e.buckle-.1,()=>{t.sound.groan(1),t.sound.rupture(`foreL`,[42,84,50],.7)}),i(e.buckle+.2,()=>this.#d()),i(e.kneeL,()=>this.#s(`L`,1)),i(e.kneeL+.05,()=>{a(9,o),this.#i(3),t.chains.snap(2,`any`),t.birds.panic()}),i(e.kneeR,()=>this.#s(`R`,1.35)),i(e.kneeR+.05,()=>{a(16,o,1.6),a(4,e=>e.kind===`flyer`&&e.m[12]>0&&e.m[14]>10),this.#i(7),t.chains.snap(2,`any`),this.rubble.fail(`bellTower`,.026),t.sound.rupture(`torso`,[d0[0],d0[1],d0[2]+20],.9)}),i(7.7,()=>t.sound.lament()),i(e.tower-.35,()=>{for(let e=0;e<9;e++){let n=e/9*6.283,r=$(Math.cos(n),0,Math.sin(n)),i=t.colossus.world(`torso`,[d0[0]+13.6+r.x*7.6,d0[1]+36.5,d0[2]+41.2+r.z*7.6],$());this.dust.puff(i,$(r.x*9,1,r.z*9),2.6,13,.075,6),t.spray.shed(t.time,i,24)}t.sound.rupture(`torso`,[d0[0]+13.6,d0[1]+36,d0[2]+41],1),t.sound.collapse(8.5),this.#r(.3)}),i(e.tower,()=>{t.sound.crack(null,1),this.#o(5)}),i(e.tower+1.3,()=>{t.sound.crack(null,1.2),this.#o(6),a(4,o)}),i(e.tower+2.2,()=>{t.sound.crack(null,1),this.#o(5),t.chains.snap(1,`tether`)}),i(13.4,()=>a(3,o)),i(15.1,()=>{a(2,e=>e.kind===`flyer`),t.chains.snap(1,`any`)}),i(e.hind-1.3,()=>{t.sound.groan(1),t.chains.snap(1,`any`)}),i(e.hind+.8,()=>{t.sound.rupture(`pelvis`,[0,130,-50],.75),a(6,o),t.chains.snap(1,`any`)}),i(e.belly-1.5,()=>{this.rubble.fail(`spire`,.1),t.sound.crack(null,1.2)}),i(e.belly,()=>this.#c()),i(e.belly+.06,()=>{a(20,o,1.8),a(5,e=>e.kind===`flyer`),this.#i(8),t.chains.snap(2,`any`)}),i(e.bow+1.5,()=>t.sound.groan(.5)),i(e.rest-4.2,()=>this.#u()),i(e.belly+1.8,()=>{t.sky.next=1e9}),i(e.rest-.2,()=>this.#l()),i(e.dark+.8,()=>t.sound.farewell(this.bellEnd)),r.sort((e,t)=>e.s-t.s)}#r(e,t=null){this.world.director.jolt(e,t?this.#e(t):0)}#i(e){let t=this.world,n=this.rand;for(let r=0;r<4*e;r++){let i=this.#a();t.spray.shed(t.time,i,26),r<2*e&&this.dust.puff(i,$((n()-.5)*4,-2-n()*3,(n()-.5)*4),3.5,13+9*n(),.045,5+3*n());for(let e=0;e<2;e++)this.rubble.on&&this.rubble.block(this.#a(),.7+1.9*n()**2,$((n()-.5)*3,n(),(n()-.5)*3))}}#a(){let e=this.rand,t=e(),n=e()<.5?-1:1,r=-52+96*e(),i=t<.28?[n*9.4,37,r]:t<.5?[n*15.6,16.5,r]:t<.72?[n*28.6,.5,-60+112*e()]:t<.86?[n*35,-17,-34+58*e()]:[n*26.6,6+34*e(),-20+12*e()];return this.world.colossus.world(`torso`,[i[0]+d0[0],i[1]+d0[1],i[2]+d0[2]],$())}#o(e){let t=this.rand;for(let n=0;n<e;n++){let e=this.world.colossus.world(`torso`,[d0[0]+13.6+(t()-.3)*13,d0[1]+40+38*t(),d0[2]+48.6+t()],$());this.rubble.block(e,.9+1.6*t(),$(1+2*t(),.5,1+2*t())),this.world.spray.shed(this.world.time,e,20),n%2==0&&this.dust.puff(e,$(2,-2,2),3,12,.05,5)}}#s(e,t){let n=this.world,r=n.colossus.world(`hand`+e,[(e===`L`?1:-1)*42,33,62],$()),i=n.time;n.water.surge(r.x,r.z,27,5.2*t,.55),n.water.surge(r.x,r.z+10,17,2.4*t,.4),n.spray.footfall(i,r.x,r.z,21,1.25*t,1),n.spray.crown(i,r.x,r.z,21,.95*t,1.5),n.spray.crown(i+.15,r.x,r.z+6,15,.8*t),n.spray.surf(i,r.x,r.z,t,tb),this.dust.puff($(r.x,10,r.z),$(0,7,5),15,46,.03*t,9,0);for(let e=0;e<9*t;e++){let e=this.rand()*6.283,t=this.rand();this.rubble.block($(r.x+Math.cos(e)*15,Y+3,r.z+Math.sin(e)*15),1.1+2.1*t,$(Math.cos(e)*(7+11*t),13+15*this.rand(),Math.sin(e)*(7+11*t)))}n.sound.knee(r,t),this.#r(1.1*t,r),n.birds.alarm(r.x,r.z,900);for(let[t,a]of[[`fore`+e,[r.x>0?43:-43,84,50]],[`hum`+e,[r.x>0?42:-42,116,74]]]){let e=n.colossus.world(t,a,$());n.spray.shed(i,e,90),this.dust.puff(e,$(0,-3,2),7,24,.045,7)}}#c(){let e=this.world,t=e.time,n=e.colossus.rig.bodyZ+24;for(let t=-3;t<=3;t++)for(let r of[-1,1])e.water.surge(r*44,n-12+t*27,24,4,.7);e.spray.flank(t,47,n-108,n+78),e.spray.surf(t,0,n,2.2,tb);for(let e of[-60,-10,45])for(let t of[-1,1])this.dust.puff($(t*44,12,n+e),$(t*13,6,0),18,62,.026,12,0);this.dust.puff($(0,120,n+10),$(0,3,4),26,64,.026,11,1),e.sound.belly($(0,5,n)),this.#r(1.5,$(0,5,n))}#l(){let e=this.world,t=e.colossus.world(`jaw`,[0,76,196],$());e.water.surge(t.x,t.z+4,15,1.5,.9),e.spray.plop(e.time,t.x,t.z,1.4,16),e.sound.chin(t),this.#r(.12,t)}#u(){let e=this.world,t=this.rand;for(let n of[-1,1]){let r=e.colossus.world(`head`,[n*5,88,214],$());for(let i=0;i<26;i++)e.spray.emit(e.time+i*.11+.1*t(),r.x+(t()-.5)*2,r.y,r.z,n*(1+2*t()),-1.2-1.6*t(),8+6*t(),2+3*t(),3+1.8*t(),0,.13)}e.sound.breath()}#d(){let e=this.world,t=a3,n=e.time-this.s;this.exodus.prepare(n,e.colossus.rig.bodyZ,[{at:t.buckle+.2,spread:1.6,share:.1,from:`nave`,sunk:6,lean:.03},{at:t.kneeL+.1,spread:2.2,share:.16,from:`nave`,sunk:20,lean:.15},{at:t.kneeR+.1,spread:2.2,share:.3,from:`nave`,sunk:30,lean:.25},{at:t.kneeR+.7,spread:7,share:.26,from:`city`},{at:t.belly-.4,spread:2.6,share:.18,from:`city`}]),e.sound.exodus()}#f(e,t,n){let r=this.world,i=this.rand;r.spray.shed(r.time,e,10),i()<.34&&this.dust.puff(e,$(n.x*.35+(i()-.5)*5,n.y*.3,n.z*.35+(i()-.5)*5),4+t,20+14*i(),.06,7+4*i()),i()<.06?r.sound.crack(e,.5+.5*i()):r.sound.tear(e)}#p(e,t,n){if(this.knocks++>140)return;let r=this.world;r.spray.shed(r.time,e,8),t>1.8&&(this.dust.puff($(e.x,e.y,e.z),$(0,1,0),3+t,12+3*t,.05,5),this.rand()<.35&&r.sound.crack($(e.x,e.y,e.z),.3+.01*n)),r.sound.stone(e,t,n)}#m(e,t,n){let r=this.world,i=l0(n/45*(t/3),.05,1.3);r.water.splash(e.x,e.z,2.4+t*2.1,l0(.03*n*t,.2,4.5)),r.spray.plop(r.time,e.x,e.z,t,n),r.sound.splash(e,t,n),t>1.6&&this.#r(.1*i,e)}#h(e){let t=this.world,n=t.time;this.waterAt=this.s,this.bellEnd=$(e.x,Y,e.z),t.water.surge(e.x,e.z,15,3.4,.35),t.water.surge(e.x,e.z,30,3.6,.7),this.cues.push({s:this.s+1.25,fn:()=>{t.water.surge(e.x,e.z,16,3.6,.5),t.spray.geyser(t.time,e.x,e.z,.8)}},{s:this.s+2.6,fn:()=>t.water.surge(e.x,e.z,17,2.8,.5)}),this.cues.sort((e,t)=>e.s-t.s),t.spray.crown(n,e.x,e.z,6.5,1.15,1.3),t.spray.crown(n+.1,e.x,e.z,9,.8),t.spray.footfall(n,e.x,e.z,8,1.4,1),t.spray.geyser(n+.18,e.x,e.z,1),t.spray.surf(n,e.x,e.z,1.5,tb),this.dust.puff($(e.x,14,e.z),$(0,12,0),11,42,.04,9,0),t.sound.bellWater(this.bellEnd.clone()),this.#r(1.2,e),t.birds.alarm(e.x,e.z,900)}glow(e){let t=J(a3.belly,a3.rest-2,this.s)*Math.min(1,q.uEyes.value);if(!(!this.active||t<.02))for(let n of[-1,1]){let r=this.world.colossus.world(`head`,[n*17.2,110.6,180.6],$());e.add(r.x,r.y,r.z,1.5,.31+.2*n,.42*t)}}after(e){if(!this.active||e<=0)return;let t=this.world,n=this.s,r=a3,i=this.rand;for(;this.cues.length&&this.cues[0].s<=n;)this.cues.shift().fn();q.uCrack.value=.42*J(.6,r.kneeL,n)+.33*J(r.kneeR-.1,r.kneeR+.7,n)+.15*J(9,16,n)+.1*J(r.belly,r.belly+.5,n),q.uDark.value=.48*J(9.5,r.belly,n)+.15*J(r.belly,r.belly+.7,n)+.47*J(r.belly+1,r.dark,n)**.8,q.uEyes.value=(1-.35*J(8,20,n)+1.3*J(r.belly,r.rest-2,n))*(1-J(r.rest+.3,r.dark+1.1,n))*(.8+.2*Math.sin(t.time*7)*J(20,30,n));let a=J(r.belly+1.5,r.end,n);q.uHero.value.set(-6*a,118*a,231-138*a,1+.25*a),this.rubble.update(e);let o=this.rubble.on?this.rubble.tilt.bellTower:null;o&&!this.bellFree&&(t.colossus.belfry.matrix.copy(o.l),o.a>.385&&this.#g()),this.bellFree&&(this.bellGroup.matrix.copy(this.rubble.bell.m),this.bellGroup.matrixWorldNeedsUpdate=!0,this.bellPos=$(this.bellGroup.matrix.elements[12],this.bellGroup.matrix.elements[13]-5,this.bellGroup.matrix.elements[14]));let s=this.overlay,c=s.shiver*.8+.5*J(r.kneeR,r.kneeR+.4,n)*(1-J(12,17,n))+.9*J(r.hind,r.belly,n)*(1-J(r.belly,r.belly+4,n));if(i()<e*11*c){let e=i()<.5?`L`:`R`,n=e===`L`?42:-42,r=i()<.6?[`fore`+e,[n,60+24*i(),52]]:[`shin`+e,[n,50+24*i(),-52]];t.spray.shed(t.time,t.colossus.world(r[0],r[1],$()),12)}if(this.rubble.on&&i()<e*9*c){let e=this.#a();t.spray.shed(t.time,e,12),i()<.6&&this.rubble.block(e,.6+1.5*i()**2,$((i()-.5)*2,0,(i()-.5)*2))}if(s.shiver>.12&&(this.beat=(this.beat??0)-e)<0){this.beat=.34;for(let e of Object.values(t.colossus.rig.feet))e.knee||t.water.splash(e.x,e.z-17,20.5,.55*s.shiver)}if(s.shiver>.2)for(let n of Object.values(t.colossus.rig.feet))i()<e*7*s.shiver&&t.water.splash(n.x+(i()-.5)*30,n.z-18+(i()-.5)*30,2.4,.35*s.shiver);if(n>r.rest&&n<r.end+3&&(this.lap=(this.lap??0)-e)<0){this.lap=.9+(n-r.rest)*.35;let e=t.colossus.world(`jaw`,[0,74,199],$());t.water.surge(e.x,e.z,11,.55*(1-(n-r.rest)/9),.4)}if((this.trail=(this.trail??0)-e)<0&&this.rubble.on){this.trail=.3;let e=0,t=$(),n=$();for(let r of this.rubble.live)if(!r.wet&&r.r>1.7&&r.v.y<-9){let i=r.body.translation();if(t.x+=i.x,t.y+=i.y,t.z+=i.z,n.add(r.v),++e>60)break}e>3&&(t.divideScalar(e),n.divideScalar(e),this.dust.puff(t,n.multiplyScalar(.55),9,30,.036,6))}this.dust.update(e)}#g(){let e=this.world,t=e.colossus,n=this.rubble.tilt.bellTower,r=t.rig.bone(`torso`);t.bellPivot.updateMatrix(),t.bell.updateMatrix();let i=n.m.clone().multiply(t.bellPivot.matrix).multiply(t.bell.matrix),a=$(n.pivot.x,n.pivot.y,n.pivot.z).applyMatrix4(r),o=$().setFromMatrixPosition(i).sub(a),s=n.axis.clone().transformDirection(r).multiplyScalar(n.w),c=s.clone().cross(o).add($(2.2,-6.5,2.6));this.bellFree=!0,this.bellAt=this.s,t.dropBell(this.bellGroup),this.rubble.freeBell(i,c,{x:s.x*.3+.05,y:.1,z:s.z*.3-.04});let l=i.elements[13]-6,u=(c.y+Math.sqrt(c.y**2+19.62*(l-Y)))/9.81;this.waterDue=this.s+u,this.bellEnd=$(i.elements[12]+c.x*u,Y,i.elements[14]+c.z*u),e.sound.bellFree(o.add(a),u),this.#r(.4)}},rb=[[`torso`,[16,205,18],.28],[`torso`,[-16,205,18],.28],[`torso`,[13.6,243,43],.38],[`torso`,[-13.6,225,43],.2],[`torso`,[0,232,-12],.3],[`torso`,[34,168,-4],.21],[`torso`,[-34,168,-4],.21],[`head`,[0,142,160],.15]],ib=class{constructor(e,t){this.stage=new sv(e);let n=new dv(e).all();pv.tRock.value=n.rock,pv.tMason.value=n.mason,pv.tSlate.value=n.slate,pv.tBronze.value=n.bronze,pv.tCrack.value=n.crack,q.tNoise.value=n.noise,q.tFogNoise.value=fv();let r=this.stage;this.sky=new E4(r),this.colossus=new c4(r,t.colossus,t.cathedral),this.city=new fy(r,t.city),this.water=new i3(r,n.water),this.flames=new y4(r,640),this.people=new w4(r,t.figures.geometries,this.city,this.flames),this.chains=new sy(r,this.colossus),this.birds=new Ev(r,this.colossus,this.city),this.ash=new f4(r),this.spray=new v4(r),this.director=new b6(r.camera,e.domElement,r),this.director.sight=(e,t)=>this.city.obstruction(e,t),this.time=5,this.laps=0,this.steps={},this.sound=new m6(this),this.colossus.onToll=e=>this.sound.toll(e),this.sky.onThunder=(...e)=>this.sound.thunder(...e),this.discs=Object.keys(_0).map(()=>({x:0,z:0,r:0,push:0,y:0})),this.tmp=new H,this.fall=new nb(this,t.fall),this.chains.onSnap=(e,t)=>{this.sound.snap(e,t),this.spray.shed(this.time,e,16)}}snapshot(){return{time:this.time,laps:this.laps,steps:structuredClone(this.steps),discs:structuredClone(this.discs),colossus:this.colossus.snapshot(),chains:this.chains.snapshot(),birds:this.birds.snapshot(),sky:{next:this.sky.next,start:this.sky.start}}}rewind(e){this.time=e.time,this.laps=e.laps,this.steps=structuredClone(e.steps),e.discs.forEach((e,t)=>Object.assign(this.discs[t],e)),q.uWrapZ.value=this.laps*u0,this.people.lapZ=q.uWrapZ.value,this.colossus.rewind(e.colossus),this.colossus.update(this.time,0),this.chains.rewind(e.chains),this.birds.rewind(e.birds),Object.assign(this.sky,e.sky),this.step(0)}step(e){this.time+=e;let{colossus:t,time:n}=this,r=this.fall;r.before(e),t.update(n,e,r.overlay);let i=t.rig.bodyZ;if(t.rig.laps!==this.laps){let e=-(t.rig.laps-this.laps)*u0;this.laps=t.rig.laps;for(let t of[this.chains,this.water,this.spray,this.birds,this.director,this.sound])t.shift(e);q.uWrapZ.value=this.laps*u0,this.people.lapZ=q.uWrapZ.value}q.uTime.value=n,this.#e(e,i),e>0&&this.chains.update(e),r.after(e),q.uCrowd.value=r.active?this.crowd+=e*Math.max(0,1-Math.max(0,r.tau-3)/6):this.crowd=n,this.water.update(e,0,i+20,this.discs),this.birds.update(n,e,this.stage.camera.position),rb.forEach(([e,n,r],i)=>{t.world(e,n,this.tmp),q.uAmber.value[i].set(this.tmp.x,this.tmp.y,this.tmp.z,r*(1-Math.min(1,q.uDark.value)))}),q.uAmberLevel.value=1+.05*Math.sin(n*.9)*Math.sin(n*2.3)}#e(e,t){let n=0;for(let[r,i]of Object.entries(_0)){let a=this.colossus.rig.feet[r],o=this.discs[n++],s=a.z-i.toe*Math.cos(a.pitch),c=a.y+Math.max(0,Math.sin(a.pitch))*i.toe*.8*!a.knee,l=e>0?(c-o.y)/e:0;o.x=a.x,o.z=s,o.y=c;let u=c<Y;if(a.knee>0&&(o.z=s+a.knee*14),o.r=u?18.5:0,o.push=u?Math.max(-1.6,Math.min(1.6,-l*.13)):0,e<=0)continue;let d=this.steps[r];d!==void 0&&a.step!==d.step&&a.down&&this.#t(r,a,s),Math.random()<e*2.2&&this.water.splash((Math.random()-.5)*90,t+(Math.random()-.4)*190,1.1+Math.random(),.1+.14*Math.random()),d?.down&&!a.down&&(this.water.splash(a.x,s,16,-1.2),this.spray.footfall(this.time,a.x,s,15,.28)),!a.down&&a.swing>.06&&a.swing<.72&&c>4.6&&this.spray.pour(this.time,a.x,c+1,s,15,Math.ceil(170*e*(1-a.swing))),this.steps[r]={step:a.step,down:a.down}}}#t(e,t,n){let r=_0[e],i=r.front?1:.82,a=this.time;this.water.splash(t.x,n,22,3.6*i),this.spray.footfall(a,t.x,n,18.5,i),this.spray.crown(a,t.x,n,18.5,.46*i,1.1),this.birds.alarm(t.x,n,330),this.director.impact(Math.hypot(t.x-this.stage.camera.position.x,n-this.stage.camera.position.z,this.stage.camera.position.y*.6));let o=this.colossus,s=e.slice(-1),c=r.s;this.spray.shed(a,o.world((r.front?`fore`:`shin`)+s,[c*42,80,r.front?50:-48],this.tmp),34),this.spray.shed(a,o.world(`torso`,[c*34,150,r.front?30:-40],this.tmp),40),this.sound.footfall(this.tmp.set(t.x,Y,n),i)}draw(e){let t=this.stage,n=this.colossus.rig.bodyZ;this.director.update(e,n),this.sky.update(this.time,t.camera),this.city.update(t.camera.position),this.flames.begin(),this.people.update(this.time,t.camera.position,n+60,this.fall.active?{crowd:this.crowd,s:this.fall.s}:null),this.chains.glow(this.flames,1-Math.min(1,Math.max(0,(q.uDark.value-.5)*4))),this.fall.glow(this.flames),this.flames.end(),this.spray.flush(),t.focus.set(0,0,n+25),t.eyeRate=1-Math.exp(-e*1.6),t.render()}},ab=new b1({canvas:document.querySelector(`canvas`),antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});ab.info.autoReset=!1;var ob=new ib(ab,Object.fromEntries(await Promise.all([`colossus`,`cathedral`,`city`,`figures`,`fall`].map(async e=>[e,await T1(`./baked/${e}`)])))),sb=new cv(ab,ob.stage),cb=()=>sb.resize(innerWidth,innerHeight);addEventListener(`resize`,cb),cb();var lb=!0,ub=1,db=performance.now(),fb=!1;ob.director.onToggle=()=>{lb=!lb};var{fall:pb,director:mb}=ob,hb=null,gb=e=>{hb||={t:0,fn:e}};mb.onFall=()=>{vb>0||hb||(lb=!0,pb.active?pb.s>a3.end&&mb.onReplay():pb.ready.then(()=>pb.trigger()))},mb.onReplay=()=>{pb.active&&(lb=!0,gb(()=>{pb.restore(),mb.toCinema(0),mb.first=!1,vb=_b}))},mb.onReturn=()=>vb>0?(vb=0,!1):pb.active?(mb.mode===`fall`?gb(()=>{pb.restore(),mb.toCinema(0),mb.first=!1}):mb.toFall(),!0):!1;var _b=2.6,vb=0,yb=e=>{vb>0&&(vb-=e)<=0&&(vb=0,pb.trigger()),hb&&(hb.t+=e,hb.fn&&hb.t>.55&&(hb.fn(),hb.fn=null),mb.veil=hb.fn?Math.max(0,1-hb.t/.5):Math.min(1,(hb.t-.55)/1.1),hb.t>1.7&&(mb.veil=1,hb=null))};for(let e=0;e<180;e++)ob.step(1/30);pb.warm(()=>{mb.veil=0,ob.draw(0),mb.veil=1});var bb=e=>{if(fb)return;requestAnimationFrame(bb);let t=Math.min(.05,Math.max(0,(e-db)/1e3));db=e,ub+=(+!!lb-ub)*(1-Math.exp(-t*5)),!lb&&ub<.002&&(ub=0),sb.begin(),yb(lb?t:0),ob.step(t*ub),ob.draw(t),ob.sound.update(t,ub),sb.end(t)};requestAnimationFrame(bb),ob.sound.load(`./`),new URLSearchParams(location.search).has(`debug`)&&(window.pilgrimage={world:ob,governor:sb,SHOTS:v6,G:q,hold(){fb=!0},release(){fb=!1,db=performance.now(),requestAnimationFrame(bb)},BEAT:a3,async fallTo(e,t=1/60){for(await pb.ready,pb.trigger();pb.s<e;)ob.step(t),mb.update(t,ob.colossus.rig.bodyZ);return ob.stage.snapEye=!0,ob.draw(0),ob.stage.snapEye=!0,ob.draw(0),pb.s},seek(e,t=1/30){for(;ob.time<e;)ob.step(Math.min(t,e-ob.time))},view(e,t,n=40){let r=ob.director,i=ob.colossus.rig.bodyZ;r.mode=`fly`;let a=new H(e[0],e[1],e[2]+i),o=new H(t[0],t[1],t[2]+i).sub(a).normalize();r.pos.copy(a),r.fly.vel.set(0,0,0),r.fly.yaw=r.fly.tyaw=Math.atan2(-o.x,-o.z),r.fly.pitch=r.fly.tpitch=Math.asin(o.y),r.shake=0,ob.stage.camera.fov=n,ob.stage.snapEye=!0,ob.draw(0),ob.stage.snapEye=!0},shot(e,t){let n=ob.director;n.mode=`cinema`,n.shot=e,n.z0=null,n.first=!1,n.t=0,n.shake=0,ob.draw(0),n.t=Math.max(0,t*v6[e].len),ob.step(0),ob.stage.snapEye=!0,ob.draw(0),ob.stage.snapEye=!0}});