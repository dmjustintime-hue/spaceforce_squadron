(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();class Nd{constructor(e){this.name=e}async create(e){return{id:String(Date.now()),...e}}async getList(){return[]}filter(){return this}subscribe(e){return e([]),()=>{}}async update(e,t){return{id:e,...t}}async delete(e){return!0}}class Ud{constructor(){this.clientId="mock-client",this.peers={},this.presence={},this.roomState={},this.client={id:this.clientId},this.initializeCalled=!1,this.onmessage=()=>{}}async initialize(){this.initializeCalled=!0,window.WebsimSocket}collection(e){return new Nd(e)}updatePresence(){}updateRoomState(){}requestPresenceUpdate(){}subscribePresence(e){try{e(this.presence)}catch{}return()=>{}}subscribeRoomState(e){try{e(this.roomState)}catch{}return()=>{}}subscribePresenceUpdateRequests(e){return()=>{}}send(){}dispatchMockEvent(e){try{this.onmessage({data:e})}catch(t){console.warn(t)}}}typeof window<"u"&&(typeof window.WebsimSocket>"u"&&(window.WebsimSocket=Ud),typeof window.websim>"u"&&(window.websim={getCurrentUser:async()=>({username:"pilot_mock",id:"mock-user",avatar_url:""}),getCurrentProject:async()=>({id:"mock-project",title:"Mock Project"}),upload:async s=>{throw new Error("upload unavailable in shim")},postComment:async()=>({error:"unavailable"}),chat:{completions:{create:async()=>({content:"Mock AI response"})}},addEventListener:()=>{},textToSpeech:async()=>({url:""}),imageGen:async()=>({url:""})}),typeof window.toggleModal>"u"&&(window.toggleModal=function(s,e=!0){try{const t=document.getElementById(s);if(!t)return;e?(t.style.display=s.includes("modal")||s.includes("screen")?"flex":"block",t.offsetWidth,t.classList.add("open")):(t.classList.remove("open"),t.style.display="none")}catch(t){console.warn("toggleModal shim error",t)}}),typeof window.setupTabs>"u"&&(window.setupTabs=function(){}),typeof window.createFlipCard>"u"&&(window.createFlipCard=function(s){const e=document.createElement("div");return e.innerText=s?.name||"Item",e.style.padding="8px",e.style.background="rgba(0,0,0,0.4)",e.style.color="#fff",e}),typeof window.renderPresenceEntry>"u"&&(window.renderPresenceEntry=function(s){const e=document.createElement("div");return e.innerText=s?.username||s?.id||"pilot",e.style.color="#fff",e}));const sl="183",Fd=0,zl=1,Od=2,Lr=1,Mh=2,Fs=3,Jn=0,nn=1,Qt=2,Un=0,Ii=1,Yt=2,Hl=3,Vl=4,Bd=5,Ti=100,kd=101,zd=102,Hd=103,Vd=104,Gd=200,Wd=201,Xd=202,$d=203,eo=204,to=205,qd=206,jd=207,Yd=208,Kd=209,Zd=210,Jd=211,Qd=212,eu=213,tu=214,no=0,io=1,so=2,as=3,ro=4,ao=5,oo=6,lo=7,Sh=0,nu=1,iu=2,Fn=0,bh=1,wh=2,Eh=3,rl=4,Th=5,Ah=6,Ch=7,Gl="attached",su="detached",Rh=300,Di=301,os=302,Dr=303,la=304,Qr=306,ls=1e3,Dn=1001,Gr=1002,It=1003,Ih=1004,Os=1005,Pt=1006,Nr=1007,Yn=1008,cn=1009,Ph=1010,Lh=1011,Gs=1012,al=1013,Bn=1014,fn=1015,hn=1016,ol=1017,ll=1018,Ws=1020,Dh=35902,Nh=35899,Uh=1021,Fh=1022,pn=1023,Qn=1026,Ci=1027,cl=1028,hl=1029,cs=1030,dl=1031,ul=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,co=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,_o=37488,yo=37489,xo=37490,vo=37491,Mo=37808,So=37809,bo=37810,wo=37811,Eo=37812,To=37813,Ao=37814,Co=37815,Ro=37816,Io=37817,Po=37818,Lo=37819,Do=37820,No=37821,Uo=36492,Fo=36494,Oo=36495,Bo=36283,ko=36284,zo=36285,Ho=36286,Xs=2300,$s=2301,ca=2302,Wl=2303,Xl=2400,$l=2401,ql=2402,ru=2500,au=0,Oh=1,Vo=2,ou=3200,Bh=0,lu=1,di="",Vt="srgb",en="srgb-linear",Wr="linear",st="srgb",Bi=7680,jl=519,cu=512,hu=513,du=514,fl=515,uu=516,fu=517,pl=518,pu=519,Go=35044,Yl="300 es",Nn=2e3,qs=2001;function mu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function gu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _u(){const s=js("canvas");return s.style.display="block",s}const Kl={};function Xr(...s){const e="THREE."+s.shift();console.log(e,...s)}function kh(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Te(...s){s=kh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ue(...s){s=kh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function $r(...s){const e=s.join(" ");e in Kl||(Kl[e]=!0,Te(...s))}function yu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const xu={[no]:io,[so]:oo,[ro]:lo,[as]:ao,[io]:no,[oo]:so,[lo]:ro,[ao]:as};class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zl=1234567;const ks=Math.PI/180,hs=180/Math.PI;function En(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[s&255]+Wt[s>>8&255]+Wt[s>>16&255]+Wt[s>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function ml(s,e){return(s%e+e)%e}function vu(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Mu(s,e,t){return s!==e?(t-s)/(e-s):0}function zs(s,e,t){return(1-t)*s+t*e}function Su(s,e,t,n){return zs(s,e,1-Math.exp(-t*n))}function bu(s,e=1){return e-Math.abs(ml(s,e*2)-e)}function wu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Eu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Tu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Au(s,e){return s+Math.random()*(e-s)}function Cu(s){return s*(.5-Math.random())}function Ru(s){s!==void 0&&(Zl=s);let e=Zl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Iu(s){return s*ks}function Pu(s){return s*hs}function Lu(s){return(s&s-1)===0&&s!==0}function Du(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Uu(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Wo={DEG2RAD:ks,RAD2DEG:hs,generateUUID:En,clamp:Ye,euclideanModulo:ml,mapLinear:vu,inverseLerp:Mu,lerp:zs,damp:Su,pingpong:bu,smoothstep:wu,smootherstep:Eu,randInt:Tu,randFloat:Au,randFloatSpread:Cu,seededRandom:Ru,degToRad:Iu,radToDeg:Pu,isPowerOfTwo:Lu,ceilPowerOfTwo:Du,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:Uu,normalize:rt,denormalize:Mn};class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ei{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){const y=Math.acos(p),S=Math.sin(y);m=Math.sin(m*y)/S,o=Math.sin(o*y)/S,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o;const y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new I,Jl=new ei;class He{constructor(e,t,n,i,r,a,o,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],S=i[4],M=i[7],A=i[2],E=i[5],R=i[8];return r[0]=a*_+o*y+l*A,r[3]=a*p+o*S+l*E,r[6]=a*m+o*M+l*R,r[1]=c*_+h*y+d*A,r[4]=c*p+h*S+d*E,r[7]=c*m+h*M+d*R,r[2]=u*_+f*y+g*A,r[5]=u*p+f*S+g*E,r[8]=u*m+f*M+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(da.makeScale(e,t)),this}rotate(e){return this.premultiply(da.makeRotation(-e)),this}translate(e,t){return this.premultiply(da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const da=new He,Ql=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){const s={enabled:!0,workingColorSpace:en,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?Wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return $r("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return $r("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[en]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}const Ke=Fu();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ki;class Ou{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=js("canvas")),ki.width=e.width,ki.height=e.height;const i=ki.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=js("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bu=0;class gl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ua(i[a].image)):r.push(ua(i[a]))}else r=ua(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ua(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ou.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}let ku=0;const fa=new I;class kt extends gs{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Dn,i=Dn,r=Pt,a=Yn,o=pn,l=cn,c=kt.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=En(),this.name="",this.source=new gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fa).x}get height(){return this.source.getSize(fa).y}get depth(){return this.source.getSize(fa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Rh;kt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,i=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(f+1)/2,A=(m+1)/2,E=(h+u)/4,R=(d+_)/4,v=(g+p)/4;return S>M&&S>A?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=E/n,r=R/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=v/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=R/r,i=v/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zu extends gs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];const i={width:e,height:t,depth:n.depth},r=new kt(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new gl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends zu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zh extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=It,this.minFilter=It,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hu extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=It,this.minFilter=It,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class We{constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,g,_,p){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,g,_,p)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vu,e,Gu)}lookAt(e,t,n){const i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),si.crossVectors(n,an),si.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),si.crossVectors(n,an)),si.normalize(),ir.crossVectors(an,si),i[0]=si.x,i[4]=ir.x,i[8]=an.x,i[1]=si.y,i[5]=ir.y,i[9]=an.y,i[2]=si.z,i[6]=ir.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],S=n[7],M=n[11],A=n[15],E=i[0],R=i[4],v=i[8],w=i[12],F=i[1],C=i[5],U=i[9],O=i[13],H=i[2],G=i[6],k=i[10],V=i[14],ee=i[3],Z=i[7],he=i[11],_e=i[15];return r[0]=a*E+o*F+l*H+c*ee,r[4]=a*R+o*C+l*G+c*Z,r[8]=a*v+o*U+l*k+c*he,r[12]=a*w+o*O+l*V+c*_e,r[1]=h*E+d*F+u*H+f*ee,r[5]=h*R+d*C+u*G+f*Z,r[9]=h*v+d*U+u*k+f*he,r[13]=h*w+d*O+u*V+f*_e,r[2]=g*E+_*F+p*H+m*ee,r[6]=g*R+_*C+p*G+m*Z,r[10]=g*v+_*U+p*k+m*he,r[14]=g*w+_*O+p*V+m*_e,r[3]=y*E+S*F+M*H+A*ee,r[7]=y*R+S*C+M*G+A*Z,r[11]=y*v+S*U+M*k+A*he,r[15]=y*w+S*O+M*V+A*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],y=l*f-c*u,S=o*f-c*d,M=o*u-l*d,A=a*f-c*h,E=a*u-l*h,R=a*d-o*h;return t*(_*y-p*S+m*M)-n*(g*y-p*A+m*E)+i*(g*S-_*A+m*R)-r*(g*M-_*E+p*R)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=t*o-n*a,S=t*l-i*a,M=t*c-r*a,A=n*l-i*o,E=n*c-r*o,R=i*c-r*l,v=h*_-d*g,w=h*p-u*g,F=h*m-f*g,C=d*p-u*_,U=d*m-f*_,O=u*m-f*p,H=y*O-S*U+M*C+A*F-E*w+R*v;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/H;return e[0]=(o*O-l*U+c*C)*G,e[1]=(i*U-n*O-r*C)*G,e[2]=(_*R-p*E+m*A)*G,e[3]=(u*E-d*R-f*A)*G,e[4]=(l*F-a*O-c*w)*G,e[5]=(t*O-i*F+r*w)*G,e[6]=(p*M-g*R-m*S)*G,e[7]=(h*R-u*M+f*S)*G,e[8]=(a*U-o*F+c*v)*G,e[9]=(n*F-t*U-r*v)*G,e[10]=(g*E-_*M+m*y)*G,e[11]=(d*M-h*E-f*y)*G,e[12]=(o*w-a*C-l*v)*G,e[13]=(t*C-n*w+i*v)*G,e[14]=(_*S-g*A-p*y)*G,e[15]=(h*A-d*S+u*y)*G,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,y=l*c,S=l*h,M=l*d,A=n.x,E=n.y,R=n.z;return i[0]=(1-(_+m))*A,i[1]=(f+M)*A,i[2]=(g-S)*A,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(u+m))*E,i[6]=(p+y)*E,i[7]=0,i[8]=(g+S)*R,i[9]=(p-y)*R,i[10]=(1-(u+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zi.set(i[0],i[1],i[2]).length();const o=zi.set(i[4],i[5],i[6]).length(),l=zi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),yn.copy(this);const c=1/a,h=1/o,d=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Nn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===qs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Nn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Nn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===qs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zi=new I,yn=new We,Vu=new I(0,0,0),Gu=new I(1,1,1),si=new I,ir=new I,an=new I,tc=new We,nc=new ei;class gn{constructor(e=0,t=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nc.setFromEuler(this),this.setFromQuaternion(nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Hh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wu=0;const ic=new I,Hi=new ei,Gn=new We,sr=new I,ws=new I,Xu=new I,$u=new ei,sc=new I(1,0,0),rc=new I(0,1,0),ac=new I(0,0,1),oc={type:"added"},qu={type:"removed"},Vi={type:"childadded",child:null},pa={type:"childremoved",child:null};class _t extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new I,t=new gn,n=new ei,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new He}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(rc,e)}rotateZ(e){return this.rotateOnAxis(ac,e)}translateOnAxis(e,t){return ic.copy(e).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(rc,e)}translateZ(e){return this.translateOnAxis(ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sr.copy(e):sr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ws,sr,this.up):Gn.lookAt(sr,ws,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),Hi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qu),pa.child=e,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,$u,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}_t.DEFAULT_UP=new I(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Bt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ju={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ju)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},rr={h:0,s:0,l:0};function ga(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=ml(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ga(a,r,e+1/3),this.g=ga(a,r,e),this.b=ga(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=Vh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ke.workingToColorSpace(Xt.copy(this),e),Math.round(Ye(Xt.r*255,0,255))*65536+Math.round(Ye(Xt.g*255,0,255))*256+Math.round(Ye(Xt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Xt.copy(this),t);const n=Xt.r,i=Xt.g,r=Xt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Vt){Ke.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,n=Xt.g,i=Xt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(rr);const n=zs(ri.h,rr.h,t),i=zs(ri.s,rr.s,t),r=zs(ri.l,rr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new me;me.NAMES=Vh;class Zt{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new Zt(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Gh extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xn=new I,Wn=new I,_a=new I,Xn=new I,Gi=new I,Wi=new I,lc=new I,ya=new I,xa=new I,va=new I,Ma=new mt,Sa=new mt,ba=new mt;class Sn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xn.subVectors(e,t),i.cross(xn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xn.subVectors(i,t),Wn.subVectors(n,t),_a.subVectors(e,t);const a=xn.dot(xn),o=xn.dot(Wn),l=xn.dot(_a),c=Wn.dot(Wn),h=Wn.dot(_a),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ma.setScalar(0),Sa.setScalar(0),ba.setScalar(0),Ma.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ma,r.x),a.addScaledVector(Sa,r.y),a.addScaledVector(ba,r.z),a}static isFrontFacing(e,t,n,i){return xn.subVectors(n,t),Wn.subVectors(e,t),xn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),xn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Gi.subVectors(i,n),Wi.subVectors(r,n),ya.subVectors(e,n);const l=Gi.dot(ya),c=Wi.dot(ya);if(l<=0&&c<=0)return t.copy(n);xa.subVectors(e,i);const h=Gi.dot(xa),d=Wi.dot(xa);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Gi,a);va.subVectors(e,r);const f=Gi.dot(va),g=Wi.dot(va);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Wi,o);const p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return lc.subVectors(r,i),o=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(lc,o);const m=1/(p+_+u);return a=_*m,o=u*m,t.copy(n).addScaledVector(Gi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),or.subVectors(this.max,Es),Xi.subVectors(e.a,Es),$i.subVectors(e.b,Es),qi.subVectors(e.c,Es),ai.subVectors($i,Xi),oi.subVectors(qi,$i),gi.subVectors(Xi,qi);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-gi.z,gi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,gi.z,0,-gi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-gi.y,gi.x,0];return!wa(t,Xi,$i,qi,or)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,Xi,$i,qi,or))?!1:(lr.crossVectors(ai,oi),t=[lr.x,lr.y,lr.z],wa(t,Xi,$i,qi,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new I,new I,new I,new I,new I,new I,new I,new I],vn=new I,ar=new kn,Xi=new I,$i=new I,qi=new I,ai=new I,oi=new I,gi=new I,Es=new I,or=new I,lr=new I,_i=new I;function wa(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){_i.fromArray(s,r);const o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Tt=new I,cr=new Le;let Yu=0;class Rt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Go,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Go&&(e.usage=this.usage),e}}class Wh extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xh extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Ku=new kn,Ts=new I,Ea=new I;class zn{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ku.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ts,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Ea)),this.expandByPoint(Ts.copy(e.center).sub(Ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Zu=0;const dn=new We,Ta=new _t,ji=new I,on=new kn,As=new kn,Ot=new I;class yt extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?Xh:Wh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(on.min,As.min),on.expandByPoint(Ot),Ot.addVectors(on.max,As.max),on.expandByPoint(Ot)):(on.expandByPoint(As.min),on.expandByPoint(As.max))}on.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(e,c),Ot.add(ji)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new I,l[v]=new I;const c=new I,h=new I,d=new I,u=new Le,f=new Le,g=new Le,_=new I,p=new I;function m(v,w,F){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,F),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,F),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[v].add(_),o[w].add(_),o[F].add(_),l[v].add(p),l[w].add(p),l[F].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let v=0,w=y.length;v<w;++v){const F=y[v],C=F.start,U=F.count;for(let O=C,H=C+U;O<H;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new I,M=new I,A=new I,E=new I;function R(v){A.fromBufferAttribute(i,v),E.copy(A);const w=o[v];S.copy(w),S.sub(A.multiplyScalar(A.dot(w))).normalize(),M.crossVectors(E,w);const C=M.dot(l[v])<0?-1:1;a.setXYZW(v,S.x,S.y,S.z,C)}for(let v=0,w=y.length;v<w;++v){const F=y[v],C=F.start,U=F.count;for(let O=C,H=C+U;O<H;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Rt(u,h,d)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ju{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Go,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new I;class _l{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _l(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Qu=0;class On extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Ii,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=to,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eo&&(n.blendSrc=this.blendSrc),this.blendDst!==to&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qn=new I,Aa=new I,hr=new I,li=new I,Ca=new I,dr=new I,Ra=new I;class ea{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Aa.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Aa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(hr),o=li.dot(this.direction),l=-li.dot(hr),c=li.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Aa).addScaledVector(hr,u),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,i,r){Ca.subVectors(t,e),dr.subVectors(n,e),Ra.crossVectors(Ca,dr);let a=this.direction.dot(Ra),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,e);const l=o*this.direction.dot(dr.crossVectors(li,dr));if(l<0)return null;const c=o*this.direction.dot(Ca.cross(li));if(c<0||l+c>a)return null;const h=-o*li.dot(Ra);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const cc=new We,yi=new ea,ur=new zn,hc=new I,fr=new I,pr=new I,mr=new I,Ia=new I,gr=new I,dc=new I,_r=new I;class Y extends _t{constructor(e=new yt,t=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Ia.fromBufferAttribute(d,e),a?gr.addScaledVector(Ia,h):gr.addScaledVector(Ia.sub(t),h))}t.add(gr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(ur.containsPoint(yi.origin)===!1&&(yi.intersectSphere(ur,hc)===null||yi.origin.distanceToSquared(hc)>(e.far-e.near)**2))&&(cc.copy(r).invert(),yi.copy(e.ray).applyMatrix4(cc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,A=S;M<A;M+=3){const E=o.getX(M),R=o.getX(M+1),v=o.getX(M+2);i=yr(this,m,e,n,c,h,d,E,R,v),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);i=yr(this,a,e,n,c,h,d,y,S,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,A=S;M<A;M+=3){const E=M,R=M+1,v=M+2;i=yr(this,m,e,n,c,h,d,E,R,v),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=p,S=p+1,M=p+2;i=yr(this,a,e,n,c,h,d,y,S,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function ef(s,e,t,n,i,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Jn,o),l===null)return null;_r.copy(o),_r.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(_r);return c<t.near||c>t.far?null:{distance:c,point:_r.clone(),object:s}}function yr(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,fr),s.getVertexPosition(l,pr),s.getVertexPosition(c,mr);const h=ef(s,e,t,n,fr,pr,mr,dc);if(h){const d=new I;Sn.getBarycoord(dc,fr,pr,mr,d),i&&(h.uv=Sn.getInterpolatedAttribute(i,o,l,c,d,new Le)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,o,l,c,d,new Le)),a&&(h.normal=Sn.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new I,materialIndex:0};Sn.getNormal(fr,pr,mr,u.normal),h.face=u,h.barycoord=d}return h}const uc=new I,fc=new mt,pc=new mt,tf=new I,mc=new We,xr=new I,Pa=new zn,gc=new We,La=new ea;class nf extends Y{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gl,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xr),this.boundingBox.expandByPoint(xr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xr),this.boundingSphere.expandByPoint(xr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1&&(gc.copy(i).invert(),La.copy(e.ray).applyMatrix4(gc),!(this.boundingBox!==null&&La.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,La)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===su?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;fc.fromBufferAttribute(i.attributes.skinIndex,e),pc.fromBufferAttribute(i.attributes.skinWeight,e),uc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=pc.getComponent(r);if(a!==0){const o=fc.getComponent(r);mc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(tf.copy(uc).applyMatrix4(mc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class $h extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class yl extends kt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=It,h=It,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _c=new We,sf=new We;class xl{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:sf;_c.multiplyMatrices(o,t[r]),_c.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new xl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new yl(t,e,e,pn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Te("Skeleton: No bone found with UUID:",r),a=new $h),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Xo extends Rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Yi=new We,yc=new We,vr=[],xc=new kn,rf=new We,Cs=new Y,Rs=new zn;class af extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),xc.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(xc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Rs.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yi),yc.multiplyMatrices(n,Yi),Cs.matrixWorld=yc,Cs.raycast(e,vr);for(let a=0,o=vr.length;a<o;a++){const l=vr[a];l.instanceId=r,l.object=this,t.push(l)}vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yl(new Float32Array(i*this.count),i,this.count,cl,fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Da=new I,of=new I,lf=new He;class Ei{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Da.subVectors(n,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lf.getNormalMatrix(e),i=this.coplanarPoint(Da).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new zn,cf=new Le(.5,.5),Mr=new I;class vl{constructor(e=new Ei,t=new Ei,n=new Ei,i=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],S=r[13],M=r[14],A=r[15];if(i[0].setComponents(c-a,f-h,m-g,A-y).normalize(),i[1].setComponents(c+a,f+h,m+g,A+y).normalize(),i[2].setComponents(c+o,f+d,m+_,A+S).normalize(),i[3].setComponents(c-o,f-d,m-_,A-S).normalize(),n)i[4].setComponents(l,u,p,M).normalize(),i[5].setComponents(c-l,f-u,m-p,A-M).normalize();else if(i[4].setComponents(c-l,f-u,m-p,A-M).normalize(),t===Nn)i[5].setComponents(c+l,f+u,m+p,A+M).normalize();else if(t===qs)i[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);const t=cf.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Mr.x=i.normal.x>0?e.max.x:e.min.x,Mr.y=i.normal.y>0?e.max.y:e.min.y,Mr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qh extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qr=new I,jr=new I,vc=new We,Is=new ea,Sr=new zn,Na=new I,Mc=new I;class Ml extends _t{constructor(e=new yt,t=new qh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)qr.fromBufferAttribute(t,i-1),jr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qr.distanceTo(jr);e.setAttribute("lineDistance",new Qe(n,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=r,e.ray.intersectsSphere(Sr)===!1)return;vc.copy(i).invert(),Is.copy(e.ray).applyMatrix4(vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){const m=h.getX(_),y=h.getX(_+1),S=br(this,e,Is,l,m,y,_);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(f),m=br(this,e,Is,l,_,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){const m=br(this,e,Is,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=br(this,e,Is,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function br(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(qr.fromBufferAttribute(o,i),jr.fromBufferAttribute(o,r),t.distanceSqToSegment(qr,jr,Na,Mc)>n)return;Na.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Na);if(!(c<e.near||c>e.far))return{distance:c,point:Mc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Sc=new I,bc=new I;class hf extends Ml{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Sc.fromBufferAttribute(t,i),bc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sc.distanceTo(bc);e.setAttribute("lineDistance",new Qe(n,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class df extends Ml{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ta extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wc=new We,$o=new ea,wr=new zn,Er=new I;class Sl extends _t{constructor(e=new yt,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;wc.copy(i).invert(),$o.copy(e.ray).applyMatrix4(wc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){const p=c.getX(g);Er.fromBufferAttribute(d,p),Ec(Er,p,l,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Er.fromBufferAttribute(d,g),Ec(Er,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ec(s,e,t,n,i,r,a){const o=$o.distanceSqToPoint(s);if(o<t){const l=new I;$o.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class jh extends kt{constructor(e=[],t=Di,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ys extends kt{constructor(e,t,n=Bn,i,r,a,o=It,l=It,c,h=Qn,d=1){if(h!==Qn&&h!==Ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class uf extends Ys{constructor(e,t=Bn,n=Di,i,r,a=It,o=It,l,c=Qn){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yh extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ct extends yt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function g(_,p,m,y,S,M,A,E,R,v,w){const F=M/R,C=A/v,U=M/2,O=A/2,H=E/2,G=R+1,k=v+1;let V=0,ee=0;const Z=new I;for(let he=0;he<k;he++){const _e=he*C-O;for(let ue=0;ue<G;ue++){const Ve=ue*F-U;Z[_]=Ve*y,Z[p]=_e*S,Z[m]=H,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[p]=0,Z[m]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(ue/R),d.push(1-he/v),V+=1}}for(let he=0;he<v;he++)for(let _e=0;_e<R;_e++){const ue=u+_e+G*he,Ve=u+_e+G*(he+1),gt=u+(_e+1)+G*(he+1),pt=u+(_e+1)+G*he;l.push(ue,Ve,pt),l.push(Ve,gt,pt),ee+=6}o.addGroup(f,ee,w),f+=ee,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ct(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bl extends yt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,_=i+1,p=new I,m=new I;for(let y=0;y<=g;y++){let S=0,M=0,A=0,E=0;if(y<=n){const w=y/n,F=w*Math.PI/2;M=-h-e*Math.cos(F),A=e*Math.sin(F),E=-e*Math.cos(F),S=w*d}else if(y<=n+r){const w=(y-n)/r;M=-h+w*t,A=e,E=0,S=d+w*u}else{const w=(y-n-r)/n,F=w*Math.PI/2;M=h+e*Math.sin(F),A=e*Math.cos(F),E=e*Math.sin(F),S=d+u+w*d}const R=Math.max(0,Math.min(1,S/f));let v=0;y===0?v=.5/i:y===g&&(v=-.5/i);for(let w=0;w<=i;w++){const F=w/i,C=F*Math.PI*2,U=Math.sin(C),O=Math.cos(C);m.x=-A*O,m.y=M,m.z=A*U,o.push(m.x,m.y,m.z),p.set(-A*O,E,A*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(F+v,R)}if(y>0){const w=(y-1)*_;for(let F=0;F<i;F++){const C=w+F,U=w+F+1,O=y*_+F,H=y*_+F+1;a.push(C,U,O),a.push(U,H,O)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ct extends yt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],p=n/2;let m=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function y(){const M=new I,A=new I;let E=0;const R=(t-e)/n;for(let v=0;v<=r;v++){const w=[],F=v/r,C=F*(t-e)+e;for(let U=0;U<=i;U++){const O=U/i,H=O*l+o,G=Math.sin(H),k=Math.cos(H);A.x=C*G,A.y=-F*n+p,A.z=C*k,d.push(A.x,A.y,A.z),M.set(G,R,k).normalize(),u.push(M.x,M.y,M.z),f.push(O,1-F),w.push(g++)}_.push(w)}for(let v=0;v<i;v++)for(let w=0;w<r;w++){const F=_[w][v],C=_[w+1][v],U=_[w+1][v+1],O=_[w][v+1];(e>0||w!==0)&&(h.push(F,C,O),E+=3),(t>0||w!==r-1)&&(h.push(C,U,O),E+=3)}c.addGroup(m,E,0),m+=E}function S(M){const A=g,E=new Le,R=new I;let v=0;const w=M===!0?e:t,F=M===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,p*F,0),u.push(0,F,0),f.push(.5,.5),g++;const C=g;for(let U=0;U<=i;U++){const H=U/i*l+o,G=Math.cos(H),k=Math.sin(H);R.x=w*k,R.y=p*F,R.z=w*G,d.push(R.x,R.y,R.z),u.push(0,F,0),E.x=G*.5+.5,E.y=k*.5*F+.5,f.push(E.x,E.y),g++}for(let U=0;U<i;U++){const O=A+U,H=C+U;M===!0?h.push(H,H+1,O):h.push(H+1,H,O),v+=3}c.addGroup(m,v,M===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class At extends Ct{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new At(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _s extends yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const S=new I,M=new I,A=new I;for(let E=0;E<t.length;E+=3)f(t[E+0],S),f(t[E+1],M),f(t[E+2],A),l(S,M,A,y)}function l(y,S,M,A){const E=A+1,R=[];for(let v=0;v<=E;v++){R[v]=[];const w=y.clone().lerp(M,v/E),F=S.clone().lerp(M,v/E),C=E-v;for(let U=0;U<=C;U++)U===0&&v===E?R[v][U]=w:R[v][U]=w.clone().lerp(F,U/C)}for(let v=0;v<E;v++)for(let w=0;w<2*(E-v)-1;w++){const F=Math.floor(w/2);w%2===0?(u(R[v][F+1]),u(R[v+1][F]),u(R[v][F])):(u(R[v][F+1]),u(R[v+1][F+1]),u(R[v+1][F]))}}function c(y){const S=new I;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){const y=new I;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];const M=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;a.push(M,1-A)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){const S=a[y+0],M=a[y+2],A=a[y+4],E=Math.max(S,M,A),R=Math.min(S,M,A);E>.9&&R<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,S){const M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){const y=new I,S=new I,M=new I,A=new I,E=new Le,R=new Le,v=new Le;for(let w=0,F=0;w<r.length;w+=9,F+=6){y.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),E.set(a[F+0],a[F+1]),R.set(a[F+2],a[F+3]),v.set(a[F+4],a[F+5]),A.copy(y).add(S).add(M).divideScalar(3);const C=p(A);_(E,F+0,y,C),_(R,F+2,S,C),_(v,F+4,M,C)}}function _(y,S,M,A){A<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.vertices,e.indices,e.radius,e.detail)}}class Ks extends _s{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ks(e.radius,e.detail)}}class ns extends _s{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ns(e.radius,e.detail)}}class Ni extends _s{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ni(e.radius,e.detail)}}class Ui extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const y=m*u-a;for(let S=0;S<c;S++){const M=S*d-r;g.push(M,-y,0),_.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const S=y+c*m,M=y+c*(m+1),A=y+1+c*(m+1),E=y+1+c*m;f.push(S,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hs extends yt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new I,g=new Le;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const p=_*(n+1);for(let m=0;m<n;m++){const y=m+p,S=y,M=y+n+1,A=y+n+2,E=y+1;o.push(S,M,E),o.push(M,A,E)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class tn extends yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],S=m/n;let M=0;m===0&&a===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const E=A/t;d.x=-e*Math.cos(i+E*r)*Math.sin(a+S*o),d.y=e*Math.cos(a+S*o),d.z=e*Math.sin(i+E*r)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(E+M,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const S=h[m][y+1],M=h[m][y],A=h[m+1][y],E=h[m+1][y+1];(m!==0||a>0)&&f.push(S,M,E),(m!==n-1||l<Math.PI)&&f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class na extends _s{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new na(e.radius,e.detail)}}class Ri extends yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new I,f=new I,g=new I;for(let _=0;_<=n;_++){const p=a+_/n*o;for(let m=0;m<=i;m++){const y=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=i;p++){const m=(i+1)*_+p-1,y=(i+1)*(_-1)+p-1,S=(i+1)*(_-1)+p,M=(i+1)*_+p;l.push(m,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function ds(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(s){const e={};for(let t=0;t<s.length;t++){const n=ds(s[t]);for(const i in n)e[i]=n[i]}return e}function ff(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Kh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Yr={clone:ds,merge:Jt};var pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jt extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class gf extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pe extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tt extends Pe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _f extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yf extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Tr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function xf(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Tc(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Zh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class ys{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class vf extends ys{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=e,o=2*t-n;break;case ql:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:a=e,l=2*n-t;break;case ql:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-f)*p+(1.5+f)*_+.5*g,M=f*p-f*_;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+S*a[l+A]+M*a[d+A];return r}}class Mf extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}}class Sf extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class bf extends ys{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){const _=(n-t)/(i-t),p=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*_;return r}const f=o*2,g=e-1;for(let _=0;_!==o;++_){const p=a[c+_],m=a[l+_],y=g*f+_*2,S=u[y],M=u[y+1],A=e*f+_*2,E=d[A],R=d[A+1];let v=(n-t)/(i-t),w,F,C,U,O;for(let H=0;H<8;H++){w=v*v,F=w*v,C=1-v,U=C*C,O=U*C;const k=O*t+3*U*v*S+3*C*w*E+F*i-n;if(Math.abs(k)<1e-10)break;const V=3*U*(S-t)+6*C*v*(E-S)+3*w*(i-E);if(Math.abs(V)<1e-10)break;v=v-k/V,v=Math.max(0,Math.min(1,v))}r[_]=O*p+3*U*v*M+3*C*w*R+F*m}return r}}class Tn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new bf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case $s:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case Wl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&gu(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ca,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=$s;class xs extends Tn{constructor(e,t,n){super(e,t,n)}}xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Xs;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Jh extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}Jh.prototype.ValueTypeName="color";class us extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}us.prototype.ValueTypeName="number";class wf extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}}class fs extends Tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wf(this.times,this.values,this.getValueSize(),e)}}fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;class vs extends Tn{constructor(e,t,n){super(e,t,n)}}vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Xs;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;class ps extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}ps.prototype.ValueTypeName="vector";class Ef{constructor(e="",t=-1,n=[],i=ru){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=En(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Af(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=xf(l);l=Tc(l,1,h),c=Tc(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new us(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Te("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ue("AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,_){if(f.length!==0){const p=[],m=[];Zh(f,p,m,g),p.length!==0&&_.push(new d(u,p,m))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)f[u[g].morphTargets[_]]=-1;for(const _ in f){const p=[],m=[];for(let y=0;y!==u[g].morphTargets.length;++y){const S=u[g];p.push(S.time),m.push(S.morphTarget===_?1:0)}i.push(new us(".morphTargetInfluence["+_+"]",p,m))}l=f.length*a}else{const f=".bones["+t[d].name+"]";n(ps,f+".position",u,"pos",i),n(fs,f+".quaternion",u,"rot",i),n(ps,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Tf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return us;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return Jh;case"quaternion":return fs;case"bool":case"boolean":return xs;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Af(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Tf(s.type);if(s.times===void 0){const t=[],n=[];Zh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Ac(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Ac(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ac(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Cf{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Rf=new Cf;class Ms{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";const jn={};class If extends Error{constructor(e,t){super(e),this.response=t}}class Qh extends Ms{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:i});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=jn[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let _=0;const p=new ReadableStream({start(m){y();function y(){d.read().then(({done:S,value:M})=>{if(S)m.close();else{_+=M.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let E=0,R=h.length;E<R;E++){const v=h[E];v.onProgress&&v.onProgress(A)}m.enqueue(M),y()}},S=>{m.error(S)})}}});return new Response(p)}else throw new If(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Kn.add(`file:${e}`,c);const h=jn[e];delete jn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=jn[e];if(h===void 0)throw this.manager.itemError(e),c;delete jn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ki=new WeakMap;class Pf extends Ms{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Kn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ki.get(a);d===void 0&&(d=[],Ki.set(a,d)),d.push({onLoad:t,onError:i})}return a}const o=js("img");function l(){h(),t&&t(this);const d=Ki.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Ki.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),Kn.remove(`image:${e}`);const u=Ki.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(d)}Ki.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Js extends Ms{constructor(e){super(e)}load(e,t,n,i){const r=new kt,a=new Pf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ia extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ua=new We,Cc=new I,Rc=new I;class wl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Cc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cc),Rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rc),t.updateMatrixWorld(),Ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===qs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ar=new I,Cr=new ei,Cn=new I;class ed extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ar,Cr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Cr,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ar,Cr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Cr,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ci=new I,Ic=new Le,Pc=new Le;class qt extends ed{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Pc),t.subVectors(Pc,Ic)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Lf extends wl{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class td extends ia{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Df extends wl{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}}class In extends ia{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Qs extends ed{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Nf extends wl{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vt extends ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Nf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class qo extends ia{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Vs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Fa=new WeakMap;class Uf extends Ms{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Kn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Fa.has(a)===!0)i&&i(Fa.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Fa.set(l,c),Kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Zi=-90,Ji=1;class Ff extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qt(Zi,Ji,e,t);i.layers=this.layers,this.add(i);const r=new qt(Zi,Ji,e,t);r.layers=this.layers,this.add(r);const a=new qt(Zi,Ji,e,t);a.layers=this.layers,this.add(a);const o=new qt(Zi,Ji,e,t);o.layers=this.layers,this.add(o);const l=new qt(Zi,Ji,e,t);l.layers=this.layers,this.add(l);const c=new qt(Zi,Ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Of extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Bf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=kf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function kf(){this._document.hidden===!1&&this.reset()}const El="\\[\\]\\.:\\/",zf=new RegExp("["+El+"]","g"),Tl="[^"+El+"]",Hf="[^"+El.replace("\\.","")+"]",Vf=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Gf=/(WCOD+)?/.source.replace("WCOD",Hf),Wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),$f=new RegExp("^"+Vf+Gf+Wf+Xf+"$"),qf=["material","materials","bones","map"];class jf{constructor(e,t,n){const i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class at{constructor(e,t,n){this.path=t,this.parsedPath=n||at.parseTrackName(t),this.node=at.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new at.Composite(e,t,n):new at(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zf,"")}static parseTrackName(e){const t=$f.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);qf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=at.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}at.Composite=jf;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Oa{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Te("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Lc(s,e,t,n){const i=Yf(n);switch(t){case Uh:return s*e;case cl:return s*e/i.components*i.byteLength;case hl:return s*e/i.components*i.byteLength;case cs:return s*e*2/i.components*i.byteLength;case dl:return s*e*2/i.components*i.byteLength;case Fh:return s*e*3/i.components*i.byteLength;case pn:return s*e*4/i.components*i.byteLength;case ul:return s*e*4/i.components*i.byteLength;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ho:case fo:return Math.max(s,16)*Math.max(e,8)/4;case co:case uo:return Math.max(s,8)*Math.max(e,8)/2;case po:case mo:case _o:case yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:case vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case No:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Fo:case Oo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Bo:case ko:return Math.ceil(s/4)*Math.ceil(e/4)*8;case zo:case Ho:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yf(s){switch(s){case cn:case Ph:return{byteLength:1,components:1};case Gs:case Lh:case hn:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case Bn:case al:case fn:return{byteLength:4,components:1};case Dh:case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);function nd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Kf(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,Mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Gp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Yp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Kp=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,xg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,vg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,bg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Zf,alphahash_pars_fragment:Jf,alphamap_fragment:Qf,alphamap_pars_fragment:ep,alphatest_fragment:tp,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:hp,bumpmap_pars_fragment:dp,clipping_planes_fragment:up,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:_p,color_pars_vertex:yp,color_vertex:xp,common:vp,cube_uv_reflection_fragment:Mp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:bp,displacementmap_vertex:wp,emissivemap_fragment:Ep,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Cp,envmap_fragment:Rp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Pp,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Gp,envmap_vertex:Dp,fog_vertex:Np,fog_pars_vertex:Up,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:kp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Vp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:$p,lights_phong_pars_fragment:qp,lights_physical_fragment:jp,lights_physical_pars_fragment:Yp,lights_fragment_begin:Kp,lights_fragment_maps:Zp,lights_fragment_end:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:dm,morphtarget_pars_vertex:um,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:_m,normal_vertex:ym,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:bm,opaque_fragment:wm,packing:Em,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Cm,dithering_pars_fragment:Rm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Nm,shadowmask_pars_fragment:Um,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:Bm,skinnormal_vertex:km,specularmap_fragment:zm,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Gm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:$m,uv_pars_vertex:qm,uv_vertex:jm,worldpos_vertex:Ym,background_vert:Km,background_frag:Zm,backgroundCube_vert:Jm,backgroundCube_frag:Qm,cube_vert:eg,cube_frag:tg,depth_vert:ng,depth_frag:ig,distance_vert:sg,distance_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:dg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:_g,meshphong_vert:yg,meshphong_frag:xg,meshphysical_vert:vg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:bg,points_vert:wg,points_frag:Eg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Cg,sprite_frag:Rg},oe={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ln={basic:{uniforms:Jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Jt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Jt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new me(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Jt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Jt([oe.points,oe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Jt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Jt([oe.common,oe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Jt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Jt([oe.sprite,oe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Jt([oe.common,oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Jt([oe.lights,oe.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Ln.physical={uniforms:Jt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Rr={r:0,b:0,g:0},vi=new gn,Ig=new We;function Pg(s,e,t,n,i,r){const a=new me(0);let o=i===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){const M=y.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(y){let S=!1;const M=f(y);M===null?p(a,o):M&&M.isColor&&(p(M,1),S=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,S){const M=f(S);M&&(M.isCubeTexture||M.mapping===Qr)?(c===void 0&&(c=new Y(new ct(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ds(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),vi.copy(S.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(vi)),c.material.toneMapped=Ke.getTransfer(M.colorSpace)!==st,(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Y(new Ui(2,2),new jt({name:"BackgroundMaterial",uniforms:ds(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(M.colorSpace)!==st,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(Rr,Kh(s)),t.buffers.color.setClear(Rr.r,Rr.g,Rr.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:_,dispose:m}}function Lg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(C,U,O,H,G){let k=!1;const V=d(C,H,O,U);r!==V&&(r=V,c(r.object)),k=f(C,H,O,G),k&&g(C,H,O,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(C,U,O,H),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function d(C,U,O,H){const G=H.wireframe===!0;let k=n[U.id];k===void 0&&(k={},n[U.id]=k);const V=C.isInstancedMesh===!0?C.id:0;let ee=k[V];ee===void 0&&(ee={},k[V]=ee);let Z=ee[O.id];Z===void 0&&(Z={},ee[O.id]=Z);let he=Z[G];return he===void 0&&(he=u(l()),Z[G]=he),he}function u(C){const U=[],O=[],H=[];for(let G=0;G<t;G++)U[G]=0,O[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:H,object:C,attributes:{},index:null}}function f(C,U,O,H){const G=r.attributes,k=U.attributes;let V=0;const ee=O.getAttributes();for(const Z in ee)if(ee[Z].location>=0){const _e=G[Z];let ue=k[Z];if(ue===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),_e===void 0||_e.attribute!==ue||ue&&_e.data!==ue.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function g(C,U,O,H){const G={},k=U.attributes;let V=0;const ee=O.getAttributes();for(const Z in ee)if(ee[Z].location>=0){let _e=k[Z];_e===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(_e=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(_e=C.instanceColor));const ue={};ue.attribute=_e,_e&&_e.data&&(ue.data=_e.data),G[Z]=ue,V++}r.attributes=G,r.attributesNum=V,r.index=H}function _(){const C=r.newAttributes;for(let U=0,O=C.length;U<O;U++)C[U]=0}function p(C){m(C,0)}function m(C,U){const O=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;O[C]=1,H[C]===0&&(s.enableVertexAttribArray(C),H[C]=1),G[C]!==U&&(s.vertexAttribDivisor(C,U),G[C]=U)}function y(){const C=r.newAttributes,U=r.enabledAttributes;for(let O=0,H=U.length;O<H;O++)U[O]!==C[O]&&(s.disableVertexAttribArray(O),U[O]=0)}function S(C,U,O,H,G,k,V){V===!0?s.vertexAttribIPointer(C,U,O,G,k):s.vertexAttribPointer(C,U,O,H,G,k)}function M(C,U,O,H){_();const G=H.attributes,k=O.getAttributes(),V=U.defaultAttributeValues;for(const ee in k){const Z=k[ee];if(Z.location>=0){let he=G[ee];if(he===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),he!==void 0){const _e=he.normalized,ue=he.itemSize,Ve=e.get(he);if(Ve===void 0)continue;const gt=Ve.buffer,pt=Ve.type,j=Ve.bytesPerElement,ie=pt===s.INT||pt===s.UNSIGNED_INT||he.gpuType===al;if(he.isInterleavedBufferAttribute){const ae=he.data,ze=ae.stride,De=he.offset;if(ae.isInstancedInterleavedBuffer){for(let Fe=0;Fe<Z.locationSize;Fe++)m(Z.location+Fe,ae.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<Z.locationSize;Fe++)p(Z.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let Fe=0;Fe<Z.locationSize;Fe++)S(Z.location+Fe,ue/Z.locationSize,pt,_e,ze*j,(De+ue/Z.locationSize*Fe)*j,ie)}else{if(he.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)m(Z.location+ae,he.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ae=0;ae<Z.locationSize;ae++)p(Z.location+ae);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let ae=0;ae<Z.locationSize;ae++)S(Z.location+ae,ue/Z.locationSize,pt,_e,ue*j,ue/Z.locationSize*ae*j,ie)}}else if(V!==void 0){const _e=V[ee];if(_e!==void 0)switch(_e.length){case 2:s.vertexAttrib2fv(Z.location,_e);break;case 3:s.vertexAttrib3fv(Z.location,_e);break;case 4:s.vertexAttrib4fv(Z.location,_e);break;default:s.vertexAttrib1fv(Z.location,_e)}}}}y()}function A(){w();for(const C in n){const U=n[C];for(const O in U){const H=U[O];for(const G in H){const k=H[G];for(const V in k)h(k[V].object),delete k[V];delete H[G]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;const U=n[C.id];for(const O in U){const H=U[O];for(const G in H){const k=H[G];for(const V in k)h(k[V].object),delete k[V];delete H[G]}}delete n[C.id]}function R(C){for(const U in n){const O=n[U];for(const H in O){const G=O[H];if(G[C.id]===void 0)continue;const k=G[C.id];for(const V in k)h(k[V].object),delete k[V];delete G[C.id]}}}function v(C){for(const U in n){const O=n[U],H=C.isInstancedMesh===!0?C.id:0,G=O[H];if(G!==void 0){for(const k in G){const V=G[k];for(const ee in V)h(V[ee].object),delete V[ee];delete G[k]}delete O[H],Object.keys(O).length===0&&delete n[U]}}}function w(){F(),a=!0,r!==i&&(r=i,c(r.object))}function F(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:F,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Dg(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ng(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==pn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const v=R===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==cn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fn&&!v)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:E}}function Ug(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Ei,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,S=y*4;let M=m.clippingState||null;l.value=M,M=h(g,u,S,f);for(let A=0;A!==S;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}const ui=4,Dc=[.125,.215,.35,.446,.526,.582],Ai=20,Fg=256,Ps=new Qs,Nc=new me;let Ba=null,ka=0,za=0,Ha=!1;const Og=new I;class Uc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=Og}=r;Ba=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ba,ka,za),this._renderer.xr.enabled=Ha,e.scissorTest=!1,Qi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Di||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ba=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:hn,format:pn,colorSpace:en,depthBuffer:!1},i=Fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Bg(r)),this._blurMaterial=zg(r,e,t),this._ggxMaterial=kg(r,e,t)}return i}_compileMaterial(e){const t=new Y(new yt,e);this._renderer.compile(t,Ps)}_sceneToCubeUV(e,t,n,i,r){const l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Nc),d.toneMapping=Fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Y(new ct,new Re({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let m=!1;const y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy(Nc),m=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const A=this._cubeSize;Qi(i,M*A,S>2?A:0,A,A),d.setRenderTarget(i),m&&d.render(_,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Di||e.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Qi(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ps)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,f=d*u,{_lodMax:g}=this,_=this._sizeLods[n],p=3*_*(n>g-ui?n-g+ui:0),m=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Qi(r,p,m,3*_,2*_),i.setRenderTarget(r),i.render(o,Ps),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Qi(e,p,m,3*_,2*_),i.setRenderTarget(e),i.render(o,Ps)}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ue("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[i];d.material=c;const u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ai-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Ai;p>Ai&&Te(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ai}`);const m=[];let y=0;for(let R=0;R<Ai;++R){const v=R/_,w=Math.exp(-v*v/2);m.push(w),R===0?y+=w:R<p&&(y+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const M=this._sizeLods[i],A=3*M*(i>S-ui?i-S+ui:0),E=4*(this._cubeSize-M);Qi(t,A,E,3*M,2*M),l.setRenderTarget(t),l.render(d,Ps)}}function Bg(s){const e=[],t=[],n=[];let i=s;const r=s-ui+1+Dc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-ui?l=Dc[a-s+ui-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*f),S=new Float32Array(p*g*f),M=new Float32Array(m*g*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,v=E>2?0:-1,w=[R,v,0,R+2/3,v,0,R+2/3,v+1,0,R,v,0,R+2/3,v+1,0,R,v+1,0];y.set(w,_*g*E),S.set(u,p*g*E);const F=[E,E,E,E,E,E];M.set(F,m*g*E)}const A=new yt;A.setAttribute("position",new Rt(y,_)),A.setAttribute("uv",new Rt(S,p)),A.setAttribute("faceIndex",new Rt(M,m)),n.push(new Y(A,null)),i>ui&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Fc(s,e,t){const n=new sn(s,e,t);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qi(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function kg(s,e,t){return new jt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Fg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sa(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function zg(s,e,t){const n=new Float32Array(Ai),i=new I(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Oc(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Bc(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function sa(){return`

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
	`}class id extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new jh(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ct(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Un});r.uniforms.tEquirect.value=t;const a=new Y(i,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Pt),new Ff(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}function Hg(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Dr||f===la)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new id(g.height);return _.fromEquirectangularTexture(s,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const f=u.mapping,g=f===Dr||f===la,_=f===Di||f===os;if(g||_){let p=t.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Uc(s)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Uc(s)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Dr?u.mapping=Di:f===la&&(u.mapping=os),u}function l(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Vg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&$r("WebGLRenderer: "+n+" extension not supported."),i}}}function Gg(s,e,t,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const y=f.array;_=f.version;for(let S=0,M=y.length;S<M;S+=3){const A=y[S+0],E=y[S+1],R=y[S+2];u.push(A,E,E,R,R,A)}}else{const y=g.array;_=g.version;for(let S=0,M=y.length/3-1;S<M;S+=3){const A=S+0,E=S+1,R=S+2;u.push(A,E,E,R,R,A)}}const p=new(g.count>=65535?Xh:Wh)(u,1);p.version=_;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Wg(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function d(u,f,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/a,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y]*_[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Xg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function $g(s,e,t){const n=new WeakMap,i=new mt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*A*4*d),R=new zh(E,M,A,d);R.type=fn,R.needsUpdate=!0;const v=S*4;for(let F=0;F<d;F++){const C=p[F],U=m[F],O=y[F],H=M*A*4*F;for(let G=0;G<C.count;G++){const k=G*v;f===!0&&(i.fromBufferAttribute(C,G),E[H+k+0]=i.x,E[H+k+1]=i.y,E[H+k+2]=i.z,E[H+k+3]=0),g===!0&&(i.fromBufferAttribute(U,G),E[H+k+4]=i.x,E[H+k+5]=i.y,E[H+k+6]=i.z,E[H+k+7]=0),_===!0&&(i.fromBufferAttribute(O,G),E[H+k+8]=i.x,E[H+k+9]=i.y,E[H+k+10]=i.z,E[H+k+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new Le(M,A)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function qg(s,e,t,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const jg={[bh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function Yg(s,e,t,n,i){const r=new sn(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),a=new sn(e,t,{type:hn,depthBuffer:!1,stencilBuffer:!1}),o=new yt;o.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const l=new gf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Y(o,l),h=new Qs(-1,1,1,-1,0,1);let d=null,u=null,f=!1,g,_=null,p=[],m=!1;this.setSize=function(y,S){r.setSize(y,S),a.setSize(y,S);for(let M=0;M<p.length;M++){const A=p[M];A.setSize&&A.setSize(y,S)}},this.setEffects=function(y){p=y,m=p.length>0&&p[0].isRenderPass===!0;const S=r.width,M=r.height;for(let A=0;A<p.length;A++){const E=p[A];E.setSize&&E.setSize(S,M)}},this.begin=function(y,S){if(f||y.toneMapping===Fn&&p.length===0)return!1;if(_=S,S!==null){const M=S.width,A=S.height;(r.width!==M||r.height!==A)&&this.setSize(M,A)}return m===!1&&y.setRenderTarget(r),g=y.toneMapping,y.toneMapping=Fn,!0},this.hasRenderPass=function(){return m},this.end=function(y,S){y.toneMapping=g,f=!0;let M=r,A=a;for(let E=0;E<p.length;E++){const R=p[E];if(R.enabled!==!1&&(R.render(y,A,M,S),R.needsSwap!==!1)){const v=M;M=A,A=v}}if(d!==y.outputColorSpace||u!==y.toneMapping){d=y.outputColorSpace,u=y.toneMapping,l.defines={},Ke.getTransfer(d)===st&&(l.defines.SRGB_TRANSFER="");const E=jg[u];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(_),y.render(c,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}const sd=new kt,jo=new Ys(1,1),rd=new zh,ad=new Hu,od=new jh,kc=[],zc=[],Hc=new Float32Array(16),Vc=new Float32Array(9),Gc=new Float32Array(4);function Ss(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=kc[i];if(r===void 0&&(r=new Float32Array(i),kc[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Lt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ra(s,e){let t=zc[e];t===void 0&&(t=new Int32Array(e),zc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Kg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Zg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function Jg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function Qg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function e0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Gc.set(n),s.uniformMatrix2fv(this.addr,!1,Gc),Dt(t,n)}}function t0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Vc.set(n),s.uniformMatrix3fv(this.addr,!1,Vc),Dt(t,n)}}function n0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Hc.set(n),s.uniformMatrix4fv(this.addr,!1,Hc),Dt(t,n)}}function i0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function s0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function r0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function a0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function o0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function l0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function c0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function h0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function d0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(jo.compareFunction=t.isReversedDepthBuffer()?pl:fl,r=jo):r=sd,t.setTexture2D(e||r,i)}function u0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ad,i)}function f0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||od,i)}function p0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||rd,i)}function m0(s){switch(s){case 5126:return Kg;case 35664:return Zg;case 35665:return Jg;case 35666:return Qg;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(s,e){s.uniform1fv(this.addr,e)}function _0(s,e){const t=Ss(e,this.size,2);s.uniform2fv(this.addr,t)}function y0(s,e){const t=Ss(e,this.size,3);s.uniform3fv(this.addr,t)}function x0(s,e){const t=Ss(e,this.size,4);s.uniform4fv(this.addr,t)}function v0(s,e){const t=Ss(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function M0(s,e){const t=Ss(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function S0(s,e){const t=Ss(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function b0(s,e){s.uniform1iv(this.addr,e)}function w0(s,e){s.uniform2iv(this.addr,e)}function E0(s,e){s.uniform3iv(this.addr,e)}function T0(s,e){s.uniform4iv(this.addr,e)}function A0(s,e){s.uniform1uiv(this.addr,e)}function C0(s,e){s.uniform2uiv(this.addr,e)}function R0(s,e){s.uniform3uiv(this.addr,e)}function I0(s,e){s.uniform4uiv(this.addr,e)}function P0(s,e,t){const n=this.cache,i=e.length,r=ra(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=jo:a=sd;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function L0(s,e,t){const n=this.cache,i=e.length,r=ra(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ad,r[a])}function D0(s,e,t){const n=this.cache,i=e.length,r=ra(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||od,r[a])}function N0(s,e,t){const n=this.cache,i=e.length,r=ra(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||rd,r[a])}function U0(s){switch(s){case 5126:return g0;case 35664:return _0;case 35665:return y0;case 35666:return x0;case 35674:return v0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return b0;case 35667:case 35671:return w0;case 35668:case 35672:return E0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}}class F0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m0(t.type)}}class O0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U0(t.type)}}class B0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function Wc(s,e){s.seq.push(e),s.map[e.id]=e}function k0(s,e,t){const n=s.name,i=n.length;for(Va.lastIndex=0;;){const r=Va.exec(n),a=Va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Wc(t,c===void 0?new F0(o,s,e):new O0(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new B0(o),Wc(t,d)),t=d}}}class kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);k0(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Xc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const z0=37297;let H0=0;function V0(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const $c=new He;function G0(s){Ke._getMatrix($c,Ke.workingColorSpace,s);const e=`mat3( ${$c.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Wr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+V0(s.getShaderSource(e),o)}else return r}function W0(s,e){const t=G0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const X0={[bh]:"Linear",[wh]:"Reinhard",[Eh]:"Cineon",[rl]:"ACESFilmic",[Ah]:"AgX",[Ch]:"Neutral",[Th]:"Custom"};function $0(s,e){const t=X0[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new I;function q0(){Ke.getLuminanceCoefficients(Ir);const s=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Y0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K0(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Bs(s){return s!==""}function jc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(s){return s.replace(Z0,Q0)}const J0=new Map;function Q0(s,e){let t=Ge[e];if(t===void 0){const n=J0.get(e);if(n!==void 0)t=Ge[n],Te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yo(t)}const e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(s){return s.replace(e_,t_)}function t_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const n_={[Lr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function i_(s){return n_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const s_={[Di]:"ENVMAP_TYPE_CUBE",[os]:"ENVMAP_TYPE_CUBE",[Qr]:"ENVMAP_TYPE_CUBE_UV"};function r_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":s_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const a_={[os]:"ENVMAP_MODE_REFRACTION"};function o_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const l_={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[nu]:"ENVMAP_BLENDING_MIX",[iu]:"ENVMAP_BLENDING_ADD"};function c_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":l_[s.combine]||"ENVMAP_BLENDING_NONE"}function h_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d_(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=i_(t),c=r_(t),h=o_(t),d=c_(t),u=h_(t),f=j0(t),g=Y0(r),_=i.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(p=[Zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[Zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Fn?$0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,W0("linearToOutputTexel",t.outputColorSpace),q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),a=Yo(a),a=jc(a,t),a=Yc(a,t),o=Yo(o),o=jc(o,t),o=Yc(o,t),a=Kc(a),o=Kc(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=y+p+a,M=y+m+o,A=Xc(i,i.VERTEX_SHADER,S),E=Xc(i,i.FRAGMENT_SHADER,M);i.attachShader(_,A),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(C){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(A)||"",H=i.getShaderInfoLog(E)||"",G=U.trim(),k=O.trim(),V=H.trim();let ee=!0,Z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(ee=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,A,E);else{const he=qc(i,A,"vertex"),_e=qc(i,E,"fragment");Ue("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+he+`
`+_e)}else G!==""?Te("WebGLProgram: Program Info Log:",G):(k===""||V==="")&&(Z=!1);Z&&(C.diagnostics={runnable:ee,programLog:G,vertexShader:{log:k,prefix:p},fragmentShader:{log:V,prefix:m}})}i.deleteShader(A),i.deleteShader(E),v=new kr(i,_),w=K0(i,_)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(_,z0)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}let u_=0;class f_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new p_(e),t.set(e,n)),n}}class p_{constructor(e){this.id=u_++,this.code=e,this.usedTimes=0}}function m_(s,e,t,n,i,r){const a=new Hh,o=new f_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,w,F,C,U){const O=C.fog,H=U.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||G,k),ee=V&&V.mapping===Qr?V.image.height:null,Z=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Te("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_e=he!==void 0?he.length:0;let ue=0;H.morphAttributes.position!==void 0&&(ue=1),H.morphAttributes.normal!==void 0&&(ue=2),H.morphAttributes.color!==void 0&&(ue=3);let Ve,gt,pt,j;if(Z){const it=Ln[Z];Ve=it.vertexShader,gt=it.fragmentShader}else Ve=v.vertexShader,gt=v.fragmentShader,o.update(v),pt=o.getVertexShaderID(v),j=o.getFragmentShaderID(v);const ie=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,De=U.isBatchedMesh===!0,Fe=!!v.map,Ut=!!v.matcap,Ze=!!V,nt=!!v.aoMap,ht=!!v.lightMap,Xe=!!v.bumpMap,Mt=!!v.normalMap,P=!!v.displacementMap,Et=!!v.emissiveMap,et=!!v.metalnessMap,ut=!!v.roughnessMap,be=v.anisotropy>0,T=v.clearcoat>0,x=v.dispersion>0,D=v.iridescence>0,q=v.sheen>0,K=v.transmission>0,$=be&&!!v.anisotropyMap,ye=T&&!!v.clearcoatMap,se=T&&!!v.clearcoatNormalMap,Ie=T&&!!v.clearcoatRoughnessMap,Ne=D&&!!v.iridescenceMap,J=D&&!!v.iridescenceThicknessMap,te=q&&!!v.sheenColorMap,xe=q&&!!v.sheenRoughnessMap,Me=!!v.specularMap,de=!!v.specularColorMap,$e=!!v.specularIntensityMap,L=K&&!!v.transmissionMap,re=K&&!!v.thicknessMap,ne=!!v.gradientMap,pe=!!v.alphaMap,Q=v.alphaTest>0,X=!!v.alphaHash,ve=!!v.extensions;let Be=Fn;v.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Be=s.toneMapping);const ft={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Ve,fragmentShader:gt,defines:v.defines,customVertexShaderID:pt,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:De,batchingColor:De&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:en,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:Ut,envMap:Ze,envMapMode:Ze&&V.mapping,envMapCubeUVHeight:ee,aoMap:nt,lightMap:ht,bumpMap:Xe,normalMap:Mt,displacementMap:P,emissiveMap:Et,normalMapObjectSpace:Mt&&v.normalMapType===lu,normalMapTangentSpace:Mt&&v.normalMapType===Bh,metalnessMap:et,roughnessMap:ut,anisotropy:be,anisotropyMap:$,clearcoat:T,clearcoatMap:ye,clearcoatNormalMap:se,clearcoatRoughnessMap:Ie,dispersion:x,iridescence:D,iridescenceMap:Ne,iridescenceThicknessMap:J,sheen:q,sheenColorMap:te,sheenRoughnessMap:xe,specularMap:Me,specularColorMap:de,specularIntensityMap:$e,transmission:K,transmissionMap:L,thicknessMap:re,gradientMap:ne,opaque:v.transparent===!1&&v.blending===Ii&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:Q,alphaHash:X,combine:v.combine,mapUv:Fe&&g(v.map.channel),aoMapUv:nt&&g(v.aoMap.channel),lightMapUv:ht&&g(v.lightMap.channel),bumpMapUv:Xe&&g(v.bumpMap.channel),normalMapUv:Mt&&g(v.normalMap.channel),displacementMapUv:P&&g(v.displacementMap.channel),emissiveMapUv:Et&&g(v.emissiveMap.channel),metalnessMapUv:et&&g(v.metalnessMap.channel),roughnessMapUv:ut&&g(v.roughnessMap.channel),anisotropyMapUv:$&&g(v.anisotropyMap.channel),clearcoatMapUv:ye&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:se&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:J&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:te&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(v.sheenRoughnessMap.channel),specularMapUv:Me&&g(v.specularMap.channel),specularColorMapUv:de&&g(v.specularColorMap.channel),specularIntensityMapUv:$e&&g(v.specularIntensityMap.channel),transmissionMapUv:L&&g(v.transmissionMap.channel),thicknessMapUv:re&&g(v.thicknessMap.channel),alphaMapUv:pe&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Mt||be),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Fe||pe),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Be,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===st,decodeVideoTextureEmissive:Et&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===st,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qt,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ve&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&v.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function p(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const F in v.defines)w.push(F),w.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(m(w,v),y(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function y(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function S(v){const w=f[v.type];let F;if(w){const C=Ln[w];F=Yr.clone(C.uniforms)}else F=v.uniforms;return F}function M(v,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new d_(s,w,v,i),c.push(F),h.set(w,F)),F}function A(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:S,acquireProgram:M,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:R}}function g_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function __(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Jc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Qc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function l(u,f,g,_,p,m){const y=o(u,f,g,_,p,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function c(u,f,g,_,p,m){const y=o(u,f,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||__),n.length>1&&n.sort(f||Jc),i.length>1&&i.sort(f||Jc)}function d(){for(let u=e,f=s.length;u<f;u++){const g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function y_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Qc,s.set(n,[a])):i>=r.length?(a=new Qc,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function x_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new me};break;case"SpotLight":t={position:new I,direction:new I,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function v_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let M_=0;function S_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function b_(s){const e=new x_,t=v_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new We,a=new We;function o(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,y=0,S=0,M=0,A=0,E=0,R=0;c.sort(S_);for(let w=0,F=c.length;w<F;w++){const C=c[w],U=C.color,O=C.intensity,H=C.distance;let G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===cs?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=U.r*O,d+=U.g*O,u+=U.b*O;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],O);R++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,ee=t.get(C);ee.shadowIntensity=V.intensity,ee.shadowBias=V.bias,ee.shadowNormalBias=V.normalBias,ee.shadowRadius=V.radius,ee.shadowMapSize=V.mapSize,n.directionalShadow[f]=ee,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=k,f++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(U).multiplyScalar(O),k.distance=H,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[_]=k;const V=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,V.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=V.matrix,C.castShadow){const ee=t.get(C);ee.shadowIntensity=V.intensity,ee.shadowBias=V.bias,ee.shadowNormalBias=V.normalBias,ee.shadowRadius=V.radius,ee.shadowMapSize=V.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=G,M++}_++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(U).multiplyScalar(O),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=k,p++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const V=C.shadow,ee=t.get(C);ee.shadowIntensity=V.intensity,ee.shadowBias=V.bias,ee.shadowNormalBias=V.normalBias,ee.shadowRadius=V.radius,ee.shadowMapSize=V.mapSize,ee.shadowCameraNear=V.camera.near,ee.shadowCameraFar=V.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=k,g++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(O),k.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[m]=k,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const v=n.hash;(v.directionalLength!==f||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==p||v.hemiLength!==m||v.numDirectionalShadows!==y||v.numPointShadows!==S||v.numSpotShadows!==M||v.numSpotMaps!==A||v.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,v.directionalLength=f,v.pointLength=g,v.spotLength=_,v.rectAreaLength=p,v.hemiLength=m,v.numDirectionalShadows=y,v.numPointShadows=S,v.numSpotShadows=M,v.numSpotMaps=A,v.numLightProbes=R,n.version=M_++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const S=c[m];if(S.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),d++}else if(S.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function eh(s){const e=new b_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function w_(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new eh(s),e.set(i,[o])):r>=a.length?(o=new eh(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`,A_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],C_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],th=new We,Ls=new I,Ga=new I;function R_(s,e,t){let n=new vl;const i=new Le,r=new Le,a=new mt,o=new _f,l=new yf,c={},h=t.maxTextureSize,d={[Jn]:nn,[nn]:Jn,[Qt]:Qt},u=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:E_,fragmentShader:T_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new yt;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Y(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let m=this.type;this.render=function(E,R,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Mh&&(Te("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Lr);const w=s.getRenderTarget(),F=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Un),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=m!==this.type;O&&R.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=E.length;H<G;H++){const k=E[H],V=k.shadow;if(V===void 0){Te("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const ee=V.getFrameExtents();i.multiply(ee),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,V.mapSize.y=r.y));const Z=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||O===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Fs){if(k.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new sn(i.x,i.y,{format:cs,type:hn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new Ys(i.x,i.y,fn),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=Qn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=It,V.map.depthTexture.magFilter=It}else k.isPointLight?(V.map=new id(i.x),V.map.depthTexture=new uf(i.x,Bn)):(V.map=new sn(i.x,i.y),V.map.depthTexture=new Ys(i.x,i.y,Bn)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=Qn,this.type===Lr?(V.map.depthTexture.compareFunction=Z?pl:fl,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=It,V.map.depthTexture.magFilter=It);V.camera.updateProjectionMatrix()}const he=V.map.isWebGLCubeRenderTarget?6:1;for(let _e=0;_e<he;_e++){if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,_e),s.clear();else{_e===0&&(s.setRenderTarget(V.map),s.clear());const ue=V.getViewport(_e);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),U.viewport(a)}if(k.isPointLight){const ue=V.camera,Ve=V.matrix,gt=k.distance||ue.far;gt!==ue.far&&(ue.far=gt,ue.updateProjectionMatrix()),Ls.setFromMatrixPosition(k.matrixWorld),ue.position.copy(Ls),Ga.copy(ue.position),Ga.add(A_[_e]),ue.up.copy(C_[_e]),ue.lookAt(Ga),ue.updateMatrixWorld(),Ve.makeTranslation(-Ls.x,-Ls.y,-Ls.z),th.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),V._frustum.setFromProjectionMatrix(th,ue.coordinateSystem,ue.reversedDepth)}else V.updateMatrices(k);n=V.getFrustum(),M(R,v,V.camera,k,this.type)}V.isPointLightShadow!==!0&&this.type===Fs&&y(V,v),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(w,F,C)};function y(E,R){const v=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new sn(i.x,i.y,{format:cs,type:hn})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,v,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,v,f,_,null)}function S(E,R,v,w){let F=null;const C=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)F=C;else if(F=v.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=F.uuid,O=R.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let G=H[O];G===void 0&&(G=F.clone(),H[O]=G,R.addEventListener("dispose",A)),F=G}if(F.visible=R.visible,F.wireframe=R.wireframe,w===Fs?F.side=R.shadowSide!==null?R.shadowSide:R.side:F.side=R.shadowSide!==null?R.shadowSide:d[R.side],F.alphaMap=R.alphaMap,F.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,F.map=R.map,F.clipShadows=R.clipShadows,F.clippingPlanes=R.clippingPlanes,F.clipIntersection=R.clipIntersection,F.displacementMap=R.displacementMap,F.displacementScale=R.displacementScale,F.displacementBias=R.displacementBias,F.wireframeLinewidth=R.wireframeLinewidth,F.linewidth=R.linewidth,v.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const U=s.properties.get(F);U.light=v}return F}function M(E,R,v,w,F){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Fs)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);const O=e.update(E),H=E.material;if(Array.isArray(H)){const G=O.groups;for(let k=0,V=G.length;k<V;k++){const ee=G[k],Z=H[ee.materialIndex];if(Z&&Z.visible){const he=S(E,Z,w,F);E.onBeforeShadow(s,E,R,v,O,he,ee),s.renderBufferDirect(v,null,O,he,E,ee),E.onAfterShadow(s,E,R,v,O,he,ee)}}}else if(H.visible){const G=S(E,H,w,F);E.onBeforeShadow(s,E,R,v,O,G,null),s.renderBufferDirect(v,null,O,G,E,null),E.onAfterShadow(s,E,R,v,O,G,null)}}const U=E.children;for(let O=0,H=U.length;O<H;O++)M(U[O],R,v,w,F)}function A(E){E.target.removeEventListener("dispose",A);for(const v in c){const w=c[v],F=E.target.uuid;F in w&&(w[F].dispose(),delete w[F])}}}function I_(s,e){function t(){let L=!1;const re=new mt;let ne=null;const pe=new mt(0,0,0,0);return{setMask:function(Q){ne!==Q&&!L&&(s.colorMask(Q,Q,Q,Q),ne=Q)},setLocked:function(Q){L=Q},setClear:function(Q,X,ve,Be,ft){ft===!0&&(Q*=Be,X*=Be,ve*=Be),re.set(Q,X,ve,Be),pe.equals(re)===!1&&(s.clearColor(Q,X,ve,Be),pe.copy(re))},reset:function(){L=!1,ne=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,ne=null,pe=null,Q=null;return{setReversed:function(X){if(re!==X){const ve=e.get("EXT_clip_control");X?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),re=X;const Be=Q;Q=null,this.setClear(Be)}},getReversed:function(){return re},setTest:function(X){X?ie(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(X){ne!==X&&!L&&(s.depthMask(X),ne=X)},setFunc:function(X){if(re&&(X=xu[X]),pe!==X){switch(X){case no:s.depthFunc(s.NEVER);break;case io:s.depthFunc(s.ALWAYS);break;case so:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case ro:s.depthFunc(s.EQUAL);break;case ao:s.depthFunc(s.GEQUAL);break;case oo:s.depthFunc(s.GREATER);break;case lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=X}},setLocked:function(X){L=X},setClear:function(X){Q!==X&&(Q=X,re&&(X=1-X),s.clearDepth(X))},reset:function(){L=!1,ne=null,pe=null,Q=null,re=!1}}}function i(){let L=!1,re=null,ne=null,pe=null,Q=null,X=null,ve=null,Be=null,ft=null;return{setTest:function(it){L||(it?ie(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(it){re!==it&&!L&&(s.stencilMask(it),re=it)},setFunc:function(it,Hn,Vn){(ne!==it||pe!==Hn||Q!==Vn)&&(s.stencilFunc(it,Hn,Vn),ne=it,pe=Hn,Q=Vn)},setOp:function(it,Hn,Vn){(X!==it||ve!==Hn||Be!==Vn)&&(s.stencilOp(it,Hn,Vn),X=it,ve=Hn,Be=Vn)},setLocked:function(it){L=it},setClear:function(it){ft!==it&&(s.clearStencil(it),ft=it)},reset:function(){L=!1,re=null,ne=null,pe=null,Q=null,X=null,ve=null,Be=null,ft=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,p=null,m=null,y=null,S=null,M=null,A=null,E=null,R=new me(0,0,0),v=0,w=!1,F=null,C=null,U=null,O=null,H=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,V=0;const ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(ee)[1]),k=V>=1):ee.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),k=V>=2);let Z=null,he={};const _e=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),Ve=new mt().fromArray(_e),gt=new mt().fromArray(ue);function pt(L,re,ne,pe){const Q=new Uint8Array(4),X=s.createTexture();s.bindTexture(L,X),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ve=0;ve<ne;ve++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(re+ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return X}const j={};j[s.TEXTURE_2D]=pt(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=pt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=pt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=pt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(s.DEPTH_TEST),a.setFunc(as),Xe(!1),Mt(zl),ie(s.CULL_FACE),nt(Un);function ie(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function ae(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function ze(L,re){return d[L]!==re?(s.bindFramebuffer(L,re),d[L]=re,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=re),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=re),!0):!1}function De(L,re){let ne=f,pe=!1;if(L){ne=u.get(re),ne===void 0&&(ne=[],u.set(re,ne));const Q=L.textures;if(ne.length!==Q.length||ne[0]!==s.COLOR_ATTACHMENT0){for(let X=0,ve=Q.length;X<ve;X++)ne[X]=s.COLOR_ATTACHMENT0+X;ne.length=Q.length,pe=!0}}else ne[0]!==s.BACK&&(ne[0]=s.BACK,pe=!0);pe&&s.drawBuffers(ne)}function Fe(L){return g!==L?(s.useProgram(L),g=L,!0):!1}const Ut={[Ti]:s.FUNC_ADD,[kd]:s.FUNC_SUBTRACT,[zd]:s.FUNC_REVERSE_SUBTRACT};Ut[Hd]=s.MIN,Ut[Vd]=s.MAX;const Ze={[Gd]:s.ZERO,[Wd]:s.ONE,[Xd]:s.SRC_COLOR,[eo]:s.SRC_ALPHA,[Zd]:s.SRC_ALPHA_SATURATE,[Yd]:s.DST_COLOR,[qd]:s.DST_ALPHA,[$d]:s.ONE_MINUS_SRC_COLOR,[to]:s.ONE_MINUS_SRC_ALPHA,[Kd]:s.ONE_MINUS_DST_COLOR,[jd]:s.ONE_MINUS_DST_ALPHA,[Jd]:s.CONSTANT_COLOR,[Qd]:s.ONE_MINUS_CONSTANT_COLOR,[eu]:s.CONSTANT_ALPHA,[tu]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(L,re,ne,pe,Q,X,ve,Be,ft,it){if(L===Un){_===!0&&(ae(s.BLEND),_=!1);return}if(_===!1&&(ie(s.BLEND),_=!0),L!==Bd){if(L!==p||it!==w){if((m!==Ti||M!==Ti)&&(s.blendEquation(s.FUNC_ADD),m=Ti,M=Ti),it)switch(L){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yt:s.blendFunc(s.ONE,s.ONE);break;case Hl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ue("WebGLState: Invalid blending: ",L);break}else switch(L){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hl:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",L);break}y=null,S=null,A=null,E=null,R.set(0,0,0),v=0,p=L,w=it}return}Q=Q||re,X=X||ne,ve=ve||pe,(re!==m||Q!==M)&&(s.blendEquationSeparate(Ut[re],Ut[Q]),m=re,M=Q),(ne!==y||pe!==S||X!==A||ve!==E)&&(s.blendFuncSeparate(Ze[ne],Ze[pe],Ze[X],Ze[ve]),y=ne,S=pe,A=X,E=ve),(Be.equals(R)===!1||ft!==v)&&(s.blendColor(Be.r,Be.g,Be.b,ft),R.copy(Be),v=ft),p=L,w=!1}function ht(L,re){L.side===Qt?ae(s.CULL_FACE):ie(s.CULL_FACE);let ne=L.side===nn;re&&(ne=!ne),Xe(ne),L.blending===Ii&&L.transparent===!1?nt(Un):nt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const pe=L.stencilWrite;o.setTest(pe),pe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Et(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(L){F!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),F=L)}function Mt(L){L!==Fd?(ie(s.CULL_FACE),L!==C&&(L===zl?s.cullFace(s.BACK):L===Od?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),C=L}function P(L){L!==U&&(k&&s.lineWidth(L),U=L)}function Et(L,re,ne){L?(ie(s.POLYGON_OFFSET_FILL),(O!==re||H!==ne)&&(O=re,H=ne,a.getReversed()&&(re=-re),s.polygonOffset(re,ne))):ae(s.POLYGON_OFFSET_FILL)}function et(L){L?ie(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)}function ut(L){L===void 0&&(L=s.TEXTURE0+G-1),Z!==L&&(s.activeTexture(L),Z=L)}function be(L,re,ne){ne===void 0&&(Z===null?ne=s.TEXTURE0+G-1:ne=Z);let pe=he[ne];pe===void 0&&(pe={type:void 0,texture:void 0},he[ne]=pe),(pe.type!==L||pe.texture!==re)&&(Z!==ne&&(s.activeTexture(ne),Z=ne),s.bindTexture(L,re||j[L]),pe.type=L,pe.texture=re)}function T(){const L=he[Z];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function q(){try{s.texSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function K(){try{s.texSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ye(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function se(){try{s.texStorage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Ie(){try{s.texStorage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Ne(){try{s.texImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function J(){try{s.texImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function te(L){Ve.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Ve.copy(L))}function xe(L){gt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),gt.copy(L))}function Me(L,re){let ne=c.get(re);ne===void 0&&(ne=new WeakMap,c.set(re,ne));let pe=ne.get(L);pe===void 0&&(pe=s.getUniformBlockIndex(re,L.name),ne.set(L,pe))}function de(L,re){const pe=c.get(re).get(L);l.get(re)!==pe&&(s.uniformBlockBinding(re,pe,L.__bindingPointIndex),l.set(re,pe))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,he={},d={},u=new WeakMap,f=[],g=null,_=!1,p=null,m=null,y=null,S=null,M=null,A=null,E=null,R=new me(0,0,0),v=0,w=!1,F=null,C=null,U=null,O=null,H=null,Ve.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:ae,bindFramebuffer:ze,drawBuffers:De,useProgram:Fe,setBlending:nt,setMaterial:ht,setFlipSided:Xe,setCullFace:Mt,setLineWidth:P,setPolygonOffset:Et,setScissorTest:et,activeTexture:ut,bindTexture:be,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:D,texImage2D:Ne,texImage3D:J,updateUBOMapping:Me,uniformBlockBinding:de,texStorage2D:se,texStorage3D:Ie,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:$,compressedTexSubImage3D:ye,scissor:te,viewport:xe,reset:$e}}function P_(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):js("canvas")}function _(T,x,D){let q=1;const K=be(T);if((K.width>D||K.height>D)&&(q=D/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(q*K.width),ye=Math.floor(q*K.height);d===void 0&&(d=g($,ye));const se=x?g($,ye):d;return se.width=$,se.height=ye,se.getContext("2d").drawImage(T,0,0,$,ye),Te("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+$+"x"+ye+")."),se}else return"data"in T&&Te("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function p(T){return T.generateMipmaps}function m(T){s.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,x,D,q,K=!1){if(T!==null){if(s[T]!==void 0)return s[T];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===s.RED&&(D===s.FLOAT&&($=s.R32F),D===s.HALF_FLOAT&&($=s.R16F),D===s.UNSIGNED_BYTE&&($=s.R8)),x===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&($=s.R8UI),D===s.UNSIGNED_SHORT&&($=s.R16UI),D===s.UNSIGNED_INT&&($=s.R32UI),D===s.BYTE&&($=s.R8I),D===s.SHORT&&($=s.R16I),D===s.INT&&($=s.R32I)),x===s.RG&&(D===s.FLOAT&&($=s.RG32F),D===s.HALF_FLOAT&&($=s.RG16F),D===s.UNSIGNED_BYTE&&($=s.RG8)),x===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&($=s.RG8UI),D===s.UNSIGNED_SHORT&&($=s.RG16UI),D===s.UNSIGNED_INT&&($=s.RG32UI),D===s.BYTE&&($=s.RG8I),D===s.SHORT&&($=s.RG16I),D===s.INT&&($=s.RG32I)),x===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&($=s.RGB8UI),D===s.UNSIGNED_SHORT&&($=s.RGB16UI),D===s.UNSIGNED_INT&&($=s.RGB32UI),D===s.BYTE&&($=s.RGB8I),D===s.SHORT&&($=s.RGB16I),D===s.INT&&($=s.RGB32I)),x===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&($=s.RGBA8UI),D===s.UNSIGNED_SHORT&&($=s.RGBA16UI),D===s.UNSIGNED_INT&&($=s.RGBA32UI),D===s.BYTE&&($=s.RGBA8I),D===s.SHORT&&($=s.RGBA16I),D===s.INT&&($=s.RGBA32I)),x===s.RGB&&(D===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),D===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),x===s.RGBA){const ye=K?Wr:Ke.getTransfer(q);D===s.FLOAT&&($=s.RGBA32F),D===s.HALF_FLOAT&&($=s.RGBA16F),D===s.UNSIGNED_BYTE&&($=ye===st?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(T,x){let D;return T?x===null||x===Bn||x===Ws?D=s.DEPTH24_STENCIL8:x===fn?D=s.DEPTH32F_STENCIL8:x===Gs&&(D=s.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Bn||x===Ws?D=s.DEPTH_COMPONENT24:x===fn?D=s.DEPTH_COMPONENT32F:x===Gs&&(D=s.DEPTH_COMPONENT16),D}function A(T,x){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==It&&T.minFilter!==Pt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function E(T){const x=T.target;x.removeEventListener("dispose",E),v(x),x.isVideoTexture&&h.delete(x)}function R(T){const x=T.target;x.removeEventListener("dispose",R),F(x)}function v(T){const x=n.get(T);if(x.__webglInit===void 0)return;const D=T.source,q=u.get(D);if(q){const K=q[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(T),Object.keys(q).length===0&&u.delete(D)}n.remove(T)}function w(T){const x=n.get(T);s.deleteTexture(x.__webglTexture);const D=T.source,q=u.get(D);delete q[x.__cacheKey],a.memory.textures--}function F(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let K=0;K<x.__webglFramebuffer[q].length;K++)s.deleteFramebuffer(x.__webglFramebuffer[q][K]);else s.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)s.deleteFramebuffer(x.__webglFramebuffer[q]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const D=T.textures;for(let q=0,K=D.length;q<K;q++){const $=n.get(D[q]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(D[q])}n.remove(T)}let C=0;function U(){C=0}function O(){const T=C;return T>=i.maxTextures&&Te("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),C+=1,T}function H(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function G(T,x){const D=n.get(T);if(T.isVideoTexture&&et(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&D.__version!==T.version){const q=T.image;if(q===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{j(D,T,x);return}}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+x)}function k(T,x){const D=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){j(D,T,x);return}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+x)}function V(T,x){const D=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){j(D,T,x);return}t.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+x)}function ee(T,x){const D=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&D.__version!==T.version){ie(D,T,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+x)}const Z={[ls]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Gr]:s.MIRRORED_REPEAT},he={[It]:s.NEAREST,[Ih]:s.NEAREST_MIPMAP_NEAREST,[Os]:s.NEAREST_MIPMAP_LINEAR,[Pt]:s.LINEAR,[Nr]:s.LINEAR_MIPMAP_NEAREST,[Yn]:s.LINEAR_MIPMAP_LINEAR},_e={[cu]:s.NEVER,[pu]:s.ALWAYS,[hu]:s.LESS,[fl]:s.LEQUAL,[du]:s.EQUAL,[pl]:s.GEQUAL,[uu]:s.GREATER,[fu]:s.NOTEQUAL};function ue(T,x){if(x.type===fn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Pt||x.magFilter===Nr||x.magFilter===Os||x.magFilter===Yn||x.minFilter===Pt||x.minFilter===Nr||x.minFilter===Os||x.minFilter===Yn)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Z[x.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Z[x.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Z[x.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,he[x.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,_e[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===It||x.minFilter!==Os&&x.minFilter!==Yn||x.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ve(T,x){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",E));const q=x.source;let K=u.get(q);K===void 0&&(K={},u.set(q,K));const $=H(x);if($!==T.__cacheKey){K[$]===void 0&&(K[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,D=!0),K[$].usedTimes++;const ye=K[T.__cacheKey];ye!==void 0&&(K[T.__cacheKey].usedTimes--,ye.usedTimes===0&&w(x)),T.__cacheKey=$,T.__webglTexture=K[$].texture}return D}function gt(T,x,D){return Math.floor(Math.floor(T/D)/x)}function pt(T,x,D,q){const $=T.updateRanges;if($.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,D,q,x.data);else{$.sort((J,te)=>J.start-te.start);let ye=0;for(let J=1;J<$.length;J++){const te=$[ye],xe=$[J],Me=te.start+te.count,de=gt(xe.start,x.width,4),$e=gt(te.start,x.width,4);xe.start<=Me+1&&de===$e&&gt(xe.start+xe.count-1,x.width,4)===de?te.count=Math.max(te.count,xe.start+xe.count-te.start):(++ye,$[ye]=xe)}$.length=ye+1;const se=s.getParameter(s.UNPACK_ROW_LENGTH),Ie=s.getParameter(s.UNPACK_SKIP_PIXELS),Ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let J=0,te=$.length;J<te;J++){const xe=$[J],Me=Math.floor(xe.start/4),de=Math.ceil(xe.count/4),$e=Me%x.width,L=Math.floor(Me/x.width),re=de,ne=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,$e),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),t.texSubImage2D(s.TEXTURE_2D,0,$e,L,re,ne,D,q,x.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function j(T,x,D){let q=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=s.TEXTURE_3D);const K=Ve(T,x),$=x.source;t.bindTexture(q,T.__webglTexture,s.TEXTURE0+D);const ye=n.get($);if($.version!==ye.__version||K===!0){t.activeTexture(s.TEXTURE0+D);const se=Ke.getPrimaries(Ke.workingColorSpace),Ie=x.colorSpace===di?null:Ke.getPrimaries(x.colorSpace),Ne=x.colorSpace===di||se===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let J=_(x.image,!1,i.maxTextureSize);J=ut(x,J);const te=r.convert(x.format,x.colorSpace),xe=r.convert(x.type);let Me=S(x.internalFormat,te,xe,x.colorSpace,x.isVideoTexture);ue(q,x);let de;const $e=x.mipmaps,L=x.isVideoTexture!==!0,re=ye.__version===void 0||K===!0,ne=$.dataReady,pe=A(x,J);if(x.isDepthTexture)Me=M(x.format===Ci,x.type),re&&(L?t.texStorage2D(s.TEXTURE_2D,1,Me,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,Me,J.width,J.height,0,te,xe,null));else if(x.isDataTexture)if($e.length>0){L&&re&&t.texStorage2D(s.TEXTURE_2D,pe,Me,$e[0].width,$e[0].height);for(let Q=0,X=$e.length;Q<X;Q++)de=$e[Q],L?ne&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,de.width,de.height,te,xe,de.data):t.texImage2D(s.TEXTURE_2D,Q,Me,de.width,de.height,0,te,xe,de.data);x.generateMipmaps=!1}else L?(re&&t.texStorage2D(s.TEXTURE_2D,pe,Me,J.width,J.height),ne&&pt(x,J,te,xe)):t.texImage2D(s.TEXTURE_2D,0,Me,J.width,J.height,0,te,xe,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Me,$e[0].width,$e[0].height,J.depth);for(let Q=0,X=$e.length;Q<X;Q++)if(de=$e[Q],x.format!==pn)if(te!==null)if(L){if(ne)if(x.layerUpdates.size>0){const ve=Lc(de.width,de.height,x.format,x.type);for(const Be of x.layerUpdates){const ft=de.data.subarray(Be*ve/de.data.BYTES_PER_ELEMENT,(Be+1)*ve/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Be,de.width,de.height,1,te,ft)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,J.depth,te,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Me,de.width,de.height,J.depth,0,de.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ne&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,J.depth,te,xe,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,Me,de.width,de.height,J.depth,0,te,xe,de.data)}else{L&&re&&t.texStorage2D(s.TEXTURE_2D,pe,Me,$e[0].width,$e[0].height);for(let Q=0,X=$e.length;Q<X;Q++)de=$e[Q],x.format!==pn?te!==null?L?ne&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,de.width,de.height,te,de.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,Me,de.width,de.height,0,de.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ne&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,de.width,de.height,te,xe,de.data):t.texImage2D(s.TEXTURE_2D,Q,Me,de.width,de.height,0,te,xe,de.data)}else if(x.isDataArrayTexture)if(L){if(re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Me,J.width,J.height,J.depth),ne)if(x.layerUpdates.size>0){const Q=Lc(J.width,J.height,x.format,x.type);for(const X of x.layerUpdates){const ve=J.data.subarray(X*Q/J.data.BYTES_PER_ELEMENT,(X+1)*Q/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,X,J.width,J.height,1,te,xe,ve)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,te,xe,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,J.width,J.height,J.depth,0,te,xe,J.data);else if(x.isData3DTexture)L?(re&&t.texStorage3D(s.TEXTURE_3D,pe,Me,J.width,J.height,J.depth),ne&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,te,xe,J.data)):t.texImage3D(s.TEXTURE_3D,0,Me,J.width,J.height,J.depth,0,te,xe,J.data);else if(x.isFramebufferTexture){if(re)if(L)t.texStorage2D(s.TEXTURE_2D,pe,Me,J.width,J.height);else{let Q=J.width,X=J.height;for(let ve=0;ve<pe;ve++)t.texImage2D(s.TEXTURE_2D,ve,Me,Q,X,0,te,xe,null),Q>>=1,X>>=1}}else if($e.length>0){if(L&&re){const Q=be($e[0]);t.texStorage2D(s.TEXTURE_2D,pe,Me,Q.width,Q.height)}for(let Q=0,X=$e.length;Q<X;Q++)de=$e[Q],L?ne&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,te,xe,de):t.texImage2D(s.TEXTURE_2D,Q,Me,te,xe,de);x.generateMipmaps=!1}else if(L){if(re){const Q=be(J);t.texStorage2D(s.TEXTURE_2D,pe,Me,Q.width,Q.height)}ne&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,te,xe,J)}else t.texImage2D(s.TEXTURE_2D,0,Me,te,xe,J);p(x)&&m(q),ye.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ie(T,x,D){if(x.image.length!==6)return;const q=Ve(T,x),K=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+D);const $=n.get(K);if(K.version!==$.__version||q===!0){t.activeTexture(s.TEXTURE0+D);const ye=Ke.getPrimaries(Ke.workingColorSpace),se=x.colorSpace===di?null:Ke.getPrimaries(x.colorSpace),Ie=x.colorSpace===di||ye===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ne=x.isCompressedTexture||x.image[0].isCompressedTexture,J=x.image[0]&&x.image[0].isDataTexture,te=[];for(let X=0;X<6;X++)!Ne&&!J?te[X]=_(x.image[X],!0,i.maxCubemapSize):te[X]=J?x.image[X].image:x.image[X],te[X]=ut(x,te[X]);const xe=te[0],Me=r.convert(x.format,x.colorSpace),de=r.convert(x.type),$e=S(x.internalFormat,Me,de,x.colorSpace),L=x.isVideoTexture!==!0,re=$.__version===void 0||q===!0,ne=K.dataReady;let pe=A(x,xe);ue(s.TEXTURE_CUBE_MAP,x);let Q;if(Ne){L&&re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,$e,xe.width,xe.height);for(let X=0;X<6;X++){Q=te[X].mipmaps;for(let ve=0;ve<Q.length;ve++){const Be=Q[ve];x.format!==pn?Me!==null?L?ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve,0,0,Be.width,Be.height,Me,Be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve,$e,Be.width,Be.height,0,Be.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve,0,0,Be.width,Be.height,Me,de,Be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve,$e,Be.width,Be.height,0,Me,de,Be.data)}}}else{if(Q=x.mipmaps,L&&re){Q.length>0&&pe++;const X=be(te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,$e,X.width,X.height)}for(let X=0;X<6;X++)if(J){L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,te[X].width,te[X].height,Me,de,te[X].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,$e,te[X].width,te[X].height,0,Me,de,te[X].data);for(let ve=0;ve<Q.length;ve++){const ft=Q[ve].image[X].image;L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve+1,0,0,ft.width,ft.height,Me,de,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve+1,$e,ft.width,ft.height,0,Me,de,ft.data)}}else{L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Me,de,te[X]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,$e,Me,de,te[X]);for(let ve=0;ve<Q.length;ve++){const Be=Q[ve];L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve+1,0,0,Me,de,Be.image[X]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve+1,$e,Me,de,Be.image[X])}}}p(x)&&m(s.TEXTURE_CUBE_MAP),$.__version=K.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ae(T,x,D,q,K,$){const ye=r.convert(D.format,D.colorSpace),se=r.convert(D.type),Ie=S(D.internalFormat,ye,se,D.colorSpace),Ne=n.get(x),J=n.get(D);if(J.__renderTarget=x,!Ne.__hasExternalTextures){const te=Math.max(1,x.width>>$),xe=Math.max(1,x.height>>$);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,$,Ie,te,xe,x.depth,0,ye,se,null):t.texImage2D(K,$,Ie,te,xe,0,ye,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),Et(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,K,J.__webglTexture,0,P(x)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,K,J.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(T,x,D){if(s.bindRenderbuffer(s.RENDERBUFFER,T),x.depthBuffer){const q=x.depthTexture,K=q&&q.isDepthTexture?q.type:null,$=M(x.stencilBuffer,K),ye=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Et(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,P(x),$,x.width,x.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,P(x),$,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,$,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,T)}else{const q=x.textures;for(let K=0;K<q.length;K++){const $=q[K],ye=r.convert($.format,$.colorSpace),se=r.convert($.type),Ie=S($.internalFormat,ye,se,$.colorSpace);Et(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,P(x),Ie,x.width,x.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,P(x),Ie,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(T,x,D){const q=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(x.depthTexture);if(K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q){if(K.__webglInit===void 0&&(K.__webglInit=!0,x.depthTexture.addEventListener("dispose",E)),K.__webglTexture===void 0){K.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),ue(s.TEXTURE_CUBE_MAP,x.depthTexture);const Ne=r.convert(x.depthTexture.format),J=r.convert(x.depthTexture.type);let te;x.depthTexture.format===Qn?te=s.DEPTH_COMPONENT24:x.depthTexture.format===Ci&&(te=s.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,te,x.width,x.height,0,Ne,J,null)}}else G(x.depthTexture,0);const $=K.__webglTexture,ye=P(x),se=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+D:s.TEXTURE_2D,Ie=x.depthTexture.format===Ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===Qn)Et(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ie,se,$,0,ye):s.framebufferTexture2D(s.FRAMEBUFFER,Ie,se,$,0);else if(x.depthTexture.format===Ci)Et(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ie,se,$,0,ye):s.framebufferTexture2D(s.FRAMEBUFFER,Ie,se,$,0);else throw new Error("Unknown depthTexture format")}function Fe(T){const x=n.get(T),D=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let q=0;q<6;q++)De(x.__webglFramebuffer[q],T,q);else{const q=T.texture.mipmaps;q&&q.length>0?De(x.__webglFramebuffer[0],T,0):De(x.__webglFramebuffer,T,0)}else if(D){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=s.createRenderbuffer(),ze(x.__webglDepthbuffer[q],T,!1);else{const K=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,$)}}else{const q=T.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),ze(x.__webglDepthbuffer,T,!1);else{const K=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,$)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(T,x,D){const q=n.get(T);x!==void 0&&ae(q.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&Fe(T)}function Ze(T){const x=T.texture,D=n.get(T),q=n.get(x);T.addEventListener("dispose",R);const K=T.textures,$=T.isWebGLCubeRenderTarget===!0,ye=K.length>1;if(ye||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=x.version,a.memory.textures++),$){D.__webglFramebuffer=[];for(let se=0;se<6;se++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[se]=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)D.__webglFramebuffer[se][Ie]=s.createFramebuffer()}else D.__webglFramebuffer[se]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let se=0;se<x.mipmaps.length;se++)D.__webglFramebuffer[se]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(ye)for(let se=0,Ie=K.length;se<Ie;se++){const Ne=n.get(K[se]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Et(T)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let se=0;se<K.length;se++){const Ie=K[se];D.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[se]);const Ne=r.convert(Ie.format,Ie.colorSpace),J=r.convert(Ie.type),te=S(Ie.internalFormat,Ne,J,Ie.colorSpace,T.isXRRenderTarget===!0),xe=P(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,te,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,D.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),ze(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),ue(s.TEXTURE_CUBE_MAP,x);for(let se=0;se<6;se++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)ae(D.__webglFramebuffer[se][Ie],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ie);else ae(D.__webglFramebuffer[se],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(x)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let se=0,Ie=K.length;se<Ie;se++){const Ne=K[se],J=n.get(Ne);let te=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),ue(te,Ne),ae(D.__webglFramebuffer,T,Ne,s.COLOR_ATTACHMENT0+se,te,0),p(Ne)&&m(te)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,q.__webglTexture),ue(se,x),x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)ae(D.__webglFramebuffer[Ie],T,x,s.COLOR_ATTACHMENT0,se,Ie);else ae(D.__webglFramebuffer,T,x,s.COLOR_ATTACHMENT0,se,0);p(x)&&m(se),t.unbindTexture()}T.depthBuffer&&Fe(T)}function nt(T){const x=T.textures;for(let D=0,q=x.length;D<q;D++){const K=x[D];if(p(K)){const $=y(T),ye=n.get(K).__webglTexture;t.bindTexture($,ye),m($),t.unbindTexture()}}}const ht=[],Xe=[];function Mt(T){if(T.samples>0){if(Et(T)===!1){const x=T.textures,D=T.width,q=T.height;let K=s.COLOR_BUFFER_BIT;const $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(T),se=x.length>1;if(se)for(let Ne=0;Ne<x.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const Ie=T.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ne=0;Ne<x.length;Ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ne]);const J=n.get(x[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,J,0)}s.blitFramebuffer(0,0,D,q,0,0,D,q,K,s.NEAREST),l===!0&&(ht.length=0,Xe.length=0,ht.push(s.COLOR_ATTACHMENT0+Ne),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ht.push($),Xe.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Xe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Ne=0;Ne<x.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ne]);const J=n.get(x[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,J,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function P(T){return Math.min(i.maxSamples,T.samples)}function Et(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function et(T){const x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function ut(T,x){const D=T.colorSpace,q=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==en&&D!==di&&(Ke.getTransfer(D)===st?(q!==pn||K!==cn)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",D)),x}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=ee,this.rebindTextures=Ut,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Et,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function L_(s,e){function t(n,i=di){let r;const a=Ke.getTransfer(i);if(n===cn)return s.UNSIGNED_BYTE;if(n===ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ph)return s.BYTE;if(n===Lh)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===al)return s.INT;if(n===Bn)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===hn)return s.HALF_FLOAT;if(n===Uh)return s.ALPHA;if(n===Fh)return s.RGB;if(n===pn)return s.RGBA;if(n===Qn)return s.DEPTH_COMPONENT;if(n===Ci)return s.DEPTH_STENCIL;if(n===cl)return s.RED;if(n===hl)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===dl)return s.RG_INTEGER;if(n===ul)return s.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===Br)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===co||n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go||n===_o||n===yo||n===xo||n===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===po||n===mo)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===go)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_o)return r.COMPRESSED_R11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===No)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ro)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Fo||n===Oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===ko||n===zo||n===Ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`;class U_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Yh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new jt({vertexShader:D_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F_ extends gs{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new U_,m={},y=t.getContextAttributes();let S=null,M=null;const A=[],E=[],R=new Le;let v=null;const w=new qt;w.viewport=new mt;const F=new qt;F.viewport=new mt;const C=[w,F],U=new Of;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=A[j];return ie===void 0&&(ie=new ma,A[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=A[j];return ie===void 0&&(ie=new ma,A[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=A[j];return ie===void 0&&(ie=new ma,A[j]=ie),ie.getHandSpace()};function G(j){const ie=E.indexOf(j.inputSource);if(ie===-1)return;const ae=A[ie];ae!==void 0&&(ae.update(j.inputSource,j.frame,c||a),ae.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",V);for(let j=0;j<A.length;j++){const ie=E[j];ie!==null&&(E[j]=null,A[j].disconnect(ie))}O=null,H=null,p.reset();for(const j in m)delete m[j];e.setRenderTarget(S),f=null,u=null,d=null,i=null,M=null,pt.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",k),i.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ze=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Ci:Qn,ze=y.stencil?Ws:Bn);const Fe={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Fe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new sn(u.textureWidth,u.textureHeight,{format:pn,type:cn,depthTexture:new Ys(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),pt.setContext(i),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(j){for(let ie=0;ie<j.removed.length;ie++){const ae=j.removed[ie],ze=E.indexOf(ae);ze>=0&&(E[ze]=null,A[ze].disconnect(ae))}for(let ie=0;ie<j.added.length;ie++){const ae=j.added[ie];let ze=E.indexOf(ae);if(ze===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=E.length){E.push(ae),ze=Fe;break}else if(E[Fe]===null){E[Fe]=ae,ze=Fe;break}if(ze===-1)break}const De=A[ze];De&&De.connect(ae)}}const ee=new I,Z=new I;function he(j,ie,ae){ee.setFromMatrixPosition(ie.matrixWorld),Z.setFromMatrixPosition(ae.matrixWorld);const ze=ee.distanceTo(Z),De=ie.projectionMatrix.elements,Fe=ae.projectionMatrix.elements,Ut=De[14]/(De[10]-1),Ze=De[14]/(De[10]+1),nt=(De[9]+1)/De[5],ht=(De[9]-1)/De[5],Xe=(De[8]-1)/De[0],Mt=(Fe[8]+1)/Fe[0],P=Ut*Xe,Et=Ut*Mt,et=ze/(-Xe+Mt),ut=et*-Xe;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ut),j.translateZ(et),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),De[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const be=Ut+et,T=Ze+et,x=P-ut,D=Et+(ze-ut),q=nt*Ze/T*be,K=ht*Ze/T*be;j.projectionMatrix.makePerspective(x,D,q,K,be,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function _e(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ie=j.near,ae=j.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),U.near=F.near=w.near=ie,U.far=F.far=w.far=ae,(O!==U.near||H!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,H=U.far),U.layers.mask=j.layers.mask|6,w.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;const ze=j.parent,De=U.cameras;_e(U,ze);for(let Fe=0;Fe<De.length;Fe++)_e(De[Fe],ze);De.length===2?he(U,w,F):U.projectionMatrix.copy(w.projectionMatrix),ue(j,U,ze)};function ue(j,ie,ae){ae===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(ae.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=hs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(j){return m[j]};let Ve=null;function gt(j,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){const ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ze=!1;ae.length!==U.cameras.length&&(U.cameras.length=0,ze=!0);for(let Ze=0;Ze<ae.length;Ze++){const nt=ae[Ze];let ht=null;if(f!==null)ht=f.getViewport(nt);else{const Mt=d.getViewSubImage(u,nt);ht=Mt.viewport,Ze===0&&(e.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(M))}let Xe=C[Ze];Xe===void 0&&(Xe=new qt,Xe.layers.enable(Ze),Xe.viewport=new mt,C[Ze]=Xe),Xe.matrix.fromArray(nt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(nt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ht.x,ht.y,ht.width,ht.height),Ze===0&&(U.matrix.copy(Xe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ze===!0&&U.cameras.push(Xe)}const De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Ze=d.getDepthInformation(ae[0]);Ze&&Ze.isValid&&Ze.texture&&p.init(Ze,i.renderState)}if(De&&De.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ze=0;Ze<ae.length;Ze++){const nt=ae[Ze].camera;if(nt){let ht=m[nt];ht||(ht=new Yh,m[nt]=ht);const Xe=d.getCameraImage(nt);ht.sourceTexture=Xe}}}}for(let ae=0;ae<A.length;ae++){const ze=E[ae],De=A[ae];ze!==null&&De!==void 0&&De.update(ze,ie,c||a)}Ve&&Ve(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const pt=new nd;pt.setAnimationLoop(gt),this.setAnimationLoop=function(j){Ve=j},this.dispose=function(){}}}const Mi=new gn,O_=new We;function B_(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Kh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,S,M){m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),S=y.envMap,M=y.envMapRotation;S&&(p.envMap.value=S,Mi.copy(M),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),p.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Mi)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function k_(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const M=S.program;n.uniformBlockBinding(y,M)}function c(y,S){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",p));const A=S.program;n.updateUBOMapping(y,A);const E=e.render.frame;r[y.id]!==E&&(u(y),r[y.id]=E)}function h(y){const S=d();y.__bindingPointIndex=S;const M=s.createBuffer(),A=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const S=i[y.id],M=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,R=M.length;E<R;E++){const v=Array.isArray(M[E])?M[E]:[M[E]];for(let w=0,F=v.length;w<F;w++){const C=v[w];if(f(C,E,w,A)===!0){const U=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let G=0;G<O.length;G++){const k=O[G],V=_(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,U+H,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,H),H+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,S,M,A){const E=y.value,R=S+"_"+M;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{const v=A[R];if(typeof E=="number"||typeof E=="boolean"){if(v!==E)return A[R]=E,!0}else if(v.equals(E)===!1)return v.copy(E),!0}return!1}function g(y){const S=y.uniforms;let M=0;const A=16;for(let R=0,v=S.length;R<v;R++){const w=Array.isArray(S[R])?S[R]:[S[R]];for(let F=0,C=w.length;F<C;F++){const U=w[F],O=Array.isArray(U.value)?U.value:[U.value];for(let H=0,G=O.length;H<G;H++){const k=O[H],V=_(k),ee=M%A,Z=ee%V.boundary,he=ee+Z;M+=Z,he!==0&&A-he<V.storage&&(M+=A-he),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=V.storage}}}const E=M%A;return E>0&&(M+=A-E),y.__size=M,y.__cache={},this}function _(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Te("WebGLRenderer: Unsupported uniform value type.",y),S}function p(y){const S=y.target;S.removeEventListener("dispose",p);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}const z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rn=null;function H_(){return Rn===null&&(Rn=new yl(z_,16,16,cs,hn),Rn.name="DFG_LUT",Rn.minFilter=Pt,Rn.magFilter=Pt,Rn.wrapS=Dn,Rn.wrapT=Dn,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}class ld{constructor(e={}){const{canvas:t=_u(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=cn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,p=new Set([ul,dl,hl]),m=new Set([cn,Bn,Gs,Ws,ol,ll]),y=new Uint32Array(4),S=new Int32Array(4);let M=null,A=null;const E=[],R=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let F=!1;this._outputColorSpace=Vt;let C=0,U=0,O=null,H=-1,G=null;const k=new mt,V=new mt;let ee=null;const Z=new me(0);let he=0,_e=t.width,ue=t.height,Ve=1,gt=null,pt=null;const j=new mt(0,0,_e,ue),ie=new mt(0,0,_e,ue);let ae=!1;const ze=new vl;let De=!1,Fe=!1;const Ut=new We,Ze=new I,nt=new mt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Mt(){return O===null?Ve:1}let P=n;function Et(b,N){return t.getContext(b,N)}try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sl}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ft,!1),P===null){const N="webgl2";if(P=Et(N,b),P===null)throw Et(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw Ue("WebGLRenderer: "+b.message),b}let et,ut,be,T,x,D,q,K,$,ye,se,Ie,Ne,J,te,xe,Me,de,$e,L,re,ne,pe;function Q(){et=new Vg(P),et.init(),re=new L_(P,et),ut=new Ng(P,et,e,re),be=new I_(P,et),ut.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),T=new Xg(P),x=new g_,D=new P_(P,et,be,x,ut,re,T),q=new Hg(w),K=new Kf(P),ne=new Lg(P,K),$=new Gg(P,K,T,ne),ye=new qg(P,$,K,ne,T),de=new $g(P,ut,D),te=new Ug(x),se=new m_(w,q,et,ut,ne,te),Ie=new B_(w,x),Ne=new y_,J=new w_(et),Me=new Pg(w,q,be,ye,g,l),xe=new R_(w,ye,ut),pe=new k_(P,T,ut,be),$e=new Dg(P,et,T),L=new Wg(P,et,T),T.programs=se.programs,w.capabilities=ut,w.extensions=et,w.properties=x,w.renderLists=Ne,w.shadowMap=xe,w.state=be,w.info=T}Q(),_!==cn&&(v=new Yg(_,t.width,t.height,i,r));const X=new F_(w,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(b){b!==void 0&&(Ve=b,this.setSize(_e,ue,!1))},this.getSize=function(b){return b.set(_e,ue)},this.setSize=function(b,N,W=!0){if(X.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=b,ue=N,t.width=Math.floor(b*Ve),t.height=Math.floor(N*Ve),W===!0&&(t.style.width=b+"px",t.style.height=N+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(_e*Ve,ue*Ve).floor()},this.setDrawingBufferSize=function(b,N,W){_e=b,ue=N,Ve=W,t.width=Math.floor(b*W),t.height=Math.floor(N*W),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(_===cn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(j)},this.setViewport=function(b,N,W,z){b.isVector4?j.set(b.x,b.y,b.z,b.w):j.set(b,N,W,z),be.viewport(k.copy(j).multiplyScalar(Ve).round())},this.getScissor=function(b){return b.copy(ie)},this.setScissor=function(b,N,W,z){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,N,W,z),be.scissor(V.copy(ie).multiplyScalar(Ve).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(b){be.setScissorTest(ae=b)},this.setOpaqueSort=function(b){gt=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,W=!0){let z=0;if(b){let B=!1;if(O!==null){const le=O.texture.format;B=p.has(le)}if(B){const le=O.texture.type,fe=m.has(le),ce=Me.getClearColor(),Se=Me.getClearAlpha(),Ee=ce.r,ke=ce.g,qe=ce.b;fe?(y[0]=Ee,y[1]=ke,y[2]=qe,y[3]=Se,P.clearBufferuiv(P.COLOR,0,y)):(S[0]=Ee,S[1]=ke,S[2]=qe,S[3]=Se,P.clearBufferiv(P.COLOR,0,S))}else z|=P.COLOR_BUFFER_BIT}N&&(z|=P.DEPTH_BUFFER_BIT),W&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),Me.dispose(),Ne.dispose(),J.dispose(),x.dispose(),q.dispose(),ye.dispose(),ne.dispose(),pe.dispose(),se.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ll),X.removeEventListener("sessionend",Dl),pi.stop()};function ve(b){b.preventDefault(),Xr("WebGLRenderer: Context Lost."),F=!0}function Be(){Xr("WebGLRenderer: Context Restored."),F=!1;const b=T.autoReset,N=xe.enabled,W=xe.autoUpdate,z=xe.needsUpdate,B=xe.type;Q(),T.autoReset=b,xe.enabled=N,xe.autoUpdate=W,xe.needsUpdate=z,xe.type=B}function ft(b){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function it(b){const N=b.target;N.removeEventListener("dispose",it),Hn(N)}function Hn(b){Vn(b),x.remove(b)}function Vn(b){const N=x.get(b).programs;N!==void 0&&(N.forEach(function(W){se.releaseProgram(W)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,W,z,B,le){N===null&&(N=ht);const fe=B.isMesh&&B.matrixWorld.determinant()<0,ce=Cd(b,N,W,z,B);be.setMaterial(z,fe);let Se=W.index,Ee=1;if(z.wireframe===!0){if(Se=$.getWireframeAttribute(W),Se===void 0)return;Ee=2}const ke=W.drawRange,qe=W.attributes.position;let Ae=ke.start*Ee,ot=(ke.start+ke.count)*Ee;le!==null&&(Ae=Math.max(Ae,le.start*Ee),ot=Math.min(ot,(le.start+le.count)*Ee)),Se!==null?(Ae=Math.max(Ae,0),ot=Math.min(ot,Se.count)):qe!=null&&(Ae=Math.max(Ae,0),ot=Math.min(ot,qe.count));const St=ot-Ae;if(St<0||St===1/0)return;ne.setup(B,z,ce,W,Se);let xt,lt=$e;if(Se!==null&&(xt=K.get(Se),lt=L,lt.setIndex(xt)),B.isMesh)z.wireframe===!0?(be.setLineWidth(z.wireframeLinewidth*Mt()),lt.setMode(P.LINES)):lt.setMode(P.TRIANGLES);else if(B.isLine){let Gt=z.linewidth;Gt===void 0&&(Gt=1),be.setLineWidth(Gt*Mt()),B.isLineSegments?lt.setMode(P.LINES):B.isLineLoop?lt.setMode(P.LINE_LOOP):lt.setMode(P.LINE_STRIP)}else B.isPoints?lt.setMode(P.POINTS):B.isSprite&&lt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)$r("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))lt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Gt=B._multiDrawStarts,we=B._multiDrawCounts,rn=B._multiDrawCount,Je=Se?K.get(Se).bytesPerElement:1,_n=x.get(z).currentProgram.getUniforms();for(let An=0;An<rn;An++)_n.setValue(P,"_gl_DrawID",An),lt.render(Gt[An]/Je,we[An])}else if(B.isInstancedMesh)lt.renderInstances(Ae,St,B.count);else if(W.isInstancedBufferGeometry){const Gt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Gt);lt.renderInstances(Ae,St,we)}else lt.render(Ae,St)};function Pl(b,N,W){b.transparent===!0&&b.side===Qt&&b.forceSinglePass===!1?(b.side=nn,b.needsUpdate=!0,nr(b,N,W),b.side=Jn,b.needsUpdate=!0,nr(b,N,W),b.side=Qt):nr(b,N,W)}this.compile=function(b,N,W=null){W===null&&(W=b),A=J.get(W),A.init(N),R.push(A),W.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),b!==W&&b.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),A.setupLights();const z=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const le=B.material;if(le)if(Array.isArray(le))for(let fe=0;fe<le.length;fe++){const ce=le[fe];Pl(ce,W,B),z.add(ce)}else Pl(le,W,B),z.add(le)}),A=R.pop(),z},this.compileAsync=function(b,N,W=null){const z=this.compile(b,N,W);return new Promise(B=>{function le(){if(z.forEach(function(fe){x.get(fe).currentProgram.isReady()&&z.delete(fe)}),z.size===0){B(b);return}setTimeout(le,10)}et.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let aa=null;function Ad(b){aa&&aa(b)}function Ll(){pi.stop()}function Dl(){pi.start()}const pi=new nd;pi.setAnimationLoop(Ad),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(b){aa=b,X.setAnimationLoop(b),b===null?pi.stop():pi.start()},X.addEventListener("sessionstart",Ll),X.addEventListener("sessionend",Dl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;const W=X.enabled===!0&&X.isPresenting===!0,z=v!==null&&(O===null||W)&&v.begin(w,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,N,O),A=J.get(b,R.length),A.init(N),R.push(A),Ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ze.setFromProjectionMatrix(Ut,Nn,N.reversedDepth),Fe=this.localClippingEnabled,De=te.init(this.clippingPlanes,Fe),M=Ne.get(b,E.length),M.init(),E.push(M),X.enabled===!0&&X.isPresenting===!0){const fe=w.xr.getDepthSensingMesh();fe!==null&&oa(fe,N,-1/0,w.sortObjects)}oa(b,N,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(gt,pt),Xe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Xe&&Me.addToRenderList(M,b),this.info.render.frame++,De===!0&&te.beginShadows();const B=A.state.shadowsArray;if(xe.render(B,b,N),De===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(z&&v.hasRenderPass())===!1){const fe=M.opaque,ce=M.transmissive;if(A.setupLights(),N.isArrayCamera){const Se=N.cameras;if(ce.length>0)for(let Ee=0,ke=Se.length;Ee<ke;Ee++){const qe=Se[Ee];Ul(fe,ce,b,qe)}Xe&&Me.render(b);for(let Ee=0,ke=Se.length;Ee<ke;Ee++){const qe=Se[Ee];Nl(M,b,qe,qe.viewport)}}else ce.length>0&&Ul(fe,ce,b,N),Xe&&Me.render(b),Nl(M,b,N)}O!==null&&U===0&&(D.updateMultisampleRenderTarget(O),D.updateRenderTargetMipmap(O)),z&&v.end(w),b.isScene===!0&&b.onAfterRender(w,b,N),ne.resetDefaultState(),H=-1,G=null,R.pop(),R.length>0?(A=R[R.length-1],De===!0&&te.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,E.pop(),E.length>0?M=E[E.length-1]:M=null};function oa(b,N,W,z){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ze.intersectsSprite(b)){z&&nt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ut);const fe=ye.update(b),ce=b.material;ce.visible&&M.push(b,fe,ce,W,nt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ze.intersectsObject(b))){const fe=ye.update(b),ce=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),nt.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),nt.copy(fe.boundingSphere.center)),nt.applyMatrix4(b.matrixWorld).applyMatrix4(Ut)),Array.isArray(ce)){const Se=fe.groups;for(let Ee=0,ke=Se.length;Ee<ke;Ee++){const qe=Se[Ee],Ae=ce[qe.materialIndex];Ae&&Ae.visible&&M.push(b,fe,Ae,W,nt.z,qe)}}else ce.visible&&M.push(b,fe,ce,W,nt.z,null)}}const le=b.children;for(let fe=0,ce=le.length;fe<ce;fe++)oa(le[fe],N,W,z)}function Nl(b,N,W,z){const{opaque:B,transmissive:le,transparent:fe}=b;A.setupLightsView(W),De===!0&&te.setGlobalState(w.clippingPlanes,W),z&&be.viewport(k.copy(z)),B.length>0&&tr(B,N,W),le.length>0&&tr(le,N,W),fe.length>0&&tr(fe,N,W),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Ul(b,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[z.id]===void 0){const Ae=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[z.id]=new sn(1,1,{generateMipmaps:!0,type:Ae?hn:cn,minFilter:Yn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const le=A.state.transmissionRenderTarget[z.id],fe=z.viewport||k;le.setSize(fe.z*w.transmissionResolutionScale,fe.w*w.transmissionResolutionScale);const ce=w.getRenderTarget(),Se=w.getActiveCubeFace(),Ee=w.getActiveMipmapLevel();w.setRenderTarget(le),w.getClearColor(Z),he=w.getClearAlpha(),he<1&&w.setClearColor(16777215,.5),w.clear(),Xe&&Me.render(W);const ke=w.toneMapping;w.toneMapping=Fn;const qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),A.setupLightsView(z),De===!0&&te.setGlobalState(w.clippingPlanes,z),tr(b,W,z),D.updateMultisampleRenderTarget(le),D.updateRenderTargetMipmap(le),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let ot=0,St=N.length;ot<St;ot++){const xt=N[ot],{object:lt,geometry:Gt,material:we,group:rn}=xt;if(we.side===Qt&&lt.layers.test(z.layers)){const Je=we.side;we.side=nn,we.needsUpdate=!0,Fl(lt,W,z,Gt,we,rn),we.side=Je,we.needsUpdate=!0,Ae=!0}}Ae===!0&&(D.updateMultisampleRenderTarget(le),D.updateRenderTargetMipmap(le))}w.setRenderTarget(ce,Se,Ee),w.setClearColor(Z,he),qe!==void 0&&(z.viewport=qe),w.toneMapping=ke}function tr(b,N,W){const z=N.isScene===!0?N.overrideMaterial:null;for(let B=0,le=b.length;B<le;B++){const fe=b[B],{object:ce,geometry:Se,group:Ee}=fe;let ke=fe.material;ke.allowOverride===!0&&z!==null&&(ke=z),ce.layers.test(W.layers)&&Fl(ce,N,W,Se,ke,Ee)}}function Fl(b,N,W,z,B,le){b.onBeforeRender(w,N,W,z,B,le),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(w,N,W,z,b,le),B.transparent===!0&&B.side===Qt&&B.forceSinglePass===!1?(B.side=nn,B.needsUpdate=!0,w.renderBufferDirect(W,N,z,B,b,le),B.side=Jn,B.needsUpdate=!0,w.renderBufferDirect(W,N,z,B,b,le),B.side=Qt):w.renderBufferDirect(W,N,z,B,b,le),b.onAfterRender(w,N,W,z,B,le)}function nr(b,N,W){N.isScene!==!0&&(N=ht);const z=x.get(b),B=A.state.lights,le=A.state.shadowsArray,fe=B.state.version,ce=se.getParameters(b,B.state,le,N,W),Se=se.getProgramCacheKey(ce);let Ee=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;const ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=q.get(b.envMap||z.environment,ke),z.envMapRotation=z.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ee===void 0&&(b.addEventListener("dispose",it),Ee=new Map,z.programs=Ee);let qe=Ee.get(Se);if(qe!==void 0){if(z.currentProgram===qe&&z.lightsStateVersion===fe)return Bl(b,ce),qe}else ce.uniforms=se.getUniforms(b),b.onBeforeCompile(ce,w),qe=se.acquireProgram(ce,Se),Ee.set(Se,qe),z.uniforms=ce.uniforms;const Ae=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=te.uniform),Bl(b,ce),z.needsLights=Id(b),z.lightsStateVersion=fe,z.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),z.currentProgram=qe,z.uniformsList=null,qe}function Ol(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=kr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Bl(b,N){const W=x.get(b);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Cd(b,N,W,z,B){N.isScene!==!0&&(N=ht),D.resetTextureUnits();const le=N.fog,fe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ce=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:en,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ee=q.get(z.envMap||fe,Se),ke=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ae=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,St=!!W.morphAttributes.color;let xt=Fn;z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(xt=w.toneMapping);const lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Gt=lt!==void 0?lt.length:0,we=x.get(z),rn=A.state.lights;if(De===!0&&(Fe===!0||b!==G)){const Ft=b===G&&z.id===H;te.setState(z,b,Ft)}let Je=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==rn.state.version||we.outputColorSpace!==ce||B.isBatchedMesh&&we.batching===!1||!B.isBatchedMesh&&we.batching===!0||B.isBatchedMesh&&we.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&we.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&we.instancing===!1||!B.isInstancedMesh&&we.instancing===!0||B.isSkinnedMesh&&we.skinning===!1||!B.isSkinnedMesh&&we.skinning===!0||B.isInstancedMesh&&we.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&we.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&we.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&we.instancingMorph===!1&&B.morphTexture!==null||we.envMap!==Ee||z.fog===!0&&we.fog!==le||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==te.numPlanes||we.numIntersection!==te.numIntersection)||we.vertexAlphas!==ke||we.vertexTangents!==qe||we.morphTargets!==Ae||we.morphNormals!==ot||we.morphColors!==St||we.toneMapping!==xt||we.morphTargetsCount!==Gt)&&(Je=!0):(Je=!0,we.__version=z.version);let _n=we.currentProgram;Je===!0&&(_n=nr(z,N,B));let An=!1,mi=!1,Fi=!1;const dt=_n.getUniforms(),Ht=we.uniforms;if(be.useProgram(_n.program)&&(An=!0,mi=!0,Fi=!0),z.id!==H&&(H=z.id,mi=!0),An||G!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),dt.setValue(P,"projectionMatrix",b.projectionMatrix),dt.setValue(P,"viewMatrix",b.matrixWorldInverse);const ii=dt.map.cameraPosition;ii!==void 0&&ii.setValue(P,Ze.setFromMatrixPosition(b.matrixWorld)),ut.logarithmicDepthBuffer&&dt.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&dt.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),G!==b&&(G=b,mi=!0,Fi=!0)}if(we.needsLights&&(rn.state.directionalShadowMap.length>0&&dt.setValue(P,"directionalShadowMap",rn.state.directionalShadowMap,D),rn.state.spotShadowMap.length>0&&dt.setValue(P,"spotShadowMap",rn.state.spotShadowMap,D),rn.state.pointShadowMap.length>0&&dt.setValue(P,"pointShadowMap",rn.state.pointShadowMap,D)),B.isSkinnedMesh){dt.setOptional(P,B,"bindMatrix"),dt.setOptional(P,B,"bindMatrixInverse");const Ft=B.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),dt.setValue(P,"boneTexture",Ft.boneTexture,D))}B.isBatchedMesh&&(dt.setOptional(P,B,"batchingTexture"),dt.setValue(P,"batchingTexture",B._matricesTexture,D),dt.setOptional(P,B,"batchingIdTexture"),dt.setValue(P,"batchingIdTexture",B._indirectTexture,D),dt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&dt.setValue(P,"batchingColorTexture",B._colorsTexture,D));const ni=W.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&de.update(B,W,_n),(mi||we.receiveShadow!==B.receiveShadow)&&(we.receiveShadow=B.receiveShadow,dt.setValue(P,"receiveShadow",B.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Ht.envMapIntensity.value=N.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=H_()),mi&&(dt.setValue(P,"toneMappingExposure",w.toneMappingExposure),we.needsLights&&Rd(Ht,Fi),le&&z.fog===!0&&Ie.refreshFogUniforms(Ht,le),Ie.refreshMaterialUniforms(Ht,z,Ve,ue,A.state.transmissionRenderTarget[b.id]),kr.upload(P,Ol(we),Ht,D)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(kr.upload(P,Ol(we),Ht,D),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&dt.setValue(P,"center",B.center),dt.setValue(P,"modelViewMatrix",B.modelViewMatrix),dt.setValue(P,"normalMatrix",B.normalMatrix),dt.setValue(P,"modelMatrix",B.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Ft=z.uniformsGroups;for(let ii=0,Oi=Ft.length;ii<Oi;ii++){const kl=Ft[ii];pe.update(kl,_n),pe.bind(kl,_n)}}return _n}function Rd(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Id(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,N,W){const z=x.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),x.get(b.texture).__webglTexture=N,x.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const W=x.get(b);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};const Pd=P.createFramebuffer();this.setRenderTarget=function(b,N=0,W=0){O=b,C=N,U=W;let z=null,B=!1,le=!1;if(b){const ce=x.get(b);if(ce.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(P.FRAMEBUFFER,ce.__webglFramebuffer),k.copy(b.viewport),V.copy(b.scissor),ee=b.scissorTest,be.viewport(k),be.scissor(V),be.setScissorTest(ee),H=-1;return}else if(ce.__webglFramebuffer===void 0)D.setupRenderTarget(b);else if(ce.__hasExternalTextures)D.rebindTextures(b,x.get(b.texture).__webglTexture,x.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ke=b.depthTexture;if(ce.__boundDepthTexture!==ke){if(ke!==null&&x.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(b)}}const Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(le=!0);const Ee=x.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ee[N])?z=Ee[N][W]:z=Ee[N],B=!0):b.samples>0&&D.useMultisampledRTT(b)===!1?z=x.get(b).__webglMultisampledFramebuffer:Array.isArray(Ee)?z=Ee[W]:z=Ee,k.copy(b.viewport),V.copy(b.scissor),ee=b.scissorTest}else k.copy(j).multiplyScalar(Ve).floor(),V.copy(ie).multiplyScalar(Ve).floor(),ee=ae;if(W!==0&&(z=Pd),be.bindFramebuffer(P.FRAMEBUFFER,z)&&be.drawBuffers(b,z),be.viewport(k),be.scissor(V),be.setScissorTest(ee),B){const ce=x.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,ce.__webglTexture,W)}else if(le){const ce=N;for(let Se=0;Se<b.textures.length;Se++){const Ee=x.get(b.textures[Se]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Se,Ee.__webglTexture,W,ce)}}else if(b!==null&&W!==0){const ce=x.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ce.__webglTexture,W)}H=-1},this.readRenderTargetPixels=function(b,N,W,z,B,le,fe,ce=0){if(!(b&&b.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=x.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){be.bindFramebuffer(P.FRAMEBUFFER,Se);try{const Ee=b.textures[ce],ke=Ee.format,qe=Ee.type;if(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ce),!ut.textureFormatReadable(ke)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(qe)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-z&&W>=0&&W<=b.height-B&&P.readPixels(N,W,z,B,re.convert(ke),re.convert(qe),le)}finally{const Ee=O!==null?x.get(O).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,N,W,z,B,le,fe,ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=x.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se)if(N>=0&&N<=b.width-z&&W>=0&&W<=b.height-B){be.bindFramebuffer(P.FRAMEBUFFER,Se);const Ee=b.textures[ce],ke=Ee.format,qe=Ee.type;if(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ce),!ut.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.bufferData(P.PIXEL_PACK_BUFFER,le.byteLength,P.STREAM_READ),P.readPixels(N,W,z,B,re.convert(ke),re.convert(qe),0);const ot=O!==null?x.get(O).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,ot);const St=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await yu(P,St,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,le),P.deleteBuffer(Ae),P.deleteSync(St),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,W=0){const z=Math.pow(2,-W),B=Math.floor(b.image.width*z),le=Math.floor(b.image.height*z),fe=N!==null?N.x:0,ce=N!==null?N.y:0;D.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,fe,ce,B,le),be.unbindTexture()};const Ld=P.createFramebuffer(),Dd=P.createFramebuffer();this.copyTextureToTexture=function(b,N,W=null,z=null,B=0,le=0){let fe,ce,Se,Ee,ke,qe,Ae,ot,St;const xt=b.isCompressedTexture?b.mipmaps[le]:b.image;if(W!==null)fe=W.max.x-W.min.x,ce=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Ee=W.min.x,ke=W.min.y,qe=W.isBox3?W.min.z:0;else{const Ht=Math.pow(2,-B);fe=Math.floor(xt.width*Ht),ce=Math.floor(xt.height*Ht),b.isDataArrayTexture?Se=xt.depth:b.isData3DTexture?Se=Math.floor(xt.depth*Ht):Se=1,Ee=0,ke=0,qe=0}z!==null?(Ae=z.x,ot=z.y,St=z.z):(Ae=0,ot=0,St=0);const lt=re.convert(N.format),Gt=re.convert(N.type);let we;N.isData3DTexture?(D.setTexture3D(N,0),we=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(D.setTexture2DArray(N,0),we=P.TEXTURE_2D_ARRAY):(D.setTexture2D(N,0),we=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const rn=P.getParameter(P.UNPACK_ROW_LENGTH),Je=P.getParameter(P.UNPACK_IMAGE_HEIGHT),_n=P.getParameter(P.UNPACK_SKIP_PIXELS),An=P.getParameter(P.UNPACK_SKIP_ROWS),mi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ee),P.pixelStorei(P.UNPACK_SKIP_ROWS,ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);const Fi=b.isDataArrayTexture||b.isData3DTexture,dt=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Ht=x.get(b),ni=x.get(N),Ft=x.get(Ht.__renderTarget),ii=x.get(ni.__renderTarget);be.bindFramebuffer(P.READ_FRAMEBUFFER,Ft.__webglFramebuffer),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let Oi=0;Oi<Se;Oi++)Fi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,x.get(b).__webglTexture,B,qe+Oi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,x.get(N).__webglTexture,le,St+Oi)),P.blitFramebuffer(Ee,ke,fe,ce,Ae,ot,fe,ce,P.DEPTH_BUFFER_BIT,P.NEAREST);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||x.has(b)){const Ht=x.get(b),ni=x.get(N);be.bindFramebuffer(P.READ_FRAMEBUFFER,Ld),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dd);for(let Ft=0;Ft<Se;Ft++)Fi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.__webglTexture,B,qe+Ft):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ht.__webglTexture,B),dt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ni.__webglTexture,le,St+Ft):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ni.__webglTexture,le),B!==0?P.blitFramebuffer(Ee,ke,fe,ce,Ae,ot,fe,ce,P.COLOR_BUFFER_BIT,P.NEAREST):dt?P.copyTexSubImage3D(we,le,Ae,ot,St+Ft,Ee,ke,fe,ce):P.copyTexSubImage2D(we,le,Ae,ot,Ee,ke,fe,ce);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else dt?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(we,le,Ae,ot,St,fe,ce,Se,lt,Gt,xt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(we,le,Ae,ot,St,fe,ce,Se,lt,xt.data):P.texSubImage3D(we,le,Ae,ot,St,fe,ce,Se,lt,Gt,xt):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,le,Ae,ot,fe,ce,lt,Gt,xt.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,le,Ae,ot,xt.width,xt.height,lt,xt.data):P.texSubImage2D(P.TEXTURE_2D,le,Ae,ot,fe,ce,lt,Gt,xt);P.pixelStorei(P.UNPACK_ROW_LENGTH,rn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Je),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_n),P.pixelStorei(P.UNPACK_SKIP_ROWS,An),P.pixelStorei(P.UNPACK_SKIP_IMAGES,mi),le===0&&N.generateMipmaps&&P.generateMipmap(we),be.unbindTexture()},this.initRenderTarget=function(b){x.get(b).__webglFramebuffer===void 0&&D.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?D.setTextureCube(b,0):b.isData3DTexture?D.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?D.setTexture2DArray(b,0):D.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){C=0,U=0,O=null,be.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const V_="modulepreload",G_=function(s,e){return new URL(s,e).href},nh={},mn=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");i=c(t.map(h=>{if(h=G_(h,n),h in nh)return;nh[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(n)for(let g=a.length-1;g>=0;g--){const _=a[g];if(_.href===h&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":V_,d||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),d)return new Promise((g,_)=>{f.addEventListener("load",g),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};function $t(s,e){return Math.random()*(e-s)+s}function is(s=65535,{opacity:e=.8,blending:t=Yt}={}){return new Re({color:s,wireframe:!0,transparent:!0,opacity:e,blending:t,depthWrite:!1,toneMapped:!1})}function Wa(s){if(!s)return[];const e=new Set;e.add(s);try{const n=s.includes("/"),i=s.split("/").pop();!n&&i?(e.add(`/assets/audio/music/${i}`),e.add(`assets/audio/music/${i}`)):(e.add(s.startsWith("/")?s:`/${s}`),i&&(e.add(`/assets/audio/music/${i}`),e.add(`assets/audio/music/${i}`)))}catch{e.add(s)}const t=[];return e.forEach(n=>{try{const i=encodeURI(n);t.includes(i)||t.push(i)}catch{t.includes(n)||t.push(n)}}),t.length||t.push(s),t}const Pi={};let ln=null,bn=null;async function W_(){if(!ln)ln=new(window.AudioContext||window.webkitAudioContext);else if(ln.state==="suspended")try{await ln.resume()}catch(s){console.warn("AudioContext resume failed:",s)}await Promise.all([Si("laser","assets/audio/sfx/laser.mp3"),Si("explosion","assets/audio/sfx/explosion.mp3"),Si("powerup","assets/audio/sfx/powerup.mp3")]);try{const s=await fetch("/assets/audio/music/tracks.json");if(s.ok)bn=await s.json(),bn&&Array.isArray(bn.tracks)&&await Promise.all(bn.tracks.map(async e=>{const t=e.id||e.file||e.title,n=e.file||e.title||t,i=Wa(n);let r=!1;for(const a of i)try{await Si(t,a),r=!0;break}catch{}if(!r&&n&&!i.includes(n))try{await Si(t,n)}catch{}}));else{const e=[{id:"bgm",file:"assets/audio/music/bgm.mp3"},{id:"warp_theme",file:"assets/audio/music/Polyverse_ The Warp Descent.mp3"},{id:"starpulse",file:"assets/audio/music/Stardust Pulse.mp3"}];await Promise.all(e.map(async t=>{const n=Wa(t.file);for(const i of n)try{await Si(t.id,i);break}catch{}}))}}catch{const e=[{id:"bgm",file:"assets/audio/music/bgm.mp3"},{id:"warp_theme",file:"assets/audio/music/Polyverse_ The Warp Descent.mp3"},{id:"starpulse",file:"assets/audio/music/Stardust Pulse.mp3"}];await Promise.all(e.map(async t=>{const n=Wa(t.file);for(const i of n)try{await Si(t.id,i);break}catch{}}))}}async function Si(s,e){ln||(ln=new(window.AudioContext||window.webkitAudioContext));try{const t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);const n=await t.arrayBuffer(),i=await ln.decodeAudioData(n);return Pi[s]=i,i}catch(t){throw console.warn(`Failed to load sound [${s}] from ${e}:`,t),t}}function wn(s,e=1,t=1,n=!1){if(!ln||!Pi[s])return;ln.state==="suspended"&&ln.resume();const i=ln.createBufferSource();i.buffer=Pi[s],i.loop=n,i.playbackRate.value=t;const r=ln.createGain();return r.gain.value=e,i.connect(r),r.connect(ln.destination),i.start(0),i}let Ds=null,ih=null;function X_(){if(bn&&bn.tracks){const s=bn.tracks.find(e=>e.id==="bgm")||bn.tracks[0];if(s&&Pi[s.id]){Ko(s.id,s.volume??.4);return}}Ko("bgm")}function Ko(s,e=.4){const t=s;if(!Pi[t]){if(bn&&bn.tracks){const i=bn.tracks.find(r=>r.id===t||r.file?.includes(t)||r.title===t);if(i&&Pi[i.id])return Xa(i.id,i.volume??e)}const n=["bgm","starpulse","warp_theme"].find(i=>Pi[i]);return n?Xa(n,e):void 0}return Xa(t,e)}function Xa(s,e){if(!(ih===s&&Ds)){if(Ds)try{Ds.stop(),Ds=null}catch(t){console.warn(t)}setTimeout(()=>{Ds=wn(s,e,1,!0),ih=s},50)}}class cd{constructor(e,t={}){this.scene=e,this.mesh=null,this.isInitialized=!1,this.isRunning=!0,this.startTime=Date.now(),this.frameCount=0,this.config={autoStart:t.autoStart!==!1,enableStats:t.enableStats||!1,...t}}async init(){this.isInitialized=!0,this.config.autoStart&&this.start()}start(){this.isRunning=!0,this.startTime=Date.now(),this.frameCount=0}pause(){this.isRunning=!1}resume(){this.isRunning=!0}stop(){this.isRunning=!1,this.frameCount=0,this.startTime=Date.now()}getElapsedTime(){return this.isRunning?(Date.now()-this.startTime)/1e3:0}update(e=null,t=null){!this.isRunning||!this.isInitialized||(e===null&&(e=this.getElapsedTime()),this.frameCount++,this.onUpdate(e,t))}onUpdate(e,t){}render(){this.update()}clear(){this.stop(),this.isInitialized=!1,this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry&&this.mesh.geometry.dispose(),this.mesh.material&&(Array.isArray(this.mesh.material)?this.mesh.material.forEach(e=>e.dispose()):this.mesh.material.dispose()),this.mesh=null)}getStats(){return{isRunning:this.isRunning,isInitialized:this.isInitialized,elapsedTime:this.getElapsedTime(),frameCount:this.frameCount,fps:this.frameCount/(this.getElapsedTime()||1)}}animateProperty(e,t,n,i,r,a=this.easeLinear,o=null){return{target:e,property:t,start:n,end:i,duration:r,easing:a,startTime:this.getElapsedTime(),callback:o,active:!0}}updateAnimations(e){const t=this.getElapsedTime();e.forEach((n,i)=>{if(!n.active)return;const r=t-n.startTime,a=Math.min(r/n.duration,1),o=n.start+(n.end-n.start)*n.easing(a);n.target[n.property]=o,a>=1&&(n.active=!1,n.callback&&n.callback())})}static easeLinear(e){return e}static easeInQuad(e){return e*e}static easeOutQuad(e){return e*(2-e)}static easeInOutQuad(e){return e<.5?2*e*e:-1+(4-2*e)*e}static easeInCubic(e){return e*e*e}static easeOutCubic(e){return--e*e*e+1}static easeInSine(e){return 1-Math.cos(e*Math.PI/2)}static easeOutSine(e){return Math.sin(e*Math.PI/2)}}class $_ extends cd{constructor(e,t={}){super(e,t),this.mesh=null,this.seeds=null,this.particleTexture=null,this.worldSpeed=t.worldSpeed||0,this.lateralShift=t.lateralShift||0}init(){super.init();const e=1800,t=new yt,n=new Float32Array(e*3),i=new Float32Array(e*3);this.seeds=new Float32Array(e);for(let o=0;o<e;o++)n[o*3]=(Math.random()-.5)*500,n[o*3+1]=(Math.random()-.5)*300,n[o*3+2]=Math.random()*-1e3,this.seeds[o]=Math.random()*100,i[o*3]=1,i[o*3+1]=1,i[o*3+2]=1;t.setAttribute("position",new Rt(n,3)),t.setAttribute("color",new Rt(i,3));const r=new ta({size:4.5,vertexColors:!0,transparent:!0,blending:Yt,depthWrite:!1,opacity:1,sizeAttenuation:!0});new Js().load("assets/images/particle.png",o=>{r.map=o,r.needsUpdate=!0}),this.mesh=new Sl(t,r),this.scene.add(this.mesh)}onUpdate(e,t){if(!this.mesh||!this.seeds)return;const n=this.mesh.geometry.attributes.color.array,i=this.mesh.geometry.attributes.position.array;for(let r=0;r<this.seeds.length;r++){const o=.5+(Math.sin(e*12+this.seeds[r])*.5+.5)*.5;n[r*3]=o*.6,n[r*3+1]=o*.9,n[r*3+2]=o,i[r*3+2]+=this.worldSpeed*.4*t,i[r*3]+=this.lateralShift*.4,i[r*3+2]>80&&(i[r*3+2]=-900,i[r*3]=(Math.random()-.5)*500,i[r*3+1]=(Math.random()-.5)*300)}this.mesh.geometry.attributes.color.needsUpdate=!0,this.mesh.geometry.attributes.position.needsUpdate=!0}setParameters(e,t){this.worldSpeed=e,this.lateralShift=t}clear(){this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry&&this.mesh.geometry.dispose(),this.mesh.material&&this.mesh.material.dispose(),this.mesh=null),super.clear()}}class q_ extends cd{constructor(e,t={}){super(e,t),this.mesh=null}init(){super.init(),new Js().load("sflev.png",t=>{const n=t.image?t.image.width/t.image.height:2,i=120,r=i*n,a=new Re({map:t,transparent:!0,opacity:0,depthWrite:!1,blending:Yt});this.mesh=new Y(new Ui(r,i),a),this.mesh.position.set(0,60,-350),this.scene.add(this.mesh)})}onUpdate(e){if(!this.mesh)return;this.mesh.position.y=60+Math.sin(e*.3)*15,this.mesh.material.opacity=.5+Math.sin(e*1.5)*.3;const t=1+Math.sin(e*.5)*.05;this.mesh.scale.set(t,t,t)}clear(){this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry&&this.mesh.geometry.dispose(),this.mesh.material&&this.mesh.material.dispose(),this.mesh=null),super.clear()}}class j_{constructor(e){this.scene=e,this.moveSpeed=80,this.chunks=[],this.chunkSize=200,this.renderDistance=4,this.curve=0,this.time=0,this.levelId=1,this.environmentObjects=[],this.animatedBgObjects=[],this.lights=[],this.warpFactor=0,this.warpLines=[],this.stardust=new $_(this.scene),this.landingHUD=new q_(this.scene),this.loadLevel(1)}createWarpLines(){this.warpLines.forEach(i=>this.scene.remove(i)),this.warpLines=[];const e=100,t=new Ct(.1,.1,1,4);t.rotateX(Math.PI/2);const n=new Re({color:457209,transparent:!0,opacity:.3,blending:Yt});for(let i=0;i<e;i++){const r=new Y(t,n);r.position.set((Math.random()-.5)*200,(Math.random()-.5)*200,Math.random()*-1e3),this.scene.add(r),this.warpLines.push(r)}}loadLevel(e){this.levelId=e,this.clear(),this.setupAtmosphere(e),this.setupLighting(),this.setupEnvironment(),this.initTerrain(),this.createWarpLines(),this.stardust.init(),this.levelId===1&&this.landingHUD.init()}setupAtmosphere(e){const t=new Js;let n="bgm";const i=["assets/images/gallery/1.jpg","assets/images/backgrounds/2.webp","assets/images/gallery/3.jpg","assets/images/backgrounds/4.avif","assets/images/gallery/5.jpg","assets/images/backgrounds/panoramic-view-of-the-milky-way-from-earth-at-nightgraphy-photo.webp","assets/images/gallery/7.jpg","assets/images/screenshots/8.png"],r=()=>{if(!i.length)return null;const o=Math.floor(Math.random()*i.length);return i[o]};e===1?n="starpulse":e===2||e===4||e===6||e===92||e>=14?n="warp_theme":n="bgm";const a=e===1?"assets/images/gallery/1.jpg":r();a&&t.load(a,o=>{o.mapping=Dr,this.scene.background=o,this.scene.environment=o,this.scene.backgroundIntensity=.6,this.scene.environmentIntensity=.8}),Ko(n)}clear(){this.chunks.forEach(e=>this.scene.remove(e)),this.chunks=[],this.environmentObjects.forEach(e=>this.scene.remove(e)),this.environmentObjects=[],this.animatedBgObjects.forEach(e=>{e.mesh&&this.scene.remove(e.mesh)}),this.animatedBgObjects=[],this.lights.forEach(e=>this.scene.remove(e)),this.lights=[],this.stardust&&this.stardust.clear(),this.landingHUD&&this.landingHUD.clear()}async setupLighting(){const e=new qo(4210943,.2);this.scene.add(e),this.lights.push(e);const{WORLD_CONFIGS:t}=await mn(async()=>{const{WORLD_CONFIGS:n}=await import("./world-configs-DvlaMr3g.js");return{WORLD_CONFIGS:n}},[],import.meta.url);if(t[this.levelId]&&t[this.levelId].setupLighting(this.scene,this.lights),this.levelId===4){const n=new vt(16711731,4);n.position.set(-150,80,-100),this.scene.add(n),this.lights.push(n);const i=new vt(11141205,2);i.position.set(100,-30,80),this.scene.add(i),this.lights.push(i);const r=new In(16711765,5,300);r.position.set(0,20,-200),this.scene.add(r),this.lights.push(r),this.scene.fog=new Zt(1705221,.007),this.scene.background=new me(1703936)}else if(this.levelId===5){const n=new vt(56831,5);n.position.set(-100,120,-80),this.scene.add(n),this.lights.push(n);const i=new vt(11206655,3);i.position.set(120,-40,100),this.scene.add(i),this.lights.push(i);const r=new In(16777215,6,350);r.position.set(0,30,-250),this.scene.add(r),this.lights.push(r),this.scene.fog=new Zt(662058,.005),this.scene.background=new me(660768)}else if(this.levelId===6){const n=new vt(6737151,4);n.position.set(-120,80,-150),this.scene.add(n),this.lights.push(n);const i=new vt(16711935,2.5);i.position.set(150,-30,50),this.scene.add(i),this.lights.push(i);const r=new In(16777215,10,400);r.position.set(0,40,-260),this.scene.add(r),this.lights.push(r),this.scene.fog=new Zt(329750,.006),this.scene.background=new me(329746)}else if(this.levelId===7){const n=new vt(16724838,3.5);n.position.set(-80,100,-220),this.scene.add(n),this.lights.push(n);const i=new vt(5570815,2.5);i.position.set(200,50,50),this.scene.add(i),this.lights.push(i);const r=new In(16711833,6,380);r.position.set(0,-10,-320),this.scene.add(r),this.lights.push(r),this.scene.fog=new Zt(327688,.0065),this.scene.background=new me(131080)}else if(this.levelId===8){const n=new vt(16768392,4.5);n.position.set(0,140,-260),this.scene.add(n),this.lights.push(n);const i=new vt(16733440,2.5);i.position.set(-180,40,-80),this.scene.add(i),this.lights.push(i);const r=new In(16755251,8,420);r.position.set(0,0,-320),this.scene.add(r),this.lights.push(r),this.scene.fog=new Zt(1180672,.006),this.scene.background=new me(1705728)}else if(this.levelId===9){const n=new vt(65535,3.5);n.position.set(-120,90,-140),this.scene.add(n),this.lights.push(n);const i=new vt(16711935,3);i.position.set(130,-50,60),this.scene.add(i),this.lights.push(i);const r=new td(16777215,6,300,Math.PI/3,.4,1);r.position.set(0,180,-120),r.target.position.set(0,0,-200),this.scene.add(r),this.scene.add(r.target),this.lights.push(r),this.scene.fog=new Zt(132106,.0045),this.scene.background=new me(329228)}else if(this.levelId===10){const n=new vt(16724736,5);n.position.set(-160,120,-220),this.scene.add(n),this.lights.push(n);const i=new vt(16777164,2.5);i.position.set(160,-20,-60),this.scene.add(i),this.lights.push(i);const r=new In(16777215,10,500);r.position.set(0,20,-350),this.scene.add(r),this.lights.push(r),this.scene.fog=new Zt(1376768,.0075),this.scene.background=new me(2032384)}else if(this.levelId===11){const n=new vt(65280,3);n.position.set(100,100,100),this.scene.add(n),this.lights.push(n);const i=new In(65280,2,300);i.position.set(0,0,-200),this.scene.add(i),this.lights.push(i),this.scene.fog=new Zt(4352,.008),this.scene.background=new me(1280)}else if(this.levelId===12){const n=new vt(16755200,5);n.position.set(0,50,-100),this.scene.add(n),this.lights.push(n),this.scene.fog=new Zt(3346688,.006),this.scene.background=new me(2230784)}else if(this.levelId===13){const n=new vt(11193599,2);n.position.set(-100,50,50),this.scene.add(n),this.lights.push(n),this.scene.fog=new Zt(1118485,.007),this.scene.background=new me(723726)}else if(this.levelId===14){const n=new vt(16766720,4);n.position.set(0,100,100),this.scene.add(n),this.lights.push(n);const i=new qo(4469504,.5);this.scene.add(i),this.lights.push(i),this.scene.fog=new Zt(3351040,.005),this.scene.background=new me(2232576)}else if(this.levelId===15){const n=new vt(65450,3);n.position.set(100,50,-50),this.scene.add(n),this.lights.push(n);const i=new In(65280,2,300);i.position.set(0,0,-200),this.scene.add(i),this.lights.push(i),this.scene.fog=new Zt(4357,.006),this.scene.background=new me(2565)}else if(this.levelId===16){const n=new vt(11197951,4);n.position.set(0,200,0),this.scene.add(n),this.lights.push(n);const i=new In(16777215,5,500);i.position.set(0,0,-400),this.scene.add(i),this.lights.push(i),this.scene.fog=new Zt(1296,.004),this.scene.background=new me(517)}else if(this.levelId>=90){mn(async()=>{const{WORLD_CONFIGS:n}=await import("./world-configs-DvlaMr3g.js");return{WORLD_CONFIGS:n}},[],import.meta.url).then(({WORLD_CONFIGS:n})=>{n[90]&&n[90].setupLighting(this.scene,this.lights)});return}}async setupEnvironment(){const{WORLD_CONFIGS:e}=await mn(async()=>{const{WORLD_CONFIGS:o}=await import("./world-configs-DvlaMr3g.js");return{WORLD_CONFIGS:o}},[],import.meta.url),t=this.levelId>=90?90:this.levelId;e[t]&&e[t].setupEnvironment(this.scene,this.environmentObjects,this.animatedBgObjects);const n=new yt,i=2e3,r=new Float32Array(i*3);for(let o=0;o<i*3;o++)r[o]=(Math.random()-.5)*1e3;n.setAttribute("position",new Rt(r,3));const a=new ta({size:1.2,color:8965375,transparent:!0,opacity:.4});if(this.starMesh=new Sl(n,a),this.scene.add(this.starMesh),this.environmentObjects.push(this.starMesh),this.levelId===2){const o=new tn(300,32,32),l=new Pe({color:14531481,roughness:.8}),c=new Y(o,l);c.position.set(-300,100,-600),this.scene.add(c),this.environmentObjects.push(c);const h=new Hs(350,500,64),d=new Re({color:13413e3,side:Qt,transparent:!0,opacity:.4}),u=new Y(h,d);u.rotation.x=Math.PI/2.2,u.position.copy(c.position),this.scene.add(u),this.environmentObjects.push(u)}else if(this.levelId===3){const o=new tn(80,64,64),l=new Re({color:0}),c=new Y(o,l);c.position.set(0,0,-500),this.scene.add(c),this.environmentObjects.push(c);const h=new Hs(90,200,64),d=new Re({color:16711731,side:Qt,transparent:!0,opacity:.5,blending:Yt}),u=new Y(h,d);u.rotation.x=Math.PI/1.6,u.position.copy(c.position),this.scene.add(u),this.environmentObjects.push(u)}else if(this.levelId===4)for(let o=0;o<25;o++){const l=$t(8,25),c=new Ks(l,0),h=new Pe({color:6689041,emissive:3342336,emissiveIntensity:.3,roughness:.9,flatShading:!0}),d=new Y(c,h);d.position.set((Math.random()-.5)*400,(Math.random()-.5)*150,(Math.random()-.5)*800-200),d.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===5)for(let o=0;o<30;o++){const l=$t(20,60),c=new At(l*.3,l,6),h=new Pe({color:8965375,emissive:35071,emissiveIntensity:.5,roughness:.1,metalness:.9,transparent:!0,opacity:.85,flatShading:!0}),d=new Y(c,h);d.position.set((Math.random()-.5)*500,$t(-10,40),(Math.random()-.5)*900-200),d.rotation.set((Math.random()-.5)*Math.PI*.3,Math.random()*Math.PI*2,(Math.random()-.5)*Math.PI*.3),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===6)for(let o=0;o<18;o++){const l=$t(20,50),c=new tn(l,24,24),h=new Pe({color:4504575,emissive:1149183,emissiveIntensity:.7,roughness:.6,transparent:!0,opacity:.5}),d=new Y(c,h);d.position.set((Math.random()-.5)*500,$t(-30,80),(Math.random()-.5)*900-250),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===7)for(let o=0;o<28;o++){const l=$t(10,35),c=new na(l,1),h=new Pe({color:3342353,emissive:11141188,emissiveIntensity:.5,roughness:.9,flatShading:!0}),d=new Y(c,h);d.position.set((Math.random()-.5)*450,(Math.random()-.5)*140,(Math.random()-.5)*900-250),d.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===8){const o=new tn(90,48,48),l=new Re({color:0}),c=new Y(o,l);c.position.set(0,0,-600),this.scene.add(c),this.environmentObjects.push(c);const h=new Hs(110,220,96),d=new Re({color:16746564,side:Qt,transparent:!0,opacity:.7,blending:Yt}),u=new Y(h,d);u.rotation.x=Math.PI/1.8,u.position.copy(c.position),this.scene.add(u),this.environmentObjects.push(u)}else if(this.levelId===9)for(let o=0;o<16;o++){const l=$t(25,55),c=new ct(4,l,4),h=new Pe({color:65535,emissive:65535,emissiveIntensity:1,roughness:.1,metalness:.9,transparent:!0,opacity:.9}),d=new Y(c,h);d.position.set((Math.random()-.5)*280,$t(-5,45),(Math.random()-.5)*500-250),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===10)for(let o=0;o<35;o++){const l=$t(6,22),c=new Ks(l,0),h=new Pe({color:5579281,emissive:16729088,emissiveIntensity:.6,roughness:.8,flatShading:!0}),d=new Y(c,h);d.position.set((Math.random()-.5)*520,(Math.random()-.5)*160,(Math.random()-.5)*900-260),d.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===11)for(let o=0;o<40;o++){const l=$t(2,8),c=new ct(l,l,l),h=new Re({color:65280,wireframe:!0,transparent:!0,opacity:.4}),d=new Y(c,h);d.position.set((Math.random()-.5)*400,$t(-20,60),(Math.random()-.5)*800-200),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===12){const o=new tn(400,32,32),l=new Re({color:16729088}),c=new Y(o,l);c.position.set(0,-300,-800),this.scene.add(c),this.environmentObjects.push(c);for(let h=0;h<30;h++){const d=new Ni($t(5,15)),u=new Re({color:16776960}),f=new Y(d,u);f.position.set((Math.random()-.5)*500,$t(0,100),(Math.random()-.5)*600-200),this.scene.add(f),this.environmentObjects.push(f)}}else if(this.levelId===13)for(let o=0;o<20;o++){const l=$t(2,5),c=$t(20,80),h=new ct(l,c,l),d=new Pe({color:5592422,roughness:.7,metalness:.8}),u=new Y(h,d);u.position.set((Math.random()-.5)*300,$t(-50,50),(Math.random()-.5)*600-200),u.rotation.set(Math.random(),Math.random(),Math.random()),this.scene.add(u),this.environmentObjects.push(u)}else if(this.levelId===14)for(let o=0;o<10;o++){const l=new At(30,40,4),c=new Pe({color:16766720,metalness:.8,roughness:.2,flatShading:!0}),h=new Y(l,c);h.position.set((Math.random()-.5)*400,-30,(Math.random()-.5)*800-200),this.scene.add(h),this.environmentObjects.push(h)}else if(this.levelId===15)for(let o=0;o<20;o++){const l=new ct(10,60,10),c=new Pe({color:43605,emissive:17442,roughness:.4}),h=new Y(l,c);h.position.set((Math.random()-.5)*300,(Math.random()-.5)*100,(Math.random()-.5)*800-200),this.scene.add(h),this.environmentObjects.push(h)}else if(this.levelId===16)for(let o=0;o<8;o++){const l=new Ri(60,2,16,64),c=new Pe({color:13434879,emissive:35071,emissiveIntensity:.5}),h=new Y(l,c);h.position.set(0,0,-200-o*200),this.scene.add(h),this.environmentObjects.push(h)}}initTerrain(){for(let e=-1;e<this.renderDistance;e++)this.createChunk(e*this.chunkSize)}createChunk(e){const t=new Bt,n=new Ui(this.chunkSize,this.chunkSize,64,64),i=n.attributes.position;for(let o=0;o<i.count;o++){const l=i.getX(o),c=Math.abs(l);let h=0;c>20&&(h=Math.random()*30*((c-20)/50),this.levelId===3&&(h*=1.5)),i.setZ(o,h)}n.computeVertexNormals();let r;this.levelId===1?r=new tt({color:2228275,emissive:11141290,emissiveIntensity:.3,wireframe:!0,roughness:.1,metalness:.9,clearcoat:1,reflectivity:1}):this.levelId===2?r=new Pe({color:4469538,emissive:4465152,emissiveIntensity:.1,wireframe:!0,roughness:.9}):this.levelId===3?r=new Pe({color:1114146,emissive:5570594,emissiveIntensity:.4,wireframe:!0,roughness:.5}):this.levelId===4?r=new Pe({color:2228241,emissive:6684706,emissiveIntensity:.6,wireframe:!0,roughness:.4}):this.levelId===5?r=new Pe({color:1127236,emissive:35071,emissiveIntensity:.7,wireframe:!0,roughness:.2,metalness:.5}):this.levelId===6?r=new Pe({color:6178,emissive:1153535,emissiveIntensity:.6,wireframe:!0,roughness:.3,metalness:.4}):this.levelId===7?r=new Pe({color:1441803,emissive:11141188,emissiveIntensity:.7,wireframe:!0,roughness:.4}):this.levelId===8?r=new Pe({color:2232326,emissive:16737792,emissiveIntensity:.6,wireframe:!0,roughness:.5}):this.levelId===9?r=new Pe({color:133140,emissive:65535,emissiveIntensity:.8,wireframe:!0,roughness:.25,metalness:.6}):this.levelId===10?r=new Pe({color:2293763,emissive:16720384,emissiveIntensity:.8,wireframe:!0,roughness:.35,metalness:.4}):this.levelId===11?r=new Re({color:13056,wireframe:!0}):this.levelId===12?r=new Pe({color:4460800,emissive:16724736,emissiveIntensity:.4,wireframe:!0}):this.levelId===13?r=new Pe({color:2236962,roughness:.6,metalness:.7,wireframe:!0}):this.levelId===14?r=new Pe({color:4469504,emissive:16766720,emissiveIntensity:.4,wireframe:!0}):this.levelId===15?r=new Pe({color:8721,emissive:65348,emissiveIntensity:.5,wireframe:!0}):this.levelId===16?r=new Pe({color:4386,emissive:65535,emissiveIntensity:.6,wireframe:!0,transparent:!0,opacity:.5}):this.levelId>=90&&(r=new Re({color:this.levelId===92?16711680:65280,wireframe:!0,transparent:!0,opacity:.3}));const a=new Y(n,r);a.rotation.x=-Math.PI/2,a.position.set(0,0,0),t.add(a),this.levelId,t.position.z=-e-this.chunkSize/2,t.position.y=-10,this.scene.add(t),this.chunks.push(t)}update(e,t){this.time+=e,this.warpLines.forEach(a=>{const o=this.moveSpeed*(1+this.warpFactor*15);a.position.z+=o*e,a.scale.z=1+this.warpFactor*30,a.material.opacity=this.warpFactor>0?this.warpFactor*.5:0,a.position.z>50&&(a.position.z=-800,a.position.x=(Math.random()-.5)*200,a.position.y=(Math.random()-.5)*200)});let n=0;t>3e3?n=Math.sin(this.time*.5)*.8+Math.sin(this.time*.2)*.4:t>2500&&(n=Math.sin(this.time*1)*.2),this.curve+=(n-this.curve)*e*2,this.starMesh.rotation.z+=e*.05+this.curve*e*.1;const i=this.moveSpeed*e,r=this.curve*30*e;for(let a=this.chunks.length-1;a>=0;a--){const o=this.chunks[a];if(o.position.z+=i,o.position.x-=r,o.rotation.z=this.curve*.1,o.position.z>this.chunkSize){let l=1/0;this.chunks.forEach(c=>l=Math.min(l,c.position.z)),o.position.z=l-this.chunkSize}}return this.stardust&&this.stardust.update(e,this.time,this.moveSpeed,r),this.levelId===1&&this.landingHUD&&this.landingHUD.update(this.time),this.animatedBgObjects.forEach(a=>{a.update&&a.update(this.time)}),this.curve}}function sh(s,e){if(e===au)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Vo||e===Oh){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Vo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Y_(s){const e=new Map,t=new Map,n=s.clone();return hd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function hd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)hd(s.children[n],e.children[n],t)}class dd extends Ms{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ey(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new hy(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new uy(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new Q_(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new ly(t)}),this.register(function(t){return new Z_(t)}),this.register(function(t){return new rh(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new rh(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fy(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Vs.extractUrlBase(e);a=Vs.resolveURL(c,this.path)}else a=Vs.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ud){try{a[je.KHR_BINARY_GLTF]=new py(e)}catch(d){i&&i(d);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ay(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:a[d]=new J_;break;case je.KHR_DRACO_MESH_COMPRESSION:a[d]=new my(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[d]=new gy;break;case je.KHR_MESH_QUANTIZATION:a[d]=new _y;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function K_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function bt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Z_{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],en);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vt(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new In(h),c.distance=d;break;case"spot":c=new td(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class J_{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return Re}extendParams(e,t,n){const i=[];e.color=new me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],en),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(i)}}class Q_{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class ey{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(i)}}class ty{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class ny{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class iy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],en)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class sy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class ry{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(r[0],r[1],r[2],en),Promise.all(i)}}class ay{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}}class oy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(r[0],r[1],r[2],en),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(i)}}class ly{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class cy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return bt(this.parser,e,this.name)!==null?tt:null}extendMaterialParams(e,t){const n=bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class hy{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class dy{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class uy{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class rh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class fy{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==un.TRIANGLES&&c.mode!==un.TRIANGLE_STRIP&&c.mode!==un.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const g of d){const _=new We,p=new I,m=new ei,y=new I(1,1,1),S=new af(g.geometry,g.material,u);for(let M=0;M<u;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,_.compose(p,m,y));for(const M in l)if(M==="_COLOR_0"){const A=l[M];S.instanceColor=new Xo(A.array,A.itemSize,A.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);_t.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ud="glTF",Ns=12,ah={JSON:1313821514,BIN:5130562};class py{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ns),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ud)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ns,r=new DataView(e,Ns);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===ah.JSON){const c=new Uint8Array(e,Ns+a,o);this.content=n.decode(c)}else if(l===ah.BIN){const c=Ns+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class my{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const d=Zo[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=Zo[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],f=ss[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}d(f)},o,c,en,u)})})}}class gy{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class _y{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class fd extends ys{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,g=e*c,_=g-c,p=-2*f+3*u,m=f-u,y=1-p,S=m-u+d;for(let M=0;M!==o;M++){const A=a[_+M+o],E=a[_+M+l]*h,R=a[g+M+o],v=a[g+M]*h;r[M]=y*A+S*E+p*R+m*v}return r}}const yy=new ei;class xy extends fd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return yy.fromArray(r).normalize().toArray(r),r}}const un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},oh={9728:It,9729:Pt,9984:Ih,9985:Nr,9986:Os,9987:Yn},lh={33071:Dn,33648:Gr,10497:ls},$a={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vy={CUBICSPLINE:void 0,LINEAR:$s,STEP:Xs},qa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function My(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),s.DefaultMaterial}function bi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Sy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function by(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wy(s){let e;const t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ja(t.attributes):e=s.indices+":"+ja(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ja(s.targets[n]);return e}function ja(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Jo(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ey(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ty=new We;class Ay{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Js(this.options.manager):this.textureLoader=new Uf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return bi(r,o,i),Pn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(Vs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=$a[i.type],o=ss[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Rt(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=$a[i.type],c=ss[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(f&&f!==d){const m=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let S=t.cache.get(y);S||(_=new c(o,m*f,i.count*f/h),S=new Ju(_,f/h),t.cache.add(y,S)),p=new _l(S,l,u%f/h,g)}else o===null?_=new c(i.count*l):_=new c(o,u,i.count*l),p=new Rt(_,l,g);if(i.sparse!==void 0){const m=$a.SCALAR,y=ss[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,A=new y(a[1],S,i.sparse.count*m),E=new c(a[2],M,i.sparse.count*l);o!==null&&(p=new Rt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,v=A.length;R<v;R++){const w=A[R];if(p.setX(w,E[R*l]),l>=2&&p.setY(w,E[R*l+1]),l>=3&&p.setZ(w,E[R*l+2]),l>=4&&p.setW(w,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return h.magFilter=oh[u.magFilter]||Pt,h.minFilter=oh[u.minFilter]||Yn,h.wrapS=lh[u.wrapS]||ls,h.wrapT=lh[u.wrapT]||ls,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==Pt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const p=new kt(_);p.needsUpdate=!0,u(p)}),t.load(Vs.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Pn(d,a),d.userData.mimeType=a.mimeType||Ey(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ta,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new qh,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Pe}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){const d=i[je.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new me(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],en),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Vt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Qt);const h=r.alphaMode||qa.OPAQUE;if(h===qa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===qa.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Re&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Re&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Re){const d=r.emissiveFactor;o.emissive=new me().setRGB(d[0],d[1],d[2],en)}return r.emissiveTexture!==void 0&&a!==Re&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(c).then(function(){const d=new a(o);return r.name&&(d.name=r.name),Pn(d,r),t.associations.set(d,{materials:e}),r.extensions&&bi(i,d,r),d})}createUniqueName(e){const t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ch(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=wy(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=ch(new yt,c,t),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?My(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],p=a[f];let m;const y=c[f];if(p.mode===un.TRIANGLES||p.mode===un.TRIANGLE_STRIP||p.mode===un.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new nf(_,y):new Y(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===un.TRIANGLE_STRIP?m.geometry=sh(m.geometry,Oh):p.mode===un.TRIANGLE_FAN&&(m.geometry=sh(m.geometry,Vo));else if(p.mode===un.LINES)m=new hf(_,y);else if(p.mode===un.LINE_STRIP)m=new Ml(_,y);else if(p.mode===un.LINE_LOOP)m=new df(_,y);else if(p.mode===un.POINTS)m=new Sl(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&by(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Pn(m,r),p.extensions&&bi(i,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&bi(i,d[0],r),d[0];const u=new Bt;r.extensions&&bi(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Wo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Qs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const d=a[c];if(d){o.push(d);const u=new We;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],g=i.samplers[f.sampler],_=f.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],_=d[3],p=d[4],m=[];for(let S=0,M=u.length;S<M;S++){const A=u[S],E=f[S],R=g[S],v=_[S],w=p[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const F=n._createAnimationTracks(A,E,R,v,w);if(F)for(let C=0;C<F.length;C++)m.push(F[C])}const y=new Ef(r,void 0,m);return Pn(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Ty)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){const f=h.userData.pivot,g=d[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new $h:c.length>1?h=new Bt:c.length===1?h=c[0]:h=new _t,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Pn(h,r),r.extensions&&bi(n,h,r),r.matrix!==void 0){const d=new We;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Bt;n.name&&(r.name=i.createUniqueName(n.name)),Pn(r,n),n.extensions&&bi(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){const u=l[h];u.parent!==null?r.add(Y_(u)):r.add(u)}const c=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof On||u instanceof kt)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];hi[r.path]===hi.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(hi[r.path]){case hi.weights:c=us;break;case hi.rotation:c=fs;break;case hi.translation:case hi.scale:c=ps;break;default:n.itemSize===1?c=us:c=ps;break}const h=i.interpolation!==void 0?vy[i.interpolation]:$s,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const g=new c(l[u]+"."+hi[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jo(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof fs?xy:fd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Cy(s,e,t){const n=e.attributes,i=new kn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=Jo(ss[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const _=Jo(ss[u.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new zn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function ch(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=Zo[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ke.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Pn(s,e),Cy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Sy(s,e.targets,t):s})}const Ya={models:[{name:"stealth_cruiser",path:"/assets/ships/stealt_crusier/scene.gltf",scaleTarget:4,description:"Stealth Cruiser - Advanced stealth ship",available:!1},{name:"space_ranger",path:"/assets/ships/space_ranger/scene.gltf",scaleTarget:4,description:"Space Ranger - Versatile combat vessel",available:!1},{name:"procedural_fallback",path:null,scaleTarget:4,description:"Procedural Fallback - Generated ship model",available:!0}],hullMappings:{interceptor:["stealth_cruiser","space_ranger"],bomber:["stealth_cruiser","space_ranger"],scout:["space_ranger","stealth_cruiser"]},scaleTargets:{player:4,designer:6,loadout:5}},Kr=new dd,Ka=new Map;function hh(s){if(Ka.has(s)){Kr.setResourcePath(Ka.get(s));return}let e="";const t=s.split("/");t.length>=4&&t[1]==="assets"&&t[2]==="ships"&&(e=`/assets/ships/${t[3]}/textures/`),Kr.setResourcePath(e),Ka.set(s,e),e&&console.log(`GLTFLoader texture path set to: ${e}`)}async function pd(s,e="player",t={}){const{tint:n=65535,flipY:i=!0}=t,r=Ya.scaleTargets[e]||4;let a=Ya.hullMappings[s]||["stealth_cruiser","space_ranger"];a.push("procedural_fallback"),console.log(`Loading ship model for hull: ${s}, context: ${e}, trying models: ${a.join(", ")}`);for(const o of a){const l=Ya.models.find(c=>c.name===o);if(l){if(!l.available){console.log(`Skipping unavailable model: ${l.name} - ${l.description}`);continue}try{if(console.log(`Attempting to load model: ${l.name} - ${l.description}`),l.name==="procedural_fallback"){const h=Ry(s,{tint:n,scaleTarget:r,flipY:i});return console.log(`Successfully created procedural model for hull: ${s}`),{model:h,modelName:l.name,modelConfig:l}}const c=await Iy(l.path,{tint:n,scaleTarget:r,flipY:i,modelName:l.name});return console.log(`Successfully loaded model: ${l.name}`),{model:c,modelName:l.name,modelConfig:l}}catch(c){console.warn(`Failed to load model ${l.name}:`,c);continue}}}throw new Error(`Failed to load any ship model for hull type: ${s}`)}function Ry(s,{tint:e=65535,scaleTarget:t=4,flipY:n=!0}={}){const i=new Bt;let r;switch(s){case"bomber":r=new ct(3,1,4);break;case"scout":r=new At(1,3,8);break;default:r=new Ct(.5,1.5,3,8);break}const a=new tt({color:4473958,emissive:new me(e),emissiveIntensity:.3,metalness:.8,roughness:.2,transparent:!0,opacity:.9}),o=new Y(r,a);n&&(o.rotation.y=Math.PI);try{const l=new Y(r.clone(),is(e,{opacity:.8,blending:Yt}));l.renderOrder=1,o.add(l)}catch(l){console.warn("Failed to add wireframe to procedural ship:",l)}return o.castShadow=!0,o.receiveShadow=!0,i.add(o),i.userData={modelName:"procedural_fallback",hullType:s,generatedAt:Date.now(),isProcedural:!0},i}async function Iy(s,{tint:e=65535,scaleTarget:t=4,flipY:n=!0,modelName:i="unknown"}={}){if(!s)throw new Error("No model url provided to loadAndPrepare");hh(s);let r,a;try{r=await Kr.loadAsync(s)}catch(_){if(a=_,_ instanceof RangeError&&_.message.includes("typed array length"))throw console.error(`GLTF buffer corruption detected in ${i} (${s}) - buffer length: ${_.message.match(/\d+/)?.[0]||"unknown"}`),console.log("GLTF data appears corrupted. This model will be skipped and fallback will be used."),new Error(`GLTF buffer corruption in ${i}: ${_.message}`);if(_.name==="AbortError"?console.warn(`Model loading aborted for ${i}:`,_):_.message.includes("404")?console.warn(`Model file not found for ${i} (${s}):`,_):console.warn(`Primary model load failed for ${i} (${s}):`,_),!(_ instanceof RangeError&&_.message.includes("typed array length"))){const p=[];s.startsWith("/")||p.push(`/${s}`);const m=s.replace(/\.(gltf|glb)$/i,"");p.push(`${m}.glb`,`${m}.gltf`);for(const y of p)try{hh(y),console.log(`Trying fallback variant for ${i}: ${y}`),r=await Kr.loadAsync(y),console.log(`Successfully loaded fallback for ${i}: ${y}`);break}catch(S){console.warn(`Fallback variant failed for ${i} (${y}):`,S),a=S}}if(!r)throw console.error(`All loading attempts failed for model ${i}:`,a),a||new Error(`Failed to load GLTF model: ${i}`)}const o=r.scene||r.scenes?.[0];if(!o)throw new Error(`No scene found in GLTF for model: ${i}`);const l=o.clone(!0),h=new kn().setFromObject(l).getSize(new I),d=Math.max(h.x||1,h.y||1,h.z||1),u=t&&d>0?t/d:1;l.scale.setScalar(u),l.userData={modelName:i,originalPath:s,loadedScale:u,originalSize:h,loadTime:Date.now()},n&&(l.rotation.y=Math.PI);let f=0,g=0;return l.traverse(_=>{if(_.isMesh)try{_.material&&(_.material=_.material.clone());const p=_.material;let m=!0;if(p instanceof Pe||p instanceof tt)_.material.emissive=new me(e),_.material.emissiveIntensity=_.material.emissiveIntensity||.2,_.material.metalness===void 0&&(_.material.metalness=1),_.material.roughness===void 0&&(_.material.roughness=.1);else{const y=p&&p.color?p.color.getHex():4369,S=p&&typeof p.opacity=="number"?p.opacity:.9,M=p?p.transparent:!0;_.material=new tt({color:y,emissive:new me(e),emissiveIntensity:.2,roughness:.1,metalness:1,transparent:M,opacity:S}),console.log(`Converted material for ${i} - ${_.name||"unnamed mesh"}`)}if(m&&_.geometry)try{const y=new Y(_.geometry.clone(),is(e,{opacity:.8,blending:Yt}));y.renderOrder=(_.renderOrder||0)+1,_.add(y)}catch(y){console.warn(`Failed to add wireframe to ${_.name||"unnamed mesh"}:`,y)}_.castShadow=!0,_.receiveShadow=!0,f++}catch(p){console.warn(`Material processing failed for ${_.name||"unnamed mesh"} in model ${i}:`,p),g++}}),console.log(`Model ${i} processed: ${f} meshes enhanced, ${g} skipped`),l}function md(s="",e="",t=20){if(!s||!e||!s.includes(e))return 0;const n=s.match(/([+-]?\d+)%/);return n?parseInt(n[1],10):t}class Py{constructor(e){this.scene=e,this.mesh=new Bt,this._scratchEuler=new gn,this.moduleVisuals=null,this.lastEquippedSig="",this.scene.add(this.mesh),this.setShipModel({type:"interceptor"}),this.baseSpeed=40,this.baseShootCooldown=.15,this.speed=this.baseSpeed,this.bounds={x:45,y:20},this.targetRotation=new gn(0,0,0),this.shootTimer=0,this.shootCooldown=this.baseShootCooldown,this.secondaryTimer=0,this.secondaryCooldown=1.5,this.weaponLevel=0,this.loadoutBonuses={speedMultiplier:1,fireRateMultiplier:1,damageMultiplier:1,shieldBonus:0,creditsMultiplier:1,scoreMultiplier:1,hasAutoEvade:!1,evadeChance:0,shieldRechargeRate:1}}applyLoadout(e,t=null){this.loadoutBonuses={speedMultiplier:1,fireRateMultiplier:1,damageMultiplier:1,shieldBonus:0,creditsMultiplier:1,scoreMultiplier:1,hasAutoEvade:!1,evadeChance:0,shieldRechargeRate:1,ammoType:"default",secondaryDamageMultiplier:1};const n=e.find(a=>a.item_data?.category==="Ship Hull"),i=n?.item_data?.shipConfig||{type:"interceptor"};if(n&&n.item_data?.shipConfig){this.setShipModel(n.item_data.shipConfig);const a=n.item_data.shipConfig.type;a==="bomber"?(this.loadoutBonuses.shieldBonus+=50,this.loadoutBonuses.speedMultiplier*=.8,this.loadoutBonuses.damageMultiplier+=.2):a==="scout"&&(this.loadoutBonuses.speedMultiplier*=1.3,this.loadoutBonuses.shieldBonus-=20)}else this.setShipModel({type:"interceptor"});const r=(a,o)=>md(a||"",o,20)/100;if(e.forEach(a=>{if(a.item_data?.slot==="Hull")return;const o=a.item_data?.effect||"";(a.item_data?.category||"")==="Ammunition"&&(o.includes("Plasma")&&(this.loadoutBonuses.ammoType="plasma"),o.includes("Ion")&&(this.loadoutBonuses.ammoType="ion"),o.includes("Vortex")&&(this.loadoutBonuses.ammoType="vortex")),this.loadoutBonuses.speedMultiplier+=r(o,"Speed")+r(o,"Maneuverability"),this.loadoutBonuses.shieldBonus+=r(o,"Shield")*100+r(o,"Armor Integrity")*100,this.loadoutBonuses.damageMultiplier+=r(o,"Damage"),this.loadoutBonuses.fireRateMultiplier+=r(o,"Fire Rate"),this.loadoutBonuses.creditsMultiplier+=r(o,"UNI")+r(o,"Credit"),this.loadoutBonuses.scoreMultiplier+=r(o,"Score"),o.includes("Auto-Evasion")&&(this.loadoutBonuses.hasAutoEvade=!0,this.loadoutBonuses.evadeChance+=.15)}),t&&t.perk){const a=t.perk;a.includes("Shield Recharge")&&(this.loadoutBonuses.shieldRechargeRate+=.2),a.includes("Speed Boost")&&(this.loadoutBonuses.speedMultiplier+=.15),a.includes("Secondary Damage")&&(this.loadoutBonuses.secondaryDamageMultiplier+=.25),a.includes("Armor Integrity")&&(this.loadoutBonuses.shieldBonus+=40),a.includes("Fire Rate")&&(this.loadoutBonuses.fireRateMultiplier+=.15),a.includes("Auto-Evasion")&&(this.loadoutBonuses.evadeChance+=.15),a.includes("Loot Bonus")&&(this.loadoutBonuses.creditsMultiplier+=.5),a.includes("Primary Damage")&&(this.loadoutBonuses.damageMultiplier+=.2)}this.speed=this.baseSpeed*this.loadoutBonuses.speedMultiplier,this.shootCooldown=this.baseShootCooldown/this.loadoutBonuses.fireRateMultiplier,this.addModuleVisuals(e,i)}getMaxHealth(){return 100+this.loadoutBonuses.shieldBonus}getDamageMultiplier(){return this.loadoutBonuses.damageMultiplier}upgradeWeapon(){this.weaponLevel<2&&this.weaponLevel++}enableRapidFire(){this.shootCooldown=.08/this.loadoutBonuses.fireRateMultiplier}update(e,t){const n=performance.now()*.001,i=typeof store<"u"?store.getState().status:"playing";if(i==="menu"||i==="playing"){const c=Math.sin(n*2)*.15;this.mesh.position.y+=c*e,this.mesh.traverse(h=>{(h.name==="engine_glow"||h.material&&h.material.color&&h.material.color.r>.8&&h.material.color.g>.4)&&h.scale.setScalar(1+Math.sin(n*20)*.1)})}this.mesh.position.x+=t.move.x*this.speed*e,this.mesh.position.y+=t.move.y*this.speed*e,this.mesh.position.x=Math.max(-this.bounds.x,Math.min(this.bounds.x,this.mesh.position.x)),this.mesh.position.y=Math.max(-this.bounds.y,Math.min(this.bounds.y,this.mesh.position.y));const r=Math.PI/4,a=-t.move.x*r,o=t.move.y*(Math.PI/8);this.mesh.rotation.z+=(a-this.mesh.rotation.z)*5*e,this.mesh.rotation.x+=(o-this.mesh.rotation.x)*5*e;const l={primary:!1,secondary:!1};return this.shootTimer-=e,(t.shoot||t.autoShoot)&&this.shootTimer<=0&&(this.shootTimer=this.shootCooldown,l.primary=!0),this.secondaryTimer-=e,t.shootSecondary&&this.secondaryTimer<=0&&(this.secondaryTimer=this.secondaryCooldown,l.secondary=!0),l}reset(){this.mesh.position.set(0,0,0),this.mesh.rotation.set(0,0,0),this.weaponLevel=0,this.shootCooldown=this.baseShootCooldown,this.loadoutBonuses={speedMultiplier:1,fireRateMultiplier:1,damageMultiplier:1,shieldBonus:0,creditsMultiplier:1,scoreMultiplier:1,hasAutoEvade:!1},this.speed=this.baseSpeed}clearMesh(){for(;this.mesh.children.length>0;){const e=this.mesh.children[0];e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),this.mesh.remove(e)}}async setShipModel(e){const t=e.type||"interceptor";if(this.currentShipType===t&&this.mesh.children.length>0)return;this.currentShipType=t,this.clearMesh();const n={bomber:16733491,scout:3399167,interceptor:65535},i=n[t]||n.interceptor;try{const{model:r,modelName:a}=await pd(t,"player",{tint:i,flipY:!0});console.log(`Player loaded model: ${a} for hull: ${t}`),this.mesh.add(r);return}catch(r){console.warn("All model loading attempts failed for player ship, falling back to procedural:",r)}t==="bomber"?this.createBomberShip():t==="scout"?this.createScoutShip():this.createDefaultShip()}clearModuleVisuals(){this.moduleVisuals&&(this.mesh.remove(this.moduleVisuals),this.moduleVisuals.traverse?.(e=>{e.isMesh&&(e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose())}),this.moduleVisuals=null)}addModuleVisuals(e,t=null){const n=t?.type||this.currentShipType||"interceptor",i=e.map(u=>`${u?.item_data?.id||u?.item_data?.name||""}`).sort().join("|")+`|${n}`;if(i===this.lastEquippedSig&&this.moduleVisuals)return;this.lastEquippedSig=i,this.clearModuleVisuals();const r={bomber:16733491,scout:3399167,interceptor:65535},a=r[n]||r.interceptor,o=new Bt,l=new Re({color:a,wireframe:!0,transparent:!0,opacity:.75,blending:Yt}),c={core:{geo:new Ni(.8,0),pos:[0,.6,-.4],rot:[0,0,0],scale:[1,1,1]},engine:{geo:new Ct(.28,.4,1.3,10),pos:[0,-.2,1.2],rot:[Math.PI/2,0,0],scale:[1,1,1]},shields:{geo:new tn(1.2,10,10),pos:[0,.2,0],rot:[0,0,0],scale:[1,.65,1.1]},tactical:{geo:new ct(1.4,.35,.8),pos:[0,.6,.7],rot:[0,0,0],scale:[1,1,1]},cockpit:{geo:new At(.5,1,10),pos:[0,.75,-1.2],rot:[0,0,Math.PI],scale:[1,1,1]},ammo:{geo:new ct(.65,.65,.65),pos:[-.9,-.2,0],rot:[0,0,0],scale:[1,1,1]},sub1:{geo:new ct(.55,.55,.55),pos:[1,-.2,.2],rot:[0,0,0],scale:[1,1,1]},sub2:{geo:new ct(.55,.55,.55),pos:[1,-.2,-.4],rot:[0,0,0],scale:[1,1,1]}},h={core:e.find(u=>u.item_data?.slot==="Core System")||null,engine:e.find(u=>u.item_data?.slot==="Engine System")||null,shields:e.find(u=>u.item_data?.slot==="Shield Generator")||null,tactical:e.find(u=>u.item_data?.slot==="Tactical Suite")||null,cockpit:e.find(u=>u.item_data?.slot==="Avionics")||null,ammo:e.find(u=>u.item_data?.slot==="Ammo Type")||null,sub1:e.find(u=>u.item_data?.slot==="Subsystem")||null,sub2:e.filter(u=>u.item_data?.slot==="Subsystem")[1]||null},d=t?.attachmentPoints||null;for(const[u,f]of Object.entries(c)){if(!h[u])continue;const _=d&&d[u]?d[u]:f,p=new Y(f.geo,l);_.pos&&p.position.set(_.pos[0],_.pos[1],_.pos[2]),_.rot&&p.rotation.set(_.rot[0],_.rot[1],_.rot[2]),_.scale&&p.scale.set(_.scale[0],_.scale[1],_.scale[2]),o.add(p)}this.moduleVisuals=o,this.mesh.add(o)}createDefaultShip(){const e=new At(1,4,8),t=new tt({color:4369,roughness:.15,metalness:1,emissive:17578,emissiveIntensity:.4,clearcoat:1}),n=new Y(e,t);n.castShadow=!0,n.rotation.x=-Math.PI/2;const i=new Y(e.clone(),is(65535,{opacity:.9,blending:Yt}));n.add(i),this.mesh.add(n);const r=new Ct(.3,.1,1,6),a=new Re({color:16755200}),o=new Y(r,a);o.rotation.x=-Math.PI/2,o.position.set(-1,0,1.5),o.add(new Y(r.clone(),new Re({color:16755200,wireframe:!0,transparent:!0,opacity:.5}))),this.mesh.add(o);const l=new Y(r,a);l.rotation.x=-Math.PI/2,l.position.set(1,0,1.5),this.mesh.add(l);const c=new yt,h=new Float32Array([0,0,1,3,0,2,0,0,-1]);c.setAttribute("position",new Rt(h,3)),c.computeVertexNormals();const d=new Pe({color:35071,side:Qt}),u=new Y(c,d);u.position.set(.5,0,0),this.mesh.add(u);const f=new Y(c,d);f.position.set(-.5,0,0),f.scale.x=-1,this.mesh.add(f)}createBomberShip(){const e=new ct(1.5,1.2,5),t=new tt({color:659466,roughness:.4,metalness:.8,emissive:2245666,emissiveIntensity:.2,clearcoat:.5,sheen:1,sheenRoughness:.5}),n=new Y(e,t);n.castShadow=!0;const i=new Y(e.clone(),new Re({color:4521796,wireframe:!0,transparent:!0,opacity:.5}));n.add(i),this.mesh.add(n);const r=new Y(new ct(1.2,.5,2),new tt({color:16755200,metalness:1,roughness:.05,clearcoat:1,transmission:.2,thickness:1}));r.position.set(0,.6,-.5),this.mesh.add(r);const a=new ct(4,.2,2.5),o=new Pe({color:4478276}),l=new Y(a,o);l.position.set(0,-.2,1),this.mesh.add(l);const c=new Ct(.4,.3,1.5,8),h=new Re({color:16729088});[-1.8,-.8,.8,1.8].forEach(d=>{const u=new Y(c,h);u.rotation.x=-Math.PI/2,u.position.set(d,0,2.5),this.mesh.add(u)})}createScoutShip(){const e=new At(.6,6,4),t=new tt({color:328965,roughness:.1,metalness:1,emissive:65535,emissiveIntensity:.1,clearcoat:1,clearcoatRoughness:0}),n=new Y(e,t);n.castShadow=!0,n.rotation.x=-Math.PI/2;const i=new Y(e.clone(),new Re({color:65535,wireframe:!0,transparent:!0,opacity:.6}));n.add(i),this.mesh.add(n);const r=new yt,a=new Float32Array([0,0,0,2,0,1,0,0,2]);r.setAttribute("position",new Rt(a,3)),r.computeVertexNormals();const o=new Pe({color:3355443,side:Qt});for(let c=0;c<4;c++){const h=new Y(r,o);h.position.set(0,0,.5),h.rotation.z=Math.PI/4+c*Math.PI/2,h.scale.setScalar(.8),this.mesh.add(h)}const l=new Y(new Ct(.4,.1,1,8),new Re({color:65535}));l.rotation.x=-Math.PI/2,l.position.set(0,0,3),this.mesh.add(l)}}function Zr({src:s,alt:e="",width:t,height:n,sizes:i="100vw",lazy:r=!0,className:a=""}){const o=s.replace(/\.(png|jpg|jpeg)$/i,""),l=s.match(/\.(png|jpg|jpeg)$/i)?.[1]||"png",c=document.createElement("picture"),h=document.createElement("source");h.type="image/avif",h.srcset=`${o}.avif`,i&&(h.sizes=i),c.appendChild(h);const d=document.createElement("source");d.type="image/webp",d.srcset=`${o}.webp`,i&&(d.sizes=i),c.appendChild(d);const u=document.createElement("img");if(u.src=s,u.alt=e,t&&(u.width=t),n&&(u.height=n),r&&(u.loading="lazy"),a&&(u.className=a),t){const f=[`${s} 1x`,`${o}@2x.${l} 2x`,`${o}@3x.${l} 3x`].join(", ");u.srcset=f}return c.appendChild(u),c}async function Ly(s){const e=[{ext:"avif",type:"image/avif"},{ext:"webp",type:"image/webp"},{ext:"png",type:"image/png"}];for(const t of e){const n=`${s}.${t.ext}`;try{if((await fetch(n,{method:"HEAD"})).ok)return n}catch{continue}}return`${s}.png`}class Dy{constructor(e,t){this.scene=e,this.entities=t,this.geos={asteroidDefault:new ns(3,0),dogfighter:new At(1.2,4,4).rotateX(Math.PI/2),reptilian:new Ct(1.5,1.5,8,8).rotateX(Math.PI/2),nordic:new Ri(3,.8,8,16),tallWhite:new ct(1,10,2),mantis:new At(1,5,8),anunnaki:new At(4,6,4).rotateX(Math.PI/2).rotateY(Math.PI/4),sirian:new ns(2.5,1),venusian:new Ct(3,3,.2,16).rotateX(Math.PI/2),ufoDisc:new Ct(3.5,3.5,.5,16),ufoDome:new tn(1.5,8,8,0,Math.PI*2,0,Math.PI/2),ufoRing:new Ri(3.6,.15,6,16)},this.mats={asteroidDefault:new tt({color:16711765,emissive:5570594,roughness:.4,metalness:.7,flatShading:!0,clearcoat:.2}),dogfighter:new tt({color:16755200,emissive:16729088,emissiveIntensity:.8,roughness:.2,metalness:.9,clearcoat:1}),reptilian:new tt({color:2263074,roughness:.8,metalness:.2,sheen:1,sheenColor:4500036}),nordic:new tt({color:15658751,metalness:1,roughness:.05,clearcoat:1}),tallWhite:new tt({color:16777215,emissive:11184810,emissiveIntensity:.2,roughness:.1,metalness:.5}),mantis:new tt({color:6736964,roughness:.6,metalness:.4,clearcoat:.3}),anunnaki:new tt({color:16766720,metalness:1,roughness:.1,clearcoat:1,clearcoatRoughness:.1}),sirian:new tt({color:17663,emissive:8840,roughness:.3,metalness:.8,clearcoat:.5}),venusian:new tt({color:16777215,metalness:1,roughness:0,clearcoat:1,clearcoatRoughness:0}),ufoDisc:new tt({color:8952234,roughness:.2,metalness:1,emissive:2241348,emissiveIntensity:.2,clearcoat:1}),ufoDome:new tt({color:65280,emissive:65280,emissiveIntensity:.8,roughness:0,transparent:!0,opacity:.7,transmission:.5,thickness:2})}}spawnAsteroid(e){const t=e===2,n=t?new Ks(4,0):this.geos.asteroidDefault,i=t?new Pe({color:8943462}):this.mats.asteroidDefault,r=new Y(n,i);return r.position.set((Math.random()-.5)*80,Math.random()*40-10,-200),this.scene.add(r),{type:"asteroid",mesh:r,rotSpeed:{x:Math.random(),y:Math.random()},active:!0,health:1,hitRadius:5}}spawnGrey(e){const t=new Bt,n=new Ct(3.5,3.5,.5,16),i=new Pe({color:2576,roughness:.3,metalness:.8,emissive:2241348,emissiveIntensity:.1}),r=new Y(n,i),a=new Y(n.clone(),is(65280,{opacity:.6}));r.add(a);const o=new tn(1.5,16,16,0,Math.PI*2,0,Math.PI/2),l=new Pe({color:65280,emissive:65280,emissiveIntensity:.8,roughness:.1,transparent:!0,opacity:.9}),c=new Y(o,l);c.position.y=.25;const h=new Ri(3.6,.15,8,24),d=new Re({color:65280}),u=new Y(h,d);u.rotation.x=Math.PI/2,t.add(r),t.add(c),t.add(u);const f=(Math.random()-.5)*90,g=(Math.random()-.5)*40;return t.position.set(f,g,-250),t.rotation.x=Math.PI*.6,this.scene.add(t),{type:"grey",mesh:t,active:!0,health:12,shootTimer:.5,hoverPhase:Math.random()*100,target:e,hitRadius:4.5}}spawnDogfighter(e){const t=new Y(this.geos.dogfighter,this.mats.dogfighter);return t.add(new Y(this.geos.dogfighter.clone(),is(16755200,{opacity:.7}))),t.position.set((Math.random()-.5)*60,(Math.random()-.5)*30,-80),t.rotation.y=Math.PI,this.scene.add(t),{type:"dogfighter",mesh:t,active:!0,health:5,scoreValue:300,shootTimer:1,target:e,phaseOffset:Math.random()*10}}spawnReptilian(){const e=new Bt,t=new Ct(1.5,1.5,8,8);t.rotateX(Math.PI/2);const n=new Pe({color:334341,roughness:.9,metalness:.3}),i=new Y(t,n),r=new Y(t.clone(),new Re({color:2293538,wireframe:!0,transparent:!0,opacity:.5}));i.add(r),e.add(i);for(let c=0;c<6;c++){const h=new At(.5,2),d=new Y(h,n);d.position.set(0,0,(c-2.5)*1.5),d.rotation.z=c%2===0?Math.PI/2:-Math.PI/2;const u=new Y(h.clone(),new Re({color:2293538,wireframe:!0,transparent:!0,opacity:.4}));d.add(u),e.add(d)}const a=(Math.random()-.5)*70,o=(Math.random()-.5)*30;return e.position.set(a,o,-220),this.scene.add(e),{type:"reptilian",mesh:e,active:!0,health:4,scoreValue:150,shootTimer:Math.random()*2,velocity:new I(0,0,0)}}spawnNordic(){const e=new Ri(3,.8,16,32),t=new Pe({color:657946,metalness:.9,roughness:.1}),n=new Y(e,t),i=new Y(e.clone(),new Re({color:43775,wireframe:!0,transparent:!0,opacity:.7}));n.add(i);const r=new tn(1.5),a=new Y(r,new Re({color:43775})),o=new Y(r.clone(),new Re({color:65535,wireframe:!0,transparent:!0,opacity:1}));a.add(o),n.add(a);const l=(Math.random()-.5)*60,c=(Math.random()-.5)*20;return n.position.set(l,c,-220),this.scene.add(n),{type:"nordic",mesh:n,active:!0,health:3,scoreValue:200,shootTimer:Math.random()*1.5,velocity:new I(0,0,0)}}spawnTallWhite(){const e=new ct(1,10,2),t=new Pe({color:16777215,emissive:11184810,emissiveIntensity:.2}),n=new Y(e,t),i=new Y(e.clone(),new Re({color:16777215,wireframe:!0,transparent:!0,opacity:.6}));n.add(i);const r=(Math.random()-.5)*80,a=(Math.random()-.5)*40;return n.position.set(r,a,-220),this.scene.add(n),{type:"tallwhite",mesh:n,active:!0,health:5,scoreValue:250,shootTimer:Math.random()*2.5,velocity:new I(0,0,0)}}spawnMantis(){const e=new Bt,t=new At(1,5),n=new Y(t,new Pe({color:662021})),i=new Y(t.clone(),new Re({color:6750020,wireframe:!0,transparent:!0,opacity:.6}));n.add(i),n.rotation.x=Math.PI/2,e.add(n);const r=new ct(.2,4,.2),a=new Pe({color:662021}),o=new Re({color:6750020,wireframe:!0,transparent:!0,opacity:.5});for(let d=0;d<4;d++){const u=new Y(r,a);u.rotation.z=Math.PI/4+d*Math.PI/2;const f=new Y(r.clone(),o);u.add(f),e.add(u)}const l=(Math.random()-.5)*70,c=(Math.random()-.5)*30;return e.position.set(l,c,-220),this.scene.add(e),{type:"mantis",mesh:e,active:!0,health:2,scoreValue:120,shootTimer:Math.random(),velocity:new I(0,0,0)}}spawnAnunnaki(){const e=new At(4,6,4);e.rotateX(Math.PI/2),e.rotateY(Math.PI/4);const t=new Pe({color:16766720,metalness:1,roughness:.2}),n=new Y(e,t),i=new Y(e.clone(),new Re({color:16766720,wireframe:!0,transparent:!0,opacity:.8}));n.add(i);const r=(Math.random()-.5)*60,a=(Math.random()-.5)*20;return n.position.set(r,a,-220),this.scene.add(n),{type:"anunnaki",mesh:n,active:!0,health:8,scoreValue:400,shootTimer:2,velocity:new I(0,0,0)}}spawnSirian(){const e=new ns(2.5,1),t=new Pe({color:17663,emissive:8840,roughness:.5}),n=new Y(e,t),i=new Y(e.clone(),new Re({color:35071,wireframe:!0,transparent:!0,opacity:.7}));n.add(i);const r=(Math.random()-.5)*70,a=(Math.random()-.5)*30;return n.position.set(r,a,-220),this.scene.add(n),{type:"sirian",mesh:n,active:!0,health:3,scoreValue:180,shootTimer:1.2,velocity:new I(0,0,0)}}spawnVenusian(){const e=new Ct(3,3,.2,32);e.rotateX(Math.PI/2);const t=new Pe({color:16777215,metalness:1,roughness:0}),n=new Y(e,t),i=new Y(e.clone(),new Re({color:65535,wireframe:!0,transparent:!0,opacity:.6}));n.add(i);const r=(Math.random()-.5)*80,a=(Math.random()-.5)*30;return n.position.set(r,a,-220),this.scene.add(n),{type:"venusian",mesh:n,active:!0,health:2,scoreValue:220,shootTimer:.8,velocity:new I(0,0,0)}}spawnFighterSquad(e){const t=(Math.random()-.5)*40,n=Math.random()*20+5,i=-250;[{x:0,y:0,z:0},{x:-12,y:3,z:15},{x:12,y:3,z:15}].forEach(a=>{const o=new At(1.5,6,4);o.rotateX(Math.PI/2);const l=new Pe({color:16720384,emissive:11141120,emissiveIntensity:.5,roughness:.2,metalness:.9,flatShading:!0}),c=new Y(o,l),h=new Y(o.clone(),is(16724736,{opacity:.7}));c.add(h),c.position.set(t+a.x,n+a.y,i+a.z),c.rotation.z=Math.PI,this.scene.add(c),e.push({type:"fighter",mesh:c,active:!0,health:2,shootTimer:Math.random()*1.5+.5,velocity:new I(0,0,0)})})}spawnPredator(e){const t=new Bt,n=new At(2,6,3);n.rotateX(Math.PI/2);const i=new Pe({color:328965,roughness:.6,metalness:.8,transparent:!0,opacity:1}),r=new Y(n,i),a=new Y(n.clone(),new Re({color:16711680,wireframe:!0,transparent:!0,opacity:.8}));r.add(a),t.add(r);const o=new Ct(.3,.5,3);o.rotateX(Math.PI/2);const l=new Y(o,new Pe({color:328965})),c=new Y(o.clone(),new Re({color:16711680,wireframe:!0,transparent:!0,opacity:.8}));l.add(c),l.position.set(1.5,.5,0),t.add(l);const h=new Re({color:16711680}),d=new Re({color:16711680,wireframe:!0,transparent:!0,opacity:1}),u=new tn(.15,4,4),f=new Y(u,h);f.position.set(.2,1,2.5);const g=new Y(u,h);g.position.set(-.2,1,2.5);const _=new Y(u,h);_.position.set(0,.7,2.5),[f,g,_].forEach(S=>{S.add(new Y(u.clone(),d)),t.add(S)});const p=(Math.random()-.5)*80,m=(Math.random()-.5)*30;return t.position.set(p,m,-250),this.scene.add(t),{type:"predator",mesh:t,active:!0,health:8,scoreValue:600,shootTimer:1.5,cloakState:"visible",cloakTimer:0,target:e,velocity:new I(0,0,0)}}}class Ny{constructor(e,t){this.scene=e,this.entities=t}checkCollisions(e,t,n,i,r){const a=e.mesh.position;for(let o=this.entities.coins.length-1;o>=0;o--){const l=this.entities.coins[o];if(l.mesh.position.distanceToSquared(a)<16){let c=1;l.value===5&&(c=1.2),l.value===10&&(c=1.5),l.value===50&&(c=2),wn("powerup",.4,c),r(l.value),this.scene.remove(l.mesh),this.entities.coins.splice(o,1)}}for(let o=this.entities.powerups.length-1;o>=0;o--){const l=this.entities.powerups[o];l.mesh.position.distanceToSquared(a)<16&&(wn("powerup",.6),i(l.type),this.scene.remove(l.mesh),this.entities.powerups.splice(o,1),this.entities.createExplosion(l.mesh.position))}for(let o=this.entities.bullets.length-1;o>=0;o--){const l=this.entities.bullets[o];let c=!1;for(let h=this.entities.coins.length-1;h>=0;h--){const d=this.entities.coins[h];if(l.mesh.position.distanceToSquared(d.mesh.position)<9){this.entities.createExplosion(d.mesh.position),this.scene.remove(d.mesh),this.entities.coins.splice(h,1),c=!0;break}}if(c){this.scene.remove(l.mesh),this.entities.bullets.splice(o,1);continue}for(let h=this.entities.enemies.length-1;h>=0;h--){const d=this.entities.enemies[h];if(!d.active)continue;const u=d.hitRadius||(d.type==="fighter"?2.5:4);if(l.mesh.position.distanceToSquared(d.mesh.position)<u*u){const g=l.damage||1;d.health-=g,c=!0,l.isMissile&&this.entities.createExplosion(l.mesh.position,.5),d.health<=0?(this.entities.createExplosion(d.mesh.position,1.5),d.active=!1,t(d.scoreValue||100)):wn("laser",.1,2);break}}c&&(this.scene.remove(l.mesh),this.entities.bullets.splice(o,1))}for(let o=this.entities.enemies.length-1;o>=0;o--){const l=this.entities.enemies[o];if(!l.active)continue;const c=a.distanceToSquared(l.mesh.position),h=l.hitRadius||(l.type==="fighter"?3:5);c<h*h&&(this.entities.createExplosion(a.clone().add(l.mesh.position).multiplyScalar(.5)),l.active=!1,n(30))}for(let o=this.entities.enemyBullets.length-1;o>=0;o--){const l=this.entities.enemyBullets[o];if(l.mesh.position.distanceToSquared(a)<6.25){const c=e.loadoutBonuses?.evadeChance||0;Math.random()<c?wn("laser",.05,3):n(10),this.scene.remove(l.mesh),this.entities.enemyBullets.splice(o,1)}}}}class Uy{constructor(e,t){this.entities=e,this.player=t}updateEnemy(e,t,n,i,r){const a=-r*30*t,o=e.mesh;if(e.type==="asteroid"?(o.position.z+=(n+20)*t,o.rotation.x+=e.rotSpeed.x*t,o.rotation.y+=e.rotSpeed.y*t):e.type==="fighter"?this.updateFighter(e,t,n):e.type==="reptilian"?this.updateReptilian(e,t,n,i):e.type==="nordic"?this.updateNordic(e,t,n,i):e.type==="tallwhite"?this.updateTallWhite(e,t,n):e.type==="mantis"?this.updateMantis(e,t,n):e.type==="anunnaki"?this.updateAnunnaki(e,t,n):e.type==="sirian"?this.updateSirian(e,t,n):e.type==="venusian"?this.updateVenusian(e,t,n):e.type==="grey"?this.updateGrey(e,t,n):e.type==="dogfighter"?this.updateDogfighter(e,t,n,i):e.type==="predator"&&this.updatePredator(e,t,n),o.position.x+=a,e.type!=="dogfighter"&&o.position.z>20||!e.active){this.entities.scene.remove(o);const l=this.entities.enemies.indexOf(e);l!==-1&&this.entities.enemies.splice(l,1)}}updateFighter(e,t,n){const i=e.mesh;i.position.z+=(n+50)*t;const r=Math.sin(Date.now()*.003+i.position.z*.05);i.position.x+=r*10*t,i.rotation.z=r*.5+Math.PI,e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-30&&i.position.z>-200&&(this.entities.spawnEnemyBullet(i.position),e.shootTimer=1.2,wn("laser",.2,.6))}updateReptilian(e,t,n,i){const r=e.mesh;r.position.z+=(n+30)*t;const a=Date.now()*.002;r.position.x+=Math.sin(a)*15*t,r.position.z>-100&&r.position.z<-50&&(r.position.z+=100*t),e.shootTimer-=t,e.shootTimer<=0&&r.position.z<-20&&(this.entities.spawnEnemyBullet(r.position,null,2263074),e.shootTimer=.8)}updateNordic(e,t,n,i){const r=e.mesh;r.position.z+=(n+40)*t;const a=Date.now()*.001;if(r.position.x+=Math.cos(a)*40*t,r.position.y+=Math.sin(a)*20*t,e.shootTimer-=t,e.shootTimer<=0&&r.position.z<-20){const o=i.clone().sub(r.position).normalize();this.entities.spawnEnemyBullet(r.position,o,43775),e.shootTimer=2}}updateTallWhite(e,t,n){const i=e.mesh;e.moveState||(e.moveState="move"),e.moveTimer||(e.moveTimer=0),e.moveTimer-=t,e.moveTimer<=0&&(e.moveState=e.moveState==="move"?"stop":"move",e.moveTimer=e.moveState==="move"?1.5:1),e.moveState==="move"?i.position.z+=(n+80)*t:(i.position.z+=n*t,i.position.y+=Math.sin(Date.now()*.01)*20*t),e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20&&(this.entities.spawnEnemyBullet(i.position,null,16777215),e.shootTimer=1.5)}updateMantis(e,t,n){const i=e.mesh;i.position.z+=(n+50)*t;const r=Date.now()*.008;Math.sin(r)>.8?i.position.x+=100*t:Math.sin(r)<-.8&&(i.position.x-=100*t),e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20&&(this.entities.spawnEnemyBullet(i.position,null,6736964),e.shootTimer=.5)}updateAnunnaki(e,t,n){const i=e.mesh;if(i.position.z+=(n+10)*t,i.rotation.y+=t,e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20){const r=new I(0,0,1);this.entities.spawnEnemyBullet(i.position,r,16766720),e.shootTimer=2.5}}updateSirian(e,t,n){const i=e.mesh;i.position.z+=(n+35)*t;const r=Date.now()*.003;i.position.y+=Math.cos(r)*30*t,i.position.z+=Math.sin(r)*20*t,e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20&&(this.entities.spawnEnemyBullet(i.position,new I(-.2,0,1),17663),this.entities.spawnEnemyBullet(i.position,new I(.2,0,1),17663),e.shootTimer=1.8)}updateVenusian(e,t,n){const i=e.mesh;i.position.z+=(n+90)*t;const r=Date.now()*.004;i.position.x=Math.sin(r)*30,e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20&&(this.entities.spawnEnemyBullet(i.position,null,16764108),e.shootTimer=.4)}updateGrey(e,t,n){const i=e.mesh;i.position.z+=(n+40)*t;const r=Date.now()*.002+e.hoverPhase;if(i.position.x+=Math.sin(r*2)*25*t,i.position.y+=Math.cos(r*1.5)*15*t,i.rotation.z+=3*t,e.shootTimer-=t,e.shootTimer<=0&&i.position.z>-180&&i.position.z<-20){let a=new I(0,0,1);if(e.target&&(a=new I().subVectors(e.target.position,i.position).normalize()),this.entities.spawnEnemyBullet(i.position,a,65280),e.health<6){const o=a.clone().applyAxisAngle(new I(0,1,0),.2),l=a.clone().applyAxisAngle(new I(0,1,0),-.2);this.entities.spawnEnemyBullet(i.position,o,65280),this.entities.spawnEnemyBullet(i.position,l,65280)}e.shootTimer=1+Math.random(),wn("laser",.2,1.8)}}updateDogfighter(e,t,n,i){const r=e.mesh,a=Date.now()*.001+e.phaseOffset,o=e.target?e.target.position.x:0,l=e.target?e.target.position.y:0,c=Math.sin(a*1.5)*20,h=Math.cos(a*1.2)*10,d=-40+Math.sin(a*.5)*10,u=o+c,f=l+h;if(r.position.x+=(u-r.position.x)*2*t,r.position.y+=(f-r.position.y)*2*t,r.position.z+=(d-r.position.z)*2*t,r.lookAt(o,l,0),e.shootTimer-=t,e.shootTimer<=0){const g=new I(o-r.position.x,l-r.position.y,0-r.position.z).normalize();this.entities.spawnEnemyBullet(r.position,g),e.shootTimer=1.5}}updatePredator(e,t,n){const i=e.mesh;if(i.position.z+=(n+35)*t,e.target){const a=e.target.position.x,o=e.target.position.y;i.position.x+=(a-i.position.x)*1.5*t,i.position.y+=(o-i.position.y)*1.5*t}e.cloakTimer||(e.cloakTimer=3),e.cloakTimer-=t;const r=i.children[0];if(r&&r.material&&(e.cloakTimer<1?r.material.opacity+=(1-r.material.opacity)*5*t:e.cloakTimer<4&&(r.material.opacity+=(.1-r.material.opacity)*2*t)),e.cloakTimer<=0&&e.target){const a=new I().subVectors(e.target.position,i.position).normalize();this.entities.spawnEnemyBullet(i.position,a.multiplyScalar(1.5),16711680),wn("laser",.3,.5),e.cloakTimer=4+Math.random()}}}class Fy{constructor(e){this.scene=e,this.currentLevel=1,this.bullets=[],this.enemyBullets=[],this.enemies=[],this.particles=[],this.powerups=[],this.coins=[],this.bulletPool=[],this.enemyBulletPool=[],this.particlePool=[],this.bulletSpeed=200,this._scratchVec=new I,this._scratchLateral=new I,this.playerBulletGeo=new bl(.5,4,4,4),this.enemyBulletGeo=new tn(.8,4,4),this.bulletMaterials={default:new Re({color:65535}),plasma:new Re({color:65280}),ion:new Re({color:35071}),vortex:new Re({color:17663}),enemy:new Re({color:16724787})};const t=new Js;Ly("assets/images/particle").then(n=>{this.particleTexture=t.load(n)}).catch(()=>{this.particleTexture=t.load("assets/images/particle.png")}),this.enemyFactory=new Dy(e,this),this.collisionSystem=new Ny(e,this),this.enemyBehaviorSystem=new Uy(this,null)}spawnEnemyBullet(e,t=null,n=16724787){let i;if(this.enemyBulletPool.length>0)i=this.enemyBulletPool.pop(),i.mesh.visible=!0;else{const r=new Y(this.enemyBulletGeo,this.bulletMaterials.enemy.clone());this.scene.add(r),i={mesh:r,velocity:new I}}i.mesh.position.copy(e),n!==16724787&&i.mesh.material.color.set(n),t?i.velocity.copy(t).multiplyScalar(120):i.velocity.set(0,0,120),this.enemyBullets.push(i)}spawnBullet(e,t=0,n="default"){let i;const r=n==="plasma"?1.25:n==="ion"?.8:n==="vortex"?1.5:1,a=this.bulletMaterials[n]||this.bulletMaterials.default;if(this.bulletPool.length>0)i=this.bulletPool.pop(),i.mesh.material=a,i.mesh.visible=!0;else{const o=new Y(this.playerBulletGeo,a);this.scene.add(o),i={mesh:o,velocity:new I}}i.mesh.position.copy(e),i.mesh.rotation.set(Math.PI/2,0,t),i.velocity.set(Math.sin(t)*this.bulletSpeed,0,-Math.cos(t)*this.bulletSpeed),i.life=2,i.damage=r,i.ammoType=n,i.isMissile=!1,this.bullets.push(i),wn("laser",.15,1+Math.random()*.2)}spawnMissile(e){const t=new At(.8,3,8);t.rotateX(-Math.PI/2);const n=new Pe({color:16755200,emissive:16729088,emissiveIntensity:.5}),i=new Y(t,n);i.position.copy(e),this.scene.add(i);const r=new I(0,0,-150);this.bullets.push({mesh:i,velocity:r,life:3,damage:5,isMissile:!0}),wn("explosion",.3,2)}spawnCoin(){const e=Math.random();let t=1,n=13467442,i,r=1;e<.6?(t=1,n=13467442,i=new Ct(1,1,.2,16),i.rotateX(Math.PI/2)):e<.85?(t=5,n=12632256,i=new ct(1.5,1.5,1.5),r=1.1):e<.95?(t=10,n=16766720,i=new Ni(1.2),r=1.2):(t=50,n=10040012,i=new ns(1.5),r=1.3);const a=new Pe({color:n,emissive:n,emissiveIntensity:.6,roughness:.3,metalness:.9}),o=new Y(i,a);o.scale.setScalar(r);const l=i.clone(),c=new Re({color:n,wireframe:!0,transparent:!0,opacity:.8,blending:Yt}),h=new Y(l,c);o.add(h);const d=(Math.random()-.5)*60,u=(Math.random()-.5)*20;o.position.set(d,u,-200),this.scene.add(o),this.coins.push({value:t,mesh:o,rotationSpeed:Math.random()+1})}spawnPowerup(e=null,t=null){const n=Math.random();let i=t;i||(n<.4?i="health":n<.7?i="rapid":i="spread");let r=65280,a;i==="health"?(i="health",r=65280,a=new ct(2,2,2)):n<.7?(i="rapid",r=16776960,a=new Ni(1.5)):(i="spread",r=65535,a=new na(1.5));const o=new Pe({color:r,emissive:r,emissiveIntensity:.8,roughness:.2,metalness:.8}),l=new Y(a,o),c=a.clone(),h=new Re({color:r,wireframe:!0,transparent:!0,opacity:.9,blending:Yt}),d=new Y(c,h);l.add(d);const u=(Math.random()-.5)*60,f=(Math.random()-.5)*20,g=-200;e?e.x!==void 0&&e.y!==void 0&&e.z!==void 0?l.position.set(e.x,e.y,e.z):typeof e.copy=="function"?l.position.copy(e):l.position.set(u,f,g):l.position.set(u,f,g),this.scene.add(l),this.powerups.push({type:i,mesh:l,isFixed:!!e})}setLevel(e){this.currentLevel=e}spawnAsteroid(){const e=this.enemyFactory.spawnAsteroid(this.currentLevel);this.enemies.push(e)}spawnGrey(e){const t=this.enemyFactory.spawnGrey(e);this.enemies.push(t)}spawnDogfighter(e){const t=this.enemyFactory.spawnDogfighter(e);this.enemies.push(t)}spawnFighterSquad(){this.enemyFactory.spawnFighterSquad(this.enemies)}spawnPredator(e){const t=this.enemyFactory.spawnPredator(e);this.enemies.push(t)}createExplosion(e,t=1){wn("explosion",.5*t);const n=Math.floor(12*t);for(let i=0;i<n;i++){let r;if(this.particlePool.length>0)r=this.particlePool.pop(),r.mesh.visible=!0,r.mesh.material.opacity=1;else{const a=new Ui(2,2),o=new Re({map:this.particleTexture,color:457209,transparent:!0,opacity:.8,depthWrite:!1,blending:Ii}),l=new Y(a,o);this.scene.add(l),r={mesh:l,velocity:new I}}r.mesh.position.copy(e),r.mesh.scale.setScalar(t*.5),r.velocity.set((Math.random()-.5)*25*t,(Math.random()-.5)*25*t,(Math.random()-.5)*25*t),r.life=1,this.particles.push(r)}}update(e,t,n,i=0){const r=-i*30*e;this.enemyBehaviorSystem&&(this.enemyBehaviorSystem.player={position:n});for(let a=this.coins.length-1;a>=0;a--){const o=this.coins[a];o.mesh.position.z+=t*e,o.mesh.position.x+=r,o.mesh.rotation.z+=o.rotationSpeed*e,o.mesh.rotation.y+=o.rotationSpeed*.5*e,o.mesh.position.z>20&&(this.scene.remove(o.mesh),this.coins.splice(a,1))}for(let a=this.bullets.length-1;a>=0;a--){const o=this.bullets[a];o.mesh.position.addScaledVector(o.velocity,e),o.mesh.position.x+=r,o.life-=e,o.life<=0&&(o.mesh.visible=!1,this.bulletPool.push(this.bullets.splice(a,1)[0]))}for(let a=this.powerups.length-1;a>=0;a--){const o=this.powerups[a],l=o.isFixed?1.5:1;o.mesh.position.z+=t*e*l,o.mesh.position.x+=r,o.mesh.rotation.y+=e*2,o.mesh.rotation.x+=e,o.mesh.position.z>20&&(this.scene.remove(o.mesh),this.powerups.splice(a,1))}for(let a=this.enemyBullets.length-1;a>=0;a--){const o=this.enemyBullets[a];o.mesh.position.addScaledVector(o.velocity,e),o.mesh.position.x+=r,o.mesh.position.z>20&&(o.mesh.visible=!1,this.enemyBulletPool.push(this.enemyBullets.splice(a,1)[0]))}for(let a=this.enemies.length-1;a>=0;a--){const o=this.enemies[a];this.enemyBehaviorSystem.updateEnemy(o,e,t,n,i)}for(let a=this.particles.length-1;a>=0;a--){const o=this.particles[a];o.mesh.position.addScaledVector(o.velocity,e),o.mesh.position.x+=r,o.life-=e,o.mesh.material.opacity=o.life,o.mesh.rotation.z+=e*2,o.life<=0&&(o.mesh.visible=!1,this.particlePool.push(this.particles.splice(a,1)[0]))}}checkCollisions(e,t,n,i,r){this.collisionSystem.checkCollisions(e,t,n,i,r)}reset(){this.bullets.forEach(e=>this.scene.remove(e.mesh)),this.bullets=[],this.enemyBullets.forEach(e=>this.scene.remove(e.mesh)),this.enemyBullets=[],this.enemies.forEach(e=>this.scene.remove(e.mesh)),this.enemies=[],this.particles.forEach(e=>this.scene.remove(e.mesh)),this.particles=[],this.powerups.forEach(e=>this.scene.remove(e.mesh)),this.powerups=[],this.coins.forEach(e=>this.scene.remove(e.mesh)),this.coins=[]}}const gd=(s,e)=>{let t=e;const n=new Set;return{getState:()=>t,dispatch:i=>{t=s(t,i),n.forEach(r=>r(t))},subscribe:i=>(n.add(i),()=>n.delete(i))}},zr={score:0,health:100,status:"playing",metrics:{startTime:Date.now(),endTime:null,shotsFired:0,enemiesDestroyed:0,powerupsCollected:0,damageTaken:0},credits:0,inventory:[],equipped:{hull:null,core:null,ammo:null,engine:null,shields:null,tactical:null,cockpit:null,sub1:null,sub2:null},selectedLevel:1,gameMode:"missions",subFaction:null,gyroAvailable:!1,gyroEnabled:!1,touchControls:!1,mouseControls:!1},Ce={START_GAME:"START_GAME",ADD_SCORE:"ADD_SCORE",TAKE_DAMAGE:"TAKE_DAMAGE",HEAL:"HEAL",GAME_OVER:"GAME_OVER",RESET_GAME:"RESET_GAME",RECORD_METRIC:"RECORD_METRIC",SET_GYRO_AVAILABLE:"SET_GYRO_AVAILABLE",TOGGLE_GYRO:"TOGGLE_GYRO",TOGGLE_TOUCH:"TOGGLE_TOUCH",TOGGLE_MOUSE:"TOGGLE_MOUSE",SET_TOUCH:"SET_TOUCH",SET_STATUS:"SET_STATUS",ADD_CREDITS:"ADD_CREDITS",SET_CREDITS:"SET_CREDITS",SET_INVENTORY:"SET_INVENTORY",SET_EQUIPPED:"SET_EQUIPPED",SET_SUBFACTION:"SET_SUBFACTION"},_d=(s=zr,e)=>{switch(e.type){case Ce.SET_CREDITS:return{...s,credits:e.payload};case Ce.ADD_CREDITS:return{...s,credits:s.credits+e.payload};case Ce.SET_INVENTORY:return{...s,inventory:e.payload};case Ce.SET_EQUIPPED:return{...s,equipped:{...s.equipped,...e.payload}};case Ce.SET_SUBFACTION:return{...s,subFaction:e.payload};case Ce.SET_STATUS:return{...s,status:e.payload};case Ce.START_GAME:const t=e.payload?.maxHealth||100,n=e.payload?.mode||s.gameMode||"missions";return{...s,score:0,health:t,maxHealth:t,status:"playing",gameMode:n,metrics:{...zr.metrics,startTime:Date.now()}};case Ce.ADD_SCORE:return{...s,score:s.score+e.payload};case Ce.TAKE_DAMAGE:const i=Math.max(0,s.health-e.payload),r=i<=0;return{...s,health:i,status:r?"gameover":s.status,metrics:{...s.metrics,damageTaken:s.metrics.damageTaken+e.payload,endTime:r?Date.now():s.metrics.endTime}};case Ce.HEAL:{const c=s.maxHealth||100;return{...s,health:Math.min(c,s.health+e.payload)}}case Ce.GAME_OVER:return{...s,status:"gameover",metrics:{...s.metrics,endTime:Date.now()}};case Ce.RECORD_METRIC:const{type:a,count:o=1}=e.payload,l={};return a==="shot"&&(l.shotsFired=s.metrics.shotsFired+o),a==="kill"&&(l.enemiesDestroyed=s.metrics.enemiesDestroyed+o),a==="powerup"&&(l.powerupsCollected=s.metrics.powerupsCollected+o),{...s,metrics:{...s.metrics,...l}};case Ce.RESET_GAME:return{...s,score:0,health:100,status:"playing",metrics:{...zr.metrics,startTime:Date.now()}};case Ce.SET_GYRO_AVAILABLE:return{...s,gyroAvailable:e.payload};case Ce.TOGGLE_GYRO:return{...s,gyroEnabled:!s.gyroEnabled};case Ce.TOGGLE_TOUCH:return{...s,touchControls:!s.touchControls};case Ce.TOGGLE_MOUSE:return{...s,mouseControls:!s.mouseControls,gyroEnabled:!1};case Ce.SET_TOUCH:return{...s,touchControls:e.payload};default:return s}},ge=gd(_d,zr),Za=Object.freeze(Object.defineProperty({__proto__:null,actions:Ce,createStore:gd,gameReducer:_d,store:ge},Symbol.toStringTag,{value:"Module"})),dh=["abuse","scam","crypto","nft","hack","cheat","insult","toxic","profanity","threat","violence","harass","spam","ad","buy","sell","offensive_term_placeholder","badword1","badword2"];class Oy{static filter(e){if(!e)return"";let t=e;return dh.forEach(n=>{const i=new RegExp(`\\b${n}\\b`,"gi");t=t.replace(i,"***")}),t=t.replace(/(.)\1{10,}/g,"$1$1$1"),t}static isSafe(e){const t=e.toLowerCase();return!dh.some(n=>t.includes(n))}}function Al(s,e="active",t,n){const i=document.querySelectorAll(`.${s}`);if(i.length===0)return;let r=null,a={autoHide:!1,contentSelector:null,dataAttr:["data-tab","data-filter","data-sector","data-mode"],onError:null};typeof t=="function"?r=t:typeof t=="object"&&Object.assign(a,t),typeof n=="object"&&Object.assign(a,n),i.forEach(l=>{l.addEventListener("click",c=>{try{const h=c.currentTarget;i.forEach(u=>u.classList.remove(e)),h.classList.add(e);let d=null;for(const u of a.dataAttr)if(d=h.getAttribute(u),d)break;a.autoHide&&a.contentSelector&&d&&document.querySelectorAll(`${a.contentSelector}`).forEach(f=>{f.style.display=f.id===`${a.contentSelector.replace(/^\./,"")}${d}`||f.getAttribute("data-content")===d?"block":"none"}),r&&d&&r(d)}catch(h){console.error("setupTabs error:",h),a.onError&&a.onError(h)}})}),!document.querySelector(`.${s}.${e}`)&&i.length>0&&i[0].classList.add(e)}function fi(s,e){const t=document.getElementById(s);t&&(e?(t.style.display=s.includes("modal")||s.includes("screen")?"flex":"block",t.offsetWidth,t.classList.add("open")):(t.classList.remove("open"),t.style.display="none"))}function Qo(s,{size:e=22,nameFallback:t="pilot"}={}){const n=document.createElement("div");n.style.cssText="display:flex; align-items:center; gap:8px; color:#fff; font-size:11px;";const i=s?.avatarUrl||`https://images.websim.com/avatar/${s?.username||t}`,r=document.createElement("div");r.style.cssText=`width:${e}px;height:${e}px;border-radius:4px;background-image:url('${i}'); background-size:cover; background-position:center; border:1px solid rgba(255,255,255,0.06);`;const a=document.createElement("div");return a.style.cssText="min-width:80px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;",a.innerText=s?.username||s?.id||(s?.clientId?s.clientId.substring(0,6):t),n.appendChild(r),n.appendChild(a),n}function Li(s,{price:e=null,actionText:t="VIEW",actionClass:n="purchase-btn",onAction:i=null,classification:r=null,imageUtil:a=null}={}){const o=document.createElement("div");o.className="flip-card";const l=document.createElement("div");l.className="flip-card-inner";const c=r||s.classification||"UNCLASSIFIED",h=c==="TOP SECRET"?"#ff0055":c==="SECRET"?"#ff5500":"#06f9f9",d=document.createElement("div");d.className="flip-card-front";const u=s.imagePath||"assets/images/aliens/asset_alien_vanguard.png";d.innerHTML=`
        <div class="card-image" style="background-image: url('${u}')">
            <div class="classification-tag" style="background: ${h}">${c}</div>
            <div style="position:absolute; bottom:8px; right:8px; font-size:8px; color:rgba(255,255,255,0.3); font-family:monospace;">${s.code||"SYS-X"}</div>
        </div>
        <div class="card-title-area">
            <div style="font-size:20px; margin-bottom:2px;">${s.icon||"📦"}</div>
            <div style="color:#fff; font-size:13px; font-weight:bold; text-transform:uppercase; letter-spacing:1px; text-align:center;">${s.name}</div>
            <div style="color:${h}; font-size:8px; opacity:0.8; margin-top:2px; font-family:'Orbitron'; tracking-widest">${s.category||"COMPONENT"}</div>
            ${e?`<div style="color:#f59e0b; font-size:14px; font-weight:bold; margin-top:6px; font-family:monospace;">${e} UNI</div>`:""}
        </div>
    `;const f=document.createElement("div");f.className="flip-card-back",f.style.borderColor=h;const g=s.specs||{},_=Object.entries(g).slice(0,3).map(([p,m])=>`
        <div class="card-stat-row">
            <span class="card-stat-label">${p}</span>
            <span class="card-stat-val">${m}</span>
        </div>
    `).join("");return f.innerHTML=`
        <h3 style="color:${h}; font-size:12px; font-weight:bold; border-bottom:1px solid ${h}44; padding-bottom:6px; margin-bottom:12px; font-family:'Orbitron'; text-transform:uppercase;">Technical Profile</h3>
        <div style="flex:1; overflow-y:auto; padding-right:4px;" class="scrollbar-hide">
            <div style="font-size:10px; color:#fff; font-weight:bold; margin-bottom:4px; text-transform:uppercase; color:${h}">System Effect:</div>
            <div style="font-size:11px; color:#ccc; line-height:1.4; margin-bottom:15px; font-family:'Noto Sans';">${s.effect||"No specific metadata available."}</div>
            
            <div style="border-top:1px solid rgba(255,255,255,0.05); padding-top:10px;">
                ${_}
            </div>
        </div>
        <button class="${n}" style="width:100%; background:${h}; color:#000; border:none; padding:10px; font-weight:bold; font-family:'Orbitron'; cursor:pointer; margin-top:12px; border-radius:2px; font-size:10px; transition:all 0.2s; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">${t}</button>
    `,l.appendChild(d),l.appendChild(f),o.appendChild(l),o.addEventListener("click",p=>{if(p.target.classList.contains(n)||p.target.closest(`.${n}`)){p.stopPropagation(),i&&i(s);return}o.classList.toggle("flipped")}),o}typeof window<"u"&&(window.toggleModal=fi,window.setupTabs=Al,window.createFlipCard=Li,window.renderPresenceEntry=Qo);class By{constructor(){this.room=new WebsimSocket,this.records=[],this.messages=[],this.currentUser=null,this.aiBusy=!1,this.scene=null,this.remoteShips={}}setScene(e){this.scene=e}async init(){await this.room.initialize(),this.currentUser=await window.websim.getCurrentUser();try{this.room.onmessage=e=>{const t=e.data||{};t.type==="mission:join"&&this.room.collection("chat").create({content:`[SYSTEM] ${t.username} joined mission ${t.levelId}`,type:"system"}).catch(()=>{})}}catch(e){console.warn("Failed to attach room onmessage handler",e)}this.room.collection("scores").subscribe(e=>{this.records=e.sort((t,n)=>n.score-t.score).slice(0,10),this.updateLeaderboardUI()}),this.room.collection("chat").subscribe(e=>{this.messages=e.sort((t,n)=>new Date(t.created_at)-new Date(n.created_at)),this.messages.length>50&&(this.messages=this.messages.slice(-50)),this.updateChatUI()}),this.room.subscribePresence(e=>{this.syncRemotePilots(e)}),this.room.subscribePresenceUpdateRequests((e,t)=>{e.type==="damage"&&(ge.dispatch({type:Ce.TAKE_DAMAGE,payload:e.amount}),console.log(`Hit by ${t}`))}),this.initChatInput()}inflictDamage(e,t){this.room&&this.room.requestPresenceUpdate(e,{type:"damage",amount:t,attackerId:this.room.clientId})}updatePlayerPresence(e,t=!0){if(!this.room)return;const i=ge.getState().status;this.room.updatePresence({x:e.x,y:e.y,alive:t,status:i,levelId:window.game?.world?.levelId||1})}syncRemotePilots(e){if(!this.scene)return;const t=this.room.clientId,n=window.game?.world?.levelId||1,i=new Set;Object.entries(e).forEach(([r,a])=>{if(r===t||a.levelId!==n)return;if(i.add(r),!this.remoteShips[r]){const d=this.createRemoteShipMesh(16746496);this.scene.add(d),this.remoteShips[r]=d}const o=this.remoteShips[r];if(!o)return;const l=typeof a.x=="number"?a.x:0,c=typeof a.y=="number"?a.y:0;o.position.set(l,c,0),o.visible=a.status==="playing"||a.status==="menu"}),Object.keys(this.remoteShips).forEach(r=>{if(!i.has(r)){const a=this.remoteShips[r];a&&this.scene&&this.scene.remove(a),delete this.remoteShips[r]}}),this.updatePresenceUI()}updatePresenceUI(){try{const e=document.getElementById("player-presence");if(!e||!this.room)return;e.innerHTML="";const t=this.room.peers||{},n=Object.entries(t);if(n.length===0){Object.keys(this.room.presence||{}).filter(r=>r!==this.room.clientId).forEach(r=>{const o=Qo({id:r},{size:22,nameFallback:r.substring(0,6)});e.appendChild(o)});return}n.forEach(([i,r])=>{if(i===this.room.clientId)return;const a=Qo({...r,id:i},{size:22,nameFallback:i.substring(0,6)});e.appendChild(a)})}catch(e){console.warn("Presence UI update failed",e)}}createRemoteShipMesh(e){const t=new Bt,n=new At(.9,3.5,8),i=new Pe({color:e,roughness:.4,metalness:.7,emissive:e,emissiveIntensity:.3}),r=new Y(n,i);r.rotation.x=-Math.PI/2;const a=new Y(n.clone(),new Re({color:e,wireframe:!0,transparent:!0,opacity:.6}));r.add(a),t.add(r);const o=new ct(2.2,.1,.6),l=new Pe({color:16759671,metalness:.6,roughness:.4}),c=new Y(o,l);c.position.set(0,0,.5),t.add(c);const h=new Ct(.25,.1,.8,6),d=new Re({color:16733440}),u=new Y(h,d);return u.rotation.x=-Math.PI/2,u.position.set(0,0,1.4),t.add(u),t.position.set(0,0,0),t}async submitScore(e){if(this.currentUser)try{await this.room.collection("scores").create({score:Math.floor(e)})}catch(t){console.error("Score submit failed",t)}}updateLeaderboardUI(){const e=document.getElementById("lb-list");if(!e)return;e.innerHTML="",this.records.forEach(n=>{const i=document.createElement("div");i.className="lb-entry",this.currentUser&&n.username===this.currentUser.username&&i.classList.add("me"),i.innerHTML=`<span>${n.username}</span><span>${n.score}</span>`,e.appendChild(i)});const t=document.getElementById("leaderboard");if(t){const n=t.dataset.open==="true";t.style.display=n?"block":"none"}}updateChatUI(){const e=document.getElementById("chat-messages");e&&(e.innerHTML="",this.messages.forEach(t=>{this.appendMessageElement(e,t.username,t.content,t.type)}),e.scrollTop=e.scrollHeight)}appendMessageElement(e,t,n,i){const r=document.createElement("div");r.className=`chat-msg ${i||""}`;const a=document.createElement("span");a.className="chat-name",a.innerText=t+":";const o=document.createElement("span");o.className="chat-text",o.innerText=n,r.appendChild(a),r.appendChild(o),e.appendChild(r)}initChatInput(){const e=document.getElementById("chat-input");e&&(e.addEventListener("keydown",t=>t.stopPropagation()),e.addEventListener("keyup",t=>{t.stopPropagation(),t.key==="Enter"&&e.value.trim()!==""&&(this.handleUserMessage(e.value.trim()),e.value="")}))}filterText(e){return Oy.filter(e)}async handleUserMessage(e){const t=this.filterText(e);await this.room.collection("chat").create({content:t,type:"user"}),(e.toLowerCase().startsWith("/ai")||e.toLowerCase().includes("@helper"))&&this.triggerAIResponse(e)}async triggerAIResponse(e){if(this.aiBusy)return;this.aiBusy=!0;const t=document.getElementById("chat-messages"),n=document.createElement("div");n.className="chat-msg system",n.innerHTML='<span class="chat-text">Analying...</span>',t.appendChild(n),t.scrollTop=t.scrollHeight;try{const i=this.messages.slice(-5).map(l=>({role:l.username==="AI_Helper"?"assistant":"user",content:`${l.username}: ${l.content}`})),r=`You are a tactical flight computer for the Poly Infinite Shooter game. 
            The player is asking for help or chatting. Be brief, sci-fi, and helpful. 
            Current Score: ${document.getElementById("score").innerText}.
            If they ask about game features: You can tilt your device, use touch joysticks, or WASD/Arrows.`,o=(await window.websim.chat.completions.create({messages:[{role:"system",content:r},...i,{role:"user",content:e}]})).content;t.removeChild(n),await this.room.collection("chat").create({content:`[AI] ${o}`,type:"system"})}catch(i){console.error("AI Error",i),n.parentNode&&t.removeChild(n)}finally{this.aiBusy=!1}}}class ky{constructor(){this.socket=new WebsimSocket,this.initialized=!1}async init(){this.initialized||(await this.socket.initialize(),this.initialized=!0)}async saveSession(e){this.initialized||await this.init();try{const t=await this.socket.collection("game_sessions").create({...e,client_version:"1.0.0",platform:navigator.platform});return console.log("Session saved to DB:",t.id),t}catch(t){throw console.error("Database Write Error:",t),t}}async getUserStats(){this.initialized||await this.init();const e=await this.socket.collection("game_sessions").getList(),t=await window.websim.getCurrentUser(),n=e.filter(r=>r.username===t.username),i={totalGames:n.length,totalScore:0,highScore:0,totalKills:0};return n.forEach(r=>{i.totalScore+=r.score||0,i.highScore=Math.max(i.highScore,r.score||0),i.totalKills+=r.enemiesDestroyed||0}),i}async getAllScores(){this.initialized||await this.init();try{const e=await this.socket.collection("game_sessions").getList();if(!e||!e.length)return[];const t=new Map;return e.forEach(n=>{if(typeof n.score!="number")return;const i=t.get(n.username);(!i||n.score>i.score)&&t.set(n.username,{username:n.username,score:n.score})}),Array.from(t.values()).sort((n,i)=>i.score-n.score)}catch(e){return console.error("Failed to load scores:",e),[]}}async getAccount(){this.initialized||await this.init();const e=await window.websim.getCurrentUser(),t=await this.socket.collection("accounts").filter({username:e.username}).getList();return t.length>0?t[0]:await this.socket.collection("accounts").create({username:e.username,balance:100})}async addTransaction(e,t,n){this.initialized||await this.init();const i=await this.getAccount(),r=Math.max(0,i.balance+t);return await this.socket.collection("accounts").update(i.id,{balance:r}),await this.socket.collection("transactions").create({account_id:i.id,username:i.username,type:e,amount:t,description:n,timestamp:Date.now()}),r}async getTransactions(){this.initialized||await this.init();const e=await this.getAccount();return(await this.socket.collection("transactions").filter({account_id:e.id}).getList()).sort((n,i)=>i.timestamp-n.timestamp)}async getInventory(){this.initialized||await this.init();const e=await window.websim.getCurrentUser();return await this.socket.collection("inventory").filter({username:e.username}).getList()}async getMarketListings(){this.initialized||await this.init();try{const e=await this.socket.collection("market_listings_v2").filter({active:!0}).getList();if(!e||e.length===0)return[];const t=e.map(n=>({id:n.id,seller:n.seller,seller_id:n.seller_id,item_data:n.item_data,price:n.price,active:!!n.active,listed_at:n.listed_at||0,original_item_id:n.original_item_id||null}));return t.sort((n,i)=>(i.listed_at||0)-(n.listed_at||0)),t}catch(e){return console.error("Failed to load market listings:",e),[]}}subscribeMarketListings(e){return this.socket.collection("market_listings_v2").filter({active:!0}).subscribe(e)}async createListing(e,t){this.initialized||await this.init();try{const i=(await this.socket.collection("inventory").getList()).find(r=>r.id===e);if(!i)throw new Error("Item not found in inventory");await this.socket.collection("market_listings_v2").create({seller:i.username,item_data:i.item_data,price:parseInt(t),active:!0,original_item_id:e,listed_at:Date.now()}),await this.socket.collection("inventory").delete(e)}catch(n){throw console.error("Failed to create listing:",n),n}}async seedMarket(){this.initialized||await this.init();try{const{militarySystems:e}=await mn(async()=>{const{militarySystems:a}=await Promise.resolve().then(()=>ox);return{militarySystems:a}},void 0,import.meta.url),{FACTIONS:t}=await mn(async()=>{const{FACTIONS:a}=await Promise.resolve().then(()=>nl);return{FACTIONS:a}},void 0,import.meta.url),n=Object.values(t),i=8+Math.floor(Math.random()*5),r=[...e].sort(()=>Math.random()-.5);for(let a=0;a<i;a++){const o=r[a],l=150+a*50,c=Math.floor(Math.random()*100),h=(o.classification||"").toUpperCase(),d=(o.category||"").toLowerCase();let u=1;h==="TOP SECRET"||d.includes("ancient")?u=4:(d.includes("orbital")||d.includes("heavy"))&&(u=2);const f=(l+c)*u,g=n[Math.floor(Math.random()*n.length)];await this.socket.collection("market_listings_v2").create({seller:g.name+" R&D",seller_id:g.id,item_data:o,price:f,active:!0,original_item_id:"sys_"+Date.now()+"_"+a,listed_at:Date.now()})}}catch(e){console.error("Failed to seed market:",e)}}async getFactionStandings(){this.initialized||await this.init();const e=await window.websim.getCurrentUser(),t=await this.socket.collection("faction_standings").filter({username:e.username}).getList();if(t.length>0)return t[0].data;const n={spaceforce:10,asgardian:0,helix:-5,dsi:0,crimson:-50};return await this.socket.collection("faction_standings").create({username:e.username,data:n}),n}async updateFactionStanding(e,t){this.initialized||await this.init();const n=await window.websim.getCurrentUser(),i=await this.socket.collection("faction_standings").filter({username:n.username}).getList();if(i.length>0){const r=i[0].data||{};r[e]=Math.max(-100,Math.min(100,(r[e]||0)+t));const{FACTIONS:a}=await mn(async()=>{const{FACTIONS:l}=await Promise.resolve().then(()=>nl);return{FACTIONS:l}},void 0,import.meta.url),o=a[e];return o&&(o.enemies.forEach(l=>{r[l]=Math.max(-100,Math.min(100,(r[l]||0)-t*.5))}),o.allies.forEach(l=>{r[l]=Math.max(-100,Math.min(100,(r[l]||0)+t*.3))})),await this.socket.collection("faction_standings").update(i[0].id,{data:r}),r}}async saveEquipped(e){this.initialized||await this.init();const t=await window.websim.getCurrentUser(),n=await this.socket.collection("equipped_config").filter({username:t.username}).getList();n.length>0?await this.socket.collection("equipped_config").update(n[0].id,{config:e}):await this.socket.collection("equipped_config").create({username:t.username,config:e})}async getEquipped(){this.initialized||await this.init();const e=await window.websim.getCurrentUser(),t=await this.socket.collection("equipped_config").filter({username:e.username}).getList();return t.length>0?t[0].config:null}async saveSubFaction(e){this.initialized||await this.init();const t=await window.websim.getCurrentUser(),n=await this.socket.collection("user_subfaction").filter({username:t.username}).getList();n.length>0?await this.socket.collection("user_subfaction").update(n[0].id,{data:e}):await this.socket.collection("user_subfaction").create({username:t.username,data:e})}async getSubFaction(){this.initialized||await this.init();const e=await window.websim.getCurrentUser(),t=await this.socket.collection("user_subfaction").filter({username:e.username}).getList();return t.length>0?t[0].data:null}async purchaseListing(e){this.initialized||await this.init();try{const n=(await this.socket.collection("market_listings_v2").getList()).find(r=>r.id===e);if(!n||!n.active)throw new Error("Listing unavailable or already sold");const i=await this.getAccount();if(i.balance<n.price)throw new Error("Insufficient funds");if(await this.addTransaction("spend",-n.price,`Purchased ${n.item_data?.name||"item"}`),n.seller!=="System Supply"){const r=await this.socket.collection("accounts").filter({username:n.seller}).getList();if(r.length>0){const a=r[0];await this.socket.collection("accounts").update(a.id,{balance:a.balance+n.price})}}return await this.socket.collection("inventory").create({username:i.username,item_data:n.item_data,acquired_at:Date.now()}),await this.socket.collection("market_listings_v2").update(n.id,{active:!1,sold_at:Date.now(),buyer:i.username}),!0}catch(t){throw console.error("Purchase failed:",t),t}}}const Oe=new ky,Hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class er{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zy=new Qs(-1,1,1,-1,0,1);class Hy extends yt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const Vy=new Hy;class yd{constructor(e){this._mesh=new Y(Vy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Gy extends er{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yr.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new yd(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uh extends er{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Wy extends er{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Le);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gy(Hr),this.copyPass.material.blending=Un,this.timer=new Bf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uh!==void 0&&(a instanceof uh?n=!0:a instanceof Wy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $y extends er{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new me}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const qy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new me(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ms extends er{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,a,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new sn(r,a,{type:hn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new sn(r,a,{type:hn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=qy;this.highPassUniforms=Yr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yr.clone(Hr.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader,premultipliedAlpha:!0,blending:Yt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new me,this._oldClearAlpha=1,this._basic=new Re,this._fsQuad=new yd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Le(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ms.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ms.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ms.BlurDirectionX=new Le(1,0);ms.BlurDirectionY=new Le(0,1);class jy{constructor(){this.scene=new Gh,this.camera=new qt(60,window.innerWidth/window.innerHeight,.1,1e3),this.camera.position.set(0,5,15),this.camera.lookAt(0,0,-20),this.renderer=new ld({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=rl,this.renderer.toneMappingExposure=.5,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mh,this.composer=null,this.bloomPass=null,this.menuCameraAngle=0,this.shakeIntensity=0}init(e){if(!e)return;e.appendChild(this.renderer.domElement),this.composer=new Xy(this.renderer);const t=new $y(this.scene,this.camera);this.composer.addPass(t),this.bloomPass=new ms(new Le(window.innerWidth,window.innerHeight),1.2,.6,.8),this.bloomPass.enabled=!0,this.composer.addPass(this.bloomPass),this.renderer.toneMappingExposure=.65,window.addEventListener("resize",()=>this.onWindowResize(),!1)}setBrightness(e){this.renderer.toneMappingExposure=e}toggleBloom(e){this.bloomPass&&(this.bloomPass.enabled=e)}onWindowResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer&&this.composer.setSize(window.innerWidth,window.innerHeight)}shake(e=1){const t=Math.min(e,4);this.shakeIntensity=Math.max(this.shakeIntensity,t)}updateMenuCamera(e){if(!e||e<=0)return;this.menuCameraAngle+=e*.15;const t=45,n=18,i=-50,r=Math.cos(this.menuCameraAngle)*t,a=Math.sin(this.menuCameraAngle)*t+i;this.camera.position.set(r,n,a),this.camera.lookAt(0,0,i)}render(){if(this.shakeIntensity>.01){const e=this.shakeIntensity;this.camera.position.x+=(Math.random()-.5)*e,this.camera.position.y+=(Math.random()-.5)*e,this.shakeIntensity*=.9}this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}const Vr=(s,e)=>{const t=e.x-s.x,n=e.y-s.y;return Math.sqrt(t*t+n*n)},Yy=(s,e)=>{const t=e.x-s.x,n=e.y-s.y;return Zy(Math.atan2(n,t))},Ky=(s,e,t)=>{const n={x:0,y:0};return t=el(t),n.x=s.x-e*Math.cos(t),n.y=s.y-e*Math.sin(t),n},el=s=>s*(Math.PI/180),Zy=s=>s*(180/Math.PI),Jy=s=>isNaN(s.buttons)?s.pressure!==0:s.buttons!==0,Ja=new Map,fh=s=>{Ja.has(s)&&clearTimeout(Ja.get(s)),Ja.set(s,setTimeout(s,100))},Jr=(s,e,t)=>{const n=e.split(/[ ,]+/g);let i;for(let r=0;r<n.length;r+=1)i=n[r],s.addEventListener?s.addEventListener(i,t,!1):s.attachEvent&&s.attachEvent(i,t)},ph=(s,e,t)=>{const n=e.split(/[ ,]+/g);let i;for(let r=0;r<n.length;r+=1)i=n[r],s.removeEventListener?s.removeEventListener(i,t):s.detachEvent&&s.detachEvent(i,t)},xd=s=>(s.preventDefault(),s.type.match(/^touch/)?s.changedTouches:s),mh=()=>{const s=window.pageXOffset!==void 0?window.pageXOffset:(document.documentElement||document.body.parentNode||document.body).scrollLeft,e=window.pageYOffset!==void 0?window.pageYOffset:(document.documentElement||document.body.parentNode||document.body).scrollTop;return{x:s,y:e}},gh=(s,e)=>{e.top||e.right||e.bottom||e.left?(s.style.top=e.top,s.style.right=e.right,s.style.bottom=e.bottom,s.style.left=e.left):(s.style.left=e.x+"px",s.style.top=e.y+"px")},Cl=(s,e,t)=>{const n=vd(s);for(let i in n)if(n.hasOwnProperty(i))if(typeof e=="string")n[i]=e+" "+t;else{let r="";for(let a=0,o=e.length;a<o;a+=1)r+=e[a]+" "+t+", ";n[i]=r.slice(0,-2)}return n},Qy=(s,e)=>{const t=vd(s);for(let n in t)t.hasOwnProperty(n)&&(t[n]=e);return t},vd=s=>{const e={};return e[s]="",["webkit","Moz","o"].forEach(function(n){e[n+s.charAt(0).toUpperCase()+s.slice(1)]=""}),e},Qa=(s,e)=>{for(let t in e)e.hasOwnProperty(t)&&(s[t]=e[t]);return s},ex=(s,e)=>{const t={};for(let n in s)s.hasOwnProperty(n)&&e.hasOwnProperty(n)?t[n]=e[n]:s.hasOwnProperty(n)&&(t[n]=s[n]);return t},tl=(s,e)=>{if(s.length)for(let t=0,n=s.length;t<n;t+=1)e(s[t]);else e(s)},tx=(s,e,t)=>({x:Math.min(Math.max(s.x,e.x-t),e.x+t),y:Math.min(Math.max(s.y,e.y-t),e.y+t)});var nx="ontouchstart"in window,ix=!!window.PointerEvent,sx=!!window.MSPointerEvent,Us={touch:{start:"touchstart",move:"touchmove",end:"touchend, touchcancel"},mouse:{start:"mousedown",move:"mousemove",end:"mouseup"},pointer:{start:"pointerdown",move:"pointermove",end:"pointerup, pointercancel"},MSPointer:{start:"MSPointerDown",move:"MSPointerMove",end:"MSPointerUp"}},es,Zs={};ix?es=Us.pointer:sx?es=Us.MSPointer:nx?(es=Us.touch,Zs=Us.mouse):es=Us.mouse;function ti(){}ti.prototype.on=function(s,e){var t=this,n=s.split(/[ ,]+/g),i;t._handlers_=t._handlers_||{};for(var r=0;r<n.length;r+=1)i=n[r],t._handlers_[i]=t._handlers_[i]||[],t._handlers_[i].push(e);return t};ti.prototype.off=function(s,e){var t=this;return t._handlers_=t._handlers_||{},s===void 0?t._handlers_={}:e===void 0?t._handlers_[s]=null:t._handlers_[s]&&t._handlers_[s].indexOf(e)>=0&&t._handlers_[s].splice(t._handlers_[s].indexOf(e),1),t};ti.prototype.trigger=function(s,e){var t=this,n=s.split(/[ ,]+/g),i;t._handlers_=t._handlers_||{};for(var r=0;r<n.length;r+=1)i=n[r],t._handlers_[i]&&t._handlers_[i].length&&t._handlers_[i].forEach(function(a){a.call(t,{type:i,target:t},e)})};ti.prototype.config=function(s){var e=this;e.options=e.defaults||{},s&&(e.options=ex(e.options,s))};ti.prototype.bindEvt=function(s,e){var t=this;return t._domHandlers_=t._domHandlers_||{},t._domHandlers_[e]=function(){typeof t["on"+e]=="function"?t["on"+e].apply(t,arguments):console.warn('[WARNING] : Missing "on'+e+'" handler.')},Jr(s,es[e],t._domHandlers_[e]),Zs[e]&&Jr(s,Zs[e],t._domHandlers_[e]),t};ti.prototype.unbindEvt=function(s,e){var t=this;return t._domHandlers_=t._domHandlers_||{},ph(s,es[e],t._domHandlers_[e]),Zs[e]&&ph(s,Zs[e],t._domHandlers_[e]),delete t._domHandlers_[e],this};function Nt(s,e){return this.identifier=e.identifier,this.position=e.position,this.frontPosition=e.frontPosition,this.collection=s,this.defaults={size:100,threshold:.1,color:"white",fadeTime:250,dataOnly:!1,restJoystick:!0,restOpacity:.5,mode:"dynamic",zone:document.body,lockX:!1,lockY:!1,shape:"circle"},this.config(e),this.options.mode==="dynamic"&&(this.options.restOpacity=0),this.id=Nt.id,Nt.id+=1,this.buildEl().stylize(),this.instance={el:this.ui.el,on:this.on.bind(this),off:this.off.bind(this),show:this.show.bind(this),hide:this.hide.bind(this),add:this.addToDom.bind(this),remove:this.removeFromDom.bind(this),destroy:this.destroy.bind(this),setPosition:this.setPosition.bind(this),resetDirection:this.resetDirection.bind(this),computeDirection:this.computeDirection.bind(this),trigger:this.trigger.bind(this),position:this.position,frontPosition:this.frontPosition,ui:this.ui,identifier:this.identifier,id:this.id,options:this.options},this.instance}Nt.prototype=new ti;Nt.constructor=Nt;Nt.id=0;Nt.prototype.buildEl=function(s){return this.ui={},this.options.dataOnly?this:(this.ui.el=document.createElement("div"),this.ui.back=document.createElement("div"),this.ui.front=document.createElement("div"),this.ui.el.className="nipple collection_"+this.collection.id,this.ui.back.className="back",this.ui.front.className="front",this.ui.el.setAttribute("id","nipple_"+this.collection.id+"_"+this.id),this.ui.el.appendChild(this.ui.back),this.ui.el.appendChild(this.ui.front),this)};Nt.prototype.stylize=function(){if(this.options.dataOnly)return this;var s=this.options.fadeTime+"ms",e=Qy("borderRadius","50%"),t=Cl("transition","opacity",s),n={};return n.el={position:"absolute",opacity:this.options.restOpacity,display:"block",zIndex:999},n.back={position:"absolute",display:"block",width:this.options.size+"px",height:this.options.size+"px",left:0,marginLeft:-this.options.size/2+"px",marginTop:-this.options.size/2+"px",background:this.options.color,opacity:".5"},n.front={width:this.options.size/2+"px",height:this.options.size/2+"px",position:"absolute",display:"block",left:0,marginLeft:-this.options.size/4+"px",marginTop:-this.options.size/4+"px",background:this.options.color,opacity:".5",transform:"translate(0px, 0px)"},Qa(n.el,t),this.options.shape==="circle"&&Qa(n.back,e),Qa(n.front,e),this.applyStyles(n),this};Nt.prototype.applyStyles=function(s){for(var e in this.ui)if(this.ui.hasOwnProperty(e))for(var t in s[e])this.ui[e].style[t]=s[e][t];return this};Nt.prototype.addToDom=function(){return this.options.dataOnly||document.body.contains(this.ui.el)?this:(this.options.zone.appendChild(this.ui.el),this)};Nt.prototype.removeFromDom=function(){return this.options.dataOnly||!document.body.contains(this.ui.el)?this:(this.options.zone.removeChild(this.ui.el),this)};Nt.prototype.destroy=function(){clearTimeout(this.removeTimeout),clearTimeout(this.showTimeout),clearTimeout(this.restTimeout),this.trigger("destroyed",this.instance),this.removeFromDom(),this.off()};Nt.prototype.show=function(s){var e=this;return e.options.dataOnly||(clearTimeout(e.removeTimeout),clearTimeout(e.showTimeout),clearTimeout(e.restTimeout),e.addToDom(),e.restCallback(),setTimeout(function(){e.ui.el.style.opacity=1},0),e.showTimeout=setTimeout(function(){e.trigger("shown",e.instance),typeof s=="function"&&s.call(this)},e.options.fadeTime)),e};Nt.prototype.hide=function(s){var e=this;if(e.options.dataOnly)return e;if(e.ui.el.style.opacity=e.options.restOpacity,clearTimeout(e.removeTimeout),clearTimeout(e.showTimeout),clearTimeout(e.restTimeout),e.removeTimeout=setTimeout(function(){var t=e.options.mode==="dynamic"?"none":"block";e.ui.el.style.display=t,typeof s=="function"&&s.call(e),e.trigger("hidden",e.instance)},e.options.fadeTime),e.options.restJoystick){const t=e.options.restJoystick,n={};n.x=t===!0||t.x!==!1?0:e.instance.frontPosition.x,n.y=t===!0||t.y!==!1?0:e.instance.frontPosition.y,e.setPosition(s,n)}return e};Nt.prototype.setPosition=function(s,e){var t=this;t.frontPosition={x:e.x,y:e.y};var n=t.options.fadeTime+"ms",i={};i.front=Cl("transition",["transform"],n);var r={front:{}};r.front={transform:"translate("+t.frontPosition.x+"px,"+t.frontPosition.y+"px)"},t.applyStyles(i),t.applyStyles(r),t.restTimeout=setTimeout(function(){typeof s=="function"&&s.call(t),t.restCallback()},t.options.fadeTime)};Nt.prototype.restCallback=function(){var s=this,e={};e.front=Cl("transition","none",""),s.applyStyles(e),s.trigger("rested",s.instance)};Nt.prototype.resetDirection=function(){this.direction={x:!1,y:!1,angle:!1}};Nt.prototype.computeDirection=function(s){var e=s.angle.radian,t=Math.PI/4,n=Math.PI/2,i,r,a;if(e>t&&e<t*3&&!s.lockX?i="up":e>-t&&e<=t&&!s.lockY?i="left":e>-t*3&&e<=-t&&!s.lockX?i="down":s.lockY||(i="right"),s.lockY||(e>-n&&e<n?r="left":r="right"),s.lockX||(e>0?a="up":a="down"),s.force>this.options.threshold){var o={},l;for(l in this.direction)this.direction.hasOwnProperty(l)&&(o[l]=this.direction[l]);var c={};this.direction={x:r,y:a,angle:i},s.direction=this.direction;for(l in o)o[l]===this.direction[l]&&(c[l]=!0);if(c.x&&c.y&&c.angle)return s;(!c.x||!c.y)&&this.trigger("plain",s),c.x||this.trigger("plain:"+r,s),c.y||this.trigger("plain:"+a,s),c.angle||this.trigger("dir dir:"+i,s)}else this.resetDirection();return s};function wt(s,e){var t=this;t.nipples=[],t.idles=[],t.actives=[],t.ids=[],t.pressureIntervals={},t.manager=s,t.id=wt.id,wt.id+=1,t.defaults={zone:document.body,multitouch:!1,maxNumberOfNipples:10,mode:"dynamic",position:{top:0,left:0},catchDistance:200,size:100,threshold:.1,color:"white",fadeTime:250,dataOnly:!1,restJoystick:!0,restOpacity:.5,lockX:!1,lockY:!1,shape:"circle",dynamicPage:!1,follow:!1},t.config(e),(t.options.mode==="static"||t.options.mode==="semi")&&(t.options.multitouch=!1),t.options.multitouch||(t.options.maxNumberOfNipples=1);const n=getComputedStyle(t.options.zone.parentElement);return n&&n.display==="flex"&&(t.parentIsFlex=!0),t.updateBox(),t.prepareNipples(),t.bindings(),t.begin(),t.nipples}wt.prototype=new ti;wt.constructor=wt;wt.id=0;wt.prototype.prepareNipples=function(){var s=this,e=s.nipples;e.on=s.on.bind(s),e.off=s.off.bind(s),e.options=s.options,e.destroy=s.destroy.bind(s),e.ids=s.ids,e.id=s.id,e.processOnMove=s.processOnMove.bind(s),e.processOnEnd=s.processOnEnd.bind(s),e.get=function(t){if(t===void 0)return e[0];for(var n=0,i=e.length;n<i;n+=1)if(e[n].identifier===t)return e[n];return!1}};wt.prototype.bindings=function(){var s=this;s.bindEvt(s.options.zone,"start"),s.options.zone.style.touchAction="none",s.options.zone.style.msTouchAction="none"};wt.prototype.begin=function(){var s=this,e=s.options;if(e.mode==="static"){var t=s.createNipple(e.position,s.manager.getIdentifier());t.add(),s.idles.push(t)}};wt.prototype.createNipple=function(s,e){var t=this,n=t.manager.scroll,i={},r=t.options,a={x:t.parentIsFlex?n.x:n.x+t.box.left,y:t.parentIsFlex?n.y:n.y+t.box.top};if(s.x&&s.y)i={x:s.x-a.x,y:s.y-a.y};else if(s.top||s.right||s.bottom||s.left){var o=document.createElement("DIV");o.style.display="hidden",o.style.top=s.top,o.style.right=s.right,o.style.bottom=s.bottom,o.style.left=s.left,o.style.position="absolute",r.zone.appendChild(o);var l=o.getBoundingClientRect();r.zone.removeChild(o),i=s,s={x:l.left+n.x,y:l.top+n.y}}var c=new Nt(t,{color:r.color,size:r.size,threshold:r.threshold,fadeTime:r.fadeTime,dataOnly:r.dataOnly,restJoystick:r.restJoystick,restOpacity:r.restOpacity,mode:r.mode,identifier:e,position:s,zone:r.zone,frontPosition:{x:0,y:0},shape:r.shape});return r.dataOnly||(gh(c.ui.el,i),gh(c.ui.front,c.frontPosition)),t.nipples.push(c),t.trigger("added "+c.identifier+":added",c),t.manager.trigger("added "+c.identifier+":added",c),t.bindNipple(c),c};wt.prototype.updateBox=function(){var s=this;s.box=s.options.zone.getBoundingClientRect()};wt.prototype.bindNipple=function(s){var e=this,t,n=function(i,r){t=i.type+" "+r.id+":"+i.type,e.trigger(t,r)};s.on("destroyed",e.onDestroyed.bind(e)),s.on("shown hidden rested dir plain",n),s.on("dir:up dir:right dir:down dir:left",n),s.on("plain:up plain:right plain:down plain:left",n)};wt.prototype.pressureFn=function(s,e,t){var n=this,i=0;clearInterval(n.pressureIntervals[t]),n.pressureIntervals[t]=setInterval((function(){var r=s.force||s.pressure||s.webkitForce||0;r!==i&&(e.trigger("pressure",r),n.trigger("pressure "+e.identifier+":pressure",r),i=r)}).bind(n),100)};wt.prototype.onstart=function(s){var e=this,t=e.options,n=s;s=xd(s),e.updateBox();var i=function(r){e.actives.length<t.maxNumberOfNipples?e.processOnStart(r):n.type.match(/^touch/)&&(Object.keys(e.manager.ids).forEach(function(a){if(Object.values(n.touches).findIndex(function(l){return l.identifier===a})<0){var o=[s[0]];o.identifier=a,e.processOnEnd(o)}}),e.actives.length<t.maxNumberOfNipples&&e.processOnStart(r))};return tl(s,i),e.manager.bindDocument(),!1};wt.prototype.processOnStart=function(s){var e=this,t=e.options,n,i=e.manager.getIdentifier(s),r=s.force||s.pressure||s.webkitForce||0,a={x:s.pageX,y:s.pageY},o=e.getOrCreate(i,a);o.identifier!==i&&e.manager.removeIdentifier(o.identifier),o.identifier=i;var l=function(h){h.trigger("start",h),e.trigger("start "+h.id+":start",h),h.show(),r>0&&e.pressureFn(s,h,h.identifier),e.processOnMove(s)};if((n=e.idles.indexOf(o))>=0&&e.idles.splice(n,1),e.actives.push(o),e.ids.push(o.identifier),t.mode!=="semi")l(o);else{var c=Vr(a,o.position);if(c<=t.catchDistance)l(o);else{o.destroy(),e.processOnStart(s);return}}return o};wt.prototype.getOrCreate=function(s,e){var t=this,n=t.options,i;return/(semi|static)/.test(n.mode)?(i=t.idles[0],i?(t.idles.splice(0,1),i):n.mode==="semi"?t.createNipple(e,s):(console.warn("Coudln't find the needed nipple."),!1)):(i=t.createNipple(e,s),i)};wt.prototype.processOnMove=function(s){var e=this,t=e.options,n=e.manager.getIdentifier(s),i=e.nipples.get(n),r=e.manager.scroll;if(!Jy(s)){this.processOnEnd(s);return}if(!i){console.error("Found zombie joystick with ID "+n),e.manager.removeIdentifier(n);return}if(t.dynamicPage){var a=i.el.getBoundingClientRect();i.position={x:r.x+a.left,y:r.y+a.top}}i.identifier=n;var o=i.options.size/2,l={x:s.pageX,y:s.pageY};t.lockX&&(l.y=i.position.y),t.lockY&&(l.x=i.position.x);var c=Vr(l,i.position),h=Yy(l,i.position),d=el(h),u=c/o,f={distance:c,position:l},g,_;if(i.options.shape==="circle"?(g=Math.min(c,o),_=Ky(i.position,g,h)):(_=tx(l,i.position,o),g=Vr(_,i.position)),t.follow){if(c>o){let S=l.x-_.x,M=l.y-_.y;i.position.x+=S,i.position.y+=M,i.el.style.top=i.position.y-(e.box.top+r.y)+"px",i.el.style.left=i.position.x-(e.box.left+r.x)+"px",c=Vr(l,i.position)}}else l=_,c=g;var p=l.x-i.position.x,m=l.y-i.position.y;i.frontPosition={x:p,y:m},t.dataOnly||(i.ui.front.style.transform="translate("+p+"px,"+m+"px)");var y={identifier:i.identifier,position:l,force:u,pressure:s.force||s.pressure||s.webkitForce||0,distance:c,angle:{radian:d,degree:h},vector:{x:p/o,y:-m/o},raw:f,instance:i,lockX:t.lockX,lockY:t.lockY};y=i.computeDirection(y),y.angle={radian:el(180-h),degree:180-h},i.trigger("move",y),e.trigger("move "+i.id+":move",y)};wt.prototype.processOnEnd=function(s){var e=this,t=e.options,n=e.manager.getIdentifier(s),i=e.nipples.get(n),r=e.manager.removeIdentifier(i.identifier);i&&(t.dataOnly||i.hide(function(){t.mode==="dynamic"&&(i.trigger("removed",i),e.trigger("removed "+i.id+":removed",i),e.manager.trigger("removed "+i.id+":removed",i),i.destroy())}),clearInterval(e.pressureIntervals[i.identifier]),i.resetDirection(),i.trigger("end",i),e.trigger("end "+i.id+":end",i),e.ids.indexOf(i.identifier)>=0&&e.ids.splice(e.ids.indexOf(i.identifier),1),e.actives.indexOf(i)>=0&&e.actives.splice(e.actives.indexOf(i),1),/(semi|static)/.test(t.mode)?e.idles.push(i):e.nipples.indexOf(i)>=0&&e.nipples.splice(e.nipples.indexOf(i),1),e.manager.unbindDocument(),/(semi|static)/.test(t.mode)&&(e.manager.ids[r.id]=r.identifier))};wt.prototype.onDestroyed=function(s,e){var t=this;t.nipples.indexOf(e)>=0&&t.nipples.splice(t.nipples.indexOf(e),1),t.actives.indexOf(e)>=0&&t.actives.splice(t.actives.indexOf(e),1),t.idles.indexOf(e)>=0&&t.idles.splice(t.idles.indexOf(e),1),t.ids.indexOf(e.identifier)>=0&&t.ids.splice(t.ids.indexOf(e.identifier),1),t.manager.removeIdentifier(e.identifier),t.manager.unbindDocument()};wt.prototype.destroy=function(){var s=this;s.unbindEvt(s.options.zone,"start"),s.nipples.forEach(function(t){t.destroy()});for(var e in s.pressureIntervals)s.pressureIntervals.hasOwnProperty(e)&&clearInterval(s.pressureIntervals[e]);s.trigger("destroyed",s.nipples),s.manager.unbindDocument(),s.off()};function zt(s){var e=this;e.ids={},e.index=0,e.collections=[],e.scroll=mh(),e.config(s),e.prepareCollections();var t=function(){var i;e.collections.forEach(function(r){r.forEach(function(a){i=a.el.getBoundingClientRect(),a.position={x:e.scroll.x+i.left,y:e.scroll.y+i.top}})})};Jr(window,"resize",function(){fh(t)});var n=function(){e.scroll=mh()};return Jr(window,"scroll",function(){fh(n)}),e.collections}zt.prototype=new ti;zt.constructor=zt;zt.prototype.prepareCollections=function(){var s=this;s.collections.create=s.create.bind(s),s.collections.on=s.on.bind(s),s.collections.off=s.off.bind(s),s.collections.destroy=s.destroy.bind(s),s.collections.get=function(e){var t;return s.collections.every(function(n){return t=n.get(e),!t}),t}};zt.prototype.create=function(s){return this.createCollection(s)};zt.prototype.createCollection=function(s){var e=this,t=new wt(e,s);return e.bindCollection(t),e.collections.push(t),t};zt.prototype.bindCollection=function(s){var e=this,t,n=function(i,r){t=i.type+" "+r.id+":"+i.type,e.trigger(t,r)};s.on("destroyed",e.onDestroyed.bind(e)),s.on("shown hidden rested dir plain",n),s.on("dir:up dir:right dir:down dir:left",n),s.on("plain:up plain:right plain:down plain:left",n)};zt.prototype.bindDocument=function(){var s=this;s.binded||(s.bindEvt(document,"move").bindEvt(document,"end"),s.binded=!0)};zt.prototype.unbindDocument=function(s){var e=this;(!Object.keys(e.ids).length||s===!0)&&(e.unbindEvt(document,"move").unbindEvt(document,"end"),e.binded=!1)};zt.prototype.getIdentifier=function(s){var e;return s?(e=s.identifier===void 0?s.pointerId:s.identifier,e===void 0&&(e=this.latest||0)):e=this.index,this.ids[e]===void 0&&(this.ids[e]=this.index,this.index+=1),this.latest=e,this.ids[e]};zt.prototype.removeIdentifier=function(s){var e={};for(var t in this.ids)if(this.ids[t]===s){e.id=t,e.identifier=this.ids[t],delete this.ids[t];break}return e};zt.prototype.onmove=function(s){var e=this;return e.onAny("move",s),!1};zt.prototype.onend=function(s){var e=this;return e.onAny("end",s),!1};zt.prototype.oncancel=function(s){var e=this;return e.onAny("end",s),!1};zt.prototype.onAny=function(s,e){var t=this,n,i="processOn"+s.charAt(0).toUpperCase()+s.slice(1);e=xd(e);var r=function(o,l,c){c.ids.indexOf(l)>=0&&(c[i](o),o._found_=!0)},a=function(o){n=t.getIdentifier(o),tl(t.collections,r.bind(null,o,n)),o._found_||t.removeIdentifier(n)};return tl(e,a),!1};zt.prototype.destroy=function(){var s=this;s.unbindDocument(!0),s.ids={},s.index=0,s.collections.forEach(function(e){e.destroy()}),s.off()};zt.prototype.onDestroyed=function(s,e){var t=this;if(t.collections.indexOf(e)<0)return!1;t.collections.splice(t.collections.indexOf(e),1)};const _h=new zt,wi={create:function(s){return _h.create(s)},factory:_h};class rx{constructor(){this.playerMesh=null,this.input={move:{x:0,y:0},shoot:!1,shootSecondary:!1,autoShoot:!1},this.mousePos={x:0,y:0},this.keys={},this.gyroData={beta:0,gamma:0},this.joystickInput={x:0,y:0},this.chatFocused=!1,this.joystickLeft=null,this.joystickRight=null}init(){window.addEventListener("keydown",e=>{this.keys[e.code]=!0,e.code==="Space"&&(this.input.shoot=!0)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1,e.code==="Space"&&(this.input.shoot=!1)}),window.addEventListener("mousemove",e=>{this.mousePos.x=e.clientX/window.innerWidth*2-1,this.mousePos.y=-(e.clientY/window.innerHeight)*2+1}),window.addEventListener("mousedown",e=>{ge.getState().mouseControls&&(e.button===0&&(this.input.shoot=!0),e.button===2&&(this.input.shootSecondary=!0))}),window.addEventListener("mouseup",e=>{ge.getState().mouseControls&&(e.button===0&&(this.input.shoot=!1),e.button===2&&(this.input.shootSecondary=!1))}),window.addEventListener("contextmenu",e=>{ge.getState().mouseControls&&e.preventDefault()}),window.addEventListener("deviceorientation",e=>{this.gyroData.beta=e.beta||0,this.gyroData.gamma=e.gamma||0}),this.initJoysticks()}setPlayerMesh(e){this.playerMesh=e}setChatFocus(e){this.chatFocused=e}initJoysticks(){const e=document.getElementById("joystick-zone-left"),t=document.getElementById("joystick-zone-right"),n=wi&&wi.create?wi:wi&&wi.default?wi.default:wi;e&&n&&typeof n.create=="function"&&(this.joystickLeft=n.create({zone:e,mode:"dynamic",color:"cyan",size:140,restOpacity:.25}),this.joystickLeft.on("move",(i,r)=>{this.joystickInput=r.vector}),this.joystickLeft.on("end",()=>{this.joystickInput={x:0,y:0}})),t&&n&&typeof n.create=="function"&&(this.joystickRight=n.create({zone:t,mode:"dynamic",color:"magenta",size:140,restOpacity:.25}),this.joystickRight.on("move",(i,r)=>{this.input.shoot=r.distance>.1}),this.joystickRight.on("end",()=>{this.input.shoot=!1}))}update(){if(this.chatFocused)return this.input.move.x=0,this.input.move.y=0,this.input.shoot=!1,this.input;this.input.move.x=0,this.input.move.y=0,this.keys.KeyW||this.keys.ArrowUp?this.input.move.y=1:(this.keys.KeyS||this.keys.ArrowDown)&&(this.input.move.y=-1),this.keys.KeyA||this.keys.ArrowLeft?this.input.move.x=-1:(this.keys.KeyD||this.keys.ArrowRight)&&(this.input.move.x=1),(this.joystickInput.x!==0||this.joystickInput.y!==0)&&(this.input.move.x=this.joystickInput.x,this.input.move.y=this.joystickInput.y);const e=ge.getState();if(e.gyroEnabled){let n=0,i=0;const r=screen.orientation&&screen.orientation.angle||window.orientation||0;if(r===0||r===180)n=this.gyroData.gamma*.05,i=this.gyroData.beta*.05;else{const a=r===90?1:-1;n=Math.max(-1,Math.min(1,this.gyroData.beta*.05*a)),i=Math.max(-1,Math.min(1,-this.gyroData.gamma*.05*a))}Math.abs(n)>.05&&(this.input.move.x=n),Math.abs(i)>.05&&(this.input.move.y=i)}if(e.mouseControls&&this.playerMesh){const t={x:45,y:20},n=this.mousePos.x*t.x*1.2,i=this.mousePos.y*t.y*1.2,r=n-this.playerMesh.position.x,a=i-this.playerMesh.position.y;this.input.move.x=Wo.clamp(r*2,-1,1),this.input.move.y=Wo.clamp(a*2,-1,1)}return this.input}}const Rl={spaceforce:{id:"spaceforce",name:"United Terran SpaceForce",icon:"🛡️",description:"The official military arm of the Terran Coalition. Focuses on order and orbital safety.",color:"#06f9f9",allies:["dsi","atlantic"],enemies:["crimson","draconian"],subFactions:[{id:"orbital_guard",name:"Orbital Guard",specialty:"Planetary Defense",perk:"20% Shield Recharge"},{id:"frontier_scouts",name:"Frontier Scouts",specialty:"Long Range Recon",perk:"15% Speed Boost"}],benefits:"Access to military-grade hulls and discounted repairs at HQ.",risks:"Strict engagement protocols; loss of standing for attacking neutrals.",gamification:{bountyMultiplier:1,marketMultiplier:1,spawnModifier:0,rewardMultiplier:1,spawnBias:0,priceBias:0,reputationDecay:.01}},asgardian:{id:"asgardian",name:"Asgardian Vanguard",icon:"⚡",description:"A heavy-weapons conglomerate focused on kinetic superiority and ancient Norse tradition.",color:"#fbbf24",allies:["atlantic"],enemies:["helix","draconian"],subFactions:[{id:"valkyrie_corps",name:"Valkyrie Corps",specialty:"Precision Strikes",perk:"25% Secondary Damage"},{id:"einherjar_heavy",name:"Einherjar Heavy",specialty:"Capital Sieges",perk:"20% Armor Integrity"}],benefits:"Deep discounts on Heavy/Kinetic systems.",risks:"Targeted by Helix Syndicate hackers and Draconian hunters.",gamification:{bountyMultiplier:1.1,marketMultiplier:.95,spawnModifier:.05,rewardMultiplier:1.05,spawnBias:.04,priceBias:-.05,reputationDecay:.012}},helix:{id:"helix",name:"Helix Syndicate",icon:"🐍",description:"Trans-stellar corporate entity specializing in biotech, cybernetics, and EW.",color:"#22c55e",allies:["crimson"],enemies:["dsi","asgardian"],subFactions:[{id:"neuro_lab",name:"Neuro-Link Lab",specialty:"Pilot Augmentation",perk:"15% Fire Rate"},{id:"shadow_runners",name:"Shadow Runners",specialty:"Corporate Sabotage",perk:"30% Jamming Radius"}],benefits:"Exclusive access to experimental AI command buffers.",risks:"Legal pursuit by DSI; higher black market prices due to notoriety.",gamification:{bountyMultiplier:1.2,marketMultiplier:1.15,spawnModifier:-.05,rewardMultiplier:1.15,spawnBias:-.02,priceBias:.12,reputationDecay:.02}},dsi:{id:"dsi",name:"Deep Space Intelligence",icon:"👁️",description:"The Coalition intelligence agency. Operates in the shadows to prevent systemic collapse.",color:"#a855f7",allies:["spaceforce"],enemies:["helix","crimson"],subFactions:[{id:"ghost_unit",name:"Ghost Unit",specialty:"Infiltration",perk:"40% Radar Stealth"},{id:"oracle_net",name:"Oracle Network",specialty:"Predictive Analysis",perk:"15% Auto-Evasion"}],benefits:"Early warning of threat spawns; identifies elite bounties.",risks:'Disliked by corporate entities; often assigned "suicide" intel missions.',gamification:{bountyMultiplier:1.05,marketMultiplier:1,spawnModifier:-.1,rewardMultiplier:1.02,spawnBias:-.08,priceBias:0,reputationDecay:.008}},crimson:{id:"crimson",name:"The Crimson Void",icon:"🏴‍☠️",description:"A lawless collection of pirates, deserters, and rim-world rebels.",color:"#ef4444",allies:["helix"],enemies:["spaceforce","dsi","asgardian","atlantic"],subFactions:[{id:"void_raiders",name:"Void Raiders",specialty:"Hit and Run",perk:"50% Loot Bonus"},{id:"iron_sabres",name:"Iron Sabres",specialty:"Mercenary Ops",perk:"20% Primary Damage"}],benefits:"Highest sell prices for salvaged gear; no regulations.",risks:"Bounty hunters from all other factions will spawn regularly.",gamification:{bountyMultiplier:1.5,marketMultiplier:1.4,spawnModifier:.25,rewardMultiplier:1.4,spawnBias:.25,priceBias:.35,reputationDecay:.03}},atlantic:{id:"atlantic",name:"Atlantic Federation",icon:"🌎",description:"Civilian federation focusing on trade, logistics and humanitarian corridors.",color:"#3b82f6",allies:["spaceforce","asgardian"],enemies:["crimson"],subFactions:[{id:"merchant_guild",name:"Merchant Guild",specialty:"Trade",perk:"10% Market Prices"},{id:"civ_defense",name:"Civil Defense",specialty:"Escort",perk:"10% Shield Support"}],benefits:"Stable markets and lower repair costs at civilian docks.",risks:"Limited access to black ops hardware.",gamification:{bountyMultiplier:.9,marketMultiplier:.9,spawnModifier:-.05,rewardMultiplier:.95,spawnBias:-.03,priceBias:-.1,reputationDecay:.005}},builders:{id:"builders",name:"Ancient Builders",icon:"🏛️",description:"Mysterious precursor custodians; control relic caches and prototype artifacts.",color:"#ffffff",allies:[],enemies:[],subFactions:[{id:"archon_custodians",name:"Archon Custodians",specialty:"Relic Safeguard",perk:"Unlocks Precursor Codex"}],benefits:"Access to rare artifacts; occasional event missions yield massive score bonuses.",risks:"Relic hunts attract all factions.",gamification:{bountyMultiplier:2,marketMultiplier:3,spawnModifier:.5,rewardMultiplier:3,spawnBias:.5,priceBias:2,reputationDecay:.001}}};function Il(s){return s>75?{label:"Exalted",discount:.3,threat:0,gamification:{bountyMultiplier:1.5,marketMultiplier:.85,spawnModifier:-.25}}:s>25?{label:"Friendly",discount:.1,threat:.05,gamification:{bountyMultiplier:1.2,marketMultiplier:.95,spawnModifier:-.1}}:s>-25?{label:"Neutral",discount:0,threat:.1,gamification:{bountyMultiplier:1,marketMultiplier:1,spawnModifier:0}}:s>-75?{label:"Unfriendly",discount:-.2,threat:.3,gamification:{bountyMultiplier:.9,marketMultiplier:1.1,spawnModifier:.2}}:{label:"Hostile",discount:-.5,threat:.6,gamification:{bountyMultiplier:.7,marketMultiplier:1.4,spawnModifier:.5}}}const nl=Object.freeze(Object.defineProperty({__proto__:null,FACTIONS:Rl,getPoliticalStandingEffect:Il},Symbol.toStringTag,{value:"Module"}));function rs(s,e="info",t={}){try{if(window.toast&&typeof window.toast[e]=="function"){window.toast[e](s,t);return}const n=document.createElement("div");n.innerText=`[${e.toUpperCase()}] ${s}`,n.style.cssText="position:fixed;right:16px;bottom:16px;background:#062626;color:#fff;padding:8px 12px;border-radius:6px;z-index:99999;font-family:Orbitron, sans-serif;",document.body.appendChild(n),setTimeout(()=>n.remove(),t.durationMs||3500)}catch{console.log(`${e}: ${s}`)}}class ax{constructor(){this.listingsContainer=null,this.inventoryContainer=null,this.balanceDisplay=null,this.currentFilter="all",this.searchTerm="",this.unsubscribeMarket=null}init(){this.listingsContainer=document.getElementById("market-listings"),this.inventoryContainer=document.getElementById("inventory-list"),this.balanceDisplay=document.getElementById("market-balance");const e=document.getElementById("close-market-btn");e&&e.addEventListener("click",()=>this.close());const t=document.getElementById("market-search");t&&t.addEventListener("input",i=>{this.searchTerm=i.target.value,this.loadListings()});const n=document.getElementById("restore-purchases-btn");n&&n.addEventListener("click",()=>{rs("Synchronizing with Coalition Data Vault... Simulation assets restored.","info"),this.loadMarketData()}),Al("market-filter-btn","active",i=>{this.currentFilter=i,this.loadListings()})}async open(){fi("market-modal",!0),await this.loadMarketData(),this.unsubscribeMarket&&this.unsubscribeMarket(),this.unsubscribeMarket=Oe.subscribeMarketListings(e=>{this.handleMarketUpdate(e)})}close(){fi("market-modal",!1),this.unsubscribeMarket&&(this.unsubscribeMarket(),this.unsubscribeMarket=null)}async handleMarketUpdate(e){if(!this.listingsContainer)return;const{matchesMarketFilter:t}=await mn(async()=>{const{matchesMarketFilter:i}=await Promise.resolve().then(()=>yh);return{matchesMarketFilter:i}},void 0,import.meta.url),n=e.filter(i=>t(i,this.currentFilter,this.searchTerm));this.renderListings(n)}async loadMarketData(){try{const e=await Oe.getAccount();this.balanceDisplay&&(this.balanceDisplay.innerText=e.balance),ge.dispatch({type:Ce.SET_CREDITS,payload:e.balance}),await this.loadListings(),await this.loadInventory()}catch(e){console.error("Market Load Error:",e)}}async loadListings(){if(this.listingsContainer)try{const e=await Oe.getMarketListings();if(!e||e.length<3){await Oe.seedMarket();return}const{matchesMarketFilter:t}=await mn(async()=>{const{matchesMarketFilter:i}=await Promise.resolve().then(()=>yh);return{matchesMarketFilter:i}},void 0,import.meta.url),n=e.filter(i=>t(i,this.currentFilter,this.searchTerm));this.renderListings(n)}catch(e){console.error("Market Listings Error",e),this.listingsContainer.innerHTML='<div style="color:#f00; padding:20px;">Market Offline. Database Error.</div>'}}renderListings(e){if(this.listingsContainer.innerHTML="",e.length===0){this.listingsContainer.innerHTML='<div style="color:#555; padding:20px; text-align:center; font-size:12px;">No systems match current filters or search term.</div>';return}e.forEach(t=>{const n=Li(t.item_data,{price:t.price,actionText:`BUY FOR ${t.price} UNI`,onAction:()=>this.handlePurchase(t),imageUtil:Zr});this.listingsContainer.appendChild(n)})}async handlePurchase(e){try{const t=await Oe.getFactionStandings(),n=e.seller_id||"spaceforce",i=t[n]||0,r=Il(i);if(i<-50){const a=e.seller?.split(" ")[0].toUpperCase()||"FACTION";throw new Error(`${a} EMBARGO: You are barred from purchasing hardware from this source.`)}await Oe.purchaseListing(e.id),await Oe.updateFactionStanding(n,5),rs(`Purchase successful: ${e.item_data?.name||"item"}`,"success"),await this.loadMarketData(),window.game&&await window.game.loadUserData()}catch(t){rs(`Purchase failed: ${t.message}`,"error")}}async loadInventory(){if(!this.inventoryContainer)return;const e=await Oe.getEquipped(),t=new Set(Object.values(e||{}).filter(Boolean).map(i=>i?.id).filter(Boolean)),n=await Oe.getInventory();if(this.inventoryContainer.innerHTML="",n.length===0){this.inventoryContainer.innerHTML='<div style="color:#555; padding:10px; font-size:12px;">Storage empty. Acquire systems via Depot above.</div>';return}n.forEach(i=>{const r=document.createElement("div");r.style.position="relative";const a=Li(i.item_data,{actionText:"LIST FOR SALE",actionClass:"sell-item-btn",imageUtil:Zr,onAction:async()=>{const o=prompt(`Establish market price for ${i.item_data.name} in UNI credits:`,"100");if(o&&!isNaN(o)&&parseInt(o)>0)try{await Oe.createListing(i.id,parseInt(o)),this.loadMarketData(),window.game&&window.game.loadUserData()}catch(l){alert(`Listing failed: ${l.message}`)}}});if(a.style.height="260px",a.style.minWidth="180px",r.appendChild(a),i?.id&&t.has(i.id)){const o=document.createElement("div");o.innerText="EQUIPPED",o.style.cssText="position:absolute; left:10px; top:10px; font-size:9px; padding:3px 8px; border-radius:3px; border:1px solid rgba(6,249,249,0.6); color:#0ff; background:rgba(0,255,255,0.08); font-family:Orbitron; letter-spacing:1px;",o.style.pointerEvents="none",r.appendChild(o)}this.inventoryContainer.appendChild(r)})}}const il=[{id:"E1",code:"AB",title:"Airman Basic",tier:"Enlisted",minScore:0,color:"#9ca3af",patch:"▢",medals:0,pins:0,description:"Basic entry-level rank. Focusing on foundational orbital flight training.",gamification:{creditsMultiplier:1,scoreMultiplier:1,unlocks:[]}},{id:"E2",code:"A1C",title:"Airman First Class",tier:"Enlisted",minScore:2e3,color:"#cbd5e1",patch:"▢▢",medals:0,pins:1,description:"Demonstrated proficiency in standard patrol maneuvers.",gamification:{creditsMultiplier:1.02,scoreMultiplier:1.01,unlocks:["basic_market_access"]}},{id:"E3",code:"SrA",title:"Senior Airman",tier:"Enlisted",minScore:5e3,color:"#e2e8f0",patch:"▢▢▢",medals:0,pins:2,description:"Experienced pilot capable of leading reconnaissance sorties.",gamification:{creditsMultiplier:1.05,scoreMultiplier:1.03,unlocks:["inventory_slot_1"]}},{id:"E4",code:"Spc4",title:"Specialist 4",tier:"Enlisted",minScore:12e3,color:"#94a3b8",patch:"▲",medals:1,pins:2,description:"Technical expert in specialized spacecraft systems.",gamification:{creditsMultiplier:1.08,scoreMultiplier:1.05,unlocks:["advanced_repair_discount"]}},{id:"E5",code:"Sgt",title:"Sergeant",tier:"NCO",minScore:25e3,color:"#22c55e",patch:"▲▲",medals:1,pins:3,description:"The backbone of the squadron. Leads tactical fireteams.",gamification:{creditsMultiplier:1.12,scoreMultiplier:1.07,unlocks:["squad_comm_slot"]}},{id:"E6",code:"TSgt",title:"Tech Sergeant",tier:"NCO",minScore:45e3,color:"#4ade80",patch:"▲▲▲",medals:2,pins:3,description:"Master of electronic warfare and fleet technical readiness.",gamification:{creditsMultiplier:1.18,scoreMultiplier:1.1,unlocks:["ew_discount","priority_market_listings"]}},{id:"E7",code:"MSgt",title:"Master Sergeant",tier:"NCO",minScore:75e3,color:"#16a34a",patch:"◆",medals:2,pins:4,description:"Senior non-commissioned officer overseeing wing operations.",gamification:{creditsMultiplier:1.25,scoreMultiplier:1.15,unlocks:["extra_inventory_slot"]}},{id:"O1",code:"2LT",title:"Second Lieutenant",tier:"Officer",minScore:12e4,color:"#38bdf8",patch:"★",medals:3,pins:4,description:"Entry-level commissioned officer. Commencing leadership of small flights.",gamification:{creditsMultiplier:1.3,scoreMultiplier:1.2,unlocks:["officer_market_access"]}},{id:"O2",code:"1LT",title:"First Lieutenant",tier:"Officer",minScore:18e4,color:"#0ea5e9",patch:"★★",medals:3,pins:5,description:"Seasoned combat leader with multiple confirmed mission successes.",gamification:{creditsMultiplier:1.4,scoreMultiplier:1.25,unlocks:["reduced_bounty_penalty"]}},{id:"O3",code:"CPT",title:"Captain",tier:"Officer",minScore:26e4,color:"#0284c7",patch:"★★★",medals:4,pins:5,description:"Squadron Commander. Responsible for mission-critical deployments.",gamification:{creditsMultiplier:1.6,scoreMultiplier:1.35,unlocks:["command_bonus_missions"]}},{id:"O4",code:"MAJ",title:"Major",tier:"Officer",minScore:38e4,color:"#facc15",patch:"★◆",medals:4,pins:6,description:"Tactical analyst and high-orbit deployment coordinator.",gamification:{creditsMultiplier:1.8,scoreMultiplier:1.5,unlocks:["increased_market_visibility"]}},{id:"O5",code:"LTC",title:"Lieutenant Colonel",tier:"Officer",minScore:55e4,color:"#fbbf24",patch:"★★◆",medals:5,pins:6,description:"Battalion-level commander managing multi-sector campaigns.",gamification:{creditsMultiplier:2,scoreMultiplier:1.7,unlocks:["elite_contracts"]}},{id:"O6",code:"COL",title:"Colonel",tier:"Officer",minScore:8e5,color:"#eab308",patch:"★★★◆",medals:5,pins:7,description:"Regimental leader. Commands entire Delta units.",gamification:{creditsMultiplier:2.2,scoreMultiplier:1.9,unlocks:["command_market_influence"]}},{id:"O7",code:"BG",title:"Brigadier General",tier:"Flag",minScore:12e5,color:"#f97316",patch:"✦",medals:6,pins:7,description:"First-tier Flag Officer. Strategic oversight of planetary defense.",gamification:{creditsMultiplier:2.5,scoreMultiplier:2.1,unlocks:["flagship_contracts"]}},{id:"O8",code:"MG",title:"Major General",tier:"Flag",minScore:18e5,color:"#fb923c",patch:"✦✦",medals:6,pins:8,description:"Force projection expert. Manages deep-space battle groups.",gamification:{creditsMultiplier:3,scoreMultiplier:2.4,unlocks:["strategic_bounties"]}},{id:"O9",code:"LTG",title:"Lieutenant General",tier:"Flag",minScore:26e5,color:"#f97316",patch:"✦✦✦",medals:7,pins:8,description:"High Command member. Architect of galactic security protocols.",gamification:{creditsMultiplier:3.5,scoreMultiplier:2.8,unlocks:["global_market_discount"]}},{id:"O10",code:"GEN",title:"Fleet General",tier:"Flag",minScore:4e6,color:"#ea580c",patch:"✦✦✦✦",medals:8,pins:9,description:"The pinnacle of military achievement. Supreme Fleet authority.",gamification:{creditsMultiplier:4,scoreMultiplier:3.2,unlocks:["fleet_commander_rewards"]}},{id:"CINC",code:"CINC",title:"Commander in Chief",tier:"Supreme",minScore:8e6,color:"#fde047",patch:"✪✪✪",medals:12,pins:12,description:"The President of the United Terran Coalition. The ultimate authority over all SpaceForce assets.",gamification:{creditsMultiplier:5,scoreMultiplier:4,unlocks:["creator_channel","legendary_contracts"]}}];function Md(s={}){const e=Number(s.totalScore||0),t=Number(s.highScore||0),n=Math.max(e,t);let i=il[0];for(const r of il)if(n>=r.minScore)i=r;else break;return i}const Sd=[{id:"orbital",name:"Orbital Warfare",code:"DELTA-9",icon:"🎯",effect:"Kinetic bombardment and heavy strike platforms.",imagePath:"assets/images/categories/asset_category_orbital.png",classification:"SECRET",category:"TECH WING"},{id:"electronic",name:"Electronic Warfare",code:"DELTA-3",icon:"📡",effect:"Signal denial, jamming, and EM pulse technology.",imagePath:"assets/images/categories/asset_category_electronic.png",classification:"SECRET",category:"TECH WING"},{id:"navigation",name:"Navigation Warfare",code:"DELTA-8",icon:"🦈",effect:"Advanced propulsion and GPS spoofing systems.",imagePath:"assets/images/categories/asset_category_navigation.png",classification:"CONFIDENTIAL",category:"TECH WING"},{id:"cyber",name:"Cyber Warfare",code:"DELTA-6",icon:"💻",effect:"Digital infiltration and virus injection protocols.",imagePath:"assets/images/categories/asset_category_cyber.png",classification:"TOP SECRET",category:"TECH WING"},{id:"sda",name:"Domain Awareness",code:"DELTA-2",icon:"👁️",effect:"Stealth detection and long-range orbital recon.",imagePath:"assets/images/categories/asset_category_sda.png",classification:"SECRET",category:"TECH WING"},{id:"missile",name:"Missile Warning",code:"DELTA-4",icon:"🛡️",effect:"Early warning systems and point-defense shields.",imagePath:"assets/images/categories/asset_category_missile.png",classification:"CONFIDENTIAL",category:"TECH WING"},{id:"comms",name:"Satellite Comms",code:"DELTA-8",icon:"🛰️",effect:"Secure constellation mesh-link and signal relay.",imagePath:"assets/images/categories/asset_category_comms.png",classification:"UNCLASSIFIED",category:"TECH WING"}],bd=[{id:"sys_omega_core",name:"OMEGA Singularity Core",designation:"AN/SLQ-99(V)1",category:"Core Processing",slot:"Core System",classification:"TOP SECRET",code:"999",icon:"☄️",effect:"+60% Fire Rate, +30% Damage",imagePath:"assets/images/systems/sys_omega_core.png",specs:{manufacturer:"Void Dynamics",power:"12.0 MW",mass:"450 kg",reliability:"94.2% MTBF"},gamification:{bountyMultiplier:1.6,marketMultiplier:1.2,spawnModifier:.15}},{id:"hull_vanguard_plus",name:"VANGUARD-X Frame",designation:"HULL-PRT-X",category:"Ship Hull",slot:"Hull",classification:"SECRET",code:"909",icon:"🏗️",effect:"Balanced +30% Hull Integrity, Sleek Profile",imagePath:"assets/images/aliens/asset_alien_vanguard.png",specs:{manufacturer:"SpaceForce R&D",power:"Passive",mass:"1,500 kg",reliability:"99.9% MTBF"},shipConfig:{type:"interceptor",attachmentPoints:{core:{pos:[0,.55,-.35],rot:[0,0,0],scale:[1,1,1]},engine:{pos:[0,-.25,1.25],rot:[1.5707963267948966,0,0],scale:[1,1,1]},shields:{pos:[0,.15,.05],rot:[0,0,0],scale:[1.05,.6,1.1]},tactical:{pos:[0,.55,.75],rot:[0,0,0],scale:[1,1,1]},cockpit:{pos:[0,.8,-1.15],rot:[0,0,3.141592653589793],scale:[1,1,1]},ammo:{pos:[-.9,-.2,0],rot:[0,0,0],scale:[1,1,1]},sub1:{pos:[1,-.2,.25],rot:[0,0,0],scale:[1,1,1]},sub2:{pos:[1,-.2,-.35],rot:[0,0,0],scale:[1,1,1]}}},gamification:{bountyMultiplier:1.1,marketMultiplier:1,spawnModifier:-.02}},{id:"sys_aegis_7",name:"AEGIS-7 Multi-Core",designation:"AN/SLQ-7(V)3",category:"Core Processing",slot:"Core System",classification:"SECRET",code:"047",icon:"🧠",effect:"+40% Fire Rate, +15% Recharge Rate",imagePath:"assets/images/systems/sys_aegis_7.png",specs:{manufacturer:"Lockheed Martin Space",power:"2.4 MW",mass:"850 kg",reliability:"99.7% MTBF"},gamification:{bountyMultiplier:1.15,marketMultiplier:.98,spawnModifier:.02}},{id:"sys_odin_kd",name:"ODIN Kinetic Driver",designation:"M-870 KEW System",category:"Orbital Strike Weapon",slot:"Core System",classification:"TOP SECRET",code:"112",icon:"🎯",effect:"Unlocks Orbital Strike Capability",imagePath:"assets/images/gallery/orbital warfare.jpg",specs:{manufacturer:"Raytheon Technologies",power:"8.5 MW Peak",mass:"1,200 kg",reliability:"98.2% MTBF"}},{id:"sys_viper_ew",name:"VIPER EW Suite",designation:"AN/ALQ-249(V)1",category:"Electronic Warfare",slot:"Core System",classification:"SECRET",code:"089",icon:"📡",effect:"Jamming Radius +50%, Enemy Lock -30%",imagePath:"assets/images/gallery/serpents.jpg",specs:{manufacturer:"Northrop Grumman",power:"1.8 MW",mass:"420 kg",reliability:"99.1% MTBF"}},{id:"ammo_plasma",name:"Plasma Cell Crate",designation:"AMC-PL-02",category:"Ammunition",slot:"Ammo Type",classification:"CONFIDENTIAL",code:"A02",icon:"📦",effect:"Primary Fire: +25% Damage, Green Tracers",imagePath:"assets/images/gallery/7.jpg",specs:{manufacturer:"Sol Munitions",count:"1,000 Units",mass:"120 kg",projectile:"High-Energy Plasma"}},{id:"ammo_ion",name:"Ion Core Crate",designation:"AMC-ION-05",category:"Ammunition",slot:"Ammo Type",classification:"SECRET",code:"A05",icon:"⚡",effect:"Primary Fire: Lowers Enemy Speed, Blue Tracers",imagePath:"assets/images/gallery/serpents.jpg",specs:{manufacturer:"Tesla Orbital",count:"800 Units",mass:"150 kg",projectile:"Charged Ions"}},{id:"ammo_vortex",name:"Vortex Shredder Crate",designation:"AMC-VX-09",category:"Ammunition",slot:"Ammo Type",classification:"TOP SECRET",code:"A09",icon:"🌀",effect:"Primary Fire: Small Area Damage, Blue Tracers",imagePath:"assets/images/effects/ammo_vortex.png",specs:{manufacturer:"Void Dynamics",count:"500 Units",mass:"200 kg",projectile:"Miniature Singularity"}},{id:"sub_iridium_plate",name:"Iridium Hull Plating",designation:"SUB-ARM-01",category:"Subsystem Upgrade",slot:"Subsystem",classification:"CONFIDENTIAL",code:"S01",icon:"💎",effect:"Armor Integrity +25%, Damage Mitigation +10%",imagePath:"assets/images/gallery/sentile.jpg",rarity:"Uncommon",specs:{manufacturer:"Vulcan Foundries",power:"Passive",mass:"340 kg",reliability:"99.9% MTBF"}},{id:"sub_flux_capacitor",name:"Flux Energy Capacitor",designation:"SUB-PWR-04",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"S04",icon:"🔋",effect:"Shield Recharge Rate +30%, Boost Cooldown -15%",imagePath:"assets/images/gallery/space comms.jpg",rarity:"Rare",specs:{manufacturer:"Tesla Orbital",power:"0.8 MW Draw",mass:"120 kg",reliability:"98.5% MTBF"}},{id:"sub_chrome_nozzle",name:"Hyper-Flow Injectors",designation:"SUB-PROP-09",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"S09",icon:"🔥",effect:"Max Speed +20%, Maneuverability +15%",imagePath:"assets/images/gallery/spaceforce sharks.jpg",rarity:"Rare",specs:{manufacturer:"Cochrane Propulsion",power:"1.2 MW Draw",mass:"85 kg",reliability:"97.2% MTBF"}},{id:"gen_void_barrier",name:"Void Barrier Gen",designation:"SHD-V2",category:"Defensive Systems",slot:"Shield Generator",classification:"SECRET",code:"S2",icon:"🛡️",effect:"+60% Shield Capacity",imagePath:"assets/images/gallery/orbital warfare.jpg",specs:{manufacturer:"Aegis Dynamics",power:"4.5 MW",mass:"300 kg",reliability:"99.9% MTBF"}},{id:"gen_pulsar",name:"Pulsar Shield",designation:"SHD-PUL-01",category:"Defensive Systems",slot:"Shield Generator",classification:"CONFIDENTIAL",code:"P01",icon:"✨",effect:"+30% Shield Capacity, Fast Recharge",imagePath:"assets/images/gallery/space comms.jpg",specs:{manufacturer:"Raytheon",power:"3.2 MW",mass:"200 kg",reliability:"98.5% MTBF"}},{id:"eng_warp_drive",name:"Warp-Pulse Drive",designation:"ENG-WP-04",category:"Propulsion",slot:"Engine System",classification:"SECRET",code:"W04",icon:"🚀",effect:"+40% Speed, +20% Maneuverability",imagePath:"assets/images/systems/eng_warp_drive.png",specs:{manufacturer:"Cochrane Propulsion",power:"10 MW",mass:"600 kg",reliability:"95% MTBF"}},{id:"tac_oracle",name:"Oracle Targeter",designation:"TAC-ORC-9",category:"Targeting",slot:"Tactical Suite",classification:"TOP SECRET",code:"T99",icon:"🎯",effect:"+50% Critical Damage",imagePath:"assets/images/gallery/ghosts.jpg",specs:{manufacturer:"DSI Black Ops",power:"1.5 MW",mass:"50 kg",reliability:"100% MTBF"}},{id:"avi_link",name:"Neuro-Link Interface",designation:"AVI-NX-1",category:"Avionics",slot:"Avionics",classification:"SECRET",code:"A01",icon:"🧠",effect:"+20% Fire Rate, Auto-Aim Assist",imagePath:"assets/images/aliens/asset_alien_nordic.png",specs:{manufacturer:"Helix Biotech",power:"0.5 MW",mass:"10 kg",reliability:"99.2% MTBF"}},{id:"hull_titan",name:"TITAN Heavy Hull",designation:"HULL-HVY-9",category:"Ship Hull",slot:"Hull",classification:"SECRET",code:"901",icon:"⛴️",effect:"Unlocks Bomber Class (High Armor, Low Speed)",imagePath:"assets/images/gallery/orbital warfare.jpg",specs:{manufacturer:"Ironworks Inc",power:"Passive",mass:"4,500 kg",reliability:"99.9% MTBF"},shipConfig:{type:"bomber",attachmentPoints:{core:{pos:[0,.65,-.2],rot:[0,0,0],scale:[1.25,1.25,1.25]},engine:{pos:[0,-.35,1.55],rot:[1.5707963267948966,0,0],scale:[1.2,1.2,1.2]},shields:{pos:[0,.2,.2],rot:[0,0,0],scale:[1.25,.75,1.35]},tactical:{pos:[0,.7,1.05],rot:[0,0,0],scale:[1.2,1.1,1.2]},cockpit:{pos:[0,.85,-1.25],rot:[0,0,3.141592653589793],scale:[1.15,1,1.15]},ammo:{pos:[-1.1,-.3,.15],rot:[0,0,0],scale:[1.15,1.15,1.15]},sub1:{pos:[1.2,-.25,.5],rot:[0,0,0],scale:[1.2,1.2,1.2]},sub2:{pos:[1.2,-.25,-.25],rot:[0,0,0],scale:[1.2,1.2,1.2]}}}},{id:"hull_spectre",name:"SPECTRE Stealth Hull",designation:"HULL-STL-X",category:"Ship Hull",slot:"Hull",classification:"TOP SECRET",code:"902",icon:"✈️",effect:"Unlocks Scout Class (High Speed, Low Armor)",imagePath:"assets/images/gallery/ghosts.jpg",specs:{manufacturer:"Void Works",power:"Passive",mass:"800 kg",reliability:"98.5% MTBF"},shipConfig:{type:"scout",attachmentPoints:{core:{pos:[0,.45,-.45],rot:[0,0,0],scale:[.9,.9,.9]},engine:{pos:[0,-.15,1.05],rot:[1.5707963267948966,0,0],scale:[.9,.9,.9]},shields:{pos:[0,.1,0],rot:[0,0,0],scale:[.95,.55,1]},tactical:{pos:[0,.5,.6],rot:[0,0,0],scale:[.9,.9,.9]},cockpit:{pos:[0,.7,-1],rot:[0,0,3.141592653589793],scale:[.9,.9,.9]},ammo:{pos:[-.75,-.1,0],rot:[0,0,0],scale:[.85,.85,.85]},sub1:{pos:[.85,-.1,.2],rot:[0,0,0],scale:[.85,.85,.85]},sub2:{pos:[.85,-.1,-.3],rot:[0,0,0],scale:[.85,.85,.85]}}}},{id:"hull_vanguard",name:"VANGUARD Prototype",designation:"HULL-PRT-0",category:"Ship Hull",slot:"Hull",classification:"SECRET",code:"905",icon:"🚀",effect:"Unlocks Prototype Model (Balanced Stats)",imagePath:"assets/images/gallery/spaceforce sharks.jpg",specs:{manufacturer:"SpaceForce R&D",power:"Passive",mass:"1,200 kg",reliability:"99.0% MTBF"},shipConfig:{type:"interceptor",attachmentPoints:{core:{pos:[0,.55,-.35],rot:[0,0,0],scale:[1,1,1]},engine:{pos:[0,-.25,1.25],rot:[1.5707963267948966,0,0],scale:[1,1,1]},shields:{pos:[0,.15,.05],rot:[0,0,0],scale:[1.05,.6,1.1]},tactical:{pos:[0,.55,.75],rot:[0,0,0],scale:[1,1,1]},cockpit:{pos:[0,.8,-1.15],rot:[0,0,3.141592653589793],scale:[1,1,1]},ammo:{pos:[-.9,-.2,0],rot:[0,0,0],scale:[1,1,1]},sub1:{pos:[1,-.2,.25],rot:[0,0,0],scale:[1,1,1]},sub2:{pos:[1,-.2,-.35],rot:[0,0,0],scale:[1,1,1]}}}},{id:"sys_sentinel_array",name:"SENTINEL Scan Array",designation:"AN/APY-12(V)4",category:"Intelligence Systems",slot:"Core System",classification:"SECRET",code:"204",icon:"👁️",effect:"+20% Damage, +15% Score Multiplier",imagePath:"assets/images/systems/sys_sentinel_array.png",specs:{manufacturer:"DSI Black Ops",power:"1.2 MW",mass:"320 kg",reliability:"99.9% MTBF"}},{id:"sys_thor_strike",name:"THOR Hammer Link",designation:"M-990 KEW-II",category:"Orbital Strike System",slot:"Core System",classification:"TOP SECRET",code:"888",icon:"🔨",effect:"+50% Damage, Unlocks Thor's Hammer Protocol",imagePath:"assets/images/gallery/orbital warfare.jpg",specs:{manufacturer:"Asgardian Vanguard",power:"12 MW Peak",mass:"2,100 kg",reliability:"97.5% MTBF"}},{id:"sub_quantum_buffer",name:"Quantum Reality Anchor",designation:"SUB-QNT-01",category:"Subsystem Upgrade",slot:"Subsystem",classification:"TOP SECRET",code:"S77",icon:"⚛️",rarity:"Epic",effect:"Grants Auto-Evasion, +10% Shield Cap",imagePath:"assets/images/systems/sub_quantum_anchor.png",specs:{manufacturer:"Builders Foundation",power:"Sub-Spatial",mass:"0.01 kg",reliability:"Unknown"}},{id:"sub_cryo_core",name:"Cryo-Liquid Cooler",designation:"SUB-THRM-05",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"S22",icon:"❄️",rarity:"Rare",effect:"+35% Fire Rate, Prevents Heat Decay",imagePath:"assets/images/gallery/5.jpg",specs:{manufacturer:"Helix Lab-6",power:"0.5 MW",mass:"180 kg",reliability:"98.8% MTBF"}},{id:"sub_stellar_sail",name:"Solar-Wind Injector",designation:"SUB-PROP-X1",category:"Subsystem Upgrade",slot:"Subsystem",classification:"CONFIDENTIAL",code:"S99",icon:"⛵",rarity:"Uncommon",effect:"+25% Speed, +20% Maneuverability",imagePath:"assets/images/backgrounds/2.webp",specs:{manufacturer:"Cochrane Propulsion",power:"Ambient",mass:"45 kg",reliability:"99.5% MTBF"}},{id:"sub_plasma_collector",name:"Plasma Fuel Funnel",designation:"SUB-ECON-02",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"M01",icon:"🔋",rarity:"Rare",effect:"+40% UNI Credit Multiplier, -5% Max Speed",imagePath:"assets/images/systems/sub_plasma_collector.png",specs:{manufacturer:"Crimson Salvage Corp",power:"0.2 MW",mass:"90 kg",reliability:"94.0% MTBF"}},{id:"sys_hyper_processor",name:"Hyper-Tasking CPU",designation:"AN/UYK-88",category:"Core Processing",slot:"Core System",classification:"TOP SECRET",code:"CPU-X",icon:"🧠",effect:"+25% Score Multiplier, +10% Fire Rate",imagePath:"assets/images/systems/sys_hyper_processor.png",specs:{manufacturer:"Void Dynamics",power:"5.5 MW",mass:"12 kg",reliability:"99.99% MTBF"}},{id:"sub_neutron_plating",name:"Neutron Hull Plating",designation:"SUB-HULL-12",category:"Subsystem Upgrade",slot:"Subsystem",classification:"CONFIDENTIAL",code:"S12",icon:"🛡️",rarity:"Common",effect:"+30% Armor Integrity, +10% Score Multiplier",imagePath:"assets/images/systems/sub_neutron_plating.png",specs:{manufacturer:"Vulcan Foundries",power:"Passive",mass:"400 kg",reliability:"100% MTBF"}},{id:"sub_nebula_shield",name:"Ionized Dust Shroud",designation:"SUB-DEF-44",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"S44",icon:"🌫️",rarity:"Rare",effect:"+25% Shield Capacity, -10% Speed",imagePath:"assets/images/backgrounds/4.avif",specs:{manufacturer:"Deep Space R&D",power:"2.1 MW",mass:"650 kg",reliability:"98.2% MTBF"}},{id:"mkt_holo_trade_orb",name:"Holo-Trade Orb",designation:"MKT-HTO-01",category:"Market Exclusive",slot:"Subsystem",classification:"CONFIDENTIAL",code:"M01",icon:"🟢",rarity:"Epic",effect:"Grants temporary market price visibility and +10% sell value for 3 sorties",imagePath:"assets/images/market/market_holo_trade_orb.png",specs:{manufacturer:"Mercury Exchange",power:"Passive",mass:"0.8 kg",reliability:"99.0% MTBF"}},{id:"mkt_ancient_relic",name:"Precursor Relic Shard",designation:"MKT-PRS-07",category:"Artifact",slot:"Subsystem",classification:"TOP SECRET",code:"M07",icon:"🔶",rarity:"Legendary",effect:"Unlocks a hidden Codex entry and grants +50% score for 60s once per mission",imagePath:"assets/images/market/market_precursor_relic.png",specs:{provenance:"Unknown",power:"Unknown",mass:"0.02 kg",condition:"Stable (Ancient tech)"}},{id:"mkt_ai_core",name:"Ledger AI Core (Limited)",designation:"MKT-AIC-03",category:"Utility",slot:"Avionics",classification:"SECRET",code:"M03",icon:"🤖",rarity:"Rare",effect:"Increases credits multiplier by +30% and provides brief AI hints in Hangar",imagePath:"assets/images/market/market_ai_core.png",specs:{manufacturer:"Helix Syndicate (Black Ops)",power:"0.4 MW",mass:"6 kg",reliability:"97.5% MTBF"}}],ox=Object.freeze(Object.defineProperty({__proto__:null,TECH_CATEGORIES:Sd,militarySystems:bd},Symbol.toStringTag,{value:"Module"}));class bs{constructor(e){this.modalId=e}async open(){fi(this.modalId,!0),await this.load()}close(){fi(this.modalId,!1)}async load(){}}function lx(s,{useHueGradient:e=!0,colors:t=null,size:n={width:"100%",height:"12px"}}={}){const i=document.createElement("div");if(e){const r=s*70%360;i.style.cssText=`
            width: ${n.width};
            height: ${n.height};
            background: linear-gradient(90deg, hsl(${r},70%,50%) 0%, hsl(${r},70%,80%) 50%, hsl(${r},70%,50%) 100%);
            border: 1px solid #000;
            box-shadow: inset 0 0 2px rgba(255,255,255,0.3);
            border-radius: 1px;
        `}else if(t&&t.length>0){const r=t[s%t.length];i.style.cssText=`
            width: ${n.width};
            height: ${n.height};
            background: ${r};
            border: 1px solid rgba(0,0,0,0.3);
            box-shadow: inset 0 0 1px rgba(255,255,255,0.2);
            border-radius: 1px;
        `}return i}function wd(s,{gridCols:e=4,gap:t="4px",maxWidth:n="160px",useHueGradient:i=!0,colors:r=null}={}){const a=document.createElement("div");a.style.cssText=`
        display: grid;
        grid-template-columns: repeat(${e}, 1fr);
        gap: ${t};
        max-width: ${n};
    `;for(let o=0;o<s;o++){const l=lx(o,{useHueGradient:i,colors:r});a.appendChild(l)}return a}function cx(s,{gap:e="6px",size:t="10px"}={}){const n=document.createElement("div");n.style.cssText=`
        display: flex;
        gap: ${e};
        flex-wrap: wrap;
    `;for(let i=0;i<s;i++){const r=document.createElement("div");r.style.cssText=`
            width: ${t};
            height: ${t};
            border-radius: 50%;
            background: radial-gradient(circle at 30% 30%, #fff 0%, #ffd700 50%, #b8860b 100%);
            box-shadow: 0 1px 2px rgba(0,0,0,0.5);
        `,n.appendChild(r)}return n}const Pr={updateTitle(s,e){s&&(s.innerText=e.title,s.style.color=e.color)},updatePatch(s,e){s&&(s.innerText=e.patch,s.style.color=e.color,s.style.textShadow=`0 0 15px ${e.color}`)},updateMedals(s,e){if(!s)return;if(s.innerHTML="",e.medals===0){s.innerHTML='<span style="color:#444; font-size:10px;">NO MEDALS AWARDED</span>';return}const t=wd(e.medals,{useHueGradient:!0});s.appendChild(t)},updatePins(s,e){if(!s)return;if(s.innerHTML="",e.pins===0){s.innerHTML='<span style="color:#444; font-size:10px;">NO CAMPAIGN PINS</span>';return}const t=cx(e.pins);s.appendChild(t)}};class hx extends bs{constructor(){super("codex-modal")}init(){this.load()}async load(){await this.loadCodexSections()}async loadCodexSections(){const e=[{id:"codex-ranks",path:"src/ui/codex-ranks.html",after:()=>this.renderRankGrid()},{id:"codex-systems",path:"src/ui/codex-systems.html",after:()=>this.renderSystemsGrid("all")},{id:"codex-factions",path:"src/ui/codex-factions.html"},{id:"codex-xenology",path:"src/ui/codex-xenology.html"}];for(const t of e){const n=document.getElementById(t.id);if(n)try{const i=await fetch(t.path).then(r=>r.text());n.innerHTML=i,t.after&&t.after()}catch(i){console.error(`Failed to load codex file: ${t.path}`,i)}}Al("codex-tab","active",t=>{document.querySelectorAll(".codex-section").forEach(r=>r.style.display="none");const i=document.getElementById(`codex-${t}`);i&&(i.style.display="block")}),document.addEventListener("click",t=>{if(t.target.classList.contains("codex-system-filter")){const n=t.target;document.querySelectorAll(".codex-system-filter").forEach(a=>a.classList.remove("active")),n.classList.add("active");const r=n.getAttribute("data-filter");this.renderSystemsGrid(r)}})}renderSystemsGrid(e="all"){const t=document.getElementById("codex-system-grid");if(!t)return;t.innerHTML="",bd.filter(i=>e==="all"?!0:e==="main"?!i.category.includes("Subsystem")&&!i.category.includes("Hull"):e==="subsystem"?i.category.includes("Subsystem"):e==="hull"?i.category.includes("Hull"):!0).forEach(i=>{const r=Li(i,{actionText:"ANALYZE",imageUtil:Zr});t.appendChild(r)})}renderRankGrid(){const e=document.getElementById("rank-grid");e&&(e.innerHTML="",il.forEach(t=>{const n=document.createElement("div");n.classList.add("card-base","rank-card"),n.style.cssText=`
                border-left: 4px solid ${t.color};
                display: flex;
                flex-direction: column;
                gap: 12px;
                transition: transform 0.2s, background 0.2s;
                position: relative;
                overflow: hidden;
            `;const i=wd(t.medals,{gridCols:5,gap:"2px",maxWidth:"100%",useHueGradient:!1,colors:["#f00","#00f","#ff0","#0f0","#f0f"]}),r=document.createElement("div");r.style.cssText="display:flex; justify-content:space-between; align-items:start;";const a=document.createElement("div"),o=document.createElement("div");o.style.cssText=`font-size:10px; color:${t.color}; font-weight:bold; text-transform:uppercase; letter-spacing:1px;`,o.innerText=`${t.tier} // ${t.code}`;const l=document.createElement("div");l.style.cssText="font-size:18px; color:#fff; font-weight:bold; margin-top:2px;",l.innerText=t.title,a.appendChild(o),a.appendChild(l);const c=document.createElement("div");c.style.cssText=`font-size:32px; color:${t.color}; text-shadow:0 0 10px ${t.color}66;`,c.innerText=t.patch,r.appendChild(a),r.appendChild(c);const h=document.createElement("div");h.style.cssText="color:#888; font-size:12px; line-height:1.4; min-height:3em;",h.innerText=t.description||"";const d=document.createElement("div");d.style.cssText="display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:8px; border-top:1px solid rgba(255,255,255,0.05);";const u=document.createElement("div");u.style.cssText="font-size:10px; color:#0ff; font-family:monospace;",u.innerText=`REQ: ${t.minScore.toLocaleString()}`,d.appendChild(u),d.appendChild(i),n.appendChild(r),n.appendChild(h),n.appendChild(d),e.appendChild(n)}))}}function dx(s,e,t,{clear:n=!0,gridClass:i="grid-container",emptyMessage:r="No items to display"}={}){if(s){if(n&&(s.innerHTML=""),e.length===0){s.innerHTML=`<div style="color:#888; text-align:center; padding:40px; font-style:italic;">${r}</div>`;return}i&&s.classList.add(i),e.forEach(a=>{try{const o=t(a);o&&s.appendChild(o)}catch(o){console.error("GridRenderer: Error rendering item",a,o)}})}}function ux(s,e,t,{clear:n=!0,emptyMessage:i="No entries to display",spacing:r="8px"}={}){dx(s,e,t,{clear:n,gridClass:"list-container",emptyMessage:i}),s&&r&&(s.style.display="flex",s.style.flexDirection="column",s.style.gap=r)}function fx(s,{rankColor:e="#888",highlightTopN:t=3}={}){const{rank:n,label:i,value:r}=s;let a=e;n===1&&(a="#ffd700"),n===2&&(a="#c0c0c0"),n===3&&(a="#cd7f32");const o=document.createElement("div");o.style.cssText=`
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 24px;
        background: rgba(22,47,47,${n<=t?"0.6":"0.3"});
        border: 1px solid rgba(255,255,255,0.1);
        border-left: 3px solid ${a};
        border-radius: 4px;
        transition: background 0.2s;
    `;const l=document.createElement("div");l.style.cssText="display: flex; align-items: center; gap: 20px;";const c=document.createElement("div");c.style.cssText=`font-size: 24px; font-weight: bold; color: ${a}; min-width: 40px;`,c.innerText=`#${n}`;const h=document.createElement("div");h.style.cssText="color: #fff; font-size: 18px; font-weight: 500;",h.innerText=i,l.appendChild(c),l.appendChild(h);const d=document.createElement("div");return d.style.cssText="color: #0ff; font-size: 24px; font-weight: bold;",d.innerText=r,o.appendChild(l),o.appendChild(d),o.addEventListener("mouseenter",()=>{o.style.background=`rgba(22,47,47,${n<=t?"0.8":"0.5"})`}),o.addEventListener("mouseleave",()=>{o.style.background=`rgba(22,47,47,${n<=t?"0.6":"0.3"})`}),o}class px extends bs{constructor(){super("leaderboard-modal")}async load(){await this.loadGlobalLeaderboard()}async loadGlobalLeaderboard(){const e=document.getElementById("global-leaderboard");if(e){e.innerHTML='<div style="color:#0ff; text-align:center; padding:40px;">Loading...</div>';try{const n=(await Oe.getAllScores()).slice(0,20);ux(e,n,(i,r)=>{const a=r+1;return fx({rank:a,label:i.username,value:i.score.toLocaleString()})},{emptyMessage:"No missions recorded yet. Fly a sortie to appear on the Top Pilots board."})}catch(t){console.error("Failed to load leaderboard:",t),e.innerHTML='<div style="color:#ff0055; text-align:center; padding:40px;">Failed to load leaderboard</div>'}}}}function Ed(s,e,{text:t=!1,html:n=!1,styles:i=null,classList:r=null,attributes:a=null,format:o=null}={}){const l=document.getElementById(s);if(!l)return console.warn(`Element with id "${s}" not found`),null;let c=e;return o&&typeof o=="function"&&(c=o(e)),n?l.innerHTML=c:t||typeof c=="string"?l.innerText=c:typeof c=="number"&&(l.innerText=c.toLocaleString()),i&&Object.assign(l.style,i),r&&(Array.isArray(r.add)&&l.classList.add(...r.add),Array.isArray(r.remove)&&l.classList.remove(...r.remove),typeof r.toggle=="string"&&l.classList.toggle(r.toggle)),a&&Object.entries(a).forEach(([h,d])=>{d===null?l.removeAttribute(h):l.setAttribute(h,d)}),l}function mx(s,{format:e="number",styles:t=null}={}){const n=i=>{switch(e){case"number":return typeof i=="number"?i.toLocaleString():i;case"percentage":return`${i}%`;case"currency":return`${i.toLocaleString()} UNI`;default:return i}};Object.entries(s).forEach(([i,r])=>{Ed(i,r,{text:!0,format:n,styles:t})})}class gx extends bs{constructor(){super("profile-modal")}async load(){await this.loadProfileStats()}async loadProfileStats(){try{const e=await Oe.getUserStats(),t=Md(e);Pr.updateTitle(document.getElementById("rank-title"),t),Pr.updatePatch(document.getElementById("rank-patch"),t),Pr.updateMedals(document.getElementById("rank-medals"),t),Pr.updatePins(document.getElementById("rank-pins"),t),mx({"stat-total-games":e.totalGames||0,"stat-high-score":e.highScore||0,"stat-total-kills":e.totalKills||0,"stat-total-score":e.totalScore||0},{format:"number"});const n=await Oe.getAccount();Ed("pilot-credits-modal",n.balance,{format:l=>l.toLocaleString()});const i=await Oe.getEquipped(),r=new Set(Object.values(i||{}).filter(Boolean).map(l=>l?.id).filter(Boolean)),a=await Oe.getInventory(),o=document.getElementById("pilot-inventory-list");o&&(o.innerHTML="",a.length===0?o.innerHTML='<div style="color:#555; font-style:italic;">No upgrades installed. Visit the Market.</div>':a.forEach(l=>{const c=document.createElement("div");if(c.classList.add("card-base","card-hover"),c.style.position="relative",c.innerHTML=`
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="font-size:20px;">${l.item_data?.icon||"📦"}</div>
                                <div style="overflow:hidden;">
                                    <div class="text-primary" style="font-size:12px; font-weight:bold; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${l.item_data?.name||"System"}</div>
                                    <div class="text-muted" style="font-size:10px;">${l.item_data?.category||"Upgrade"}</div>
                                </div>
                            </div>
                        `,l?.id&&r.has(l.id)){const h=document.createElement("div");h.innerText="EQUIPPED",h.style.cssText="position:absolute; right:10px; top:10px; font-size:9px; padding:2px 6px; border-radius:3px; border:1px solid rgba(6,249,249,0.35); color:#0ff; background:rgba(0,255,255,0.08); font-family:Orbitron; letter-spacing:1px;",h.style.pointerEvents="none",c.appendChild(h)}o.appendChild(c)}))}catch(e){console.error("Failed to load profile stats:",e)}}}class _x{constructor(e){this.game=e}init(){const e=document.getElementById("settings-btn"),t=document.getElementById("settings-modal"),n=document.getElementById("close-settings"),i=document.getElementById("camera-btn"),r=document.getElementById("leaderboard-toggle-btn"),a=document.getElementById("gyro-toggle"),o=document.getElementById("touch-toggle"),l=document.getElementById("mouse-toggle"),c=document.getElementById("brightness-slider"),h=document.getElementById("crt-toggle"),d=document.getElementById("bloom-toggle"),u=(g,_)=>{if(!g)return;const p=ge.getState();g.innerText=p[_]?"ON":"OFF",g.classList.toggle("active",!!p[_])};if(e&&t&&e.addEventListener("click",()=>{console.log("Settings button clicked"),t.classList.add("open")}),n&&t&&n.addEventListener("click",()=>t.classList.remove("open")),i&&this.game&&typeof this.game.toggleCameraMode=="function"&&i.addEventListener("click",()=>this.game.toggleCameraMode()),r&&r.addEventListener("click",()=>{const g=document.getElementById("leaderboard");if(!g)return;const _=g.style.display==="block";g.style.display=_?"none":"block",g.dataset.open=(!_).toString()}),a&&a.addEventListener("click",()=>{console.log("Gyro toggle pressed"),this.handleGyroToggle()}),o&&o.addEventListener("click",()=>{ge.dispatch({type:Ce.TOGGLE_TOUCH}),u(o,"touchControls")}),l&&l.addEventListener("click",()=>{ge.dispatch({type:Ce.TOGGLE_MOUSE}),u(l,"mouseControls")}),u(a,"gyroEnabled"),u(o,"touchControls"),u(l,"mouseControls"),c){if(this.game.rendererManager){c.value=this.game.rendererManager.renderer.toneMappingExposure;const g=document.getElementById("brightness-value");g&&(g.innerText=c.value)}c.addEventListener("input",g=>{const _=parseFloat(g.target.value),p=document.getElementById("brightness-value");p&&(p.innerText=_.toFixed(2)),this.game.rendererManager&&this.game.rendererManager.setBrightness(_)})}h&&(h.addEventListener("click",()=>{const g=document.querySelector(".crt-static-overlay"),_=document.querySelector(".scanline-moving");g.style.display!=="none"?(g.style.display="none",_.style.display="none",h.innerText="OFF",h.classList.remove("active")):(g.style.display="block",_.style.display="block",h.innerText="ON",h.classList.add("active"))}),h.classList.add("active"),h.innerText="ON"),d&&(d.addEventListener("click",()=>{if(this.game.rendererManager){const g=!this.game.rendererManager.bloomPass.enabled;this.game.rendererManager.toggleBloom(g),d.innerText=g?"ON":"OFF",d.classList.toggle("active",g)}}),this.game.rendererManager&&(this.game.rendererManager.toggleBloom(!0),d.innerText="ON",d.classList.add("active")));const f=document.getElementById("restore-settings-btn");f&&f.addEventListener("click",()=>{confirm("Reset simulation parameters to factory standards?")&&location.reload()})}handleGyroToggle(){ge.getState().gyroAvailable?ge.dispatch({type:Ce.TOGGLE_GYRO}):typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"?DeviceOrientationEvent.requestPermission().then(t=>{t==="granted"&&(ge.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0}),ge.dispatch({type:Ce.TOGGLE_GYRO}))}).catch(console.error):(ge.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0}),ge.dispatch({type:Ce.TOGGLE_GYRO}))}}class yx extends bs{constructor(){super("factions-modal")}async open(){const e=await Oe.getSubFaction();e&&mn(async()=>{const{store:t,actions:n}=await Promise.resolve().then(()=>Za);return{store:t,actions:n}},void 0,import.meta.url).then(({store:t,actions:n})=>{t.dispatch({type:n.SET_SUBFACTION,payload:e})}),await super.open()}async load(){await this.loadFactions()}async loadFactions(){const e=document.getElementById("faction-list");if(!e)return;const t=await Oe.getFactionStandings(),i=(await mn(async()=>{const{store:o}=await Promise.resolve().then(()=>Za);return{store:o}},void 0,import.meta.url)).store.getState().subFaction;e.innerHTML="",Object.values(Rl).forEach(o=>{const l=t[o.id]||0,c=Il(l),h=document.createElement("div");h.style.cssText=`
                background: rgba(22,47,47,0.3);
                border: 1px solid rgba(255,255,255,0.05);
                border-left: 4px solid ${o.color};
                border-radius: 4px;
                padding: 20px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                transition: all 0.2s;
            `,h.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:start;">
                    <div style="display:flex; gap:12px; align-items:center;">
                        <span style="font-size:24px;">${o.icon}</span>
                        <div>
                            <div style="color:#fff; font-weight:bold; text-transform:uppercase;">${o.name}</div>
                            <div style="font-size:10px; color:${o.color}; opacity:0.8;">Status: ${c.label}</div>
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size:18px; font-weight:bold; color:${l>=0?"#4ade80":"#ef4444"};">${l}</div>
                        <div style="font-size:9px; color:#555; text-transform:uppercase;">Reputation</div>
                    </div>
                </div>
                
                <div style="background:rgba(0,0,0,0.2); height:6px; border-radius:3px; overflow:hidden;">
                    <div style="width:${(l+100)/200*100}%; height:100%; background:${o.color};"></div>
                </div>

                <div style="font-size:11px; color:#aaa; line-height:1.4;">${o.description}</div>
                
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:10px;">
                    <div style="color:#4ade80;"><strong>Benefits:</strong><br>${o.benefits}</div>
                    <div style="color:#ef4444;"><strong>Risks:</strong><br>${o.risks}</div>
                </div>

                <div style="border-top:1px solid rgba(255,255,255,0.05); padding-top:10px;">
                    <div style="font-size:10px; color:#888; text-transform:uppercase; margin-bottom:5px;">Sub-Factions & Specialties:</div>
                    <div style="display:flex; flex-direction:column; gap:5px;">
                        ${o.subFactions.map(d=>{const u=i&&i.subId===d.id,f=l>=10;return`
                                <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:6px 10px; border-radius:2px; border:1px solid ${u?o.color:"rgba(255,255,255,0.1)"};">
                                    <div>
                                        <div style="color:#fff; font-size:11px; font-weight:bold;">${d.name}</div>
                                        <div style="color:${o.color}; font-size:9px; opacity:0.8;">${d.perk}</div>
                                    </div>
                                    <button class="join-sub-btn" 
                                            data-faction="${o.id}" 
                                            data-sub="${d.id}"
                                            data-perk="${d.perk}"
                                            style="font-family:'Orbitron'; font-size:9px; padding:4px 8px; cursor:${f&&!u?"pointer":"not-allowed"}; background:${u?o.color:"transparent"}; color:${u?"#000":"#888"}; border:1px solid ${u?"transparent":"#444"};"
                                            ${!f||u?"disabled":""}>
                                        ${u?"ACTIVE":f?"ENLIST":"LOCKED"}
                                    </button>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `,e.appendChild(h)}),e.querySelectorAll(".join-sub-btn").forEach(o=>{o.onclick=async l=>{const c=l.currentTarget.getAttribute("data-faction"),h=l.currentTarget.getAttribute("data-sub"),d=l.currentTarget.getAttribute("data-perk"),u={factionId:c,subId:h,perk:d};await Oe.saveSubFaction(u);const{store:f,actions:g}=await mn(async()=>{const{store:_,actions:p}=await Promise.resolve().then(()=>Za);return{store:_,actions:p}},void 0,import.meta.url);if(f.dispatch({type:g.SET_SUBFACTION,payload:u}),this.loadFactions(),window.game&&window.game.player){const _=Object.values(f.getState().equipped).filter(Boolean);window.game.player.applyLoadout(_,u)}}});const a=document.getElementById("political-news");if(a){const o=["SpaceForce increases patrols in Crimson-adjacent sectors. Tensions high.","Helix Syndicate stock surges following 'unexplained' DSI data breach.","Asgardian Vanguard signs mutual defense pact with Atlantic Federation.","Rumors of Ancient technology discovery causing a diplomatic scramble.","Crimson Void raiders spotted near Saturn Belt; civilian vessels warned."];a.innerText=`"${o[Math.floor(Math.random()*o.length)]}"`}}}function Td(s,e,t=""){const n=(s.item_data?.category||"").toLowerCase(),i=(s.item_data?.name||"").toLowerCase(),r=(t||"").toLowerCase();if(r&&!i.includes(r)&&!n.includes(r))return!1;if(e==="all")return!0;const a={orbital:()=>n.includes("orbital")||i.includes("odin")||i.includes("thor")||n.includes("strike"),electronic:()=>n.includes("electronic")||n.includes("electromagnetic")||i.includes("viper")||i.includes("serpent"),cyber:()=>n.includes("cyber")||i.includes("chimera")||i.includes("oracle"),navigation:()=>n.includes("navigation")||n.includes("propulsion")||i.includes("shark")||i.includes("warp"),sda:()=>n.includes("space domain")||n.includes("stealth")||n.includes("recon")||i.includes("ghost")||i.includes("argus"),missile:()=>n.includes("missile")||n.includes("warning")||i.includes("sentinel")||i.includes("aegis"),comms:()=>n.includes("satellite")||n.includes("communications")||i.includes("constellation")||i.includes("phoenix"),hull:()=>n.includes("hull")||i.includes("hull"),subsystem:()=>n.includes("subsystem")};return a[e]?a[e]():!0}const yh=Object.freeze(Object.defineProperty({__proto__:null,matchesMarketFilter:Td},Symbol.toStringTag,{value:"Module"}));class xx extends bs{constructor(){super("loadout-modal"),this.scene=null,this.camera=null,this.renderer=null,this.shipMesh=null,this.moduleVisuals=null,this.loader=new dd,this.currentSlot=null,this.tempEquipped={},this.currentPage="dashboard",this.overrideActive=!1,this.currentCategoryFilter="all"}async load(){this.tempEquipped={...ge.getState().equipped},this.mountPages(),this.initPreview(),this.setupNavigation(),this.setupOverrideToggle(),this.setupPageButtons(),this.renderSlots(),this.updatePreviewStats(),this.updateBalance(),this.switchPage("dashboard")}close(){if(super.close(),this.renderer){this.renderer.dispose();const e=document.getElementById("ship-preview-container");e&&(e.innerHTML=""),this.renderer=null}}mountPages(){const e=document.getElementById("designer-pages-host");if(!e)return;["dashboard","slots","inventory","market","config"].forEach(n=>{const i=document.getElementById(`designer-page-${n}`);i&&i.parentElement!==e&&e.appendChild(i)})}setupPageButtons(){const e=document.getElementById("back-to-slots-from-inv");e&&(e.onclick=()=>this.switchPage("slots"));const t=document.getElementById("back-to-slots-from-market");t&&(t.onclick=()=>this.switchPage("slots"));const n=document.getElementById("revert-designer-btn");n&&(n.onclick=async()=>{this.tempEquipped={...ge.getState().equipped},this.currentSlot=null;const i=document.getElementById("active-slot-hint");i&&(i.innerText="SLOT: DASHBOARD"),this.renderSlots(),await this.updateShipPreview(),this.updatePreviewStats(),this.switchPage("dashboard")})}initPreview(){const e=document.getElementById("ship-preview-container");if(!e||this.renderer)return;this.scene=new Gh,this.camera=new qt(40,e.clientWidth/e.clientHeight,.1,1e3),this.camera.position.set(12,6,12),this.camera.lookAt(0,0,0),this.renderer=new ld({antialias:!0,alpha:!0}),this.renderer.setSize(e.clientWidth,e.clientHeight),this.renderer.setPixelRatio(window.devicePixelRatio),e.appendChild(this.renderer.domElement);const t=new qo(16777215,.8);this.scene.add(t);const n=new vt(65535,2.5);n.position.set(5,15,5),this.scene.add(n),this.updateShipPreview();const i=()=>{this.renderer&&(requestAnimationFrame(i),this.shipMesh&&(this.shipMesh.rotation.y+=.005),this.renderer.render(this.scene,this.camera))};i()}setupNavigation(){document.querySelectorAll(".designer-nav-item[data-target]").forEach(i=>{i.onclick=()=>{const r=i.getAttribute("data-target");this.switchPage(r)}});const t=document.getElementById("commit-loadout-btn");t&&(t.onclick=async()=>{ge.dispatch({type:Ce.SET_EQUIPPED,payload:this.tempEquipped}),await Oe.saveEquipped(this.tempEquipped),this.close(),window.game&&window.game.player&&window.game.player.applyLoadout(Object.values(this.tempEquipped).filter(Boolean))});const n=document.getElementById("close-loadout-btn");n&&(n.onclick=()=>this.close())}switchPage(e){if(!document.getElementById("designer-pages-host"))return;const n=["dashboard","slots","inventory","market","config"];document.querySelectorAll(".designer-nav-item[data-target]").forEach(r=>{r.getAttribute("data-target")===e?r.classList.add("active"):r.classList.remove("active")}),n.forEach(r=>{const a=document.getElementById(`designer-page-${r}`);a&&(a.classList.remove("active","page-left","page-right"),r===e?a.classList.add("active"):n.indexOf(r)<n.indexOf(e)?a.classList.add("page-left"):a.classList.add("page-right"))}),this.currentPage=e,e==="inventory"&&this.renderInventory(),e==="market"&&this.renderMarket(),e==="config"&&this.renderDetailedConfig()}renderSlots(){document.getElementById("designer-pages-host");const e=document.getElementById("designer-page-slots");if(!e)return;e.querySelectorAll(".loadout-slot-box").forEach(n=>{const i=n.getAttribute("data-slot"),r=this.tempEquipped[i],a=n.querySelector(".slot-content"),o=n.querySelector(".slot-image"),l=n.querySelector('[data-equipped-badge="true"]');if(l&&l.remove(),r){a.innerText=r.item_data.name.toUpperCase(),a.style.color="#0ff",n.style.borderColor="#0ff",o&&r.item_data.imagePath&&(o.style.display="block",o.style.backgroundImage=`url(${r.item_data.imagePath})`);const c=document.createElement("div");c.setAttribute("data-equipped-badge","true"),c.innerText="EQUIPPED",c.style.cssText="position:absolute; left:10px; top:10px; font-size:8px; letter-spacing:1px; padding:2px 6px; border:1px solid rgba(6,249,249,0.6); color:#0ff; background:rgba(0,255,255,0.08); text-transform:uppercase; font-family:Orbitron;",n.appendChild(c)}else a.innerText="EMPTY",a.style.color="#555",n.style.borderColor="#333",o&&(o.style.display="none");n.onclick=()=>{this.currentSlot=i;const c=document.getElementById("active-slot-hint");c&&(c.innerText=`INTEGRATION: ${i.toUpperCase()}`),this.switchPage("inventory")}})}async renderInventory(){const e=document.getElementById("designer-inventory-list");if(!e)return;e.innerHTML="";const n=(ge.getState().inventory||[]).filter(r=>this.isItemValidForSlot(r.item_data,this.currentSlot));n.length===0&&(e.innerHTML=`<div style="color:#555; text-align:center; padding:40px; border:1px dashed #333; font-size:10px;">NO COMPATIBLE ${this.currentSlot?.toUpperCase()} MODULES IN STORAGE.</div>`);const i=(r=0)=>`<div style="position:absolute; top:8px; right:8px; background:rgba(0,0,0,0.6); padding:4px 6px; border-radius:4px; font-size:10px; color:#ffdd57; box-shadow:0 0 6px rgba(255,221,87,0.12);">LV ${r}</div>`;for(const r of n){const a=r.upgrade_level||0,o=document.createElement("div");o.style.position="relative",o.style.marginBottom="15px";const l=!!Object.values(this.tempEquipped||{}).find(_=>_?.id&&r?.id&&_.id===r.id),c=Li(r.item_data,{actionText:"INSTALL",imageUtil:Zr,onAction:()=>{this.tempEquipped[this.currentSlot]=r,this.renderSlots(),this.updateShipPreview(),this.updatePreviewStats(),this.switchPage("slots");const _=document.getElementById("component-schematic-view"),p=document.getElementById("schematic-image"),m=document.getElementById("schematic-label");r.item_data.imagePath&&(_.style.display="flex",p.style.backgroundImage=`url(${r.item_data.imagePath})`,m.innerText=r.item_data.name.toUpperCase())}});if(c.style.height="240px",c.style.pointerEvents="auto",o.appendChild(c),l){const _=document.createElement("div");_.innerText="EQUIPPED",_.style.cssText="position:absolute; left:10px; top:10px; font-size:9px; padding:3px 8px; border-radius:3px; border:1px solid rgba(6,249,249,0.6); color:#0ff; background:rgba(0,255,255,0.08); font-family:Orbitron; letter-spacing:1px;",_.style.pointerEvents="none",o.appendChild(_)}const h=document.createElement("div");h.innerHTML=i(a),h.style.pointerEvents="none",o.appendChild(h);const d=document.createElement("div");d.style.display="flex",d.style.gap="8px",d.style.marginTop="8px",d.style.justifyContent="flex-end";const u=document.createElement("button");u.className="toggle-btn",u.style.padding="6px 10px",u.style.fontSize="10px",u.innerText="UPGRADE",u.onclick=async _=>{_.stopPropagation();try{const p=(r.upgrade_level||0)+1;r.id?(await Oe.socket.collection("inventory").update(r.id,{...r,upgrade_level:p}),await this.refreshData(),await this.renderInventory(),this.updatePreviewStats(),alert(`Upgraded ${r.item_data.name} to LV ${p}`)):(r.upgrade_level=p,h.innerHTML=i(p),this.updatePreviewStats())}catch(p){console.error("Upgrade failed",p),alert("Upgrade failed: "+(p.message||"unknown"))}};const f=document.createElement("button");f.className="toggle-btn",f.style.padding="6px 10px",f.style.fontSize="10px",f.innerText="INSPECT",f.onclick=_=>{_.stopPropagation();const p=`${r.item_data.name}
Category: ${r.item_data.category}
Effect: ${r.item_data.effect}
Upgrade Level: ${r.upgrade_level||0}`;rs(p,"info",{durationMs:5e3})},d.appendChild(f),d.appendChild(u);const g=document.createElement("div");g.style.display="flex",g.style.justifyContent="flex-end",g.style.marginTop="8px",g.appendChild(d),o.appendChild(g),e.appendChild(o)}}async renderMarket(){const e=document.getElementById("designer-market-list");if(!e)return;e.innerHTML='<div style="color:#0ff; padding:20px; font-size:10px;">SCANNING DEPOT FREQUENCIES...</div>';const t=await Oe.getMarketListings();e.innerHTML="";const n=(i=0)=>`<div style="position:absolute; top:8px; right:8px; background:rgba(0,0,0,0.6); padding:4px 6px; border-radius:4px; font-size:10px; color:#ffdd57; box-shadow:0 0 6px rgba(255,221,87,0.12);">LV ${i}</div>`;if(this.currentCategoryFilter==="all")Sd.forEach(i=>{const r=Li(i,{actionText:"ACCESS WING",onAction:()=>{this.currentCategoryFilter=i.id,this.renderMarket()}});r.style.height="200px",r.style.marginBottom="15px",e.appendChild(r)});else{const i=document.createElement("button");i.className="toggle-btn",i.style.width="100%",i.style.marginBottom="15px",i.innerText="← BACK TO WINGS",i.onclick=()=>{this.currentCategoryFilter="all",this.renderMarket()},e.appendChild(i),t.filter(a=>Td(a,this.currentCategoryFilter)).forEach(a=>{const o=document.createElement("div");o.style.position="relative",o.style.marginBottom="15px";const l=Li(a.item_data,{price:a.price,actionText:`ACQUIRE (${a.price})`,onAction:async()=>{try{if(await Oe.purchaseListing(a.id)){if(await this.refreshData(),this.currentSlot&&this.isItemValidForSlot(a.item_data,this.currentSlot)){const m=(ge.getState().inventory||[]).find(y=>y.item_data?.id===a.item_data?.id)||{item_data:a.item_data};this.tempEquipped[this.currentSlot]=m,this.renderSlots(),this.updateShipPreview(),this.updatePreviewStats(),rs(`Acquired + installed ${a.item_data?.name||"item"}`,"success")}this.renderMarket()}}catch(_){alert(_.message)}}});l.style.height="240px",o.appendChild(l);const c=document.createElement("div"),h=a.upgrade_level||0;if(c.innerHTML=n(h),c.style.pointerEvents="none",o.appendChild(c),!!Object.values(this.tempEquipped||{}).find(_=>_?.item_data?.id&&a?.item_data?.id&&_.item_data.id===a.item_data.id)){const _=document.createElement("div");_.innerText="EQUIPPED",_.style.cssText="position:absolute; left:10px; top:10px; font-size:9px; padding:3px 8px; border-radius:3px; border:1px solid rgba(6,249,249,0.6); color:#0ff; background:rgba(0,255,255,0.08); font-family:Orbitron; letter-spacing:1px;",_.style.pointerEvents="none",o.appendChild(_)}const u=document.createElement("div");u.style.display="flex",u.style.justifyContent="flex-end",u.style.gap="8px",u.style.marginTop="8px";const f=document.createElement("button");f.className="toggle-btn",f.style.padding="6px 10px",f.style.fontSize="10px",f.innerText="INSPECT",f.onclick=_=>{_.stopPropagation(),alert(`${a.item_data.name}

Effect: ${a.item_data.effect}
Price: ${a.price} UNI`)};const g=document.createElement("button");g.className="toggle-btn",g.style.padding="6px 10px",g.style.fontSize="10px",g.innerText="PREVIEW",g.onclick=_=>{_.stopPropagation(),rs(`Previewing ${a.item_data.name} in the designer preview.`,"info"),this.isItemValidForSlot(a.item_data,"hull")&&(this.tempEquipped.hull={item_data:a.item_data},this.updateShipPreview(),this.updatePreviewStats())},u.appendChild(f),u.appendChild(g),o.appendChild(u),e.appendChild(o)})}}renderDetailedConfig(){const e=document.getElementById("detailed-analysis-list");e&&(e.innerHTML='<p style="color:#888; font-size:10px;">Performing hull integrity sweep...</p>',setTimeout(()=>{this.updatePreviewStats()},500))}async refreshData(){const e=await Oe.getAccount(),t=await Oe.getInventory();ge.dispatch({type:Ce.SET_CREDITS,payload:e.balance}),ge.dispatch({type:Ce.SET_INVENTORY,payload:t}),this.updateBalance()}updateBalance(){const e=document.getElementById("designer-market-balance");e&&(e.innerText=ge.getState().credits.toLocaleString())}isItemValidForSlot(e,t){if(!e||!t)return!1;const n=e.slot||"";return t==="hull"?n==="Hull":t==="core"?n==="Core System":t==="ammo"?n==="Ammo Type":t==="engine"?n==="Engine System":t==="shields"?n==="Shield Generator":t==="tactical"?n==="Tactical Suite":t==="cockpit"?n==="Avionics":t==="sub1"||t==="sub2"?n==="Subsystem":!1}async updateShipPreview(){this.shipMesh&&this.scene.remove(this.shipMesh),this.shipMesh=new Bt,this.scene.add(this.shipMesh);const t=this.tempEquipped.hull?.item_data?.shipConfig,n=t?.type||"interceptor";try{const i={bomber:16733491,scout:3399167,interceptor:65535},r=i[n]||i.interceptor,{model:a,modelName:o}=await pd(n,"designer",{tint:r});console.log(`Designer loaded model: ${o} for hull: ${n}`),this.shipMesh.add(a),this.addModuleVisuals(r,t),document.getElementById("preview-ship-name").innerText=`${n.toUpperCase()} CLASS (${o.toUpperCase()})`}catch(i){console.error("Designer preview failed",i);try{this.createFallbackShip(tint,n),document.getElementById("preview-ship-name").innerText=`${n.toUpperCase()} CLASS (FALLBACK)`}catch(r){console.error("Even fallback ship failed:",r),document.getElementById("preview-ship-name").innerText="PREVIEW ERROR"}}}addModuleVisuals(e=65535,t=null){this.moduleVisuals&&(this.shipMesh.remove(this.moduleVisuals),this.moduleVisuals=null);const n=new Bt,i=new Re({color:e,wireframe:!0,transparent:!0,opacity:.85,blending:Yt}),r={core:{geo:new Ni(1,0),pos:[0,.6,-.4],rot:[0,0,0],scale:[1,1,1]},engine:{geo:new Ct(.35,.5,1.6,12),pos:[0,-.2,1.2],rot:[Math.PI/2,0,0],scale:[1,1,1]},shields:{geo:new tn(1.4,10,10),pos:[0,.2,0],rot:[0,0,0],scale:[1,.65,1.1]},tactical:{geo:new ct(1.6,.4,.9),pos:[0,.6,.7],rot:[0,0,0],scale:[1,1,1]},cockpit:{geo:new At(.6,1.2,10),pos:[0,.75,-1.2],rot:[0,0,Math.PI],scale:[1,1,1]},ammo:{geo:new ct(.8,.8,.8),pos:[-.9,-.2,0],rot:[0,0,0],scale:[1,1,1]},sub1:{geo:new ct(.6,.6,.6),pos:[1,-.2,.2],rot:[0,0,0],scale:[1,1,1]},sub2:{geo:new ct(.6,.6,.6),pos:[1,-.2,-.4],rot:[0,0,0],scale:[1,1,1]}},a=t?.attachmentPoints||null;Object.entries(r).forEach(([o,l])=>{if(!this.tempEquipped?.[o])return;const h=new Y(l.geo,i),d=a&&a[o]?a[o]:l;d.pos&&h.position.set(d.pos[0],d.pos[1],d.pos[2]),d.rot&&h.rotation.set(d.rot[0],d.rot[1],d.rot[2]),d.scale&&h.scale.set(d.scale[0],d.scale[1],d.scale[2]),n.add(h)}),this.moduleVisuals=n,this.shipMesh.add(n)}updatePreviewStats(){const e=document.getElementById("preview-ship-stats"),t=document.getElementById("detailed-analysis-list");if(!e)return;let n=100,i=100,r=100,a=40,o=25;const l=this.tempEquipped.hull?.item_data?.shipConfig?.type||"interceptor";l==="bomber"&&(n-=20,i+=50,r+=20,a+=30,o+=10),l==="scout"&&(n+=30,i-=20,a-=10,o+=20),Object.values(this.tempEquipped).forEach(d=>{if(!d||d.item_data?.slot==="Hull")return;const u=d.item_data.effect||"",f=g=>md(u||"",g,15);n+=f("Speed")+f("Maneuverability"),i+=f("Shield")+f("Armor Integrity"),r+=f("Damage"),a+=5,o+=8}),this.overrideActive&&(r*=1.4,n*=1.2,a*=2.5,o*=1.5,i*=.8);const c=(d,u,f)=>`
            <div style="margin-bottom:8px;">
                <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
                    <span style="opacity:0.6;">${d}</span>
                    <span style="font-weight:bold;">${Math.floor(u)}%</span>
                </div>
                <div style="height:4px; background:rgba(255,255,255,0.1); border-radius:2px; overflow:hidden;">
                    <div style="width:${Math.min(100,u)}%; height:100%; background:${f}; box-shadow:0 0 5px ${f};"></div>
                </div>
            </div>
        `,h=`
            <div>${c("MOBILITY",n,"#0ff")}${c("SHIELDING",i,"#3b82f6")}</div>
            <div>${c("FIREPOWER",r,"#ef4444")}${c("ENERGY_DRN",a,"#fbbf24")}</div>
            <div>${c("COMPUTING",o,"#a855f7")}<div style="color:#0ff; font-size:9px; margin-top:10px; border-top:1px solid rgba(0,255,255,0.2); padding-top:4px;">STATUS: <span style="color:#4ade80;">OPTIMAL</span></div></div>
        `;e.innerHTML=h,t&&(t.innerHTML=h)}setupOverrideToggle(){const e=document.getElementById("modular-override-toggle");e&&(e.onclick=()=>{if(this.overrideActive=!this.overrideActive,e.innerText=this.overrideActive?"ACTIVE":"OFFLINE",e.classList.toggle("active",this.overrideActive),e.style.background=this.overrideActive?"rgba(255,0,255,0.2)":"rgba(255,0,255,0.05)",this.updatePreviewStats(),this.shipMesh){const t=this.overrideActive?16711935:65535;this.shipMesh.traverse(n=>{n.isMesh&&n.material&&(n.material.emissive.set(t),n.material.emissiveIntensity=this.overrideActive?1.5:.5)})}})}createFallbackShip(e=65535,t="interceptor"){if(this.shipMesh)for(;this.shipMesh.children.length>0;)this.shipMesh.remove(this.shipMesh.children[0]);const n=t==="bomber"?new ct(3,1,4):t==="scout"?new At(1,3,8):new Ct(.5,1.5,3,8),i=new tt({color:4473958,emissive:new me(e),emissiveIntensity:.3,metalness:.8,roughness:.2}),r=new Y(n,i);r.rotation.y=Math.PI,this.shipMesh.add(r),this.addModuleVisuals(e)}}class vx extends bs{constructor(){super("logs-modal"),this.project=null}async init(){const e=document.getElementById("open-logs-btn"),t=document.getElementById("close-logs-btn"),n=document.getElementById("post-log-btn"),i=document.getElementById("refresh-logs-btn");e&&(e.onclick=()=>this.open()),t&&(t.onclick=()=>this.close()),n&&(n.onclick=()=>this.postNewLog()),i&&(i.onclick=()=>this.loadLogs()),window.websim.addEventListener("comment:created",r=>{document.getElementById("logs-modal").style.display==="block"&&this.loadLogs()})}async load(){await this.loadLogs()}async postNewLog(){try{const e=prompt("COALITION SUPPORT (Optional): Enter UNI amount to tip the development fleet (min 10) or leave blank for standard log.",""),t=e?parseInt(e):0;await window.websim.postComment({content:"",credits:t>=10?t:0})}catch(e){console.error("Log Post failed",e)}}async loadLogs(){const e=document.getElementById("logs-feed-list");if(e)try{this.project||(this.project=await window.websim.getCurrentProject());const i=(await(await fetch(`/api/v1/projects/${this.project.id}/comments?first=20`)).json()).comments.data;if(e.innerHTML="",i.length===0){e.innerHTML='<div class="text-center py-20 text-gray-600 uppercase text-xs tracking-widest">No log entries found. Be the first to report.</div>';return}i.forEach(r=>{const a=r.comment,o=new Date(a.created_at).toLocaleDateString(),l=a.card_data?.type==="tip_comment",c=a.card_data?.credits_spent||0,h=document.createElement("div");h.className="glass-panel p-4 border-l-2 mb-4 hover:bg-white/5 transition-all",h.style.borderColor=l?"#facc15":"#06f9f933",h.innerHTML=`
                    <div class="flex justify-between items-start mb-2">
                        <div class="flex items-center gap-2">
                            <div class="size-6 rounded-sm bg-cover bg-center border border-white/10" style="background-image: url('${a.author.avatar_url}')"></div>
                            <div>
                                <span class="text-[10px] font-bold text-white uppercase tracking-wider">${a.author.username}</span>
                                <span class="text-[8px] text-gray-500 block">${o}</span>
                            </div>
                        </div>
                        ${l?`<span class="bg-yellow-500/20 text-yellow-500 text-[8px] font-bold px-1.5 py-0.5 rounded border border-yellow-500/30">SUPPORT: ${c} UNI</span>`:""}
                    </div>
                    <div class="text-xs text-gray-300 leading-relaxed font-body">
                        ${a.raw_content}
                    </div>
                `,e.appendChild(h)})}catch(t){console.error("Load Logs Error",t),e.innerHTML='<div class="text-red-500 py-10 text-center text-xs">COMMUNICATION LINK FAILURE</div>'}}}function Mx(s,e=null){const t={};return Object.entries(s).forEach(([n,i])=>{const r=document.getElementById(n);if(!r){console.warn(`bindElements: Element with id "${n}" not found`);return}t[n]=r,Object.entries(i).forEach(([a,o])=>{try{let l;if(typeof o=="string"&&e)if(typeof e[o]=="function")l=e[o].bind(e);else{console.warn(`bindElements: Method "${o}" not found on context`);return}else if(typeof o=="function")l=e?o.bind(e):o;else{console.warn(`bindElements: Invalid handler for ${n}.${a}`);return}r.addEventListener(a,l)}catch(l){console.error(`bindElements: Error binding ${a} to ${n}:`,l)}})}),t}function Sx(s,e=null){const t={};return Object.entries(s).forEach(([n,i])=>{t[n]={click:i}}),Mx(t,e)}function xh(s,e,t,n){const i=typeof s=="string"?document.getElementById(s):s;return!i||typeof i.addEventListener!="function"?(console.warn(`bindDelegated: Parent element "${s}" not found`),null):(i.addEventListener(t,r=>{const a=r.target.closest(e);a&&n.call(a,r)}),i)}class bx{constructor(e){this.game=e,this.unsubscribe=null,this.market=new ax,this.codexController=new hx,this.leaderboardController=new px,this.profileController=new gx,this.settingsController=new _x(e),this.factionsController=new yx,this.loadoutController=new xx,this.logsController=new vx}async init(){await this.loadTemplates(),this.logsController.init(),this.game&&this.game.hangarManager&&typeof this.game.hangarManager.setupSectorTabs=="function"&&this.game.hangarManager.setupSectorTabs(),this.game&&this.game.hangarManager&&typeof this.game.hangarManager.setupModeTabs=="function"&&this.game.hangarManager.setupModeTabs(),this.market.init(),Sx({"open-market-btn":()=>this.market.open(),"open-codex-btn":()=>this.codexController.open(),"close-codex-btn":()=>this.codexController.close(),"open-leaderboard-btn":()=>this.leaderboardController.open(),"close-leaderboard-btn":()=>this.leaderboardController.close(),"open-profile-btn":()=>this.profileController.open(),"close-profile-btn":()=>this.profileController.close(),"open-factions-btn":()=>this.factionsController.open(),"close-factions-btn":()=>this.factionsController.close(),"open-loadout-btn":()=>this.loadoutController.open(),"close-loadout-btn":()=>this.loadoutController.close(),"open-deployment-btn":()=>fi("deployment-modal",!0),"close-deployment-btn":()=>fi("deployment-modal",!1),"restart-btn":()=>this.handleRestart()},this),this.codexController.init(),this.loadPilotProfile();const e=document.getElementById("chat-toggle-btn");e&&e.addEventListener("click",()=>this.handleChatToggle());const t=document.getElementById("chat-input");t&&(t.addEventListener("focus",()=>{this.game.inputManager&&this.game.inputManager.setChatFocus(!0)}),t.addEventListener("blur",()=>{this.game.inputManager&&this.game.inputManager.setChatFocus(!1)}));const n=async()=>{try{await W_()}catch(r){console.warn("startAudio/initAudio error:",r)}X_()};if(window.addEventListener("click",n,{once:!0}),window.addEventListener("touchstart",n,{once:!0}),this.settingsController.init(),window.matchMedia("(hover: none)").matches){ge.dispatch({type:Ce.SET_TOUCH,payload:!0}),console.log("Touch device detected, enabling touch controls");const r=()=>{typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"?DeviceOrientationEvent.requestPermission().then(a=>{a==="granted"&&(ge.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0}),ge.getState().gyroEnabled||ge.dispatch({type:Ce.TOGGLE_GYRO}))}).catch(a=>console.log("Gyro permission rejected/error",a)):window.DeviceOrientationEvent&&(ge.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0}),ge.getState().gyroEnabled||ge.dispatch({type:Ce.TOGGLE_GYRO})),window.removeEventListener("click",r),window.removeEventListener("touchstart",r)};window.addEventListener("click",r),window.addEventListener("touchstart",r)}else ge.getState().mouseControls||(console.log("Desktop detected, auto-enabling mouse controls"),ge.dispatch({type:Ce.TOGGLE_MOUSE}));this.unsubscribe=ge.subscribe(r=>this.render(r)),this.render(ge.getState()),this.codexController.init()}async loadTemplates(){const e=document.getElementById("ui-layer"),t=["hangar.html","market.html","game-hud.html","game-over.html","settings.html","leaderboard.html","profile.html","codex.html","factions.html","designer/shell.html","designer/page-slots.html","designer/page-inventory.html","designer/page-market.html","designer/page-config.html","logs.html"];for(const n of t)try{const r=await(await fetch(`./src/ui/${n}`)).text(),a=document.createElement("div");for(a.innerHTML=r;a.firstChild;)e.appendChild(a.firstChild)}catch(i){console.error(`Failed to load template ${n}:`,i)}}render(e){const t=document.getElementById("score");t&&(t.innerText=(e.score||0).toLocaleString().padStart(6,"0"));const n=e.maxHealth||100,i=document.getElementById("health-percent-text"),r=Math.max(0,Math.floor(e.health/n*100));i&&(i.innerText=`${r}%`);const a=document.getElementById("menu-credits");a&&(a.innerText=Math.floor(e.credits||0).toLocaleString());const o=document.getElementById("health-fill"),l=e.health/n*100;o&&(o.style.width=`${Math.max(0,l)}%`);const c=document.getElementById("active-loadout");if(c&&e.status==="playing"){c.style.display="block";const S=e.equipped||{},M=[],A=["hull","core","engine","shields","tactical","cockpit","ammo","sub1","sub2"];for(const E of A){const R=S[E];!R||!R.item_data||M.push(`• ${R.item_data?.name||"System"}`)}M.length===0?c.innerHTML='<div style="margin-bottom:4px; font-weight:bold;">ACTIVE SYSTEMS</div><div style="opacity:0.6;">• None equipped</div>':c.innerHTML=`<div style="margin-bottom:4px; font-weight:bold;">ACTIVE SYSTEMS</div>${M.join("<br>")}`}else c&&(c.style.display="none");const h=document.getElementById("gyro-toggle");if(h){const S=e.gyroEnabled?"ON":"OFF";h.innerText=S,h.classList.toggle("active",e.gyroEnabled)}const d=document.getElementById("touch-toggle");if(d){const S=e.touchControls?"ON":"OFF";d.innerText=S,d.classList.toggle("active",e.touchControls)}const u=document.getElementById("mouse-toggle");if(u){const S=e.mouseControls?"ON":"OFF";u.innerText=S,u.classList.toggle("active",e.mouseControls)}const f=e.touchControls&&e.status==="playing"?"block":"none",g=document.getElementById("joystick-zone-left"),_=document.getElementById("joystick-zone-right");g&&(g.style.display=f),_&&(_.style.display=f);const p=document.getElementById("chat-container"),m=document.getElementById("leaderboard");e.status!=="menu"&&e.status!=="playing"&&(p&&(p.style.display="none"),m&&(m.style.display="none"));const y=document.getElementById("game-over");e.status==="gameover"&&y.style.display!=="flex"?this.showGameOver(e.score):e.status==="playing"&&y.style.display==="flex"&&(y.style.display="none",y.classList.remove("visible"))}async loadPilotProfile(){try{const e=await window.websim.getCurrentUser(),t=`https://images.websim.com/avatar/${e.username}`,n=document.getElementById("pilot-avatar");n&&(n.style.backgroundImage=`url('${t}')`,n.setAttribute("role","img"),n.setAttribute("aria-label",`${e.username} pilot avatar`));const i=document.getElementById("pilot-avatar-hud");i&&(i.style.backgroundImage=`url('${t}')`,i.setAttribute("role","img"),i.setAttribute("aria-label",`${e.username} pilot avatar (in-flight)`));const r=document.getElementById("pilot-callsign");r&&(r.querySelector("span").innerText=e.username.toUpperCase());const a=document.getElementById("pilot-avatar-modal");a&&(a.style.backgroundImage=`url('${t}')`);const o=document.getElementById("pilot-callsign-modal");o&&(o.innerText=e.username.toUpperCase());const l=document.getElementById("pilot-profile-gameover");if(l){const f=l.querySelector("div");f.style.backgroundImage=`url('${t}')`,f.setAttribute("role","img"),f.setAttribute("aria-label",`${e.username} pilot avatar`)}const c=document.getElementById("pilot-name-gameover");c&&(c.innerText=e.username.toUpperCase());const h=await Oe.getUserStats(),d=Md(h),u=document.getElementById("hud-rank-chip");u&&(u.style.display="block",u.innerText=d.code,u.style.borderColor=d.color,u.style.color=d.color,u.title=d.title,u.style.boxShadow=`0 0 5px ${d.color}40`)}catch(e){console.error("Failed to load pilot profile:",e)}}showGameOver(e){const t=document.getElementById("game-over");t.style.display="flex",t.offsetWidth,t.classList.add("visible"),document.getElementById("final-score").innerText=e;const n=ge.getState(),i=((n.metrics.endTime||Date.now())-n.metrics.startTime)/1e3,r=Math.floor(i/60),a=Math.floor(i%60),o=document.getElementById("session-duration");o&&(o.innerText=`${r}:${a.toString().padStart(2,"0")}`);const l=document.getElementById("enemies-killed");l&&(l.innerText=n.metrics.enemiesDestroyed||0);const c=document.getElementById("shots-fired");c&&(c.innerText=n.metrics.shotsFired||0);const h=document.getElementById("earned-credits");h&&(h.innerText=`+${Math.floor(e/10)}`)}handleRestart(){const e=document.getElementById("game-over");e&&(e.style.display="none",e.classList.remove("visible")),this.game.showHangar()}handleChatToggle(){const e=document.getElementById("chat-container");if(e){const t=e.style.display==="none";e.style.display=t?"flex":"none"}}}class wx{constructor(){this.systemPrompt=`You are "Ledger", a sentient AI accountant for a futuristic space pilot. 
        Your personality is dry, precise, and slightly judgmental about spending, but helpful.
        You track "Uni" credits.
        Analyze the provided transaction history and give a brief financial status update.
        Warn if spending is high. Congratulate on income.
        Keep it under 50 words.`}async generateReport(){try{const e=await Oe.getAccount(),n=(await Oe.getTransactions()).slice(0,5).map(a=>`${new Date(a.timestamp).toLocaleDateString()}: ${a.type.toUpperCase()} ${a.amount} Uni - ${a.description}`).join(`
`),i=`Current Balance: ${e.balance} Uni.
            Recent Transactions:
            ${n}
            
            Provide a financial status report to the pilot.`;return(await window.websim.chat.completions.create({messages:[{role:"system",content:this.systemPrompt},{role:"user",content:i}]})).content}catch(e){return console.error("Accountant Offline",e),"Ledger System Offline. Unable to process financial report."}}}const Ex=[{id:1,sector:"frontier",name:"Sector Alpha",threshold:0,difficulty:"Standard",reward:"500 CR"},{id:2,sector:"frontier",name:"Saturn Belt",threshold:1500,difficulty:"Veteran",reward:"1500 CR"},{id:3,sector:"frontier",name:"Black Hole",threshold:3e3,difficulty:"Elite",reward:"3000 CR"},{id:4,sector:"deep-space",name:"Crimson Void",threshold:5e3,difficulty:"Legendary",reward:"5000 CR"},{id:5,sector:"deep-space",name:"Crystal Expanse",threshold:7500,difficulty:"Extreme",reward:"10000 CR"},{id:6,sector:"deep-space",name:"Quantum Storm",threshold:1e4,difficulty:"Extreme",reward:"15000 CR"},{id:7,sector:"void",name:"Singularity Edge",threshold:15e3,difficulty:"Impossible",reward:"25000 CR"},{id:8,sector:"void",name:"Event Horizon",threshold:2e4,difficulty:"Impossible",reward:"40000 CR"},{id:9,sector:"experimental",name:"Nexus Arena",threshold:25e3,difficulty:"Classified",reward:"60000 CR"},{id:10,sector:"experimental",name:"Omega Protocol",threshold:5e4,difficulty:"Classified",reward:"100000 CR"},{id:11,sector:"black-ops",name:"Cyber Core",threshold:75e3,difficulty:"Inhuman",reward:"150000 CR"},{id:12,sector:"black-ops",name:"Solar Flare",threshold:1e5,difficulty:"Inferno",reward:"250000 CR"},{id:13,sector:"black-ops",name:"Derelict Station",threshold:15e4,difficulty:"Nightmare",reward:"500000 CR"},{id:14,sector:"ancient-ruins",name:"Temple of Sol",threshold:2e5,difficulty:"Ancient",reward:"750000 CR"},{id:15,sector:"ancient-ruins",name:"Emerald City",threshold:35e4,difficulty:"Mythic",reward:"1000000 CR"},{id:16,sector:"ancient-ruins",name:"Stargate Nexus",threshold:5e5,difficulty:"Divine",reward:"2500000 CR"},{id:90,sector:"dogfight",name:"Drone Simulation",threshold:0,difficulty:"Training",reward:"500 CR",type:"pvai"},{id:91,sector:"dogfight",name:"Ace Dogfight",threshold:5e3,difficulty:"Hardcore",reward:"5000 CR",type:"pvai"},{id:92,sector:"dogfight",name:"Live Fire Arena",threshold:1e3,difficulty:"PvP",reward:"Bounty",type:"pvp"},{id:93,sector:"dogfight",name:"Elite Squadron",threshold:7500,difficulty:"Extreme",reward:"7500 CR",type:"pvai"},{id:94,sector:"dogfight",name:"Endless Swarm",threshold:1e4,difficulty:"Survival",reward:"10000 CR",type:"pvai"}];class Tx{constructor(e){this.game=e,this.accountant=new wx,this.currentMode="missions"}init(){this.currentSector="frontier"}setupSectorTabs(){xh(document,".sector-tab","click",e=>{const t=e.target.getAttribute("data-sector");this.switchSector(t)})}setupModeTabs(){xh(document,".mode-tab","click",e=>{const t=e.currentTarget.getAttribute("data-mode");this.switchMode(t)}),this.switchMode(this.currentMode||"missions")}switchMode(e){this.currentMode=e,document.querySelectorAll(".mode-tab").forEach(n=>{n.getAttribute("data-mode")===e?n.classList.add("active"):n.classList.remove("active")}),Oe.getUserStats().then(n=>this.renderLevelList(n.highScore)).catch(n=>{console.error("Failed to refresh levels after mode switch:",n);const i=ge.getState(),r=typeof i?.highScore=="number"?i.highScore:0;this.renderLevelList(r)})}switchSector(e){this.currentSector=e,document.querySelectorAll(".sector-tab").forEach(n=>{n.getAttribute("data-sector")===e?n.classList.add("active"):n.classList.remove("active")}),Oe.getUserStats().then(n=>this.renderLevelList(n.highScore))}show(){ge.dispatch({type:Ce.SET_STATUS,payload:"menu"});const e=document.getElementById("hangar-screen");e&&(e.style.display="flex");const t=document.getElementById("game-hud");t&&(t.style.display="none"),this.loadUserData()}hide(){const e=document.getElementById("hangar-screen");e&&(e.style.display="none")}async fetchMissionBriefing(e,t){const n=document.getElementById("briefing-msg"),i=document.getElementById("briefing-panel");if(!(!n||!i)){i.style.display="block",n.innerText="CALIBRATING DEPLOYMENT VECTORS...";try{const r=`You are the United Terran Coalition Tactical AI. 
            Generate a short, intense mission briefing (max 40 words) for a pilot deploying to ${e} in the ${t} sector. 
            Focus on high-stakes military sci-fi flavor. Do not use generic greetings.`,a=await window.websim.chat.completions.create({messages:[{role:"system",content:r}]});n.innerText=a.content}catch{n.innerText=`INTEL UNAVAILABLE: PROCEED TO ${e} WITH CAUTION.`}}}async loadUserData(){try{const e=await Oe.getAccount(),t=await Oe.getUserStats(),n=await Oe.getInventory(),i=await Oe.getEquipped();ge.dispatch({type:Ce.SET_CREDITS,payload:e.balance}),ge.dispatch({type:Ce.SET_INVENTORY,payload:n}),i&&ge.dispatch({type:Ce.SET_EQUIPPED,payload:i});const r=document.getElementById("menu-credits");r&&(r.innerText=e.balance.toLocaleString());const a=document.getElementById("menu-stats");a&&(a.innerText=`High Score: ${t.highScore.toLocaleString()}`);const o=document.getElementById("market-balance");o&&(o.innerText=e.balance.toLocaleString()),await this.renderPoliticalSummary(),this.renderLevelList(t.highScore),await this.updateAccountantMessage()}catch(e){console.error("Load Data Error",e);const t=document.getElementById("menu-credits");t&&(t.innerText="0");const n=document.getElementById("menu-stats");n&&(n.innerText="High Score: 0")}}renderLevelList(e){const t=document.getElementById("level-list");if(!t)return;t.innerHTML="",this.currentSector||(this.currentSector="frontier");const n=Ex.filter(i=>i.sector===this.currentSector);n.forEach((i,r)=>{const a=document.createElement("div");a.style.cssText=`
                display: flex;
                gap: 16px;
                margin-bottom: ${r===n.length-1?"0":"12px"};
            `;const o=document.createElement("div");o.style.cssText="flex: 1; display: flex; flex-direction: column;";const l=i.difficulty==="Standard"?"#4ade80":i.difficulty==="Veteran"?"#fbbf24":"#ef4444";o.innerHTML=`
                <span style="font-size: 10px; color: #888; text-transform: uppercase;">Difficulty</span>
                <span style="font-size: 12px; font-weight: bold; color: ${l};">${i.difficulty}</span>
            `;const c=document.createElement("div");c.style.cssText="flex: 1; display: flex; flex-direction: column;",c.innerHTML=`
                <span style="font-size: 10px; color: #888; text-transform: uppercase;">Reward</span>
                <span style="font-size: 12px; font-weight: bold; color: #0ff;">${i.reward}</span>
            `,a.appendChild(o),a.appendChild(c);const h=document.createElement("button");h.className="toggle-btn level-btn";const d=e>=i.threshold;if(h.style.cssText=`
                width: 100%;
                background: ${d?"rgba(6,249,249,0.9)":"rgba(15,35,35,0.4)"};
                color: ${d?"#000":"#555"};
                border: 1px solid ${d?"#0ff":"#333"};
                padding: 16px 24px;
                font-size: 16px;
                font-weight: bold;
                letter-spacing: 0.15em;
                text-transform: uppercase;
                transition: all 0.2s;
                box-shadow: ${d?"0 0 15px rgba(6,249,249,0.3)":"none"};
                margin-top: 8px;
                cursor: ${d?"pointer":"not-allowed"};
                display: flex;
                align-items: center;
                justify-content: center;
            `,i.locked)h.innerHTML=`
                    <span style="display: flex; align-items: center; justify-content: center; gap: 12px; opacity: 0.5;">
                        <span>⚠️</span>
                        <span>Coming Soon - ${i.name}</span>
                    </span>
                `,h.disabled=!0,h.style.cursor="not-allowed";else if(e>=i.threshold){const f=this.currentMode==="team"?"Team Ops":this.currentMode==="pvp"?"PvP Skirmish":"Mission";h.innerHTML=`
                    <span style="display: flex; align-items: center; justify-content: center; gap: 12px;">
                        <span>🚀</span>
                        <span>${f}: ${i.name}</span>
                    </span>
                `,h.onclick=()=>{document.getElementById("deployment-modal"),fi("deployment-modal",!0);{const g=document.getElementById("deployment-modal");let _=g&&g.querySelector(".deployment-title");if(!_&&g){_=document.createElement("div"),_.className="deployment-title",_.style.cssText="color:#0ff; font-weight:700; font-size:14px; padding:8px 12px; border-bottom:1px solid rgba(6,249,249,0.08);";const p=g.querySelector(".sci-fi-header")||g.firstChild;p&&p.parentNode?p.parentNode.insertBefore(_,p.nextSibling):g.prepend(_)}_&&(_.innerText=`${f}: ${i.name}`)}this.fetchMissionBriefing(i.name,i.sector),this.game.startGame(i.id,this.currentMode)}}else h.innerText=`🔒 Locked - Req ${i.threshold} Pts`,h.disabled=!0,h.style.cursor="not-allowed";const u=document.createElement("div");u.appendChild(a),u.appendChild(h),t.appendChild(u)})}async renderPoliticalSummary(){const e=document.getElementById("hangar-political-list");if(e)try{const t=await Oe.getFactionStandings(),{FACTIONS:n,getPoliticalStandingEffect:i}=await mn(async()=>{const{FACTIONS:r,getPoliticalStandingEffect:a}=await Promise.resolve().then(()=>nl);return{FACTIONS:r,getPoliticalStandingEffect:a}},void 0,import.meta.url);e.innerHTML="",Object.values(n).slice(0,4).forEach(r=>{const a=t[r.id]||0,o=i(a),l=r.color,c=document.createElement("div");c.className="flex justify-between items-center",c.innerHTML=`
                    <span style="color: ${l}">${r.name.split(" ").pop().toUpperCase()}</span>
                    <span class="text-white">${a>0?"+":""}${a} <span style="font-size:8px; opacity:0.5">[${o.label.toUpperCase()}]</span></span>
                `,e.appendChild(c)})}catch(t){console.error("Political summary fail",t)}}async updateAccountantMessage(){try{const e=await this.accountant.generateReport(),t=document.getElementById("accountant-msg");t&&(t.innerText=`[LEDGER]: "${e}"`)}catch(e){console.error("Accountant error",e);const t=document.getElementById("accountant-msg");t&&(t.innerText="Ledger System Offline")}}}class Ax{constructor(e,t,n,i,r,a,o){this.game=e,this.world=t,this.entities=n,this.multiplayer=i,this.player=r,this.store=a,this.scene=o,this.enemySpawnTimer=0,this.powerupSpawnTimer=5,this.coinSpawnTimer=1}resetTimers(){this.enemySpawnTimer=0,this.powerupSpawnTimer=5,this.coinSpawnTimer=1}update(e,t){const n=this.store.getState(),i=this.world?this.world.levelId:1;i>=90&&n.status==="playing"&&this.handleArenaFixedSpawns(e),this.enemySpawnTimer-=e,this.enemySpawnTimer<=0&&(i===92?this.handlePvPBackfill(i):i===90||i===91||i===93||i===94?this.handleDogfightModes(i):this.handleStandardSpawns(i,n.score)),this.powerupSpawnTimer-=e,this.powerupSpawnTimer<=0&&(this.entities.spawnPowerup(),this.powerupSpawnTimer=10+Math.random()*10),this.coinSpawnTimer-=e,this.coinSpawnTimer<=0&&(this.entities.spawnCoin(),this.coinSpawnTimer=2+Math.random()*3),n.score>2e3&&Math.random()<.001&&this.handleHostileStandings(),this.handlePvPBulletHits(),this.multiplayer&&this.player&&this.multiplayer.updatePlayerPresence(this.player.mesh.position,n.status!=="gameover")}handlePvPBackfill(e){if(!this.multiplayer){this.enemySpawnTimer=1;return}(this.multiplayer.remoteShips?Object.keys(this.multiplayer.remoteShips).length:0)===0&&this.entities.enemies.length<3&&this.player?(this.entities.spawnDogfighter(this.player.mesh),this.enemySpawnTimer=2):this.enemySpawnTimer=1}handleDogfightModes(e){let t=3,n=3;e===91&&(t=5,n=2.5),e===93&&(t=8,n=2),e===94&&(t=12,n=1.5),this.entities.enemies.length<t&&this.player&&(this.entities.spawnDogfighter(this.player.mesh),this.enemySpawnTimer=n)}handleStandardSpawns(e,t){const n=e===4,i=e===5,r=e>=6,a=r?.3:i?.35:n?.4:.6,o=r?.8:i?1:n?1.5:3,l=r?.4:i?.5:n||e===2?.8:2,c=Math.random();let h=!1;if(e>=11&&c<.4?(this.entities.spawnPredator(this.player.mesh),h=!0):e===2&&c<.4?(this.entities.enemies.push(this.entities.enemyFactory.spawnReptilian()),h=!0):e===3&&c<.4?(this.entities.enemies.push(this.entities.enemyFactory.spawnMantis()),h=!0):e===4&&c<.3?(this.entities.enemies.push(this.entities.enemyFactory.spawnAnunnaki()),h=!0):e===5&&c<.4?(this.entities.enemies.push(this.entities.enemyFactory.spawnNordic()),h=!0):e===6&&c<.4?(this.entities.enemies.push(this.entities.enemyFactory.spawnSirian()),h=!0):e>=7&&c<.2?(this.entities.enemies.push(this.entities.enemyFactory.spawnTallWhite()),h=!0):e>=14&&c<.5?(Math.random()<.5?this.entities.enemies.push(this.entities.enemyFactory.spawnAnunnaki()):this.entities.enemies.push(this.entities.enemyFactory.spawnReptilian()),h=!0):c<.1&&e>=2&&(this.entities.enemies.push(this.entities.enemyFactory.spawnVenusian()),h=!0),h){this.enemySpawnTimer=o;return}const d=e>=3?.2:.05;Math.random()<d&&t>500&&this.player?(this.entities.spawnGrey(this.player.mesh),this.enemySpawnTimer=2):t>1e3&&Math.random()>a?(this.entities.spawnFighterSquad(),this.enemySpawnTimer=Math.max(.3,o-t/8e3)):(this.entities.spawnAsteroid(),this.enemySpawnTimer=Math.max(.3,l-t/5e3))}async handleHostileStandings(){const e=await Oe.getFactionStandings(),t=Object.entries(e).filter(([n,i])=>i<-60).map(([n])=>n);if(t.length>0){const n=t[Math.floor(Math.random()*t.length)],i=Rl[n];console.log(`POLITICAL ALERT: ${i.name} hit squad inbound!`);for(let r=0;r<3;r++){const a=this.entities.enemyFactory.spawnDogfighter(this.player.mesh);a.mesh.material.color.set(i.color),a.mesh.material.emissive.set(i.color),a.scoreValue=500,this.entities.enemies.push(a)}}}handleArenaFixedSpawns(e){this.fixedSpawnTimer||(this.fixedSpawnTimer=0),this.fixedSpawnTimer-=e,this.fixedSpawnTimer<=0&&([{x:-30,y:10,type:"spread"},{x:30,y:10,type:"rapid"},{x:0,y:-5,type:"health"}].forEach(n=>{this.entities.spawnPowerup({x:n.x,y:n.y,z:-350},n.type)}),this.fixedSpawnTimer=15)}handlePvPBulletHits(){if(!this.multiplayer||!this.multiplayer.remoteShips||this.entities.bullets.length===0)return;const e=Object.entries(this.multiplayer.remoteShips);for(let t=this.entities.bullets.length-1;t>=0;t--){const n=this.entities.bullets[t];let i=!1;for(const[r,a]of e)if(a.visible&&n.mesh.position.distanceTo(a.position)<3){this.multiplayer.inflictDamage(r,10),this.entities.createExplosion(a.position),this.store.dispatch({type:Ce.ADD_SCORE,payload:50}),i=!0;break}i&&(this.scene.remove(n.mesh),this.entities.bullets.splice(t,1))}}}class Cx{constructor(e){this.camera=e,this.mode=0}setMode(e){this.mode=e}cycleMode(){return this.mode=(this.mode+1)%3,this.mode}update(e,t){if(!e)return;const n=this.camera,i=e.position,r=e.rotation;this.mode===1?(n.position.x=i.x,n.position.y=i.y,n.position.z=i.z-2,n.lookAt(i.x,i.y,i.z-100),n.rotation.z=r.z):this.mode===2?(n.position.set(i.x*.8,50,i.z+5),n.lookAt(i.x,i.y,i.z-30),n.rotation.z=0):(n.position.x+=(i.x*.3-n.position.x)*4*.16,n.position.y+=(i.y*.3+5-n.position.y)*4*.16,n.position.z=15,n.rotation.z=-(t*.15)-r.z*.5,n.lookAt(i.x*.1,i.y*.1,-50))}}class Rx{constructor(){this.visibilityState="visible"}init(){document.addEventListener("visibilitychange",()=>{this.handleVisibilityChange()}),this.setupPermissionHandlers()}handleVisibilityChange(){this.visibilityState=document.visibilityState,this.visibilityState==="hidden"&&console.log("[COMPLIANCE] Suspending systems for background execution limits.")}setupPermissionHandlers(){const e=async()=>{if(typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function")try{await DeviceOrientationEvent.requestPermission()==="granted"&&ge.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0})}catch{console.warn("[COMPLIANCE] DeviceOrientation permission denied.")}};window.addEventListener("click",e,{once:!0}),window.addEventListener("touchstart",e,{once:!0})}}class Ix{constructor(){window.game=this,this.multiplayer=new By,this.multiplayer.init(),Oe.init().then(()=>this.loadUserData()).catch(e=>console.error("DB Init Fail",e)),this.rendererManager=new jy,this.rendererManager.init(document.getElementById("canvas-container")),this.scene=this.rendererManager.scene,this.multiplayer&&this.multiplayer.setScene(this.scene),this.initGameObjects(),this.spawnController=new Ax(this,this.world,this.entities,this.multiplayer,this.player,ge,this.scene),this.cameraController=new Cx(this.rendererManager.camera),this.complianceController=new Rx,this.complianceController.init(),this.inputManager=new rx,this.inputManager.init(),this.player&&this.inputManager.setPlayerMesh(this.player.mesh),this.uiManager=new bx(this),this.hangarManager=new Tx(this),this.cameraMode=0,this.wakeLock=null,document.addEventListener("visibilitychange",()=>{document.hidden?this.pauseGame():this.resumeGame()}),window.addEventListener("keydown",e=>{e.code==="KeyV"&&ge.getState().status==="playing"&&this.toggleCameraMode()}),this.animate=this.animate.bind(this)}toggleCameraMode(){this.cameraMode=this.cameraController?this.cameraController.cycleMode():(this.cameraMode+1)%3;const e=["TPS","FPS","TOP"],t=document.getElementById("chat-messages");if(t){const n=document.createElement("div");n.className="chat-msg system",n.innerHTML=`<span class="chat-text">Camera: ${e[this.cameraMode]}</span>`,t.appendChild(n),t.scrollTop=t.scrollHeight}}async loadUserData(){await this.hangarManager.loadUserData();const e=await Oe.getSubFaction();e&&ge.dispatch({type:Ce.SET_SUBFACTION,payload:e});const t=ge.getState();if(this.player&&t.equipped){const n=Object.values(t.equipped).filter(Boolean);this.player.applyLoadout(n,t.subFaction)}}showHangar(){this.releaseWakeLock(),this.hangarManager.show();const e=document.getElementById("briefing-panel");e&&(e.style.display="none"),this.player&&(this.player.mesh.visible=!1,this.player.reset()),this.entities&&this.entities.reset(),this.world&&this.world.loadLevel(1),this.spawnController&&this.spawnController.resetTimers(),this.clock&&(this.clock=new Oa)}async startGame(e,t="missions"){this.requestWakeLock(),this.gameOverTriggered=!1,this.hangarManager.hide();const n=document.getElementById("game-hud");n&&(n.style.display="flex");const i=ge.getState();if(this.player&&i.equipped){const c=Object.values(i.equipped).filter(Boolean);this.player.applyLoadout(c,i.subFaction)}try{this.multiplayer&&this.multiplayer.room&&this.multiplayer.currentUser&&this.multiplayer.room.send({type:"mission:join",username:this.multiplayer.currentUser.username,levelId:e,echo:!0})}catch(c){console.warn("Failed to send mission join event",c)}const r=this.player?this.player.getMaxHealth():100;ge.dispatch({type:Ce.START_GAME,payload:{maxHealth:r,mode:t}}),this.player&&(this.player.mesh.visible=!0,this.player.mesh.position.set(0,0,50)),this.world&&this.world.loadLevel(e),this.entities&&this.entities.setLevel(e),this.restart();const a=performance.now(),o=1800,l=c=>{const h=c-a,d=Math.min(h/o,1);this.world&&(this.world.warpFactor=Math.sin(d*Math.PI)),this.rendererManager&&(this.rendererManager.camera.fov=60+this.world.warpFactor*40,this.rendererManager.camera.updateProjectionMatrix(),d<.8&&this.rendererManager.shake(this.world.warpFactor*.8)),this.player&&(this.player.mesh.position.z=50*(1-d)),d<1?requestAnimationFrame(l):(this.world&&(this.world.warpFactor=0),this.rendererManager&&(this.rendererManager.camera.fov=60,this.rendererManager.camera.updateProjectionMatrix()))};requestAnimationFrame(l)}initGameObjects(){this.world=new j_(this.scene),this.player=new Py(this.scene),this.entities=new Fy(this.scene),this.clock=new Oa,ge.dispatch({type:Ce.START_GAME})}animate(){requestAnimationFrame(this.animate);const e=ge.getState();if(e.status==="menu"){if(this.world&&this.clock){const a=Math.min(this.clock.getDelta(),.1);this.rendererManager.updateMenuCamera(a),this.world.update(a,0),this.rendererManager.render()}else this.rendererManager.render();return}if(e.status==="gameover"){this.gameOverTriggered||(this.gameOverTriggered=!0,this.gameOver(e.score)),this.rendererManager.render();return}if(e.status!=="playing"){this.rendererManager.render();return}const t=this.isPausedInternally?0:Math.min(this.clock.getDelta(),.1),n=this.inputManager.update(),i=this.world.update(t,e.score);this.spawnController&&this.spawnController.update(t,i),this.entities.update(t,this.world.moveSpeed,this.player.mesh.position,i);const r=this.player.update(t,n);if(r.primary||r===!0){const a=this.player.mesh.position,o=this.player.loadoutBonuses?.ammoType||"default";this.entities.spawnBullet(a,0,o);let l=1;this.player.weaponLevel>=1&&(this.entities.spawnBullet(a,-.15,o),this.entities.spawnBullet(a,.15,o),l+=2),this.player.weaponLevel>=2&&(this.entities.spawnBullet(a,-.3,o),this.entities.spawnBullet(a,.3,o),l+=2),ge.dispatch({type:Ce.RECORD_METRIC,payload:{type:"shot",count:l}})}if(r.secondary){const a=this.player.mesh.position;this.entities.spawnMissile(a),ge.dispatch({type:Ce.RECORD_METRIC,payload:{type:"shot",count:1}})}this.entities.checkCollisions(this.player,a=>{const o=this.player?.loadoutBonuses?.scoreMultiplier||1,l=Math.floor(a*o);ge.dispatch({type:Ce.ADD_SCORE,payload:l}),ge.dispatch({type:Ce.RECORD_METRIC,payload:{type:"kill"}})},a=>{ge.dispatch({type:Ce.TAKE_DAMAGE,payload:a}),this.rendererManager&&this.rendererManager.shake(a*.05);const o=document.getElementById("damage-flash");o&&(o.classList.remove("active"),o.offsetWidth,o.classList.add("active"));try{"vibrate"in navigator&&(a<=10?navigator.vibrate(40):a<=30?navigator.vibrate([60,30,60]):navigator.vibrate([120,40,90,40,120]))}catch{}},a=>this.handlePowerup(a),a=>{const o=this.player&&this.player.loadoutBonuses&&this.player.loadoutBonuses.creditsMultiplier||1,l=Math.floor(a*o);ge.dispatch({type:Ce.ADD_CREDITS,payload:l}),typeof Oe<"u"&&Oe.addTransaction&&(Oe.addTransaction("loot",l,`Collected UNI Coin (Bonus x${o.toFixed(1)})`).catch(console.error),this.world&&this.world.levelId===1&&Oe.updateFactionStanding("spaceforce",.1))}),this.cameraController&&(this.cameraController.setMode(this.cameraMode),this.cameraController.update(this.player.mesh,i)),this.rendererManager.render()}async gameOver(e){ge.getState().status!=="gameover"&&ge.dispatch({type:Ce.GAME_OVER});const n=ge.getState(),i=(Date.now()-n.metrics.startTime)/1e3,r={score:e,...n.metrics,duration:i,endTime:Date.now()};await Oe.saveSession(r);const a=Math.floor(e/10);try{await Oe.addTransaction("reward",a,`Mission Complete - Score: ${e}`)}catch(o){console.error("Failed to award mission credits:",o)}this.multiplayer&&this.multiplayer.submitScore(e),e>1e3&&Oe.updateFactionStanding("spaceforce",2)}handlePowerup(e){ge.dispatch({type:Ce.RECORD_METRIC,payload:{type:"powerup"}}),e==="health"?ge.dispatch({type:Ce.HEAL,payload:25}):e==="rapid"?this.player.enableRapidFire():e==="spread"&&this.player.upgradeWeapon()}pauseGame(){ge.getState().status==="playing"&&(this.isPausedInternally=!0)}resumeGame(){this.isPausedInternally=!1,this.clock&&this.clock.getDelta(),document.visibilityState==="visible"&&this.requestWakeLock()}async requestWakeLock(){if("wakeLock"in navigator)try{this.wakeLock=await navigator.wakeLock.request("screen")}catch(e){console.warn(`Wake Lock request failed: ${e.name}, ${e.message}`)}}releaseWakeLock(){this.wakeLock&&this.wakeLock.release().then(()=>{this.wakeLock=null})}restart(){this.gameOverTriggered=!1,this.player&&this.player.reset(),this.entities&&this.entities.reset(),this.spawnController&&this.spawnController.resetTimers(),this.clock=new Oa}async finalizeInit(){try{try{await this.multiplayer.init()}catch(t){console.warn("Multiplayer init warning:",t)}try{await Oe.init()}catch(t){console.warn("DB init warning:",t)}try{await this.uiManager.init(),console.log("UI Initialized")}catch(t){console.error("UI Initialization Failed:",t)}const e=document.getElementById("loading-overlay");e&&(e.style.display="none"),this.hangarManager.init(),this.showHangar(),requestAnimationFrame(this.animate)}catch(e){console.error("Game finalizeInit failed:",e);const t=document.getElementById("loading-overlay"),n=document.getElementById("error-log");t&&n&&(document.getElementById("loading-status").innerText="INIT FAILED",n.style.display="block",n.innerText+=`
FINALIZE INIT ERROR: ${e.message}`),requestAnimationFrame(this.animate)}}}class Px{constructor({size:e=Math.max(1,Math.floor(navigator.hardwareConcurrency/2))}={}){this.size=e,this.workers=[],this.free=[],this.idCounter=1;for(let t=0;t<this.size;t++)try{const n=new Worker("./src/perf/worker-thread.js",{type:"module"});n._id=t,this.workers.push(n),this.free.push(n)}catch(n){console.warn("Worker creation failed",n);break}}async exec(e,t={}){if(this.free.length===0){if(this.workers.length===0)return await this._mainThreadExec(e,t);const i=this.workers[this.idCounter++%this.workers.length];return this._postToWorker(i,e,t)}const n=this.free.pop();try{return await this._postToWorker(n,e,t)}finally{this.free.push(n)}}_postToWorker(e,t,n){return new Promise((i,r)=>{const a=`${Date.now()}-${Math.random().toString(36).slice(2,9)}`,o=d=>{!d.data||d.data.id!==a||(e.removeEventListener("message",o),d.data.error?r(new Error(d.data.error)):i(d.data.result))};e.addEventListener("message",o),e.postMessage({id:a,task:t,payload:n});const l=setTimeout(()=>{e.removeEventListener("message",o),r(new Error("Worker timed out"))},12e3),c=i,h=r;i=d=>{clearTimeout(l),c(d)},r=d=>{clearTimeout(l),h(d)}})}async _mainThreadExec(e,t){if(e==="hashArrayBuffer")return await(async()=>{const n=t.buffer;if(!n)return null;const i=await crypto.subtle.digest("SHA-1",n);return Array.from(new Uint8Array(i)).map(r=>r.toString(16).padStart(2,"0")).join("")})();throw new Error("Unknown main-thread task")}dispose(){this.workers.forEach(e=>{try{e.terminate()}catch{}}),this.workers=[],this.free=[]}}function Lx(){const s={webgpu:!1,webgl2:!1,maxConcurrency:navigator.hardwareConcurrency||1,isLowPower:!1,userAgent:navigator.userAgent||""};typeof navigator.gpu<"u"&&(s.webgpu=!0);try{document.createElement("canvas").getContext("webgl2")&&(s.webgl2=!0)}catch{}const e=s.userAgent.toLowerCase();return(/mobi|android|iphone|ipad/.test(e)||s.maxConcurrency<=2)&&(s.isLowPower=!0),s.offscreen=typeof OffscreenCanvas<"u",s}async function Dx(){if(!("gpu"in navigator))return null;try{const s=await navigator.gpu.requestAdapter();if(!s)return null;const e=await s.requestDevice();return{adapter:s,device:e}}catch(s){return console.warn("WebGPU init failed",s),null}}const vh={_pool:null,caps:null,webgpu:null,async init({workerPoolSize:s}={}){try{return this.caps=Lx(),this._pool=new Px({size:s||Math.max(1,Math.floor((navigator.hardwareConcurrency||2)/2))}),Dx().then(e=>{e?(this.webgpu=e,console.info("WebGPU device available")):console.info("WebGPU unavailable")}).catch(e=>console.warn("WebGPU detection error",e)),console.info("Perf initialized",{caps:this.caps,poolSize:this._pool.workers.length}),!0}catch(e){return console.warn("Perf init failed",e),!1}},async hashArrayBuffer(s){return this._pool?this._pool.exec("hashArrayBuffer",{buffer:s}):null},async sha1String(s){return this._pool?this._pool.exec("sha1String",{text:s}):null},async compressFloats(s,e=32767){return this._pool?this._pool.exec("simpleCompressFloats",{floats:s,scale:e}):{data:Array.from(new Int16Array(s.map(t=>Math.round(Math.max(-1,Math.min(1,t))*e)))),scale:e}},dispose(){if(this._pool&&this._pool.dispose(),this._pool=null,this.webgpu&&this.webgpu.device)try{this.webgpu.device.destroy?.()}catch{}this.webgpu=null}};(async()=>{try{try{await vh.init(),window.__Perf=vh}catch(e){console.warn("Perf init failed",e)}console.log("Bootstrapping Game...");const s=new Ix;window.gameInstance=s,typeof s.finalizeInit=="function"?await s.finalizeInit():requestAnimationFrame(s.animate)}catch(s){console.error("Critical Game Boot Error:",s);const e=document.getElementById("error-log");e&&(e.style.display="block",e.innerText+=`
CRITICAL BOOT ERROR:
${s.stack||s.message}`)}})();export{qo as A,ct as B,Ct as C,vt as D,Zt as F,Re as M,In as P,Hs as R,td as S,Pe as a,tt as b,Y as c,tn as d,At as e,Ks as f,Yt as g,Qt as h,$t as r};
