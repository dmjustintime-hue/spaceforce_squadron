(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();class Pd{constructor(e){this.name=e}async create(e){return{id:String(Date.now()),...e}}async getList(){return[]}filter(){return this}subscribe(e){return e([]),()=>{}}async update(e,t){return{id:e,...t}}async delete(e){return!0}}class Ld{constructor(){this.clientId="mock-client",this.peers={},this.presence={},this.roomState={},this.client={id:this.clientId},this.initializeCalled=!1,this.onmessage=()=>{}}async initialize(){this.initializeCalled=!0,window.WebsimSocket}collection(e){return new Pd(e)}updatePresence(){}updateRoomState(){}requestPresenceUpdate(){}subscribePresence(e){try{e(this.presence)}catch{}return()=>{}}subscribeRoomState(e){try{e(this.roomState)}catch{}return()=>{}}subscribePresenceUpdateRequests(e){return()=>{}}send(){}dispatchMockEvent(e){try{this.onmessage({data:e})}catch(t){console.warn(t)}}}typeof window<"u"&&(typeof window.WebsimSocket>"u"&&(window.WebsimSocket=Ld),typeof window.websim>"u"&&(window.websim={getCurrentUser:async()=>({username:"pilot_mock",id:"mock-user",avatar_url:""}),getCurrentProject:async()=>({id:"mock-project",title:"Mock Project"}),upload:async s=>{throw new Error("upload unavailable in shim")},postComment:async()=>({error:"unavailable"}),chat:{completions:{create:async()=>({content:"Mock AI response"})}},addEventListener:()=>{},textToSpeech:async()=>({url:""}),imageGen:async()=>({url:""})}),typeof window.toggleModal>"u"&&(window.toggleModal=function(s,e=!0){try{const t=document.getElementById(s);if(!t)return;e?(t.style.display=s.includes("modal")||s.includes("screen")?"flex":"block",t.offsetWidth,t.classList.add("open")):(t.classList.remove("open"),t.style.display="none")}catch(t){console.warn("toggleModal shim error",t)}}),typeof window.setupTabs>"u"&&(window.setupTabs=function(){}),typeof window.createFlipCard>"u"&&(window.createFlipCard=function(s){const e=document.createElement("div");return e.innerText=s?.name||"Item",e.style.padding="8px",e.style.background="rgba(0,0,0,0.4)",e.style.color="#fff",e}),typeof window.renderPresenceEntry>"u"&&(window.renderPresenceEntry=function(s){const e=document.createElement("div");return e.innerText=s?.username||s?.id||"pilot",e.style.color="#fff",e}));const nl="183",Dd=0,Bl=1,Nd=2,Lr=1,xh=2,Ds=3,Jn=0,en=1,Zt=2,Un=0,Ri=1,ln=2,kl=3,zl=4,Ud=5,Ei=100,Fd=101,Od=102,Bd=103,kd=104,zd=200,Hd=201,Gd=202,Vd=203,Za=204,Ja=205,Wd=206,Xd=207,qd=208,$d=209,jd=210,Yd=211,Kd=212,Zd=213,Jd=214,Qa=0,eo=1,to=2,is=3,no=4,io=5,so=6,ro=7,vh=0,Qd=1,eu=2,Fn=0,Mh=1,Sh=2,bh=3,il=4,wh=5,Eh=6,Th=7,Hl="attached",tu="detached",Ah=300,Li=301,ss=302,Dr=303,oa=304,Jr=306,rs=1e3,Dn=1001,Vr=1002,At=1003,Ch=1004,Ns=1005,Ct=1006,Nr=1007,Yn=1008,on=1009,Rh=1010,Ih=1011,Gs=1012,sl=1013,Bn=1014,fn=1015,cn=1016,rl=1017,al=1018,Vs=1020,Ph=35902,Lh=35899,Dh=1021,Nh=1022,pn=1023,Qn=1026,Ai=1027,ol=1028,ll=1029,as=1030,cl=1031,hl=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,go=37490,_o=37491,yo=37808,xo=37809,vo=37810,Mo=37811,So=37812,bo=37813,wo=37814,Eo=37815,To=37816,Ao=37817,Co=37818,Ro=37819,Io=37820,Po=37821,Lo=36492,Do=36494,No=36495,Uo=36283,Fo=36284,Oo=36285,Bo=36286,Ws=2300,Xs=2301,la=2302,Gl=2303,Vl=2400,Wl=2401,Xl=2402,nu=2500,iu=0,Uh=1,ko=2,su=3200,Fh=0,ru=1,di="",kt="srgb",Qt="srgb-linear",Wr="linear",it="srgb",Oi=7680,ql=519,au=512,ou=513,lu=514,dl=515,cu=516,hu=517,ul=518,du=519,zo=35044,$l="300 es",Nn=2e3,qs=2001;function uu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function fu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function $s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pu(){const s=$s("canvas");return s.style.display="block",s}const jl={};function Xr(...s){const e="THREE."+s.shift();console.log(e,...s)}function Oh(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Te(...s){s=Oh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ue(...s){s=Oh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function qr(...s){const e=s.join(" ");e in jl||(jl[e]=!0,Te(...s))}function mu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const gu={[Qa]:eo,[to]:so,[no]:ro,[is]:io,[eo]:Qa,[so]:to,[ro]:no,[io]:is};class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yl=1234567;const Fs=Math.PI/180,os=180/Math.PI;function En(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[s&255]+Ht[s>>8&255]+Ht[s>>16&255]+Ht[s>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function fl(s,e){return(s%e+e)%e}function _u(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yu(s,e,t){return s!==e?(t-s)/(e-s):0}function Os(s,e,t){return(1-t)*s+t*e}function xu(s,e,t,n){return Os(s,e,1-Math.exp(-t*n))}function vu(s,e=1){return e-Math.abs(fl(s,e*2)-e)}function Mu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Su(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function bu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wu(s,e){return s+Math.random()*(e-s)}function Eu(s){return s*(.5-Math.random())}function Tu(s){s!==void 0&&(Yl=s);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Au(s){return s*Fs}function Cu(s){return s*os}function Ru(s){return(s&s-1)===0&&s!==0}function Iu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lu(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function st(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ho={DEG2RAD:Fs,RAD2DEG:os,generateUUID:En,clamp:Ye,euclideanModulo:fl,mapLinear:_u,inverseLerp:yu,lerp:Os,damp:xu,pingpong:vu,smoothstep:Mu,smootherstep:Su,randInt:bu,randFloat:wu,randFloatSpread:Eu,seededRandom:Tu,degToRad:Au,radToDeg:Cu,isPowerOfTwo:Ru,ceilPowerOfTwo:Iu,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Lu,normalize:st,denormalize:Mn};class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ei{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*_;g<0&&(u=-u,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){const v=Math.acos(g),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ca.copy(this).projectOnVector(e),this.sub(ca)}reflect(e){return this.sub(ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ca=new I,Kl=new ei;class He{constructor(e,t,n,i,r,a,o,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],v=i[1],S=i[4],M=i[7],A=i[2],E=i[5],R=i[8];return r[0]=a*_+o*v+l*A,r[3]=a*g+o*S+l*E,r[6]=a*p+o*M+l*R,r[1]=c*_+h*v+d*A,r[4]=c*g+h*S+d*E,r[7]=c*p+h*M+d*R,r[2]=u*_+f*v+m*A,r[5]=u*g+f*S+m*E,r[8]=u*p+f*M+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ha=new He,Zl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Du(){const s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?Wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return qr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return qr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),s}const Ke=Du();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Bi;class Nu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=$s("canvas")),Bi.width=e.width,Bi.height=e.height;const i=Bi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$s("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uu=0;class pl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(da(i[a].image)):r.push(da(i[a]))}else r=da(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}let Fu=0;const ua=new I;class Ft extends fs{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=Dn,i=Dn,r=Ct,a=Yn,o=pn,l=on,c=Ft.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=En(),this.name="",this.source=new pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Ah;Ft.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,i=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(f+1)/2,A=(p+1)/2,E=(h+u)/4,R=(d+_)/4,x=(m+g)/4;return S>M&&S>A?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=E/n,r=R/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=x/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=R/r,i=x/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ou extends fs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];const i={width:e,height:t,depth:n.depth},r=new Ft(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new pl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends Ou{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bh extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bu extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class We{constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,m,_,g){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,m,_,g)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),a=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,_=c*d;t[0]=u+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ku,e,zu)}lookAt(e,t,n){const i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(n,sn),si.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(n,sn)),si.normalize(),ir.crossVectors(sn,si),i[0]=si.x,i[4]=ir.x,i[8]=sn.x,i[1]=si.y,i[5]=ir.y,i[9]=sn.y,i[2]=si.z,i[6]=ir.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],S=n[7],M=n[11],A=n[15],E=i[0],R=i[4],x=i[8],w=i[12],F=i[1],C=i[5],U=i[9],O=i[13],H=i[2],V=i[6],k=i[10],G=i[14],ee=i[3],Z=i[7],he=i[11],ge=i[15];return r[0]=a*E+o*F+l*H+c*ee,r[4]=a*R+o*C+l*V+c*Z,r[8]=a*x+o*U+l*k+c*he,r[12]=a*w+o*O+l*G+c*ge,r[1]=h*E+d*F+u*H+f*ee,r[5]=h*R+d*C+u*V+f*Z,r[9]=h*x+d*U+u*k+f*he,r[13]=h*w+d*O+u*G+f*ge,r[2]=m*E+_*F+g*H+p*ee,r[6]=m*R+_*C+g*V+p*Z,r[10]=m*x+_*U+g*k+p*he,r[14]=m*w+_*O+g*G+p*ge,r[3]=v*E+S*F+M*H+A*ee,r[7]=v*R+S*C+M*V+A*Z,r[11]=v*x+S*U+M*k+A*he,r[15]=v*w+S*O+M*G+A*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],v=l*f-c*u,S=o*f-c*d,M=o*u-l*d,A=a*f-c*h,E=a*u-l*h,R=a*d-o*h;return t*(_*v-g*S+p*M)-n*(m*v-g*A+p*E)+i*(m*S-_*A+p*R)-r*(m*M-_*E+g*R)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=t*o-n*a,S=t*l-i*a,M=t*c-r*a,A=n*l-i*o,E=n*c-r*o,R=i*c-r*l,x=h*_-d*m,w=h*g-u*m,F=h*p-f*m,C=d*g-u*_,U=d*p-f*_,O=u*p-f*g,H=v*O-S*U+M*C+A*F-E*w+R*x;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/H;return e[0]=(o*O-l*U+c*C)*V,e[1]=(i*U-n*O-r*C)*V,e[2]=(_*R-g*E+p*A)*V,e[3]=(u*E-d*R-f*A)*V,e[4]=(l*F-a*O-c*w)*V,e[5]=(t*O-i*F+r*w)*V,e[6]=(g*M-m*R-p*S)*V,e[7]=(h*R-u*M+f*S)*V,e[8]=(a*U-o*F+c*x)*V,e[9]=(n*F-t*U-r*x)*V,e[10]=(m*E-_*M+p*v)*V,e[11]=(d*M-h*E-f*v)*V,e[12]=(o*w-a*C-l*x)*V,e[13]=(t*C-n*w+i*x)*V,e[14]=(_*S-m*A-g*v)*V,e[15]=(h*A-d*S+u*v)*V,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,_=a*h,g=a*d,p=o*d,v=l*c,S=l*h,M=l*d,A=n.x,E=n.y,R=n.z;return i[0]=(1-(_+p))*A,i[1]=(f+M)*A,i[2]=(m-S)*A,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(u+p))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(m+S)*R,i[9]=(g-v)*R,i[10]=(1-(u+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ki.set(i[0],i[1],i[2]).length();const o=ki.set(i[4],i[5],i[6]).length(),l=ki.set(i[8],i[9],i[10]).length();r<0&&(a=-a),yn.copy(this);const c=1/a,h=1/o,d=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Nn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Nn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===qs)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Nn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Nn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===qs)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ki=new I,yn=new We,ku=new I(0,0,0),zu=new I(1,1,1),si=new I,ir=new I,sn=new I,Ql=new We,ec=new ei;class gn{constructor(e=0,t=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ec.setFromEuler(this),this.setFromQuaternion(ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hu=0;const tc=new I,zi=new ei,Vn=new We,sr=new I,Ms=new I,Gu=new I,Vu=new ei,nc=new I(1,0,0),ic=new I(0,1,0),sc=new I(0,0,1),rc={type:"added"},Wu={type:"removed"},Hi={type:"childadded",child:null},fa={type:"childremoved",child:null};class gt extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new I,t=new gn,n=new ei,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new He}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(nc,e)}rotateY(e){return this.rotateOnAxis(ic,e)}rotateZ(e){return this.rotateOnAxis(sc,e)}translateOnAxis(e,t){return tc.copy(e).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nc,e)}translateY(e){return this.translateOnAxis(ic,e)}translateZ(e){return this.translateOnAxis(sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sr.copy(e):sr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ms,sr,this.up):Vn.lookAt(sr,Ms,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(Vn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wu),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,Gu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Vu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}gt.DEFAULT_UP=new I(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jt extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xu={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},rr={h:0,s:0,l:0};function ma(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=fl(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ma(a,r,e+1/3),this.g=ma(a,r,e),this.b=ma(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Ke.workingToColorSpace(Gt.copy(this),e),Math.round(Ye(Gt.r*255,0,255))*65536+Math.round(Ye(Gt.g*255,0,255))*256+Math.round(Ye(Gt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Gt.copy(this),t);const n=Gt.r,i=Gt.g,r=Gt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=kt){Ke.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,i=Gt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(rr);const n=Os(ri.h,rr.h,t),i=Os(ri.s,rr.s,t),r=Os(ri.l,rr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new me;me.NAMES=zh;class Yt{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new Yt(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hh extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xn=new I,Wn=new I,ga=new I,Xn=new I,Gi=new I,Vi=new I,ac=new I,_a=new I,ya=new I,xa=new I,va=new pt,Ma=new pt,Sa=new pt;class Sn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xn.subVectors(e,t),i.cross(xn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xn.subVectors(i,t),Wn.subVectors(n,t),ga.subVectors(e,t);const a=xn.dot(xn),o=xn.dot(Wn),l=xn.dot(ga),c=Wn.dot(Wn),h=Wn.dot(ga),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return va.setScalar(0),Ma.setScalar(0),Sa.setScalar(0),va.fromBufferAttribute(e,t),Ma.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(va,r.x),a.addScaledVector(Ma,r.y),a.addScaledVector(Sa,r.z),a}static isFrontFacing(e,t,n,i){return xn.subVectors(n,t),Wn.subVectors(e,t),xn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),xn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Gi.subVectors(i,n),Vi.subVectors(r,n),_a.subVectors(e,n);const l=Gi.dot(_a),c=Vi.dot(_a);if(l<=0&&c<=0)return t.copy(n);ya.subVectors(e,i);const h=Gi.dot(ya),d=Vi.dot(ya);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Gi,a);xa.subVectors(e,r);const f=Gi.dot(xa),m=Vi.dot(xa);if(m>=0&&f<=m)return t.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Vi,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return ac.subVectors(r,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(ac,o);const p=1/(g+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(Gi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),or.subVectors(this.max,Ss),Wi.subVectors(e.a,Ss),Xi.subVectors(e.b,Ss),qi.subVectors(e.c,Ss),ai.subVectors(Xi,Wi),oi.subVectors(qi,Xi),mi.subVectors(Wi,qi);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-mi.z,mi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,mi.z,0,-mi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-mi.y,mi.x,0];return!ba(t,Wi,Xi,qi,or)||(t=[1,0,0,0,1,0,0,0,1],!ba(t,Wi,Xi,qi,or))?!1:(lr.crossVectors(ai,oi),t=[lr.x,lr.y,lr.z],ba(t,Wi,Xi,qi,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const qn=[new I,new I,new I,new I,new I,new I,new I,new I],vn=new I,ar=new kn,Wi=new I,Xi=new I,qi=new I,ai=new I,oi=new I,mi=new I,Ss=new I,or=new I,lr=new I,gi=new I;function ba(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){gi.fromArray(s,r);const o=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Et=new I,cr=new Le;let qu=0;class Tt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zo,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zo&&(e.usage=this.usage),e}}class Gh extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vh extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const $u=new kn,bs=new I,wa=new I;class zn{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$u.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(wa)),this.expandByPoint(bs.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ju=0;const hn=new We,Ea=new gt,$i=new I,rn=new kn,ws=new kn,Nt=new I;class _t extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uu(e)?Vh:Gh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Ea.lookAt(e),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(rn.min,ws.min),rn.expandByPoint(Nt),Nt.addVectors(rn.max,ws.max),rn.expandByPoint(Nt)):(rn.expandByPoint(ws.min),rn.expandByPoint(ws.max))}rn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(e,c),Nt.add($i)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new I,l[x]=new I;const c=new I,h=new I,d=new I,u=new Le,f=new Le,m=new Le,_=new I,g=new I;function p(x,w,F){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,F),u.fromBufferAttribute(r,x),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,F),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(C),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[x].add(_),o[w].add(_),o[F].add(_),l[x].add(g),l[w].add(g),l[F].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let x=0,w=v.length;x<w;++x){const F=v[x],C=F.start,U=F.count;for(let O=C,H=C+U;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new I,M=new I,A=new I,E=new I;function R(x){A.fromBufferAttribute(i,x),E.copy(A);const w=o[x];S.copy(w),S.sub(A.multiplyScalar(A.dot(w))).normalize(),M.crossVectors(E,w);const C=M.dot(l[x])<0?-1:1;a.setXYZW(x,S.x,S.y,S.z,C)}for(let x=0,w=v.length;x<w;++x){const F=v[x],C=F.start,U=F.count;for(let O=C,H=C+U;O<H;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Tt(u,h,d)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _t,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zo,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jt=new I;class ml{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ml(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Ku=0;class On extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Ri,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const $n=new I,Ta=new I,hr=new I,li=new I,Aa=new I,dr=new I,Ca=new I;class Qr{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ta.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Ta);const r=e.distanceTo(t)*.5,a=-this.direction.dot(hr),o=li.dot(this.direction),l=-li.dot(hr),c=li.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ta).addScaledVector(hr,u),f}intersectSphere(e,t){$n.subVectors(e.center,this.origin);const n=$n.dot(this.direction),i=$n.dot($n)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,i,r){Aa.subVectors(t,e),dr.subVectors(n,e),Ca.crossVectors(Aa,dr);let a=this.direction.dot(Ca),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,e);const l=o*this.direction.dot(dr.crossVectors(li,dr));if(l<0)return null;const c=o*this.direction.dot(Aa.cross(li));if(c<0||l+c>a)return null;const h=-o*li.dot(Ca);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const oc=new We,_i=new Qr,ur=new zn,lc=new I,fr=new I,pr=new I,mr=new I,Ra=new I,gr=new I,cc=new I,_r=new I;class K extends gt{constructor(e=new _t,t=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Ra.fromBufferAttribute(d,e),a?gr.addScaledVector(Ra,h):gr.addScaledVector(Ra.sub(t),h))}t.add(gr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(ur.containsPoint(_i.origin)===!1&&(_i.intersectSphere(ur,lc)===null||_i.origin.distanceToSquared(lc)>(e.far-e.near)**2))&&(oc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(oc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,A=S;M<A;M+=3){const E=o.getX(M),R=o.getX(M+1),x=o.getX(M+2);i=yr(this,p,e,n,c,h,d,E,R,x),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);i=yr(this,a,e,n,c,h,d,v,S,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,A=S;M<A;M+=3){const E=M,R=M+1,x=M+2;i=yr(this,p,e,n,c,h,d,E,R,x),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,S=g+1,M=g+2;i=yr(this,a,e,n,c,h,d,v,S,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Zu(s,e,t,n,i,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Jn,o),l===null)return null;_r.copy(o),_r.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(_r);return c<t.near||c>t.far?null:{distance:c,point:_r.clone(),object:s}}function yr(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,fr),s.getVertexPosition(l,pr),s.getVertexPosition(c,mr);const h=Zu(s,e,t,n,fr,pr,mr,cc);if(h){const d=new I;Sn.getBarycoord(cc,fr,pr,mr,d),i&&(h.uv=Sn.getInterpolatedAttribute(i,o,l,c,d,new Le)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,o,l,c,d,new Le)),a&&(h.normal=Sn.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new I,materialIndex:0};Sn.getNormal(fr,pr,mr,u.normal),h.face=u,h.barycoord=d}return h}const hc=new I,dc=new pt,uc=new pt,Ju=new I,fc=new We,xr=new I,Ia=new zn,pc=new We,Pa=new Qr;class Qu extends K{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hl,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xr),this.boundingBox.expandByPoint(xr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xr),this.boundingSphere.expandByPoint(xr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),e.ray.intersectsSphere(Ia)!==!1&&(pc.copy(i).invert(),Pa.copy(e.ray).applyMatrix4(pc),!(this.boundingBox!==null&&Pa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;dc.fromBufferAttribute(i.attributes.skinIndex,e),uc.fromBufferAttribute(i.attributes.skinWeight,e),hc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=uc.getComponent(r);if(a!==0){const o=dc.getComponent(r);fc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ju.copy(hc).applyMatrix4(fc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Wh extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class gl extends Ft{constructor(e=null,t=1,n=1,i,r,a,o,l,c=At,h=At,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mc=new We,ef=new We;class _l{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:ef;mc.multiplyMatrices(o,t[r]),mc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new _l(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new gl(t,e,e,pn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Te("Skeleton: No bone found with UUID:",r),a=new Wh),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Go extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ji=new We,gc=new We,vr=[],_c=new kn,tf=new We,Es=new K,Ts=new zn;class nf extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),_c.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(_c)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Ts.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ji),gc.multiplyMatrices(n,ji),Es.matrixWorld=gc,Es.raycast(e,vr);for(let a=0,o=vr.length;a<o;a++){const l=vr[a];l.instanceId=r,l.object=this,t.push(l)}vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gl(new Float32Array(i*this.count),i,this.count,ol,fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const La=new I,sf=new I,rf=new He;class wi{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=La.subVectors(n,t).cross(sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(La),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||rf.getNormalMatrix(e),i=this.coplanarPoint(La).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new zn,af=new Le(.5,.5),Mr=new I;class yl{constructor(e=new wi,t=new wi,n=new wi,i=new wi,r=new wi,a=new wi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],S=r[13],M=r[14],A=r[15];if(i[0].setComponents(c-a,f-h,p-m,A-v).normalize(),i[1].setComponents(c+a,f+h,p+m,A+v).normalize(),i[2].setComponents(c+o,f+d,p+_,A+S).normalize(),i[3].setComponents(c-o,f-d,p-_,A-S).normalize(),n)i[4].setComponents(l,u,g,M).normalize(),i[5].setComponents(c-l,f-u,p-g,A-M).normalize();else if(i[4].setComponents(c-l,f-u,p-g,A-M).normalize(),t===Nn)i[5].setComponents(c+l,f+u,p+g,A+M).normalize();else if(t===qs)i[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);const t=af.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Mr.x=i.normal.x>0?e.max.x:e.min.x,Mr.y=i.normal.y>0?e.max.y:e.min.y,Mr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xh extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $r=new I,jr=new I,yc=new We,As=new Qr,Sr=new zn,Da=new I,xc=new I;class xl extends gt{constructor(e=new _t,t=new Xh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$r.fromBufferAttribute(t,i-1),jr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$r.distanceTo(jr);e.setAttribute("lineDistance",new Qe(n,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=r,e.ray.intersectsSphere(Sr)===!1)return;yc.copy(i).invert(),As.copy(e.ray).applyMatrix4(yc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),v=h.getX(_+1),S=br(this,e,As,l,p,v,_);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=br(this,e,As,l,_,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=br(this,e,As,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=br(this,e,As,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function br(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if($r.fromBufferAttribute(o,i),jr.fromBufferAttribute(o,r),t.distanceSqToSegment($r,jr,Da,xc)>n)return;Da.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Da);if(!(c<e.near||c>e.far))return{distance:c,point:xc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const vc=new I,Mc=new I;class of extends xl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)vc.fromBufferAttribute(t,i),Mc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vc.distanceTo(Mc);e.setAttribute("lineDistance",new Qe(n,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lf extends xl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ea extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sc=new We,Vo=new Qr,wr=new zn,Er=new I;class vl extends gt{constructor(e=new _t,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;Sc.copy(i).invert(),Vo.copy(e.ray).applyMatrix4(Sc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){const g=c.getX(m);Er.fromBufferAttribute(d,g),bc(Er,g,l,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)Er.fromBufferAttribute(d,m),bc(Er,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function bc(s,e,t,n,i,r,a){const o=Vo.distanceSqToPoint(s);if(o<t){const l=new I;Vo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class qh extends Ft{constructor(e=[],t=Li,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class js extends Ft{constructor(e,t,n=Bn,i,r,a,o=At,l=At,c,h=Qn,d=1){if(h!==Qn&&h!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class cf extends js{constructor(e,t=Bn,n=Li,i,r,a=At,o=At,l,c=Qn){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $h extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ut extends _t{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function m(_,g,p,v,S,M,A,E,R,x,w){const F=M/R,C=A/x,U=M/2,O=A/2,H=E/2,V=R+1,k=x+1;let G=0,ee=0;const Z=new I;for(let he=0;he<k;he++){const ge=he*C-O;for(let ue=0;ue<V;ue++){const Ge=ue*F-U;Z[_]=Ge*v,Z[g]=ge*S,Z[p]=H,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[p]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(ue/R),d.push(1-he/x),G+=1}}for(let he=0;he<x;he++)for(let ge=0;ge<R;ge++){const ue=u+ge+V*he,Ge=u+ge+V*(he+1),mt=u+(ge+1)+V*(he+1),ft=u+(ge+1)+V*he;l.push(ue,Ge,ft),l.push(Ge,mt,ft),ee+=6}o.addGroup(f,ee,w),f+=ee,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ml extends _t{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,m=n*2+r,_=i+1,g=new I,p=new I;for(let v=0;v<=m;v++){let S=0,M=0,A=0,E=0;if(v<=n){const w=v/n,F=w*Math.PI/2;M=-h-e*Math.cos(F),A=e*Math.sin(F),E=-e*Math.cos(F),S=w*d}else if(v<=n+r){const w=(v-n)/r;M=-h+w*t,A=e,E=0,S=d+w*u}else{const w=(v-n-r)/n,F=w*Math.PI/2;M=h+e*Math.sin(F),A=e*Math.cos(F),E=e*Math.sin(F),S=d+u+w*d}const R=Math.max(0,Math.min(1,S/f));let x=0;v===0?x=.5/i:v===m&&(x=-.5/i);for(let w=0;w<=i;w++){const F=w/i,C=F*Math.PI*2,U=Math.sin(C),O=Math.cos(C);p.x=-A*O,p.y=M,p.z=A*U,o.push(p.x,p.y,p.z),g.set(-A*O,E,A*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(F+x,R)}if(v>0){const w=(v-1)*_;for(let F=0;F<i;F++){const C=w+F,U=w+F+1,O=v*_+F,H=v*_+F+1;a.push(C,U,O),a.push(U,H,O)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Xt extends _t{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const _=[],g=n/2;let p=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function v(){const M=new I,A=new I;let E=0;const R=(t-e)/n;for(let x=0;x<=r;x++){const w=[],F=x/r,C=F*(t-e)+e;for(let U=0;U<=i;U++){const O=U/i,H=O*l+o,V=Math.sin(H),k=Math.cos(H);A.x=C*V,A.y=-F*n+g,A.z=C*k,d.push(A.x,A.y,A.z),M.set(V,R,k).normalize(),u.push(M.x,M.y,M.z),f.push(O,1-F),w.push(m++)}_.push(w)}for(let x=0;x<i;x++)for(let w=0;w<r;w++){const F=_[w][x],C=_[w+1][x],U=_[w+1][x+1],O=_[w][x+1];(e>0||w!==0)&&(h.push(F,C,O),E+=3),(t>0||w!==r-1)&&(h.push(C,U,O),E+=3)}c.addGroup(p,E,0),p+=E}function S(M){const A=m,E=new Le,R=new I;let x=0;const w=M===!0?e:t,F=M===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,g*F,0),u.push(0,F,0),f.push(.5,.5),m++;const C=m;for(let U=0;U<=i;U++){const H=U/i*l+o,V=Math.cos(H),k=Math.sin(H);R.x=w*k,R.y=g*F,R.z=w*V,d.push(R.x,R.y,R.z),u.push(0,F,0),E.x=V*.5+.5,E.y=k*.5*F+.5,f.push(E.x,E.y),m++}for(let U=0;U<i;U++){const O=A+U,H=C+U;M===!0?h.push(H,H+1,O):h.push(H+1,H,O),x+=3}c.addGroup(p,x,M===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wt extends Xt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Wt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ps extends _t{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new I,M=new I,A=new I;for(let E=0;E<t.length;E+=3)f(t[E+0],S),f(t[E+1],M),f(t[E+2],A),l(S,M,A,v)}function l(v,S,M,A){const E=A+1,R=[];for(let x=0;x<=E;x++){R[x]=[];const w=v.clone().lerp(M,x/E),F=S.clone().lerp(M,x/E),C=E-x;for(let U=0;U<=C;U++)U===0&&x===E?R[x][U]=w:R[x][U]=w.clone().lerp(F,U/C)}for(let x=0;x<E;x++)for(let w=0;w<2*(E-x)-1;w++){const F=Math.floor(w/2);w%2===0?(u(R[x][F+1]),u(R[x+1][F]),u(R[x][F])):(u(R[x][F+1]),u(R[x+1][F+1]),u(R[x+1][F]))}}function c(v){const S=new I;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){const v=new I;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];const M=g(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(M,1-A)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){const S=a[v+0],M=a[v+2],A=a[v+4],E=Math.max(S,M,A),R=Math.min(S,M,A);E>.9&&R<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,S){const M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function m(){const v=new I,S=new I,M=new I,A=new I,E=new Le,R=new Le,x=new Le;for(let w=0,F=0;w<r.length;w+=9,F+=6){v.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),E.set(a[F+0],a[F+1]),R.set(a[F+2],a[F+3]),x.set(a[F+4],a[F+5]),A.copy(v).add(S).add(M).divideScalar(3);const C=g(A);_(E,F+0,v,C),_(R,F+2,S,C),_(x,F+4,M,C)}}function _(v,S,M,A){A<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.vertices,e.indices,e.radius,e.detail)}}class Ys extends ps{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ys(e.radius,e.detail)}}class ts extends ps{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ts(e.radius,e.detail)}}class Ks extends ps{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ks(e.radius,e.detail)}}class Ni extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const v=p*u-a;for(let S=0;S<c;S++){const M=S*d-r;m.push(M,-v,0),_.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const S=v+c*p,M=v+c*(p+1),A=v+1+c*(p+1),E=v+1+c*p;f.push(S,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bs extends _t{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new I,m=new Le;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const v=p+g,S=v,M=v+n+1,A=v+n+2,E=v+1;o.push(S,M,E),o.push(M,A,E)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class un extends _t{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const v=[],S=p/n;let M=0;p===0&&a===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const E=A/t;d.x=-e*Math.cos(i+E*r)*Math.sin(a+S*o),d.y=e*Math.cos(a+S*o),d.z=e*Math.sin(i+E*r)*Math.sin(a+S*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(E+M,1-S),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const S=h[p][v+1],M=h[p][v],A=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(S,M,E),(p!==n-1||l<Math.PI)&&f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ta extends ps{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ta(e.radius,e.detail)}}class Ci extends _t{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new I,f=new I,m=new I;for(let _=0;_<=n;_++){const g=a+_/n*o;for(let p=0;p<=i;p++){const v=p/i*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){const p=(i+1)*_+g-1,v=(i+1)*(_-1)+g-1,S=(i+1)*(_-1)+g,M=(i+1)*_+g;l.push(p,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function ls(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Kt(s){const e={};for(let t=0;t<s.length;t++){const n=ls(s[t]);for(const i in n)e[i]=n[i]}return e}function hf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Yr={clone:ls,merge:Kt};var df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ff extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pe extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lt extends Pe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class pf extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mf extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Tr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function gf(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function wc(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Yh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class ms{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class _f extends ms{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:r=e,o=2*t-n;break;case Xl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=e,l=2*n-t;break;case Xl:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,S=(-1-f)*g+(1.5+f)*_+.5*m,M=f*g-f*_;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[c+A]+S*a[l+A]+M*a[d+A];return r}}class yf extends ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}}class xf extends ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class vf extends ms{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){const _=(n-t)/(i-t),g=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*_;return r}const f=o*2,m=e-1;for(let _=0;_!==o;++_){const g=a[c+_],p=a[l+_],v=m*f+_*2,S=u[v],M=u[v+1],A=e*f+_*2,E=d[A],R=d[A+1];let x=(n-t)/(i-t),w,F,C,U,O;for(let H=0;H<8;H++){w=x*x,F=w*x,C=1-x,U=C*C,O=U*C;const k=O*t+3*U*x*S+3*C*w*E+F*i-n;if(Math.abs(k)<1e-10)break;const G=3*U*(S-t)+6*C*x*(E-S)+3*w*(i-E);if(Math.abs(G)<1e-10)break;x=x-k/G,x=Math.max(0,Math.min(1,x))}r[_]=O*g+3*U*x*M+3*C*w*R+F*p}return r}}class Tn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new vf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break;case Gl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&fu(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const _=t[d+m];if(_!==t[u+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Xs;class gs extends Tn{constructor(e,t,n){super(e,t,n)}}gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ws;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Kh extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}Kh.prototype.ValueTypeName="color";class cs extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}cs.prototype.ValueTypeName="number";class Mf extends ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}}class hs extends Tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Mf(this.times,this.values,this.getValueSize(),e)}}hs.prototype.ValueTypeName="quaternion";hs.prototype.InterpolantFactoryMethodSmooth=void 0;class _s extends Tn{constructor(e,t,n){super(e,t,n)}}_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ws;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;class ds extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}ds.prototype.ValueTypeName="vector";class Sf{constructor(e="",t=-1,n=[],i=nu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=En(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(wf(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=gf(l);l=wc(l,1,h),c=wc(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new cs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Te("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ue("AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,_){if(f.length!==0){const g=[],p=[];Yh(f,g,p,m),g.length!==0&&_.push(new d(u,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let _=0;_<u[m].morphTargets.length;_++)f[u[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let v=0;v!==u[m].morphTargets.length;++v){const S=u[m];g.push(S.time),p.push(S.morphTarget===_?1:0)}i.push(new cs(".morphTargetInfluence["+_+"]",g,p))}l=f.length*a}else{const f=".bones["+t[d].name+"]";n(ds,f+".position",u,"pos",i),n(hs,f+".quaternion",u,"rot",i),n(ds,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function bf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return ds;case"color":return Kh;case"quaternion":return hs;case"bool":case"boolean":return gs;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=bf(s.type);if(s.times===void 0){const t=[],n=[];Yh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Ec(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Ec(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ec(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Ef{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Tf=new Ef;class ys{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ys.DEFAULT_MATERIAL_NAME="__DEFAULT";const jn={};class Af extends Error{constructor(e,t){super(e),this.response=t}}class Zh extends ys{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:i});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=jn[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){v();function v(){d.read().then(({done:S,value:M})=>{if(S)p.close();else{_+=M.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let E=0,R=h.length;E<R;E++){const x=h[E];x.onProgress&&x.onProgress(A)}p.enqueue(M),v()}},S=>{p.error(S)})}}});return new Response(g)}else throw new Af(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Kn.add(`file:${e}`,c);const h=jn[e];delete jn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=jn[e];if(h===void 0)throw this.manager.itemError(e),c;delete jn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Yi=new WeakMap;class Cf extends ys{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Kn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Yi.get(a);d===void 0&&(d=[],Yi.set(a,d)),d.push({onLoad:t,onError:i})}return a}const o=$s("img");function l(){h(),t&&t(this);const d=Yi.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Yi.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),Kn.remove(`image:${e}`);const u=Yi.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}Yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Js extends ys{constructor(e){super(e)}load(e,t,n,i){const r=new Ft,a=new Cf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class na extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Na=new We,Tc=new I,Ac=new I;class Sl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===qs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ar=new I,Cr=new ei,Cn=new I;class Jh extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ar,Cr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Cr,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ar,Cr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Cr,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ci=new I,Cc=new Le,Rc=new Le;class qt extends Jh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Cc,Rc),t.subVectors(Rc,Cc)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Rf extends Sl{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Qh extends na{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class If extends Sl{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}}class In extends na{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new If}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Qs extends Jh{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Pf extends Sl{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xt extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Wo extends na{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class ks{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ua=new WeakMap;class Lf extends ys{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Kn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Ua.has(a)===!0)i&&i(Ua.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ua.set(l,c),Kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ki=-90,Zi=1;class Df extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qt(Ki,Zi,e,t);i.layers=this.layers,this.add(i);const r=new qt(Ki,Zi,e,t);r.layers=this.layers,this.add(r);const a=new qt(Ki,Zi,e,t);a.layers=this.layers,this.add(a);const o=new qt(Ki,Zi,e,t);o.layers=this.layers,this.add(o);const l=new qt(Ki,Zi,e,t);l.layers=this.layers,this.add(l);const c=new qt(Ki,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Nf extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Uf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ff.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ff(){this._document.hidden===!1&&this.reset()}const bl="\\[\\]\\.:\\/",Of=new RegExp("["+bl+"]","g"),wl="[^"+bl+"]",Bf="[^"+bl.replace("\\.","")+"]",kf=/((?:WC+[\/:])*)/.source.replace("WC",wl),zf=/(WCOD+)?/.source.replace("WCOD",Bf),Hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),Gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),Vf=new RegExp("^"+kf+zf+Hf+Gf+"$"),Wf=["material","materials","bones","map"];class Xf{constructor(e,t,n){const i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class rt{constructor(e,t,n){this.path=t,this.parsedPath=n||rt.parseTrackName(t),this.node=rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new rt.Composite(e,t,n):new rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(e){const t=Vf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}rt.Composite=Xf;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Fa{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Te("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ic(s,e,t,n){const i=qf(n);switch(t){case Dh:return s*e;case ol:return s*e/i.components*i.byteLength;case ll:return s*e/i.components*i.byteLength;case as:return s*e*2/i.components*i.byteLength;case cl:return s*e*2/i.components*i.byteLength;case Nh:return s*e*3/i.components*i.byteLength;case pn:return s*e*4/i.components*i.byteLength;case hl:return s*e*4/i.components*i.byteLength;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oo:case co:return Math.max(s,16)*Math.max(e,8)/4;case ao:case lo:return Math.max(s,8)*Math.max(e,8)/2;case ho:case uo:case po:case mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fo:case go:case _o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case So:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case wo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Io:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Lo:case Do:case No:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Uo:case Fo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Oo:case Bo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qf(s){switch(s){case on:case Rh:return{byteLength:1,components:1};case Gs:case Ih:case cn:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case Bn:case sl:case fn:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);function ed(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function $f(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,Kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,qp=`uniform sampler2D dfgLUT;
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
}`,$p=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,vg=`#define TOON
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
}`,Mg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:jf,alphahash_pars_fragment:Yf,alphamap_fragment:Kf,alphamap_pars_fragment:Zf,alphatest_fragment:Jf,alphatest_pars_fragment:Qf,aomap_fragment:ep,aomap_pars_fragment:tp,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:ap,iridescence_fragment:op,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:dp,clipping_planes_vertex:up,color_fragment:fp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:_p,cube_uv_reflection_fragment:yp,defaultnormal_vertex:xp,displacementmap_pars_vertex:vp,displacementmap_vertex:Mp,emissivemap_fragment:Sp,emissivemap_pars_fragment:bp,colorspace_fragment:wp,colorspace_pars_fragment:Ep,envmap_fragment:Tp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Cp,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:zp,envmap_vertex:Ip,fog_vertex:Pp,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Fp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Bp,lights_pars_begin:kp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:qp,lights_fragment_begin:$p,lights_fragment_maps:jp,lights_fragment_end:Yp,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:Qp,map_fragment:em,map_pars_fragment:tm,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:am,morphcolor_vertex:om,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:hm,normal_fragment_begin:dm,normal_fragment_maps:um,normal_pars_fragment:fm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:xm,iridescence_pars_fragment:vm,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:bm,project_vertex:wm,dithering_fragment:Em,dithering_pars_fragment:Tm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Im,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Dm,skinning_pars_vertex:Nm,skinning_vertex:Um,skinnormal_vertex:Fm,specularmap_fragment:Om,specularmap_pars_fragment:Bm,tonemapping_fragment:km,tonemapping_pars_fragment:zm,transmission_fragment:Hm,transmission_pars_fragment:Gm,uv_pars_fragment:Vm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:$m,background_frag:jm,backgroundCube_vert:Ym,backgroundCube_frag:Km,cube_vert:Zm,cube_frag:Jm,depth_vert:Qm,depth_frag:eg,distance_vert:tg,distance_frag:ng,equirect_vert:ig,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:ag,meshbasic_vert:og,meshbasic_frag:lg,meshlambert_vert:cg,meshlambert_frag:hg,meshmatcap_vert:dg,meshmatcap_frag:ug,meshnormal_vert:fg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:_g,meshphysical_frag:yg,meshtoon_vert:xg,meshtoon_frag:vg,points_vert:Mg,points_frag:Sg,shadow_vert:bg,shadow_frag:wg,sprite_vert:Eg,sprite_frag:Tg},oe={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ln={basic:{uniforms:Kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Kt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Kt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new me(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Kt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Kt([oe.points,oe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Kt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Kt([oe.common,oe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Kt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Kt([oe.sprite,oe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Kt([oe.common,oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Kt([oe.lights,oe.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Ln.physical={uniforms:Kt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Rr={r:0,b:0,g:0},xi=new gn,Ag=new We;function Cg(s,e,t,n,i,r){const a=new me(0);let o=i===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function m(v){let S=!1;const M=f(v);M===null?g(a,o):M&&M.isColor&&(g(M,1),S=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,S){const M=f(S);M&&(M.isCubeTexture||M.mapping===Jr)?(c===void 0&&(c=new K(new Ut(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ls(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),xi.copy(S.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(xi)),c.material.toneMapped=Ke.getTransfer(M.colorSpace)!==it,(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new K(new Ni(2,2),new $t({name:"BackgroundMaterial",uniforms:ls(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(M.colorSpace)!==it,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Rr,jh(s)),t.buffers.color.setClear(Rr.r,Rr.g,Rr.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:_,dispose:p}}function Rg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(C,U,O,H,V){let k=!1;const G=d(C,H,O,U);r!==G&&(r=G,c(r.object)),k=f(C,H,O,V),k&&m(C,H,O,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(C,U,O,H),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function d(C,U,O,H){const V=H.wireframe===!0;let k=n[U.id];k===void 0&&(k={},n[U.id]=k);const G=C.isInstancedMesh===!0?C.id:0;let ee=k[G];ee===void 0&&(ee={},k[G]=ee);let Z=ee[O.id];Z===void 0&&(Z={},ee[O.id]=Z);let he=Z[V];return he===void 0&&(he=u(l()),Z[V]=he),he}function u(C){const U=[],O=[],H=[];for(let V=0;V<t;V++)U[V]=0,O[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:H,object:C,attributes:{},index:null}}function f(C,U,O,H){const V=r.attributes,k=U.attributes;let G=0;const ee=O.getAttributes();for(const Z in ee)if(ee[Z].location>=0){const ge=V[Z];let ue=k[Z];if(ue===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),ge===void 0||ge.attribute!==ue||ue&&ge.data!==ue.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function m(C,U,O,H){const V={},k=U.attributes;let G=0;const ee=O.getAttributes();for(const Z in ee)if(ee[Z].location>=0){let ge=k[Z];ge===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor));const ue={};ue.attribute=ge,ge&&ge.data&&(ue.data=ge.data),V[Z]=ue,G++}r.attributes=V,r.attributesNum=G,r.index=H}function _(){const C=r.newAttributes;for(let U=0,O=C.length;U<O;U++)C[U]=0}function g(C){p(C,0)}function p(C,U){const O=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;O[C]=1,H[C]===0&&(s.enableVertexAttribArray(C),H[C]=1),V[C]!==U&&(s.vertexAttribDivisor(C,U),V[C]=U)}function v(){const C=r.newAttributes,U=r.enabledAttributes;for(let O=0,H=U.length;O<H;O++)U[O]!==C[O]&&(s.disableVertexAttribArray(O),U[O]=0)}function S(C,U,O,H,V,k,G){G===!0?s.vertexAttribIPointer(C,U,O,V,k):s.vertexAttribPointer(C,U,O,H,V,k)}function M(C,U,O,H){_();const V=H.attributes,k=O.getAttributes(),G=U.defaultAttributeValues;for(const ee in k){const Z=k[ee];if(Z.location>=0){let he=V[ee];if(he===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),he!==void 0){const ge=he.normalized,ue=he.itemSize,Ge=e.get(he);if(Ge===void 0)continue;const mt=Ge.buffer,ft=Ge.type,j=Ge.bytesPerElement,ie=ft===s.INT||ft===s.UNSIGNED_INT||he.gpuType===sl;if(he.isInterleavedBufferAttribute){const ae=he.data,ze=ae.stride,De=he.offset;if(ae.isInstancedInterleavedBuffer){for(let Fe=0;Fe<Z.locationSize;Fe++)p(Z.location+Fe,ae.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<Z.locationSize;Fe++)g(Z.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let Fe=0;Fe<Z.locationSize;Fe++)S(Z.location+Fe,ue/Z.locationSize,ft,ge,ze*j,(De+ue/Z.locationSize*Fe)*j,ie)}else{if(he.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)p(Z.location+ae,he.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ae=0;ae<Z.locationSize;ae++)g(Z.location+ae);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let ae=0;ae<Z.locationSize;ae++)S(Z.location+ae,ue/Z.locationSize,ft,ge,ue*j,ue/Z.locationSize*ae*j,ie)}}else if(G!==void 0){const ge=G[ee];if(ge!==void 0)switch(ge.length){case 2:s.vertexAttrib2fv(Z.location,ge);break;case 3:s.vertexAttrib3fv(Z.location,ge);break;case 4:s.vertexAttrib4fv(Z.location,ge);break;default:s.vertexAttrib1fv(Z.location,ge)}}}}v()}function A(){w();for(const C in n){const U=n[C];for(const O in U){const H=U[O];for(const V in H){const k=H[V];for(const G in k)h(k[G].object),delete k[G];delete H[V]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;const U=n[C.id];for(const O in U){const H=U[O];for(const V in H){const k=H[V];for(const G in k)h(k[G].object),delete k[G];delete H[V]}}delete n[C.id]}function R(C){for(const U in n){const O=n[U];for(const H in O){const V=O[H];if(V[C.id]===void 0)continue;const k=V[C.id];for(const G in k)h(k[G].object),delete k[G];delete V[C.id]}}}function x(C){for(const U in n){const O=n[U],H=C.isInstancedMesh===!0?C.id:0,V=O[H];if(V!==void 0){for(const k in V){const G=V[k];for(const ee in G)h(G[ee].object),delete G[ee];delete V[k]}delete O[H],Object.keys(O).length===0&&delete n[U]}}}function w(){F(),a=!0,r!==i&&(r=i,c(r.object))}function F(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:F,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Ig(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Pg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==pn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const x=R===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==on&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fn&&!x)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:E}}function Lg(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new wi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const v=r?0:n,S=v*4;let M=p.clippingState||null;l.value=M,M=h(m,u,S,f);for(let A=0;A!==S;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const ui=4,Pc=[.125,.215,.35,.446,.526,.582],Ti=20,Dg=256,Cs=new Qs,Lc=new me;let Oa=null,Ba=0,ka=0,za=!1;const Ng=new I;class Dc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=Ng}=r;Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Oa,Ba,ka),this._renderer.xr.enabled=za,e.scissorTest=!1,Ji(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:cn,format:pn,colorSpace:Qt,depthBuffer:!1},i=Nc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ug(r)),this._blurMaterial=Og(r,e,t),this._ggxMaterial=Fg(r,e,t)}return i}_compileMaterial(e){const t=new K(new _t,e);this._renderer.compile(t,Cs)}_sceneToCubeUV(e,t,n,i,r){const l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Lc),d.toneMapping=Fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new K(new Ut,new Ie({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let p=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(Lc),p=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const A=this._cubeSize;Ji(i,M*A,S>2?A:0,A,A),d.setRenderTarget(i),p&&d.render(_,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Li||e.mapping===ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ji(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Cs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,f=d*u,{_lodMax:m}=this,_=this._sizeLods[n],g=3*_*(n>m-ui?n-m+ui:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,Ji(r,g,p,3*_,2*_),i.setRenderTarget(r),i.render(o,Cs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Ji(e,g,p,3*_,2*_),i.setRenderTarget(e),i.render(o,Cs)}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ue("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[i];d.material=c;const u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ti-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ti;g>Ti&&Te(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ti}`);const p=[];let v=0;for(let R=0;R<Ti;++R){const x=R/_,w=Math.exp(-x*x/2);p.push(w),R===0?v+=w:R<g&&(v+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-n;const M=this._sizeLods[i],A=3*M*(i>S-ui?i-S+ui:0),E=4*(this._cubeSize-M);Ji(t,A,E,3*M,2*M),l.setRenderTarget(t),l.render(d,Cs)}}function Ug(s){const e=[],t=[],n=[];let i=s;const r=s-ui+1+Pc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-ui?l=Pc[a-s+ui-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,_=3,g=2,p=1,v=new Float32Array(_*m*f),S=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,x=E>2?0:-1,w=[R,x,0,R+2/3,x,0,R+2/3,x+1,0,R,x,0,R+2/3,x+1,0,R,x+1,0];v.set(w,_*m*E),S.set(u,g*m*E);const F=[E,E,E,E,E,E];M.set(F,p*m*E)}const A=new _t;A.setAttribute("position",new Tt(v,_)),A.setAttribute("uv",new Tt(S,g)),A.setAttribute("faceIndex",new Tt(M,p)),n.push(new K(A,null)),i>ui&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Nc(s,e,t){const n=new tn(s,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ji(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Fg(s,e,t){return new $t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Dg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ia(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Og(s,e,t){const n=new Float32Array(Ti),i=new I(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ia(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Uc(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ia(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Fc(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function ia(){return`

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
	`}class td extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qh(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ut(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Un});r.uniforms.tEquirect.value=t;const a=new K(i,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Ct),new Df(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}function Bg(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Dr||f===oa)if(e.has(u)){const m=e.get(u).texture;return o(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const _=new td(m.height);return _.fromEquirectangularTexture(s,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const f=u.mapping,m=f===Dr||f===oa,_=f===Li||f===ss;if(m||_){let g=t.get(u);const p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Dc(s)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const v=u.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Dc(s)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Dr?u.mapping=Li:f===oa&&(u.mapping=ss),u}function l(u){let f=0;const m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function c(u){const f=u.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function kg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&qr("WebGLRenderer: "+n+" extension not supported."),i}}}function zg(s,e,t,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const v=f.array;_=f.version;for(let S=0,M=v.length;S<M;S+=3){const A=v[S+0],E=v[S+1],R=v[S+2];u.push(A,E,E,R,R,A)}}else{const v=m.array;_=m.version;for(let S=0,M=v.length/3-1;S<M;S+=3){const A=S+0,E=S+1,R=S+2;u.push(A,E,E,R,R,A)}}const g=new(m.count>=65535?Vh:Gh)(u,1);g.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Hg(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,u*a,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Gg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Vg(s,e,t){const n=new WeakMap,i=new pt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*A*4*d),R=new Bh(E,M,A,d);R.type=fn,R.needsUpdate=!0;const x=S*4;for(let F=0;F<d;F++){const C=g[F],U=p[F],O=v[F],H=M*A*4*F;for(let V=0;V<C.count;V++){const k=V*x;f===!0&&(i.fromBufferAttribute(C,V),E[H+k+0]=i.x,E[H+k+1]=i.y,E[H+k+2]=i.z,E[H+k+3]=0),m===!0&&(i.fromBufferAttribute(U,V),E[H+k+4]=i.x,E[H+k+5]=i.y,E[H+k+6]=i.z,E[H+k+7]=0),_===!0&&(i.fromBufferAttribute(O,V),E[H+k+8]=i.x,E[H+k+9]=i.y,E[H+k+10]=i.z,E[H+k+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new Le(M,A)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Wg(s,e,t,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Xg={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function qg(s,e,t,n,i){const r=new tn(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),a=new tn(e,t,{type:cn,depthBuffer:!1,stencilBuffer:!1}),o=new _t;o.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const l=new ff({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new K(o,l),h=new Qs(-1,1,1,-1,0,1);let d=null,u=null,f=!1,m,_=null,g=[],p=!1;this.setSize=function(v,S){r.setSize(v,S),a.setSize(v,S);for(let M=0;M<g.length;M++){const A=g[M];A.setSize&&A.setSize(v,S)}},this.setEffects=function(v){g=v,p=g.length>0&&g[0].isRenderPass===!0;const S=r.width,M=r.height;for(let A=0;A<g.length;A++){const E=g[A];E.setSize&&E.setSize(S,M)}},this.begin=function(v,S){if(f||v.toneMapping===Fn&&g.length===0)return!1;if(_=S,S!==null){const M=S.width,A=S.height;(r.width!==M||r.height!==A)&&this.setSize(M,A)}return p===!1&&v.setRenderTarget(r),m=v.toneMapping,v.toneMapping=Fn,!0},this.hasRenderPass=function(){return p},this.end=function(v,S){v.toneMapping=m,f=!0;let M=r,A=a;for(let E=0;E<g.length;E++){const R=g[E];if(R.enabled!==!1&&(R.render(v,A,M,S),R.needsSwap!==!1)){const x=M;M=A,A=x}}if(d!==v.outputColorSpace||u!==v.toneMapping){d=v.outputColorSpace,u=v.toneMapping,l.defines={},Ke.getTransfer(d)===it&&(l.defines.SRGB_TRANSFER="");const E=Xg[u];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(_),v.render(c,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}const nd=new Ft,Xo=new js(1,1),id=new Bh,sd=new Bu,rd=new qh,Oc=[],Bc=[],kc=new Float32Array(16),zc=new Float32Array(9),Hc=new Float32Array(4);function xs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Oc[i];if(r===void 0&&(r=new Float32Array(i),Oc[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function It(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function sa(s,e){let t=Bc[e];t===void 0&&(t=new Int32Array(e),Bc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function $g(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),It(t,e)}}function Yg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),It(t,e)}}function Kg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),It(t,e)}}function Zg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Hc.set(n),s.uniformMatrix2fv(this.addr,!1,Hc),It(t,n)}}function Jg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;zc.set(n),s.uniformMatrix3fv(this.addr,!1,zc),It(t,n)}}function Qg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;kc.set(n),s.uniformMatrix4fv(this.addr,!1,kc),It(t,n)}}function e0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function t0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),It(t,e)}}function n0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),It(t,e)}}function i0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),It(t,e)}}function s0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function r0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),It(t,e)}}function a0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),It(t,e)}}function o0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),It(t,e)}}function l0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Xo.compareFunction=t.isReversedDepthBuffer()?ul:dl,r=Xo):r=nd,t.setTexture2D(e||r,i)}function c0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sd,i)}function h0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||rd,i)}function d0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||id,i)}function u0(s){switch(s){case 5126:return $g;case 35664:return jg;case 35665:return Yg;case 35666:return Kg;case 35674:return Zg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return d0}}function f0(s,e){s.uniform1fv(this.addr,e)}function p0(s,e){const t=xs(e,this.size,2);s.uniform2fv(this.addr,t)}function m0(s,e){const t=xs(e,this.size,3);s.uniform3fv(this.addr,t)}function g0(s,e){const t=xs(e,this.size,4);s.uniform4fv(this.addr,t)}function _0(s,e){const t=xs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function y0(s,e){const t=xs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function x0(s,e){const t=xs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function v0(s,e){s.uniform1iv(this.addr,e)}function M0(s,e){s.uniform2iv(this.addr,e)}function S0(s,e){s.uniform3iv(this.addr,e)}function b0(s,e){s.uniform4iv(this.addr,e)}function w0(s,e){s.uniform1uiv(this.addr,e)}function E0(s,e){s.uniform2uiv(this.addr,e)}function T0(s,e){s.uniform3uiv(this.addr,e)}function A0(s,e){s.uniform4uiv(this.addr,e)}function C0(s,e,t){const n=this.cache,i=e.length,r=sa(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Xo:a=nd;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function R0(s,e,t){const n=this.cache,i=e.length,r=sa(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||sd,r[a])}function I0(s,e,t){const n=this.cache,i=e.length,r=sa(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||rd,r[a])}function P0(s,e,t){const n=this.cache,i=e.length,r=sa(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||id,r[a])}function L0(s){switch(s){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return _0;case 35675:return y0;case 35676:return x0;case 5124:case 35670:return v0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return b0;case 5125:return w0;case 36294:return E0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return P0}}class D0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u0(t.type)}}class N0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L0(t.type)}}class U0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function Gc(s,e){s.seq.push(e),s.map[e.id]=e}function F0(s,e,t){const n=s.name,i=n.length;for(Ha.lastIndex=0;;){const r=Ha.exec(n),a=Ha.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gc(t,c===void 0?new D0(o,s,e):new N0(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new U0(o),Gc(t,d)),t=d}}}class kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);F0(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Vc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const O0=37297;let B0=0;function k0(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Wc=new He;function z0(s){Ke._getMatrix(Wc,Ke.workingColorSpace,s);const e=`mat3( ${Wc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Wr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Xc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+k0(s.getShaderSource(e),o)}else return r}function H0(s,e){const t=z0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const G0={[Mh]:"Linear",[Sh]:"Reinhard",[bh]:"Cineon",[il]:"ACESFilmic",[Eh]:"AgX",[Th]:"Neutral",[wh]:"Custom"};function V0(s,e){const t=G0[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new I;function W0(){Ke.getLuminanceCoefficients(Ir);const s=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function q0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $0(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Us(s){return s!==""}function qc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $c(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function qo(s){return s.replace(j0,K0)}const Y0=new Map;function K0(s,e){let t=Ve[e];if(t===void 0){const n=Y0.get(e);if(n!==void 0)t=Ve[n],Te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qo(t)}const Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(s){return s.replace(Z0,J0)}function J0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Yc(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const Q0={[Lr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function e_(s){return Q0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const t_={[Li]:"ENVMAP_TYPE_CUBE",[ss]:"ENVMAP_TYPE_CUBE",[Jr]:"ENVMAP_TYPE_CUBE_UV"};function n_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":t_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const i_={[ss]:"ENVMAP_MODE_REFRACTION"};function s_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":i_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const r_={[vh]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[eu]:"ENVMAP_BLENDING_ADD"};function a_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":r_[s.combine]||"ENVMAP_BLENDING_NONE"}function o_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l_(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=e_(t),c=n_(t),h=s_(t),d=a_(t),u=o_(t),f=X0(t),m=q0(r),_=i.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Us).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(g=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Fn?V0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,H0("linearToOutputTexel",t.outputColorSpace),W0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),a=qo(a),a=qc(a,t),a=$c(a,t),o=qo(o),o=qc(o,t),o=$c(o,t),a=jc(a),o=jc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=v+g+a,M=v+p+o,A=Vc(i,i.VERTEX_SHADER,S),E=Vc(i,i.FRAGMENT_SHADER,M);i.attachShader(_,A),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(C){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(A)||"",H=i.getShaderInfoLog(E)||"",V=U.trim(),k=O.trim(),G=H.trim();let ee=!0,Z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(ee=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,A,E);else{const he=Xc(i,A,"vertex"),ge=Xc(i,E,"fragment");Ue("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+he+`
`+ge)}else V!==""?Te("WebGLProgram: Program Info Log:",V):(k===""||G==="")&&(Z=!1);Z&&(C.diagnostics={runnable:ee,programLog:V,vertexShader:{log:k,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(A),i.deleteShader(E),x=new kr(i,_),w=$0(i,_)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(_,O0)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}let c_=0;class h_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new d_(e),t.set(e,n)),n}}class d_{constructor(e){this.id=c_++,this.code=e,this.usedTimes=0}}function u_(s,e,t,n,i,r){const a=new kh,o=new h_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,w,F,C,U){const O=C.fog,H=U.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||V,k),ee=G&&G.mapping===Jr?G.image.height:null,Z=f[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&Te("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=he!==void 0?he.length:0;let ue=0;H.morphAttributes.position!==void 0&&(ue=1),H.morphAttributes.normal!==void 0&&(ue=2),H.morphAttributes.color!==void 0&&(ue=3);let Ge,mt,ft,j;if(Z){const nt=Ln[Z];Ge=nt.vertexShader,mt=nt.fragmentShader}else Ge=x.vertexShader,mt=x.fragmentShader,o.update(x),ft=o.getVertexShaderID(x),j=o.getFragmentShaderID(x);const ie=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,De=U.isBatchedMesh===!0,Fe=!!x.map,Lt=!!x.matcap,Ze=!!G,tt=!!x.aoMap,ct=!!x.lightMap,Xe=!!x.bumpMap,vt=!!x.normalMap,P=!!x.displacementMap,wt=!!x.emissiveMap,et=!!x.metalnessMap,dt=!!x.roughnessMap,be=x.anisotropy>0,T=x.clearcoat>0,y=x.dispersion>0,D=x.iridescence>0,$=x.sheen>0,Y=x.transmission>0,q=be&&!!x.anisotropyMap,_e=T&&!!x.clearcoatMap,se=T&&!!x.clearcoatNormalMap,Re=T&&!!x.clearcoatRoughnessMap,Ne=D&&!!x.iridescenceMap,J=D&&!!x.iridescenceThicknessMap,te=$&&!!x.sheenColorMap,ye=$&&!!x.sheenRoughnessMap,Me=!!x.specularMap,de=!!x.specularColorMap,qe=!!x.specularIntensityMap,L=Y&&!!x.transmissionMap,re=Y&&!!x.thicknessMap,ne=!!x.gradientMap,pe=!!x.alphaMap,Q=x.alphaTest>0,X=!!x.alphaHash,xe=!!x.extensions;let Oe=Fn;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Oe=s.toneMapping);const ut={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:mt,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:De,batchingColor:De&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Qt,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:Lt,envMap:Ze,envMapMode:Ze&&G.mapping,envMapCubeUVHeight:ee,aoMap:tt,lightMap:ct,bumpMap:Xe,normalMap:vt,displacementMap:P,emissiveMap:wt,normalMapObjectSpace:vt&&x.normalMapType===ru,normalMapTangentSpace:vt&&x.normalMapType===Fh,metalnessMap:et,roughnessMap:dt,anisotropy:be,anisotropyMap:q,clearcoat:T,clearcoatMap:_e,clearcoatNormalMap:se,clearcoatRoughnessMap:Re,dispersion:y,iridescence:D,iridescenceMap:Ne,iridescenceThicknessMap:J,sheen:$,sheenColorMap:te,sheenRoughnessMap:ye,specularMap:Me,specularColorMap:de,specularIntensityMap:qe,transmission:Y,transmissionMap:L,thicknessMap:re,gradientMap:ne,opaque:x.transparent===!1&&x.blending===Ri&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:Q,alphaHash:X,combine:x.combine,mapUv:Fe&&m(x.map.channel),aoMapUv:tt&&m(x.aoMap.channel),lightMapUv:ct&&m(x.lightMap.channel),bumpMapUv:Xe&&m(x.bumpMap.channel),normalMapUv:vt&&m(x.normalMap.channel),displacementMapUv:P&&m(x.displacementMap.channel),emissiveMapUv:wt&&m(x.emissiveMap.channel),metalnessMapUv:et&&m(x.metalnessMap.channel),roughnessMapUv:dt&&m(x.roughnessMap.channel),anisotropyMapUv:q&&m(x.anisotropyMap.channel),clearcoatMapUv:_e&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:se&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:J&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:te&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:ye&&m(x.sheenRoughnessMap.channel),specularMapUv:Me&&m(x.specularMap.channel),specularColorMapUv:de&&m(x.specularColorMap.channel),specularIntensityMapUv:qe&&m(x.specularIntensityMap.channel),transmissionMapUv:L&&m(x.transmissionMap.channel),thicknessMapUv:re&&m(x.thicknessMap.channel),alphaMapUv:pe&&m(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(vt||be),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Fe||pe),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===it,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===it,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Zt,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function g(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)w.push(F),w.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(p(w,x),v(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function v(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),x.push(a.mask)}function S(x){const w=f[x.type];let F;if(w){const C=Ln[w];F=Yr.clone(C.uniforms)}else F=x.uniforms;return F}function M(x,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new l_(s,w,x,i),c.push(F),h.set(w,F)),F}function A(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:S,acquireProgram:M,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:R}}function f_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function p_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Kc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,_,g,p){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},s[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=p),e++,v}function l(u,f,m,_,g,p){const v=o(u,f,m,_,g,p);m.transmission>0?n.push(v):m.transparent===!0?i.push(v):t.push(v)}function c(u,f,m,_,g,p){const v=o(u,f,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||p_),n.length>1&&n.sort(f||Kc),i.length>1&&i.sort(f||Kc)}function d(){for(let u=e,f=s.length;u<f;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function m_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Zc,s.set(n,[a])):i>=r.length?(a=new Zc,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function g_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new me};break;case"SpotLight":t={position:new I,direction:new I,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function __(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let y_=0;function x_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function v_(s){const e=new g_,t=__(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new We,a=new We;function o(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,S=0,M=0,A=0,E=0,R=0;c.sort(x_);for(let w=0,F=c.length;w<F;w++){const C=c[w],U=C.color,O=C.intensity,H=C.distance;let V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===as?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=U.r*O,d+=U.g*O,u+=U.b*O;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],O);R++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,ee=t.get(C);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,n.directionalShadow[f]=ee,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=k,f++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(U).multiplyScalar(O),k.distance=H,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[_]=k;const G=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,G.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=G.matrix,C.castShadow){const ee=t.get(C);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=V,M++}_++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(U).multiplyScalar(O),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=k,g++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const G=C.shadow,ee=t.get(C);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,ee.shadowCameraNear=G.camera.near,ee.shadowCameraFar=G.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=k,m++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(O),k.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[p]=k,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const x=n.hash;(x.directionalLength!==f||x.pointLength!==m||x.spotLength!==_||x.rectAreaLength!==g||x.hemiLength!==p||x.numDirectionalShadows!==v||x.numPointShadows!==S||x.numSpotShadows!==M||x.numSpotMaps!==A||x.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,x.directionalLength=f,x.pointLength=m,x.spotLength=_,x.rectAreaLength=g,x.hemiLength=p,x.numDirectionalShadows=v,x.numPointShadows=S,x.numSpotShadows=M,x.numSpotMaps=A,x.numLightProbes=R,n.version=y_++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const S=c[p];if(S.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),d++}else if(S.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Jc(s){const e=new v_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M_(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Jc(s),e.set(i,[o])):r>=a.length?(o=new Jc(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`,w_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],E_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Qc=new We,Rs=new I,Ga=new I;function T_(s,e,t){let n=new yl;const i=new Le,r=new Le,a=new pt,o=new pf,l=new mf,c={},h=t.maxTextureSize,d={[Jn]:en,[en]:Jn,[Zt]:Zt},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:S_,fragmentShader:b_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new _t;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new K(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let p=this.type;this.render=function(E,R,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===xh&&(Te("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Lr);const w=s.getRenderTarget(),F=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Un),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==this.type;O&&R.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=E.length;H<V;H++){const k=E[H],G=k.shadow;if(G===void 0){Te("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ee=G.getFrameExtents();i.multiply(ee),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,G.mapSize.y=r.y));const Z=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ds){if(k.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new tn(i.x,i.y,{format:as,type:cn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new js(i.x,i.y,fn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=Qn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=At,G.map.depthTexture.magFilter=At}else k.isPointLight?(G.map=new td(i.x),G.map.depthTexture=new cf(i.x,Bn)):(G.map=new tn(i.x,i.y),G.map.depthTexture=new js(i.x,i.y,Bn)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=Qn,this.type===Lr?(G.map.depthTexture.compareFunction=Z?ul:dl,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=At,G.map.depthTexture.magFilter=At);G.camera.updateProjectionMatrix()}const he=G.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<he;ge++){if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,ge),s.clear();else{ge===0&&(s.setRenderTarget(G.map),s.clear());const ue=G.getViewport(ge);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),U.viewport(a)}if(k.isPointLight){const ue=G.camera,Ge=G.matrix,mt=k.distance||ue.far;mt!==ue.far&&(ue.far=mt,ue.updateProjectionMatrix()),Rs.setFromMatrixPosition(k.matrixWorld),ue.position.copy(Rs),Ga.copy(ue.position),Ga.add(w_[ge]),ue.up.copy(E_[ge]),ue.lookAt(Ga),ue.updateMatrixWorld(),Ge.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Qc.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Qc,ue.coordinateSystem,ue.reversedDepth)}else G.updateMatrices(k);n=G.getFrustum(),M(R,x,G.camera,k,this.type)}G.isPointLightShadow!==!0&&this.type===Ds&&v(G,x),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,F,C)};function v(E,R){const x=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new tn(i.x,i.y,{format:as,type:cn})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,x,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,x,f,_,null)}function S(E,R,x,w){let F=null;const C=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)F=C;else if(F=x.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=F.uuid,O=R.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let V=H[O];V===void 0&&(V=F.clone(),H[O]=V,R.addEventListener("dispose",A)),F=V}if(F.visible=R.visible,F.wireframe=R.wireframe,w===Ds?F.side=R.shadowSide!==null?R.shadowSide:R.side:F.side=R.shadowSide!==null?R.shadowSide:d[R.side],F.alphaMap=R.alphaMap,F.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,F.map=R.map,F.clipShadows=R.clipShadows,F.clippingPlanes=R.clippingPlanes,F.clipIntersection=R.clipIntersection,F.displacementMap=R.displacementMap,F.displacementScale=R.displacementScale,F.displacementBias=R.displacementBias,F.wireframeLinewidth=R.wireframeLinewidth,F.linewidth=R.linewidth,x.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const U=s.properties.get(F);U.light=x}return F}function M(E,R,x,w,F){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Ds)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);const O=e.update(E),H=E.material;if(Array.isArray(H)){const V=O.groups;for(let k=0,G=V.length;k<G;k++){const ee=V[k],Z=H[ee.materialIndex];if(Z&&Z.visible){const he=S(E,Z,w,F);E.onBeforeShadow(s,E,R,x,O,he,ee),s.renderBufferDirect(x,null,O,he,E,ee),E.onAfterShadow(s,E,R,x,O,he,ee)}}}else if(H.visible){const V=S(E,H,w,F);E.onBeforeShadow(s,E,R,x,O,V,null),s.renderBufferDirect(x,null,O,V,E,null),E.onAfterShadow(s,E,R,x,O,V,null)}}const U=E.children;for(let O=0,H=U.length;O<H;O++)M(U[O],R,x,w,F)}function A(E){E.target.removeEventListener("dispose",A);for(const x in c){const w=c[x],F=E.target.uuid;F in w&&(w[F].dispose(),delete w[F])}}}function A_(s,e){function t(){let L=!1;const re=new pt;let ne=null;const pe=new pt(0,0,0,0);return{setMask:function(Q){ne!==Q&&!L&&(s.colorMask(Q,Q,Q,Q),ne=Q)},setLocked:function(Q){L=Q},setClear:function(Q,X,xe,Oe,ut){ut===!0&&(Q*=Oe,X*=Oe,xe*=Oe),re.set(Q,X,xe,Oe),pe.equals(re)===!1&&(s.clearColor(Q,X,xe,Oe),pe.copy(re))},reset:function(){L=!1,ne=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,ne=null,pe=null,Q=null;return{setReversed:function(X){if(re!==X){const xe=e.get("EXT_clip_control");X?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),re=X;const Oe=Q;Q=null,this.setClear(Oe)}},getReversed:function(){return re},setTest:function(X){X?ie(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(X){ne!==X&&!L&&(s.depthMask(X),ne=X)},setFunc:function(X){if(re&&(X=gu[X]),pe!==X){switch(X){case Qa:s.depthFunc(s.NEVER);break;case eo:s.depthFunc(s.ALWAYS);break;case to:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case no:s.depthFunc(s.EQUAL);break;case io:s.depthFunc(s.GEQUAL);break;case so:s.depthFunc(s.GREATER);break;case ro:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=X}},setLocked:function(X){L=X},setClear:function(X){Q!==X&&(Q=X,re&&(X=1-X),s.clearDepth(X))},reset:function(){L=!1,ne=null,pe=null,Q=null,re=!1}}}function i(){let L=!1,re=null,ne=null,pe=null,Q=null,X=null,xe=null,Oe=null,ut=null;return{setTest:function(nt){L||(nt?ie(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(nt){re!==nt&&!L&&(s.stencilMask(nt),re=nt)},setFunc:function(nt,Hn,Gn){(ne!==nt||pe!==Hn||Q!==Gn)&&(s.stencilFunc(nt,Hn,Gn),ne=nt,pe=Hn,Q=Gn)},setOp:function(nt,Hn,Gn){(X!==nt||xe!==Hn||Oe!==Gn)&&(s.stencilOp(nt,Hn,Gn),X=nt,xe=Hn,Oe=Gn)},setLocked:function(nt){L=nt},setClear:function(nt){ut!==nt&&(s.clearStencil(nt),ut=nt)},reset:function(){L=!1,re=null,ne=null,pe=null,Q=null,X=null,xe=null,Oe=null,ut=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,S=null,M=null,A=null,E=null,R=new me(0,0,0),x=0,w=!1,F=null,C=null,U=null,O=null,H=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,G=0;const ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ee)[1]),k=G>=1):ee.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),k=G>=2);let Z=null,he={};const ge=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),Ge=new pt().fromArray(ge),mt=new pt().fromArray(ue);function ft(L,re,ne,pe){const Q=new Uint8Array(4),X=s.createTexture();s.bindTexture(L,X),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let xe=0;xe<ne;xe++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(re+xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return X}const j={};j[s.TEXTURE_2D]=ft(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=ft(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=ft(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=ft(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(s.DEPTH_TEST),a.setFunc(is),Xe(!1),vt(Bl),ie(s.CULL_FACE),tt(Un);function ie(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function ae(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function ze(L,re){return d[L]!==re?(s.bindFramebuffer(L,re),d[L]=re,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=re),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=re),!0):!1}function De(L,re){let ne=f,pe=!1;if(L){ne=u.get(re),ne===void 0&&(ne=[],u.set(re,ne));const Q=L.textures;if(ne.length!==Q.length||ne[0]!==s.COLOR_ATTACHMENT0){for(let X=0,xe=Q.length;X<xe;X++)ne[X]=s.COLOR_ATTACHMENT0+X;ne.length=Q.length,pe=!0}}else ne[0]!==s.BACK&&(ne[0]=s.BACK,pe=!0);pe&&s.drawBuffers(ne)}function Fe(L){return m!==L?(s.useProgram(L),m=L,!0):!1}const Lt={[Ei]:s.FUNC_ADD,[Fd]:s.FUNC_SUBTRACT,[Od]:s.FUNC_REVERSE_SUBTRACT};Lt[Bd]=s.MIN,Lt[kd]=s.MAX;const Ze={[zd]:s.ZERO,[Hd]:s.ONE,[Gd]:s.SRC_COLOR,[Za]:s.SRC_ALPHA,[jd]:s.SRC_ALPHA_SATURATE,[qd]:s.DST_COLOR,[Wd]:s.DST_ALPHA,[Vd]:s.ONE_MINUS_SRC_COLOR,[Ja]:s.ONE_MINUS_SRC_ALPHA,[$d]:s.ONE_MINUS_DST_COLOR,[Xd]:s.ONE_MINUS_DST_ALPHA,[Yd]:s.CONSTANT_COLOR,[Kd]:s.ONE_MINUS_CONSTANT_COLOR,[Zd]:s.CONSTANT_ALPHA,[Jd]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(L,re,ne,pe,Q,X,xe,Oe,ut,nt){if(L===Un){_===!0&&(ae(s.BLEND),_=!1);return}if(_===!1&&(ie(s.BLEND),_=!0),L!==Ud){if(L!==g||nt!==w){if((p!==Ei||M!==Ei)&&(s.blendEquation(s.FUNC_ADD),p=Ei,M=Ei),nt)switch(L){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ln:s.blendFunc(s.ONE,s.ONE);break;case kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ue("WebGLState: Invalid blending: ",L);break}else switch(L){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ln:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case kl:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",L);break}v=null,S=null,A=null,E=null,R.set(0,0,0),x=0,g=L,w=nt}return}Q=Q||re,X=X||ne,xe=xe||pe,(re!==p||Q!==M)&&(s.blendEquationSeparate(Lt[re],Lt[Q]),p=re,M=Q),(ne!==v||pe!==S||X!==A||xe!==E)&&(s.blendFuncSeparate(Ze[ne],Ze[pe],Ze[X],Ze[xe]),v=ne,S=pe,A=X,E=xe),(Oe.equals(R)===!1||ut!==x)&&(s.blendColor(Oe.r,Oe.g,Oe.b,ut),R.copy(Oe),x=ut),g=L,w=!1}function ct(L,re){L.side===Zt?ae(s.CULL_FACE):ie(s.CULL_FACE);let ne=L.side===en;re&&(ne=!ne),Xe(ne),L.blending===Ri&&L.transparent===!1?tt(Un):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const pe=L.stencilWrite;o.setTest(pe),pe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),wt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(L){F!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),F=L)}function vt(L){L!==Dd?(ie(s.CULL_FACE),L!==C&&(L===Bl?s.cullFace(s.BACK):L===Nd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),C=L}function P(L){L!==U&&(k&&s.lineWidth(L),U=L)}function wt(L,re,ne){L?(ie(s.POLYGON_OFFSET_FILL),(O!==re||H!==ne)&&(O=re,H=ne,a.getReversed()&&(re=-re),s.polygonOffset(re,ne))):ae(s.POLYGON_OFFSET_FILL)}function et(L){L?ie(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)}function dt(L){L===void 0&&(L=s.TEXTURE0+V-1),Z!==L&&(s.activeTexture(L),Z=L)}function be(L,re,ne){ne===void 0&&(Z===null?ne=s.TEXTURE0+V-1:ne=Z);let pe=he[ne];pe===void 0&&(pe={type:void 0,texture:void 0},he[ne]=pe),(pe.type!==L||pe.texture!==re)&&(Z!==ne&&(s.activeTexture(ne),Z=ne),s.bindTexture(L,re||j[L]),pe.type=L,pe.texture=re)}function T(){const L=he[Z];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function $(){try{s.texSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Y(){try{s.texSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function _e(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function se(){try{s.texStorage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Re(){try{s.texStorage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Ne(){try{s.texImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function J(){try{s.texImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function te(L){Ge.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Ge.copy(L))}function ye(L){mt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),mt.copy(L))}function Me(L,re){let ne=c.get(re);ne===void 0&&(ne=new WeakMap,c.set(re,ne));let pe=ne.get(L);pe===void 0&&(pe=s.getUniformBlockIndex(re,L.name),ne.set(L,pe))}function de(L,re){const pe=c.get(re).get(L);l.get(re)!==pe&&(s.uniformBlockBinding(re,pe,L.__bindingPointIndex),l.set(re,pe))}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,he={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,S=null,M=null,A=null,E=null,R=new me(0,0,0),x=0,w=!1,F=null,C=null,U=null,O=null,H=null,Ge.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:ae,bindFramebuffer:ze,drawBuffers:De,useProgram:Fe,setBlending:tt,setMaterial:ct,setFlipSided:Xe,setCullFace:vt,setLineWidth:P,setPolygonOffset:wt,setScissorTest:et,activeTexture:dt,bindTexture:be,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:D,texImage2D:Ne,texImage3D:J,updateUBOMapping:Me,uniformBlockBinding:de,texStorage2D:se,texStorage3D:Re,texSubImage2D:$,texSubImage3D:Y,compressedTexSubImage2D:q,compressedTexSubImage3D:_e,scissor:te,viewport:ye,reset:qe}}function C_(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return f?new OffscreenCanvas(T,y):$s("canvas")}function _(T,y,D){let $=1;const Y=be(T);if((Y.width>D||Y.height>D)&&($=D/Math.max(Y.width,Y.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const q=Math.floor($*Y.width),_e=Math.floor($*Y.height);d===void 0&&(d=m(q,_e));const se=y?m(q,_e):d;return se.width=q,se.height=_e,se.getContext("2d").drawImage(T,0,0,q,_e),Te("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+q+"x"+_e+")."),se}else return"data"in T&&Te("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,y,D,$,Y=!1){if(T!==null){if(s[T]!==void 0)return s[T];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=y;if(y===s.RED&&(D===s.FLOAT&&(q=s.R32F),D===s.HALF_FLOAT&&(q=s.R16F),D===s.UNSIGNED_BYTE&&(q=s.R8)),y===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(q=s.R8UI),D===s.UNSIGNED_SHORT&&(q=s.R16UI),D===s.UNSIGNED_INT&&(q=s.R32UI),D===s.BYTE&&(q=s.R8I),D===s.SHORT&&(q=s.R16I),D===s.INT&&(q=s.R32I)),y===s.RG&&(D===s.FLOAT&&(q=s.RG32F),D===s.HALF_FLOAT&&(q=s.RG16F),D===s.UNSIGNED_BYTE&&(q=s.RG8)),y===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(q=s.RG8UI),D===s.UNSIGNED_SHORT&&(q=s.RG16UI),D===s.UNSIGNED_INT&&(q=s.RG32UI),D===s.BYTE&&(q=s.RG8I),D===s.SHORT&&(q=s.RG16I),D===s.INT&&(q=s.RG32I)),y===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(q=s.RGB8UI),D===s.UNSIGNED_SHORT&&(q=s.RGB16UI),D===s.UNSIGNED_INT&&(q=s.RGB32UI),D===s.BYTE&&(q=s.RGB8I),D===s.SHORT&&(q=s.RGB16I),D===s.INT&&(q=s.RGB32I)),y===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),D===s.UNSIGNED_INT&&(q=s.RGBA32UI),D===s.BYTE&&(q=s.RGBA8I),D===s.SHORT&&(q=s.RGBA16I),D===s.INT&&(q=s.RGBA32I)),y===s.RGB&&(D===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),D===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),y===s.RGBA){const _e=Y?Wr:Ke.getTransfer($);D===s.FLOAT&&(q=s.RGBA32F),D===s.HALF_FLOAT&&(q=s.RGBA16F),D===s.UNSIGNED_BYTE&&(q=_e===it?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function M(T,y){let D;return T?y===null||y===Bn||y===Vs?D=s.DEPTH24_STENCIL8:y===fn?D=s.DEPTH32F_STENCIL8:y===Gs&&(D=s.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bn||y===Vs?D=s.DEPTH_COMPONENT24:y===fn?D=s.DEPTH_COMPONENT32F:y===Gs&&(D=s.DEPTH_COMPONENT16),D}function A(T,y){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==At&&T.minFilter!==Ct?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function E(T){const y=T.target;y.removeEventListener("dispose",E),x(y),y.isVideoTexture&&h.delete(y)}function R(T){const y=T.target;y.removeEventListener("dispose",R),F(y)}function x(T){const y=n.get(T);if(y.__webglInit===void 0)return;const D=T.source,$=u.get(D);if($){const Y=$[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&w(T),Object.keys($).length===0&&u.delete(D)}n.remove(T)}function w(T){const y=n.get(T);s.deleteTexture(y.__webglTexture);const D=T.source,$=u.get(D);delete $[y.__cacheKey],a.memory.textures--}function F(T){const y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let Y=0;Y<y.__webglFramebuffer[$].length;Y++)s.deleteFramebuffer(y.__webglFramebuffer[$][Y]);else s.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)s.deleteFramebuffer(y.__webglFramebuffer[$]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const D=T.textures;for(let $=0,Y=D.length;$<Y;$++){const q=n.get(D[$]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(D[$])}n.remove(T)}let C=0;function U(){C=0}function O(){const T=C;return T>=i.maxTextures&&Te("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),C+=1,T}function H(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function V(T,y){const D=n.get(T);if(T.isVideoTexture&&et(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&D.__version!==T.version){const $=T.image;if($===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{j(D,T,y);return}}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+y)}function k(T,y){const D=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){j(D,T,y);return}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+y)}function G(T,y){const D=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){j(D,T,y);return}t.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+y)}function ee(T,y){const D=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&D.__version!==T.version){ie(D,T,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+y)}const Z={[rs]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Vr]:s.MIRRORED_REPEAT},he={[At]:s.NEAREST,[Ch]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[Nr]:s.LINEAR_MIPMAP_NEAREST,[Yn]:s.LINEAR_MIPMAP_LINEAR},ge={[au]:s.NEVER,[du]:s.ALWAYS,[ou]:s.LESS,[dl]:s.LEQUAL,[lu]:s.EQUAL,[ul]:s.GEQUAL,[cu]:s.GREATER,[hu]:s.NOTEQUAL};function ue(T,y){if(y.type===fn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ct||y.magFilter===Nr||y.magFilter===Ns||y.magFilter===Yn||y.minFilter===Ct||y.minFilter===Nr||y.minFilter===Ns||y.minFilter===Yn)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Z[y.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Z[y.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Z[y.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,he[y.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,he[y.minFilter]),y.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,ge[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===At||y.minFilter!==Ns&&y.minFilter!==Yn||y.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ge(T,y){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",E));const $=y.source;let Y=u.get($);Y===void 0&&(Y={},u.set($,Y));const q=H(y);if(q!==T.__cacheKey){Y[q]===void 0&&(Y[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,D=!0),Y[q].usedTimes++;const _e=Y[T.__cacheKey];_e!==void 0&&(Y[T.__cacheKey].usedTimes--,_e.usedTimes===0&&w(y)),T.__cacheKey=q,T.__webglTexture=Y[q].texture}return D}function mt(T,y,D){return Math.floor(Math.floor(T/D)/y)}function ft(T,y,D,$){const q=T.updateRanges;if(q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,D,$,y.data);else{q.sort((J,te)=>J.start-te.start);let _e=0;for(let J=1;J<q.length;J++){const te=q[_e],ye=q[J],Me=te.start+te.count,de=mt(ye.start,y.width,4),qe=mt(te.start,y.width,4);ye.start<=Me+1&&de===qe&&mt(ye.start+ye.count-1,y.width,4)===de?te.count=Math.max(te.count,ye.start+ye.count-te.start):(++_e,q[_e]=ye)}q.length=_e+1;const se=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),Ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let J=0,te=q.length;J<te;J++){const ye=q[J],Me=Math.floor(ye.start/4),de=Math.ceil(ye.count/4),qe=Me%y.width,L=Math.floor(Me/y.width),re=de,ne=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),t.texSubImage2D(s.TEXTURE_2D,0,qe,L,re,ne,D,$,y.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function j(T,y,D){let $=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=s.TEXTURE_3D);const Y=Ge(T,y),q=y.source;t.bindTexture($,T.__webglTexture,s.TEXTURE0+D);const _e=n.get(q);if(q.version!==_e.__version||Y===!0){t.activeTexture(s.TEXTURE0+D);const se=Ke.getPrimaries(Ke.workingColorSpace),Re=y.colorSpace===di?null:Ke.getPrimaries(y.colorSpace),Ne=y.colorSpace===di||se===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let J=_(y.image,!1,i.maxTextureSize);J=dt(y,J);const te=r.convert(y.format,y.colorSpace),ye=r.convert(y.type);let Me=S(y.internalFormat,te,ye,y.colorSpace,y.isVideoTexture);ue($,y);let de;const qe=y.mipmaps,L=y.isVideoTexture!==!0,re=_e.__version===void 0||Y===!0,ne=q.dataReady,pe=A(y,J);if(y.isDepthTexture)Me=M(y.format===Ai,y.type),re&&(L?t.texStorage2D(s.TEXTURE_2D,1,Me,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,Me,J.width,J.height,0,te,ye,null));else if(y.isDataTexture)if(qe.length>0){L&&re&&t.texStorage2D(s.TEXTURE_2D,pe,Me,qe[0].width,qe[0].height);for(let Q=0,X=qe.length;Q<X;Q++)de=qe[Q],L?ne&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,de.width,de.height,te,ye,de.data):t.texImage2D(s.TEXTURE_2D,Q,Me,de.width,de.height,0,te,ye,de.data);y.generateMipmaps=!1}else L?(re&&t.texStorage2D(s.TEXTURE_2D,pe,Me,J.width,J.height),ne&&ft(y,J,te,ye)):t.texImage2D(s.TEXTURE_2D,0,Me,J.width,J.height,0,te,ye,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Me,qe[0].width,qe[0].height,J.depth);for(let Q=0,X=qe.length;Q<X;Q++)if(de=qe[Q],y.format!==pn)if(te!==null)if(L){if(ne)if(y.layerUpdates.size>0){const xe=Ic(de.width,de.height,y.format,y.type);for(const Oe of y.layerUpdates){const ut=de.data.subarray(Oe*xe/de.data.BYTES_PER_ELEMENT,(Oe+1)*xe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Oe,de.width,de.height,1,te,ut)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,J.depth,te,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Me,de.width,de.height,J.depth,0,de.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ne&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,J.depth,te,ye,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,Me,de.width,de.height,J.depth,0,te,ye,de.data)}else{L&&re&&t.texStorage2D(s.TEXTURE_2D,pe,Me,qe[0].width,qe[0].height);for(let Q=0,X=qe.length;Q<X;Q++)de=qe[Q],y.format!==pn?te!==null?L?ne&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,de.width,de.height,te,de.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,Me,de.width,de.height,0,de.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ne&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,de.width,de.height,te,ye,de.data):t.texImage2D(s.TEXTURE_2D,Q,Me,de.width,de.height,0,te,ye,de.data)}else if(y.isDataArrayTexture)if(L){if(re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Me,J.width,J.height,J.depth),ne)if(y.layerUpdates.size>0){const Q=Ic(J.width,J.height,y.format,y.type);for(const X of y.layerUpdates){const xe=J.data.subarray(X*Q/J.data.BYTES_PER_ELEMENT,(X+1)*Q/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,X,J.width,J.height,1,te,ye,xe)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,te,ye,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,J.width,J.height,J.depth,0,te,ye,J.data);else if(y.isData3DTexture)L?(re&&t.texStorage3D(s.TEXTURE_3D,pe,Me,J.width,J.height,J.depth),ne&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,te,ye,J.data)):t.texImage3D(s.TEXTURE_3D,0,Me,J.width,J.height,J.depth,0,te,ye,J.data);else if(y.isFramebufferTexture){if(re)if(L)t.texStorage2D(s.TEXTURE_2D,pe,Me,J.width,J.height);else{let Q=J.width,X=J.height;for(let xe=0;xe<pe;xe++)t.texImage2D(s.TEXTURE_2D,xe,Me,Q,X,0,te,ye,null),Q>>=1,X>>=1}}else if(qe.length>0){if(L&&re){const Q=be(qe[0]);t.texStorage2D(s.TEXTURE_2D,pe,Me,Q.width,Q.height)}for(let Q=0,X=qe.length;Q<X;Q++)de=qe[Q],L?ne&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,te,ye,de):t.texImage2D(s.TEXTURE_2D,Q,Me,te,ye,de);y.generateMipmaps=!1}else if(L){if(re){const Q=be(J);t.texStorage2D(s.TEXTURE_2D,pe,Me,Q.width,Q.height)}ne&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,te,ye,J)}else t.texImage2D(s.TEXTURE_2D,0,Me,te,ye,J);g(y)&&p($),_e.__version=q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ie(T,y,D){if(y.image.length!==6)return;const $=Ge(T,y),Y=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+D);const q=n.get(Y);if(Y.version!==q.__version||$===!0){t.activeTexture(s.TEXTURE0+D);const _e=Ke.getPrimaries(Ke.workingColorSpace),se=y.colorSpace===di?null:Ke.getPrimaries(y.colorSpace),Re=y.colorSpace===di||_e===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ne=y.isCompressedTexture||y.image[0].isCompressedTexture,J=y.image[0]&&y.image[0].isDataTexture,te=[];for(let X=0;X<6;X++)!Ne&&!J?te[X]=_(y.image[X],!0,i.maxCubemapSize):te[X]=J?y.image[X].image:y.image[X],te[X]=dt(y,te[X]);const ye=te[0],Me=r.convert(y.format,y.colorSpace),de=r.convert(y.type),qe=S(y.internalFormat,Me,de,y.colorSpace),L=y.isVideoTexture!==!0,re=q.__version===void 0||$===!0,ne=Y.dataReady;let pe=A(y,ye);ue(s.TEXTURE_CUBE_MAP,y);let Q;if(Ne){L&&re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,qe,ye.width,ye.height);for(let X=0;X<6;X++){Q=te[X].mipmaps;for(let xe=0;xe<Q.length;xe++){const Oe=Q[xe];y.format!==pn?Me!==null?L?ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,xe,0,0,Oe.width,Oe.height,Me,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,xe,qe,Oe.width,Oe.height,0,Oe.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,xe,0,0,Oe.width,Oe.height,Me,de,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,xe,qe,Oe.width,Oe.height,0,Me,de,Oe.data)}}}else{if(Q=y.mipmaps,L&&re){Q.length>0&&pe++;const X=be(te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,qe,X.width,X.height)}for(let X=0;X<6;X++)if(J){L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,te[X].width,te[X].height,Me,de,te[X].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,qe,te[X].width,te[X].height,0,Me,de,te[X].data);for(let xe=0;xe<Q.length;xe++){const ut=Q[xe].image[X].image;L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,xe+1,0,0,ut.width,ut.height,Me,de,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,xe+1,qe,ut.width,ut.height,0,Me,de,ut.data)}}else{L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Me,de,te[X]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,qe,Me,de,te[X]);for(let xe=0;xe<Q.length;xe++){const Oe=Q[xe];L?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,xe+1,0,0,Me,de,Oe.image[X]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+X,xe+1,qe,Me,de,Oe.image[X])}}}g(y)&&p(s.TEXTURE_CUBE_MAP),q.__version=Y.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ae(T,y,D,$,Y,q){const _e=r.convert(D.format,D.colorSpace),se=r.convert(D.type),Re=S(D.internalFormat,_e,se,D.colorSpace),Ne=n.get(y),J=n.get(D);if(J.__renderTarget=y,!Ne.__hasExternalTextures){const te=Math.max(1,y.width>>q),ye=Math.max(1,y.height>>q);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?t.texImage3D(Y,q,Re,te,ye,y.depth,0,_e,se,null):t.texImage2D(Y,q,Re,te,ye,0,_e,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),wt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Y,J.__webglTexture,0,P(y)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Y,J.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(T,y,D){if(s.bindRenderbuffer(s.RENDERBUFFER,T),y.depthBuffer){const $=y.depthTexture,Y=$&&$.isDepthTexture?$.type:null,q=M(y.stencilBuffer,Y),_e=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;wt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,P(y),q,y.width,y.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,P(y),q,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,q,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,T)}else{const $=y.textures;for(let Y=0;Y<$.length;Y++){const q=$[Y],_e=r.convert(q.format,q.colorSpace),se=r.convert(q.type),Re=S(q.internalFormat,_e,se,q.colorSpace);wt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,P(y),Re,y.width,y.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,P(y),Re,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Re,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(T,y,D){const $=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);if(Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,y.depthTexture.addEventListener("dispose",E)),Y.__webglTexture===void 0){Y.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),ue(s.TEXTURE_CUBE_MAP,y.depthTexture);const Ne=r.convert(y.depthTexture.format),J=r.convert(y.depthTexture.type);let te;y.depthTexture.format===Qn?te=s.DEPTH_COMPONENT24:y.depthTexture.format===Ai&&(te=s.DEPTH24_STENCIL8);for(let ye=0;ye<6;ye++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,te,y.width,y.height,0,Ne,J,null)}}else V(y.depthTexture,0);const q=Y.__webglTexture,_e=P(y),se=$?s.TEXTURE_CUBE_MAP_POSITIVE_X+D:s.TEXTURE_2D,Re=y.depthTexture.format===Ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Qn)wt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,se,q,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,Re,se,q,0);else if(y.depthTexture.format===Ai)wt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,se,q,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,Re,se,q,0);else throw new Error("Unknown depthTexture format")}function Fe(T){const y=n.get(T),D=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",Y)};$.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=$}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(D)for(let $=0;$<6;$++)De(y.__webglFramebuffer[$],T,$);else{const $=T.texture.mipmaps;$&&$.length>0?De(y.__webglFramebuffer[0],T,0):De(y.__webglFramebuffer,T,0)}else if(D){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=s.createRenderbuffer(),ze(y.__webglDepthbuffer[$],T,!1);else{const Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,q)}}else{const $=T.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),ze(y.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(T,y,D){const $=n.get(T);y!==void 0&&ae($.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&Fe(T)}function Ze(T){const y=T.texture,D=n.get(T),$=n.get(y);T.addEventListener("dispose",R);const Y=T.textures,q=T.isWebGLCubeRenderTarget===!0,_e=Y.length>1;if(_e||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=y.version,a.memory.textures++),q){D.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer[se]=[];for(let Re=0;Re<y.mipmaps.length;Re++)D.__webglFramebuffer[se][Re]=s.createFramebuffer()}else D.__webglFramebuffer[se]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)D.__webglFramebuffer[se]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(_e)for(let se=0,Re=Y.length;se<Re;se++){const Ne=n.get(Y[se]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&wt(T)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let se=0;se<Y.length;se++){const Re=Y[se];D.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[se]);const Ne=r.convert(Re.format,Re.colorSpace),J=r.convert(Re.type),te=S(Re.internalFormat,Ne,J,Re.colorSpace,T.isXRRenderTarget===!0),ye=P(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,te,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,D.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),ze(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),ue(s.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)ae(D.__webglFramebuffer[se][Re],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re);else ae(D.__webglFramebuffer[se],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(y)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let se=0,Re=Y.length;se<Re;se++){const Ne=Y[se],J=n.get(Ne);let te=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),ue(te,Ne),ae(D.__webglFramebuffer,T,Ne,s.COLOR_ATTACHMENT0+se,te,0),g(Ne)&&p(te)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,$.__webglTexture),ue(se,y),y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)ae(D.__webglFramebuffer[Re],T,y,s.COLOR_ATTACHMENT0,se,Re);else ae(D.__webglFramebuffer,T,y,s.COLOR_ATTACHMENT0,se,0);g(y)&&p(se),t.unbindTexture()}T.depthBuffer&&Fe(T)}function tt(T){const y=T.textures;for(let D=0,$=y.length;D<$;D++){const Y=y[D];if(g(Y)){const q=v(T),_e=n.get(Y).__webglTexture;t.bindTexture(q,_e),p(q),t.unbindTexture()}}}const ct=[],Xe=[];function vt(T){if(T.samples>0){if(wt(T)===!1){const y=T.textures,D=T.width,$=T.height;let Y=s.COLOR_BUFFER_BIT;const q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=n.get(T),se=y.length>1;if(se)for(let Ne=0;Ne<y.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const Re=T.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ne=0;Ne<y.length;Ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_e.__webglColorRenderbuffer[Ne]);const J=n.get(y[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,J,0)}s.blitFramebuffer(0,0,D,$,0,0,D,$,Y,s.NEAREST),l===!0&&(ct.length=0,Xe.length=0,ct.push(s.COLOR_ATTACHMENT0+Ne),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ct.push(q),Xe.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Xe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Ne=0;Ne<y.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,_e.__webglColorRenderbuffer[Ne]);const J=n.get(y[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,J,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function P(T){return Math.min(i.maxSamples,T.samples)}function wt(T){const y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function et(T){const y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function dt(T,y){const D=T.colorSpace,$=T.format,Y=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==Qt&&D!==di&&(Ke.getTransfer(D)===it?($!==pn||Y!==on)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",D)),y}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=G,this.setTextureCube=ee,this.rebindTextures=Lt,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=wt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function R_(s,e){function t(n,i=di){let r;const a=Ke.getTransfer(i);if(n===on)return s.UNSIGNED_BYTE;if(n===rl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===al)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return s.BYTE;if(n===Ih)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===sl)return s.INT;if(n===Bn)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===cn)return s.HALF_FLOAT;if(n===Dh)return s.ALPHA;if(n===Nh)return s.RGB;if(n===pn)return s.RGBA;if(n===Qn)return s.DEPTH_COMPONENT;if(n===Ai)return s.DEPTH_STENCIL;if(n===ol)return s.RED;if(n===ll)return s.RED_INTEGER;if(n===as)return s.RG;if(n===cl)return s.RG_INTEGER;if(n===hl)return s.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===Br)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===_o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yo||n===xo||n===vo||n===Mo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Io||n===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Co)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===Do||n===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`;class L_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new $h(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $t({vertexShader:I_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D_ extends fs{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new L_,p={},v=t.getContextAttributes();let S=null,M=null;const A=[],E=[],R=new Le;let x=null;const w=new qt;w.viewport=new pt;const F=new qt;F.viewport=new pt;const C=[w,F],U=new Nf;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=A[j];return ie===void 0&&(ie=new pa,A[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=A[j];return ie===void 0&&(ie=new pa,A[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=A[j];return ie===void 0&&(ie=new pa,A[j]=ie),ie.getHandSpace()};function V(j){const ie=E.indexOf(j.inputSource);if(ie===-1)return;const ae=A[ie];ae!==void 0&&(ae.update(j.inputSource,j.frame,c||a),ae.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",G);for(let j=0;j<A.length;j++){const ie=E[j];ie!==null&&(E[j]=null,A[j].disconnect(ie))}O=null,H=null,g.reset();for(const j in p)delete p[j];e.setRenderTarget(S),f=null,u=null,d=null,i=null,M=null,ft.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",k),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ze=null,De=null;v.depth&&(De=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?Ai:Qn,ze=v.stencil?Vs:Bn);const Fe={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Fe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new tn(u.textureWidth,u.textureHeight,{format:pn,type:on,depthTexture:new js(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new tn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(j){for(let ie=0;ie<j.removed.length;ie++){const ae=j.removed[ie],ze=E.indexOf(ae);ze>=0&&(E[ze]=null,A[ze].disconnect(ae))}for(let ie=0;ie<j.added.length;ie++){const ae=j.added[ie];let ze=E.indexOf(ae);if(ze===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=E.length){E.push(ae),ze=Fe;break}else if(E[Fe]===null){E[Fe]=ae,ze=Fe;break}if(ze===-1)break}const De=A[ze];De&&De.connect(ae)}}const ee=new I,Z=new I;function he(j,ie,ae){ee.setFromMatrixPosition(ie.matrixWorld),Z.setFromMatrixPosition(ae.matrixWorld);const ze=ee.distanceTo(Z),De=ie.projectionMatrix.elements,Fe=ae.projectionMatrix.elements,Lt=De[14]/(De[10]-1),Ze=De[14]/(De[10]+1),tt=(De[9]+1)/De[5],ct=(De[9]-1)/De[5],Xe=(De[8]-1)/De[0],vt=(Fe[8]+1)/Fe[0],P=Lt*Xe,wt=Lt*vt,et=ze/(-Xe+vt),dt=et*-Xe;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(dt),j.translateZ(et),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),De[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const be=Lt+et,T=Ze+et,y=P-dt,D=wt+(ze-dt),$=tt*Ze/T*be,Y=ct*Ze/T*be;j.projectionMatrix.makePerspective(y,D,$,Y,be,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ge(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ie=j.near,ae=j.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),U.near=F.near=w.near=ie,U.far=F.far=w.far=ae,(O!==U.near||H!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,H=U.far),U.layers.mask=j.layers.mask|6,w.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;const ze=j.parent,De=U.cameras;ge(U,ze);for(let Fe=0;Fe<De.length;Fe++)ge(De[Fe],ze);De.length===2?he(U,w,F):U.projectionMatrix.copy(w.projectionMatrix),ue(j,U,ze)};function ue(j,ie,ae){ae===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(ae.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=os*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let Ge=null;function mt(j,ie){if(h=ie.getViewerPose(c||a),m=ie,h!==null){const ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ze=!1;ae.length!==U.cameras.length&&(U.cameras.length=0,ze=!0);for(let Ze=0;Ze<ae.length;Ze++){const tt=ae[Ze];let ct=null;if(f!==null)ct=f.getViewport(tt);else{const vt=d.getViewSubImage(u,tt);ct=vt.viewport,Ze===0&&(e.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(M))}let Xe=C[Ze];Xe===void 0&&(Xe=new qt,Xe.layers.enable(Ze),Xe.viewport=new pt,C[Ze]=Xe),Xe.matrix.fromArray(tt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(tt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ct.x,ct.y,ct.width,ct.height),Ze===0&&(U.matrix.copy(Xe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ze===!0&&U.cameras.push(Xe)}const De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Ze=d.getDepthInformation(ae[0]);Ze&&Ze.isValid&&Ze.texture&&g.init(Ze,i.renderState)}if(De&&De.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ze=0;Ze<ae.length;Ze++){const tt=ae[Ze].camera;if(tt){let ct=p[tt];ct||(ct=new $h,p[tt]=ct);const Xe=d.getCameraImage(tt);ct.sourceTexture=Xe}}}}for(let ae=0;ae<A.length;ae++){const ze=E[ae],De=A[ae];ze!==null&&De!==void 0&&De.update(ze,ie,c||a)}Ge&&Ge(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}const ft=new ed;ft.setAnimationLoop(mt),this.setAnimationLoop=function(j){Ge=j},this.dispose=function(){}}}const vi=new gn,N_=new We;function U_(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,jh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,S,M){p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),S=v.envMap,M=v.envMapRotation;S&&(g.envMap.value=S,vi.copy(M),vi.x*=-1,vi.y*=-1,vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),g.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(vi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function F_(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const M=S.program;n.uniformBlockBinding(v,M)}function c(v,S){let M=i[v.id];M===void 0&&(m(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",g));const A=S.program;n.updateUBOMapping(v,A);const E=e.render.frame;r[v.id]!==E&&(u(v),r[v.id]=E)}function h(v){const S=d();v.__bindingPointIndex=S;const M=s.createBuffer(),A=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const S=i[v.id],M=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,R=M.length;E<R;E++){const x=Array.isArray(M[E])?M[E]:[M[E]];for(let w=0,F=x.length;w<F;w++){const C=x[w];if(f(C,E,w,A)===!0){const U=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let V=0;V<O.length;V++){const k=O[V],G=_(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,U+H,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,H),H+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,S,M,A){const E=v.value,R=S+"_"+M;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{const x=A[R];if(typeof E=="number"||typeof E=="boolean"){if(x!==E)return A[R]=E,!0}else if(x.equals(E)===!1)return x.copy(E),!0}return!1}function m(v){const S=v.uniforms;let M=0;const A=16;for(let R=0,x=S.length;R<x;R++){const w=Array.isArray(S[R])?S[R]:[S[R]];for(let F=0,C=w.length;F<C;F++){const U=w[F],O=Array.isArray(U.value)?U.value:[U.value];for(let H=0,V=O.length;H<V;H++){const k=O[H],G=_(k),ee=M%A,Z=ee%G.boundary,he=ee+Z;M+=Z,he!==0&&A-he<G.storage&&(M+=A-he),U.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=G.storage}}}const E=M%A;return E>0&&(M+=A-E),v.__size=M,v.__cache={},this}function _(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Te("WebGLRenderer: Unsupported uniform value type.",v),S}function g(v){const S=v.target;S.removeEventListener("dispose",g);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}const O_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rn=null;function B_(){return Rn===null&&(Rn=new gl(O_,16,16,as,cn),Rn.name="DFG_LUT",Rn.minFilter=Ct,Rn.magFilter=Ct,Rn.wrapS=Dn,Rn.wrapT=Dn,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}class ad{constructor(e={}){const{canvas:t=pu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=f,g=new Set([hl,cl,ll]),p=new Set([on,Bn,Gs,Vs,rl,al]),v=new Uint32Array(4),S=new Int32Array(4);let M=null,A=null;const E=[],R=[];let x=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let F=!1;this._outputColorSpace=kt;let C=0,U=0,O=null,H=-1,V=null;const k=new pt,G=new pt;let ee=null;const Z=new me(0);let he=0,ge=t.width,ue=t.height,Ge=1,mt=null,ft=null;const j=new pt(0,0,ge,ue),ie=new pt(0,0,ge,ue);let ae=!1;const ze=new yl;let De=!1,Fe=!1;const Lt=new We,Ze=new I,tt=new pt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function vt(){return O===null?Ge:1}let P=n;function wt(b,N){return t.getContext(b,N)}try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nl}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ut,!1),P===null){const N="webgl2";if(P=wt(N,b),P===null)throw wt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw Ue("WebGLRenderer: "+b.message),b}let et,dt,be,T,y,D,$,Y,q,_e,se,Re,Ne,J,te,ye,Me,de,qe,L,re,ne,pe;function Q(){et=new kg(P),et.init(),re=new R_(P,et),dt=new Pg(P,et,e,re),be=new A_(P,et),dt.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),T=new Gg(P),y=new f_,D=new C_(P,et,be,y,dt,re,T),$=new Bg(w),Y=new $f(P),ne=new Rg(P,Y),q=new zg(P,Y,T,ne),_e=new Wg(P,q,Y,ne,T),de=new Vg(P,dt,D),te=new Lg(y),se=new u_(w,$,et,dt,ne,te),Re=new U_(w,y),Ne=new m_,J=new M_(et),Me=new Cg(w,$,be,_e,m,l),ye=new T_(w,_e,dt),pe=new F_(P,T,dt,be),qe=new Ig(P,et,T),L=new Hg(P,et,T),T.programs=se.programs,w.capabilities=dt,w.extensions=et,w.properties=y,w.renderLists=Ne,w.shadowMap=ye,w.state=be,w.info=T}Q(),_!==on&&(x=new qg(_,t.width,t.height,i,r));const X=new D_(w,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ge},this.setPixelRatio=function(b){b!==void 0&&(Ge=b,this.setSize(ge,ue,!1))},this.getSize=function(b){return b.set(ge,ue)},this.setSize=function(b,N,W=!0){if(X.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=b,ue=N,t.width=Math.floor(b*Ge),t.height=Math.floor(N*Ge),W===!0&&(t.style.width=b+"px",t.style.height=N+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(ge*Ge,ue*Ge).floor()},this.setDrawingBufferSize=function(b,N,W){ge=b,ue=N,Ge=W,t.width=Math.floor(b*W),t.height=Math.floor(N*W),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(_===on){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(j)},this.setViewport=function(b,N,W,z){b.isVector4?j.set(b.x,b.y,b.z,b.w):j.set(b,N,W,z),be.viewport(k.copy(j).multiplyScalar(Ge).round())},this.getScissor=function(b){return b.copy(ie)},this.setScissor=function(b,N,W,z){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,N,W,z),be.scissor(G.copy(ie).multiplyScalar(Ge).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(b){be.setScissorTest(ae=b)},this.setOpaqueSort=function(b){mt=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,W=!0){let z=0;if(b){let B=!1;if(O!==null){const le=O.texture.format;B=g.has(le)}if(B){const le=O.texture.type,fe=p.has(le),ce=Me.getClearColor(),Se=Me.getClearAlpha(),Ee=ce.r,ke=ce.g,$e=ce.b;fe?(v[0]=Ee,v[1]=ke,v[2]=$e,v[3]=Se,P.clearBufferuiv(P.COLOR,0,v)):(S[0]=Ee,S[1]=ke,S[2]=$e,S[3]=Se,P.clearBufferiv(P.COLOR,0,S))}else z|=P.COLOR_BUFFER_BIT}N&&(z|=P.DEPTH_BUFFER_BIT),W&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),Me.dispose(),Ne.dispose(),J.dispose(),y.dispose(),$.dispose(),_e.dispose(),ne.dispose(),pe.dispose(),se.dispose(),X.dispose(),X.removeEventListener("sessionstart",Il),X.removeEventListener("sessionend",Pl),fi.stop()};function xe(b){b.preventDefault(),Xr("WebGLRenderer: Context Lost."),F=!0}function Oe(){Xr("WebGLRenderer: Context Restored."),F=!1;const b=T.autoReset,N=ye.enabled,W=ye.autoUpdate,z=ye.needsUpdate,B=ye.type;Q(),T.autoReset=b,ye.enabled=N,ye.autoUpdate=W,ye.needsUpdate=z,ye.type=B}function ut(b){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){const N=b.target;N.removeEventListener("dispose",nt),Hn(N)}function Hn(b){Gn(b),y.remove(b)}function Gn(b){const N=y.get(b).programs;N!==void 0&&(N.forEach(function(W){se.releaseProgram(W)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,W,z,B,le){N===null&&(N=ct);const fe=B.isMesh&&B.matrixWorld.determinant()<0,ce=Ed(b,N,W,z,B);be.setMaterial(z,fe);let Se=W.index,Ee=1;if(z.wireframe===!0){if(Se=q.getWireframeAttribute(W),Se===void 0)return;Ee=2}const ke=W.drawRange,$e=W.attributes.position;let Ae=ke.start*Ee,at=(ke.start+ke.count)*Ee;le!==null&&(Ae=Math.max(Ae,le.start*Ee),at=Math.min(at,(le.start+le.count)*Ee)),Se!==null?(Ae=Math.max(Ae,0),at=Math.min(at,Se.count)):$e!=null&&(Ae=Math.max(Ae,0),at=Math.min(at,$e.count));const Mt=at-Ae;if(Mt<0||Mt===1/0)return;ne.setup(B,z,ce,W,Se);let yt,ot=qe;if(Se!==null&&(yt=Y.get(Se),ot=L,ot.setIndex(yt)),B.isMesh)z.wireframe===!0?(be.setLineWidth(z.wireframeLinewidth*vt()),ot.setMode(P.LINES)):ot.setMode(P.TRIANGLES);else if(B.isLine){let zt=z.linewidth;zt===void 0&&(zt=1),be.setLineWidth(zt*vt()),B.isLineSegments?ot.setMode(P.LINES):B.isLineLoop?ot.setMode(P.LINE_LOOP):ot.setMode(P.LINE_STRIP)}else B.isPoints?ot.setMode(P.POINTS):B.isSprite&&ot.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)qr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ot.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const zt=B._multiDrawStarts,we=B._multiDrawCounts,nn=B._multiDrawCount,Je=Se?Y.get(Se).bytesPerElement:1,_n=y.get(z).currentProgram.getUniforms();for(let An=0;An<nn;An++)_n.setValue(P,"_gl_DrawID",An),ot.render(zt[An]/Je,we[An])}else if(B.isInstancedMesh)ot.renderInstances(Ae,Mt,B.count);else if(W.isInstancedBufferGeometry){const zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,zt);ot.renderInstances(Ae,Mt,we)}else ot.render(Ae,Mt)};function Rl(b,N,W){b.transparent===!0&&b.side===Zt&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,nr(b,N,W),b.side=Jn,b.needsUpdate=!0,nr(b,N,W),b.side=Zt):nr(b,N,W)}this.compile=function(b,N,W=null){W===null&&(W=b),A=J.get(W),A.init(N),R.push(A),W.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),b!==W&&b.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),A.setupLights();const z=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const le=B.material;if(le)if(Array.isArray(le))for(let fe=0;fe<le.length;fe++){const ce=le[fe];Rl(ce,W,B),z.add(ce)}else Rl(le,W,B),z.add(le)}),A=R.pop(),z},this.compileAsync=function(b,N,W=null){const z=this.compile(b,N,W);return new Promise(B=>{function le(){if(z.forEach(function(fe){y.get(fe).currentProgram.isReady()&&z.delete(fe)}),z.size===0){B(b);return}setTimeout(le,10)}et.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ra=null;function wd(b){ra&&ra(b)}function Il(){fi.stop()}function Pl(){fi.start()}const fi=new ed;fi.setAnimationLoop(wd),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(b){ra=b,X.setAnimationLoop(b),b===null?fi.stop():fi.start()},X.addEventListener("sessionstart",Il),X.addEventListener("sessionend",Pl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;const W=X.enabled===!0&&X.isPresenting===!0,z=x!==null&&(O===null||W)&&x.begin(w,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,N,O),A=J.get(b,R.length),A.init(N),R.push(A),Lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ze.setFromProjectionMatrix(Lt,Nn,N.reversedDepth),Fe=this.localClippingEnabled,De=te.init(this.clippingPlanes,Fe),M=Ne.get(b,E.length),M.init(),E.push(M),X.enabled===!0&&X.isPresenting===!0){const fe=w.xr.getDepthSensingMesh();fe!==null&&aa(fe,N,-1/0,w.sortObjects)}aa(b,N,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(mt,ft),Xe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Xe&&Me.addToRenderList(M,b),this.info.render.frame++,De===!0&&te.beginShadows();const B=A.state.shadowsArray;if(ye.render(B,b,N),De===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(z&&x.hasRenderPass())===!1){const fe=M.opaque,ce=M.transmissive;if(A.setupLights(),N.isArrayCamera){const Se=N.cameras;if(ce.length>0)for(let Ee=0,ke=Se.length;Ee<ke;Ee++){const $e=Se[Ee];Dl(fe,ce,b,$e)}Xe&&Me.render(b);for(let Ee=0,ke=Se.length;Ee<ke;Ee++){const $e=Se[Ee];Ll(M,b,$e,$e.viewport)}}else ce.length>0&&Dl(fe,ce,b,N),Xe&&Me.render(b),Ll(M,b,N)}O!==null&&U===0&&(D.updateMultisampleRenderTarget(O),D.updateRenderTargetMipmap(O)),z&&x.end(w),b.isScene===!0&&b.onAfterRender(w,b,N),ne.resetDefaultState(),H=-1,V=null,R.pop(),R.length>0?(A=R[R.length-1],De===!0&&te.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,E.pop(),E.length>0?M=E[E.length-1]:M=null};function aa(b,N,W,z){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ze.intersectsSprite(b)){z&&tt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Lt);const fe=_e.update(b),ce=b.material;ce.visible&&M.push(b,fe,ce,W,tt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ze.intersectsObject(b))){const fe=_e.update(b),ce=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),tt.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),tt.copy(fe.boundingSphere.center)),tt.applyMatrix4(b.matrixWorld).applyMatrix4(Lt)),Array.isArray(ce)){const Se=fe.groups;for(let Ee=0,ke=Se.length;Ee<ke;Ee++){const $e=Se[Ee],Ae=ce[$e.materialIndex];Ae&&Ae.visible&&M.push(b,fe,Ae,W,tt.z,$e)}}else ce.visible&&M.push(b,fe,ce,W,tt.z,null)}}const le=b.children;for(let fe=0,ce=le.length;fe<ce;fe++)aa(le[fe],N,W,z)}function Ll(b,N,W,z){const{opaque:B,transmissive:le,transparent:fe}=b;A.setupLightsView(W),De===!0&&te.setGlobalState(w.clippingPlanes,W),z&&be.viewport(k.copy(z)),B.length>0&&tr(B,N,W),le.length>0&&tr(le,N,W),fe.length>0&&tr(fe,N,W),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Dl(b,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[z.id]===void 0){const Ae=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[z.id]=new tn(1,1,{generateMipmaps:!0,type:Ae?cn:on,minFilter:Yn,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const le=A.state.transmissionRenderTarget[z.id],fe=z.viewport||k;le.setSize(fe.z*w.transmissionResolutionScale,fe.w*w.transmissionResolutionScale);const ce=w.getRenderTarget(),Se=w.getActiveCubeFace(),Ee=w.getActiveMipmapLevel();w.setRenderTarget(le),w.getClearColor(Z),he=w.getClearAlpha(),he<1&&w.setClearColor(16777215,.5),w.clear(),Xe&&Me.render(W);const ke=w.toneMapping;w.toneMapping=Fn;const $e=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),A.setupLightsView(z),De===!0&&te.setGlobalState(w.clippingPlanes,z),tr(b,W,z),D.updateMultisampleRenderTarget(le),D.updateRenderTargetMipmap(le),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let at=0,Mt=N.length;at<Mt;at++){const yt=N[at],{object:ot,geometry:zt,material:we,group:nn}=yt;if(we.side===Zt&&ot.layers.test(z.layers)){const Je=we.side;we.side=en,we.needsUpdate=!0,Nl(ot,W,z,zt,we,nn),we.side=Je,we.needsUpdate=!0,Ae=!0}}Ae===!0&&(D.updateMultisampleRenderTarget(le),D.updateRenderTargetMipmap(le))}w.setRenderTarget(ce,Se,Ee),w.setClearColor(Z,he),$e!==void 0&&(z.viewport=$e),w.toneMapping=ke}function tr(b,N,W){const z=N.isScene===!0?N.overrideMaterial:null;for(let B=0,le=b.length;B<le;B++){const fe=b[B],{object:ce,geometry:Se,group:Ee}=fe;let ke=fe.material;ke.allowOverride===!0&&z!==null&&(ke=z),ce.layers.test(W.layers)&&Nl(ce,N,W,Se,ke,Ee)}}function Nl(b,N,W,z,B,le){b.onBeforeRender(w,N,W,z,B,le),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(w,N,W,z,b,le),B.transparent===!0&&B.side===Zt&&B.forceSinglePass===!1?(B.side=en,B.needsUpdate=!0,w.renderBufferDirect(W,N,z,B,b,le),B.side=Jn,B.needsUpdate=!0,w.renderBufferDirect(W,N,z,B,b,le),B.side=Zt):w.renderBufferDirect(W,N,z,B,b,le),b.onAfterRender(w,N,W,z,B,le)}function nr(b,N,W){N.isScene!==!0&&(N=ct);const z=y.get(b),B=A.state.lights,le=A.state.shadowsArray,fe=B.state.version,ce=se.getParameters(b,B.state,le,N,W),Se=se.getProgramCacheKey(ce);let Ee=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;const ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=$.get(b.envMap||z.environment,ke),z.envMapRotation=z.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ee===void 0&&(b.addEventListener("dispose",nt),Ee=new Map,z.programs=Ee);let $e=Ee.get(Se);if($e!==void 0){if(z.currentProgram===$e&&z.lightsStateVersion===fe)return Fl(b,ce),$e}else ce.uniforms=se.getUniforms(b),b.onBeforeCompile(ce,w),$e=se.acquireProgram(ce,Se),Ee.set(Se,$e),z.uniforms=ce.uniforms;const Ae=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=te.uniform),Fl(b,ce),z.needsLights=Ad(b),z.lightsStateVersion=fe,z.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),z.currentProgram=$e,z.uniformsList=null,$e}function Ul(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=kr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Fl(b,N){const W=y.get(b);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Ed(b,N,W,z,B){N.isScene!==!0&&(N=ct),D.resetTextureUnits();const le=N.fog,fe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ce=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Qt,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ee=$.get(z.envMap||fe,Se),ke=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$e=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ae=!!W.morphAttributes.position,at=!!W.morphAttributes.normal,Mt=!!W.morphAttributes.color;let yt=Fn;z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(yt=w.toneMapping);const ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,zt=ot!==void 0?ot.length:0,we=y.get(z),nn=A.state.lights;if(De===!0&&(Fe===!0||b!==V)){const Dt=b===V&&z.id===H;te.setState(z,b,Dt)}let Je=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==nn.state.version||we.outputColorSpace!==ce||B.isBatchedMesh&&we.batching===!1||!B.isBatchedMesh&&we.batching===!0||B.isBatchedMesh&&we.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&we.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&we.instancing===!1||!B.isInstancedMesh&&we.instancing===!0||B.isSkinnedMesh&&we.skinning===!1||!B.isSkinnedMesh&&we.skinning===!0||B.isInstancedMesh&&we.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&we.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&we.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&we.instancingMorph===!1&&B.morphTexture!==null||we.envMap!==Ee||z.fog===!0&&we.fog!==le||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==te.numPlanes||we.numIntersection!==te.numIntersection)||we.vertexAlphas!==ke||we.vertexTangents!==$e||we.morphTargets!==Ae||we.morphNormals!==at||we.morphColors!==Mt||we.toneMapping!==yt||we.morphTargetsCount!==zt)&&(Je=!0):(Je=!0,we.__version=z.version);let _n=we.currentProgram;Je===!0&&(_n=nr(z,N,B));let An=!1,pi=!1,Ui=!1;const ht=_n.getUniforms(),Bt=we.uniforms;if(be.useProgram(_n.program)&&(An=!0,pi=!0,Ui=!0),z.id!==H&&(H=z.id,pi=!0),An||V!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(P,"projectionMatrix",b.projectionMatrix),ht.setValue(P,"viewMatrix",b.matrixWorldInverse);const ii=ht.map.cameraPosition;ii!==void 0&&ii.setValue(P,Ze.setFromMatrixPosition(b.matrixWorld)),dt.logarithmicDepthBuffer&&ht.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ht.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),V!==b&&(V=b,pi=!0,Ui=!0)}if(we.needsLights&&(nn.state.directionalShadowMap.length>0&&ht.setValue(P,"directionalShadowMap",nn.state.directionalShadowMap,D),nn.state.spotShadowMap.length>0&&ht.setValue(P,"spotShadowMap",nn.state.spotShadowMap,D),nn.state.pointShadowMap.length>0&&ht.setValue(P,"pointShadowMap",nn.state.pointShadowMap,D)),B.isSkinnedMesh){ht.setOptional(P,B,"bindMatrix"),ht.setOptional(P,B,"bindMatrixInverse");const Dt=B.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ht.setValue(P,"boneTexture",Dt.boneTexture,D))}B.isBatchedMesh&&(ht.setOptional(P,B,"batchingTexture"),ht.setValue(P,"batchingTexture",B._matricesTexture,D),ht.setOptional(P,B,"batchingIdTexture"),ht.setValue(P,"batchingIdTexture",B._indirectTexture,D),ht.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&ht.setValue(P,"batchingColorTexture",B._colorsTexture,D));const ni=W.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&de.update(B,W,_n),(pi||we.receiveShadow!==B.receiveShadow)&&(we.receiveShadow=B.receiveShadow,ht.setValue(P,"receiveShadow",B.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Bt.envMapIntensity.value=N.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=B_()),pi&&(ht.setValue(P,"toneMappingExposure",w.toneMappingExposure),we.needsLights&&Td(Bt,Ui),le&&z.fog===!0&&Re.refreshFogUniforms(Bt,le),Re.refreshMaterialUniforms(Bt,z,Ge,ue,A.state.transmissionRenderTarget[b.id]),kr.upload(P,Ul(we),Bt,D)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(kr.upload(P,Ul(we),Bt,D),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ht.setValue(P,"center",B.center),ht.setValue(P,"modelViewMatrix",B.modelViewMatrix),ht.setValue(P,"normalMatrix",B.normalMatrix),ht.setValue(P,"modelMatrix",B.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Dt=z.uniformsGroups;for(let ii=0,Fi=Dt.length;ii<Fi;ii++){const Ol=Dt[ii];pe.update(Ol,_n),pe.bind(Ol,_n)}}return _n}function Td(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ad(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,N,W){const z=y.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),y.get(b.texture).__webglTexture=N,y.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const W=y.get(b);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};const Cd=P.createFramebuffer();this.setRenderTarget=function(b,N=0,W=0){O=b,C=N,U=W;let z=null,B=!1,le=!1;if(b){const ce=y.get(b);if(ce.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(P.FRAMEBUFFER,ce.__webglFramebuffer),k.copy(b.viewport),G.copy(b.scissor),ee=b.scissorTest,be.viewport(k),be.scissor(G),be.setScissorTest(ee),H=-1;return}else if(ce.__webglFramebuffer===void 0)D.setupRenderTarget(b);else if(ce.__hasExternalTextures)D.rebindTextures(b,y.get(b.texture).__webglTexture,y.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ke=b.depthTexture;if(ce.__boundDepthTexture!==ke){if(ke!==null&&y.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(b)}}const Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(le=!0);const Ee=y.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ee[N])?z=Ee[N][W]:z=Ee[N],B=!0):b.samples>0&&D.useMultisampledRTT(b)===!1?z=y.get(b).__webglMultisampledFramebuffer:Array.isArray(Ee)?z=Ee[W]:z=Ee,k.copy(b.viewport),G.copy(b.scissor),ee=b.scissorTest}else k.copy(j).multiplyScalar(Ge).floor(),G.copy(ie).multiplyScalar(Ge).floor(),ee=ae;if(W!==0&&(z=Cd),be.bindFramebuffer(P.FRAMEBUFFER,z)&&be.drawBuffers(b,z),be.viewport(k),be.scissor(G),be.setScissorTest(ee),B){const ce=y.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,ce.__webglTexture,W)}else if(le){const ce=N;for(let Se=0;Se<b.textures.length;Se++){const Ee=y.get(b.textures[Se]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Se,Ee.__webglTexture,W,ce)}}else if(b!==null&&W!==0){const ce=y.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ce.__webglTexture,W)}H=-1},this.readRenderTargetPixels=function(b,N,W,z,B,le,fe,ce=0){if(!(b&&b.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=y.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){be.bindFramebuffer(P.FRAMEBUFFER,Se);try{const Ee=b.textures[ce],ke=Ee.format,$e=Ee.type;if(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ce),!dt.textureFormatReadable(ke)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable($e)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-z&&W>=0&&W<=b.height-B&&P.readPixels(N,W,z,B,re.convert(ke),re.convert($e),le)}finally{const Ee=O!==null?y.get(O).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,N,W,z,B,le,fe,ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=y.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se)if(N>=0&&N<=b.width-z&&W>=0&&W<=b.height-B){be.bindFramebuffer(P.FRAMEBUFFER,Se);const Ee=b.textures[ce],ke=Ee.format,$e=Ee.type;if(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ce),!dt.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.bufferData(P.PIXEL_PACK_BUFFER,le.byteLength,P.STREAM_READ),P.readPixels(N,W,z,B,re.convert(ke),re.convert($e),0);const at=O!==null?y.get(O).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,at);const Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await mu(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,le),P.deleteBuffer(Ae),P.deleteSync(Mt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,W=0){const z=Math.pow(2,-W),B=Math.floor(b.image.width*z),le=Math.floor(b.image.height*z),fe=N!==null?N.x:0,ce=N!==null?N.y:0;D.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,fe,ce,B,le),be.unbindTexture()};const Rd=P.createFramebuffer(),Id=P.createFramebuffer();this.copyTextureToTexture=function(b,N,W=null,z=null,B=0,le=0){let fe,ce,Se,Ee,ke,$e,Ae,at,Mt;const yt=b.isCompressedTexture?b.mipmaps[le]:b.image;if(W!==null)fe=W.max.x-W.min.x,ce=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Ee=W.min.x,ke=W.min.y,$e=W.isBox3?W.min.z:0;else{const Bt=Math.pow(2,-B);fe=Math.floor(yt.width*Bt),ce=Math.floor(yt.height*Bt),b.isDataArrayTexture?Se=yt.depth:b.isData3DTexture?Se=Math.floor(yt.depth*Bt):Se=1,Ee=0,ke=0,$e=0}z!==null?(Ae=z.x,at=z.y,Mt=z.z):(Ae=0,at=0,Mt=0);const ot=re.convert(N.format),zt=re.convert(N.type);let we;N.isData3DTexture?(D.setTexture3D(N,0),we=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(D.setTexture2DArray(N,0),we=P.TEXTURE_2D_ARRAY):(D.setTexture2D(N,0),we=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const nn=P.getParameter(P.UNPACK_ROW_LENGTH),Je=P.getParameter(P.UNPACK_IMAGE_HEIGHT),_n=P.getParameter(P.UNPACK_SKIP_PIXELS),An=P.getParameter(P.UNPACK_SKIP_ROWS),pi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,yt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ee),P.pixelStorei(P.UNPACK_SKIP_ROWS,ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$e);const Ui=b.isDataArrayTexture||b.isData3DTexture,ht=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Bt=y.get(b),ni=y.get(N),Dt=y.get(Bt.__renderTarget),ii=y.get(ni.__renderTarget);be.bindFramebuffer(P.READ_FRAMEBUFFER,Dt.__webglFramebuffer),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let Fi=0;Fi<Se;Fi++)Ui&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(b).__webglTexture,B,$e+Fi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(N).__webglTexture,le,Mt+Fi)),P.blitFramebuffer(Ee,ke,fe,ce,Ae,at,fe,ce,P.DEPTH_BUFFER_BIT,P.NEAREST);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||y.has(b)){const Bt=y.get(b),ni=y.get(N);be.bindFramebuffer(P.READ_FRAMEBUFFER,Rd),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,Id);for(let Dt=0;Dt<Se;Dt++)Ui?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.__webglTexture,B,$e+Dt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Bt.__webglTexture,B),ht?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ni.__webglTexture,le,Mt+Dt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ni.__webglTexture,le),B!==0?P.blitFramebuffer(Ee,ke,fe,ce,Ae,at,fe,ce,P.COLOR_BUFFER_BIT,P.NEAREST):ht?P.copyTexSubImage3D(we,le,Ae,at,Mt+Dt,Ee,ke,fe,ce):P.copyTexSubImage2D(we,le,Ae,at,Ee,ke,fe,ce);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ht?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(we,le,Ae,at,Mt,fe,ce,Se,ot,zt,yt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(we,le,Ae,at,Mt,fe,ce,Se,ot,yt.data):P.texSubImage3D(we,le,Ae,at,Mt,fe,ce,Se,ot,zt,yt):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,le,Ae,at,fe,ce,ot,zt,yt.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,le,Ae,at,yt.width,yt.height,ot,yt.data):P.texSubImage2D(P.TEXTURE_2D,le,Ae,at,fe,ce,ot,zt,yt);P.pixelStorei(P.UNPACK_ROW_LENGTH,nn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Je),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_n),P.pixelStorei(P.UNPACK_SKIP_ROWS,An),P.pixelStorei(P.UNPACK_SKIP_IMAGES,pi),le===0&&N.generateMipmaps&&P.generateMipmap(we),be.unbindTexture()},this.initRenderTarget=function(b){y.get(b).__webglFramebuffer===void 0&&D.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?D.setTextureCube(b,0):b.isData3DTexture?D.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?D.setTexture2DArray(b,0):D.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){C=0,U=0,O=null,be.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const k_="modulepreload",z_=function(s,e){return new URL(s,e).href},eh={},mn=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");i=c(t.map(h=>{if(h=z_(h,n),h in eh)return;eh[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(n)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===h&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":k_,d||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),d)return new Promise((m,_)=>{f.addEventListener("load",m),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};function Vt(s,e){return Math.random()*(e-s)+s}function zs(s=65535,{opacity:e=.8,blending:t=ln}={}){return new Ie({color:s,wireframe:!0,transparent:!0,opacity:e,blending:t,depthWrite:!1,toneMapped:!1})}function Va(s){if(!s)return[];const e=new Set;e.add(s);try{const n=s.includes("/"),i=s.split("/").pop();!n&&i?(e.add(`/assets/audio/music/${i}`),e.add(`assets/audio/music/${i}`)):(e.add(s.startsWith("/")?s:`/${s}`),i&&(e.add(`/assets/audio/music/${i}`),e.add(`assets/audio/music/${i}`)))}catch{e.add(s)}const t=[];return e.forEach(n=>{try{const i=encodeURI(n);t.includes(i)||t.push(i)}catch{t.includes(n)||t.push(n)}}),t.length||t.push(s),t}const Ii={};let an=null,bn=null;async function H_(){if(!an)an=new(window.AudioContext||window.webkitAudioContext);else if(an.state==="suspended")try{await an.resume()}catch(s){console.warn("AudioContext resume failed:",s)}await Promise.all([Mi("laser","assets/audio/sfx/laser.mp3"),Mi("explosion","assets/audio/sfx/explosion.mp3"),Mi("powerup","assets/audio/sfx/powerup.mp3")]);try{const s=await fetch("/assets/audio/music/tracks.json");if(s.ok)bn=await s.json(),bn&&Array.isArray(bn.tracks)&&await Promise.all(bn.tracks.map(async e=>{const t=e.id||e.file||e.title,n=e.file||e.title||t,i=Va(n);let r=!1;for(const a of i)try{await Mi(t,a),r=!0;break}catch{}if(!r&&n&&!i.includes(n))try{await Mi(t,n)}catch{}}));else{const e=[{id:"bgm",file:"assets/audio/music/bgm.mp3"},{id:"warp_theme",file:"assets/audio/music/Polyverse_ The Warp Descent.mp3"},{id:"starpulse",file:"assets/audio/music/Stardust Pulse.mp3"}];await Promise.all(e.map(async t=>{const n=Va(t.file);for(const i of n)try{await Mi(t.id,i);break}catch{}}))}}catch{const e=[{id:"bgm",file:"assets/audio/music/bgm.mp3"},{id:"warp_theme",file:"assets/audio/music/Polyverse_ The Warp Descent.mp3"},{id:"starpulse",file:"assets/audio/music/Stardust Pulse.mp3"}];await Promise.all(e.map(async t=>{const n=Va(t.file);for(const i of n)try{await Mi(t.id,i);break}catch{}}))}}async function Mi(s,e){an||(an=new(window.AudioContext||window.webkitAudioContext));try{const t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);const n=await t.arrayBuffer(),i=await an.decodeAudioData(n);return Ii[s]=i,i}catch(t){throw console.warn(`Failed to load sound [${s}] from ${e}:`,t),t}}function wn(s,e=1,t=1,n=!1){if(!an||!Ii[s])return;an.state==="suspended"&&an.resume();const i=an.createBufferSource();i.buffer=Ii[s],i.loop=n,i.playbackRate.value=t;const r=an.createGain();return r.gain.value=e,i.connect(r),r.connect(an.destination),i.start(0),i}let Is=null,th=null;function G_(){if(bn&&bn.tracks){const s=bn.tracks.find(e=>e.id==="bgm")||bn.tracks[0];if(s&&Ii[s.id]){$o(s.id,s.volume??.4);return}}$o("bgm")}function $o(s,e=.4){const t=s;if(!Ii[t]){if(bn&&bn.tracks){const i=bn.tracks.find(r=>r.id===t||r.file?.includes(t)||r.title===t);if(i&&Ii[i.id])return Wa(i.id,i.volume??e)}const n=["bgm","starpulse","warp_theme"].find(i=>Ii[i]);return n?Wa(n,e):void 0}return Wa(t,e)}function Wa(s,e){if(!(th===s&&Is)){if(Is)try{Is.stop(),Is=null}catch(t){console.warn(t)}setTimeout(()=>{Is=wn(s,e,1,!0),th=s},50)}}class od{constructor(e,t={}){this.scene=e,this.mesh=null,this.isInitialized=!1,this.isRunning=!0,this.startTime=Date.now(),this.frameCount=0,this.config={autoStart:t.autoStart!==!1,enableStats:t.enableStats||!1,...t}}async init(){this.isInitialized=!0,this.config.autoStart&&this.start()}start(){this.isRunning=!0,this.startTime=Date.now(),this.frameCount=0}pause(){this.isRunning=!1}resume(){this.isRunning=!0}stop(){this.isRunning=!1,this.frameCount=0,this.startTime=Date.now()}getElapsedTime(){return this.isRunning?(Date.now()-this.startTime)/1e3:0}update(e=null,t=null){!this.isRunning||!this.isInitialized||(e===null&&(e=this.getElapsedTime()),this.frameCount++,this.onUpdate(e,t))}onUpdate(e,t){}render(){this.update()}clear(){this.stop(),this.isInitialized=!1,this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry&&this.mesh.geometry.dispose(),this.mesh.material&&(Array.isArray(this.mesh.material)?this.mesh.material.forEach(e=>e.dispose()):this.mesh.material.dispose()),this.mesh=null)}getStats(){return{isRunning:this.isRunning,isInitialized:this.isInitialized,elapsedTime:this.getElapsedTime(),frameCount:this.frameCount,fps:this.frameCount/(this.getElapsedTime()||1)}}animateProperty(e,t,n,i,r,a=this.easeLinear,o=null){return{target:e,property:t,start:n,end:i,duration:r,easing:a,startTime:this.getElapsedTime(),callback:o,active:!0}}updateAnimations(e){const t=this.getElapsedTime();e.forEach((n,i)=>{if(!n.active)return;const r=t-n.startTime,a=Math.min(r/n.duration,1),o=n.start+(n.end-n.start)*n.easing(a);n.target[n.property]=o,a>=1&&(n.active=!1,n.callback&&n.callback())})}static easeLinear(e){return e}static easeInQuad(e){return e*e}static easeOutQuad(e){return e*(2-e)}static easeInOutQuad(e){return e<.5?2*e*e:-1+(4-2*e)*e}static easeInCubic(e){return e*e*e}static easeOutCubic(e){return--e*e*e+1}static easeInSine(e){return 1-Math.cos(e*Math.PI/2)}static easeOutSine(e){return Math.sin(e*Math.PI/2)}}class V_ extends od{constructor(e,t={}){super(e,t),this.mesh=null,this.seeds=null,this.particleTexture=null,this.worldSpeed=t.worldSpeed||0,this.lateralShift=t.lateralShift||0}init(){super.init();const e=1800,t=new _t,n=new Float32Array(e*3),i=new Float32Array(e*3);this.seeds=new Float32Array(e);for(let o=0;o<e;o++)n[o*3]=(Math.random()-.5)*500,n[o*3+1]=(Math.random()-.5)*300,n[o*3+2]=Math.random()*-1e3,this.seeds[o]=Math.random()*100,i[o*3]=1,i[o*3+1]=1,i[o*3+2]=1;t.setAttribute("position",new Tt(n,3)),t.setAttribute("color",new Tt(i,3));const r=new ea({size:4.5,vertexColors:!0,transparent:!0,blending:ln,depthWrite:!1,opacity:1,sizeAttenuation:!0});new Js().load("assets/images/particle.png",o=>{r.map=o,r.needsUpdate=!0}),this.mesh=new vl(t,r),this.scene.add(this.mesh)}onUpdate(e,t){if(!this.mesh||!this.seeds)return;const n=this.mesh.geometry.attributes.color.array,i=this.mesh.geometry.attributes.position.array;for(let r=0;r<this.seeds.length;r++){const o=.5+(Math.sin(e*12+this.seeds[r])*.5+.5)*.5;n[r*3]=o*.6,n[r*3+1]=o*.9,n[r*3+2]=o,i[r*3+2]+=this.worldSpeed*.4*t,i[r*3]+=this.lateralShift*.4,i[r*3+2]>80&&(i[r*3+2]=-900,i[r*3]=(Math.random()-.5)*500,i[r*3+1]=(Math.random()-.5)*300)}this.mesh.geometry.attributes.color.needsUpdate=!0,this.mesh.geometry.attributes.position.needsUpdate=!0}setParameters(e,t){this.worldSpeed=e,this.lateralShift=t}clear(){this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry&&this.mesh.geometry.dispose(),this.mesh.material&&this.mesh.material.dispose(),this.mesh=null),super.clear()}}class W_ extends od{constructor(e,t={}){super(e,t),this.mesh=null}init(){super.init(),new Js().load("sflev.png",t=>{const n=t.image?t.image.width/t.image.height:2,i=120,r=i*n,a=new Ie({map:t,transparent:!0,opacity:0,depthWrite:!1,blending:ln});this.mesh=new K(new Ni(r,i),a),this.mesh.position.set(0,60,-350),this.scene.add(this.mesh)})}onUpdate(e){if(!this.mesh)return;this.mesh.position.y=60+Math.sin(e*.3)*15,this.mesh.material.opacity=.5+Math.sin(e*1.5)*.3;const t=1+Math.sin(e*.5)*.05;this.mesh.scale.set(t,t,t)}clear(){this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry&&this.mesh.geometry.dispose(),this.mesh.material&&this.mesh.material.dispose(),this.mesh=null),super.clear()}}class X_{constructor(e){this.scene=e,this.moveSpeed=80,this.chunks=[],this.chunkSize=200,this.renderDistance=4,this.curve=0,this.time=0,this.levelId=1,this.environmentObjects=[],this.animatedBgObjects=[],this.lights=[],this.warpFactor=0,this.warpLines=[],this.stardust=new V_(this.scene),this.landingHUD=new W_(this.scene),this.loadLevel(1)}createWarpLines(){this.warpLines.forEach(i=>this.scene.remove(i)),this.warpLines=[];const e=100,t=new Xt(.1,.1,1,4);t.rotateX(Math.PI/2);const n=new Ie({color:457209,transparent:!0,opacity:.3,blending:ln});for(let i=0;i<e;i++){const r=new K(t,n);r.position.set((Math.random()-.5)*200,(Math.random()-.5)*200,Math.random()*-1e3),this.scene.add(r),this.warpLines.push(r)}}loadLevel(e){this.levelId=e,this.clear(),this.setupAtmosphere(e),this.setupLighting(),this.setupEnvironment(),this.initTerrain(),this.createWarpLines(),this.stardust.init(),this.levelId===1&&this.landingHUD.init()}setupAtmosphere(e){const t=new Js;let n="bgm";const i=["assets/images/gallery/1.jpg","assets/images/backgrounds/2.webp","assets/images/gallery/3.jpg","assets/images/backgrounds/4.avif","assets/images/gallery/5.jpg","assets/images/backgrounds/panoramic-view-of-the-milky-way-from-earth-at-nightgraphy-photo.webp","assets/images/gallery/7.jpg","assets/images/screenshots/8.png"],r=()=>{if(!i.length)return null;const o=Math.floor(Math.random()*i.length);return i[o]};e===1?n="starpulse":e===2||e===4||e===6||e===92||e>=14?n="warp_theme":n="bgm";const a=e===1?"assets/images/gallery/1.jpg":r();a&&t.load(a,o=>{o.mapping=Dr,this.scene.background=o,this.scene.environment=o,this.scene.backgroundIntensity=.6,this.scene.environmentIntensity=.8}),$o(n)}clear(){this.chunks.forEach(e=>this.scene.remove(e)),this.chunks=[],this.environmentObjects.forEach(e=>this.scene.remove(e)),this.environmentObjects=[],this.animatedBgObjects.forEach(e=>{e.mesh&&this.scene.remove(e.mesh)}),this.animatedBgObjects=[],this.lights.forEach(e=>this.scene.remove(e)),this.lights=[],this.stardust&&this.stardust.clear(),this.landingHUD&&this.landingHUD.clear()}async setupLighting(){const e=new Wo(4210943,.2);this.scene.add(e),this.lights.push(e);const{WORLD_CONFIGS:t}=await mn(async()=>{const{WORLD_CONFIGS:n}=await import("./world-configs-DTpBpZWp.js");return{WORLD_CONFIGS:n}},[],import.meta.url);if(t[this.levelId]&&t[this.levelId].setupLighting(this.scene,this.lights),this.levelId===4){const n=new xt(16711731,4);n.position.set(-150,80,-100),this.scene.add(n),this.lights.push(n);const i=new xt(11141205,2);i.position.set(100,-30,80),this.scene.add(i),this.lights.push(i);const r=new In(16711765,5,300);r.position.set(0,20,-200),this.scene.add(r),this.lights.push(r),this.scene.fog=new Yt(1705221,.007),this.scene.background=new me(1703936)}else if(this.levelId===5){const n=new xt(56831,5);n.position.set(-100,120,-80),this.scene.add(n),this.lights.push(n);const i=new xt(11206655,3);i.position.set(120,-40,100),this.scene.add(i),this.lights.push(i);const r=new In(16777215,6,350);r.position.set(0,30,-250),this.scene.add(r),this.lights.push(r),this.scene.fog=new Yt(662058,.005),this.scene.background=new me(660768)}else if(this.levelId===6){const n=new xt(6737151,4);n.position.set(-120,80,-150),this.scene.add(n),this.lights.push(n);const i=new xt(16711935,2.5);i.position.set(150,-30,50),this.scene.add(i),this.lights.push(i);const r=new In(16777215,10,400);r.position.set(0,40,-260),this.scene.add(r),this.lights.push(r),this.scene.fog=new Yt(329750,.006),this.scene.background=new me(329746)}else if(this.levelId===7){const n=new xt(16724838,3.5);n.position.set(-80,100,-220),this.scene.add(n),this.lights.push(n);const i=new xt(5570815,2.5);i.position.set(200,50,50),this.scene.add(i),this.lights.push(i);const r=new In(16711833,6,380);r.position.set(0,-10,-320),this.scene.add(r),this.lights.push(r),this.scene.fog=new Yt(327688,.0065),this.scene.background=new me(131080)}else if(this.levelId===8){const n=new xt(16768392,4.5);n.position.set(0,140,-260),this.scene.add(n),this.lights.push(n);const i=new xt(16733440,2.5);i.position.set(-180,40,-80),this.scene.add(i),this.lights.push(i);const r=new In(16755251,8,420);r.position.set(0,0,-320),this.scene.add(r),this.lights.push(r),this.scene.fog=new Yt(1180672,.006),this.scene.background=new me(1705728)}else if(this.levelId===9){const n=new xt(65535,3.5);n.position.set(-120,90,-140),this.scene.add(n),this.lights.push(n);const i=new xt(16711935,3);i.position.set(130,-50,60),this.scene.add(i),this.lights.push(i);const r=new Qh(16777215,6,300,Math.PI/3,.4,1);r.position.set(0,180,-120),r.target.position.set(0,0,-200),this.scene.add(r),this.scene.add(r.target),this.lights.push(r),this.scene.fog=new Yt(132106,.0045),this.scene.background=new me(329228)}else if(this.levelId===10){const n=new xt(16724736,5);n.position.set(-160,120,-220),this.scene.add(n),this.lights.push(n);const i=new xt(16777164,2.5);i.position.set(160,-20,-60),this.scene.add(i),this.lights.push(i);const r=new In(16777215,10,500);r.position.set(0,20,-350),this.scene.add(r),this.lights.push(r),this.scene.fog=new Yt(1376768,.0075),this.scene.background=new me(2032384)}else if(this.levelId===11){const n=new xt(65280,3);n.position.set(100,100,100),this.scene.add(n),this.lights.push(n);const i=new In(65280,2,300);i.position.set(0,0,-200),this.scene.add(i),this.lights.push(i),this.scene.fog=new Yt(4352,.008),this.scene.background=new me(1280)}else if(this.levelId===12){const n=new xt(16755200,5);n.position.set(0,50,-100),this.scene.add(n),this.lights.push(n),this.scene.fog=new Yt(3346688,.006),this.scene.background=new me(2230784)}else if(this.levelId===13){const n=new xt(11193599,2);n.position.set(-100,50,50),this.scene.add(n),this.lights.push(n),this.scene.fog=new Yt(1118485,.007),this.scene.background=new me(723726)}else if(this.levelId===14){const n=new xt(16766720,4);n.position.set(0,100,100),this.scene.add(n),this.lights.push(n);const i=new Wo(4469504,.5);this.scene.add(i),this.lights.push(i),this.scene.fog=new Yt(3351040,.005),this.scene.background=new me(2232576)}else if(this.levelId===15){const n=new xt(65450,3);n.position.set(100,50,-50),this.scene.add(n),this.lights.push(n);const i=new In(65280,2,300);i.position.set(0,0,-200),this.scene.add(i),this.lights.push(i),this.scene.fog=new Yt(4357,.006),this.scene.background=new me(2565)}else if(this.levelId===16){const n=new xt(11197951,4);n.position.set(0,200,0),this.scene.add(n),this.lights.push(n);const i=new In(16777215,5,500);i.position.set(0,0,-400),this.scene.add(i),this.lights.push(i),this.scene.fog=new Yt(1296,.004),this.scene.background=new me(517)}else if(this.levelId>=90){mn(async()=>{const{WORLD_CONFIGS:n}=await import("./world-configs-DTpBpZWp.js");return{WORLD_CONFIGS:n}},[],import.meta.url).then(({WORLD_CONFIGS:n})=>{n[90]&&n[90].setupLighting(this.scene,this.lights)});return}}async setupEnvironment(){const{WORLD_CONFIGS:e}=await mn(async()=>{const{WORLD_CONFIGS:o}=await import("./world-configs-DTpBpZWp.js");return{WORLD_CONFIGS:o}},[],import.meta.url),t=this.levelId>=90?90:this.levelId;e[t]&&e[t].setupEnvironment(this.scene,this.environmentObjects,this.animatedBgObjects);const n=new _t,i=2e3,r=new Float32Array(i*3);for(let o=0;o<i*3;o++)r[o]=(Math.random()-.5)*1e3;n.setAttribute("position",new Tt(r,3));const a=new ea({size:1.2,color:8965375,transparent:!0,opacity:.4});if(this.starMesh=new vl(n,a),this.scene.add(this.starMesh),this.environmentObjects.push(this.starMesh),this.levelId===2){const o=new un(300,32,32),l=new Pe({color:14531481,roughness:.8}),c=new K(o,l);c.position.set(-300,100,-600),this.scene.add(c),this.environmentObjects.push(c);const h=new Bs(350,500,64),d=new Ie({color:13413e3,side:Zt,transparent:!0,opacity:.4}),u=new K(h,d);u.rotation.x=Math.PI/2.2,u.position.copy(c.position),this.scene.add(u),this.environmentObjects.push(u)}else if(this.levelId===3){const o=new un(80,64,64),l=new Ie({color:0}),c=new K(o,l);c.position.set(0,0,-500),this.scene.add(c),this.environmentObjects.push(c);const h=new Bs(90,200,64),d=new Ie({color:16711731,side:Zt,transparent:!0,opacity:.5,blending:ln}),u=new K(h,d);u.rotation.x=Math.PI/1.6,u.position.copy(c.position),this.scene.add(u),this.environmentObjects.push(u)}else if(this.levelId===4)for(let o=0;o<25;o++){const l=Vt(8,25),c=new Ys(l,0),h=new Pe({color:6689041,emissive:3342336,emissiveIntensity:.3,roughness:.9,flatShading:!0}),d=new K(c,h);d.position.set((Math.random()-.5)*400,(Math.random()-.5)*150,(Math.random()-.5)*800-200),d.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===5)for(let o=0;o<30;o++){const l=Vt(20,60),c=new Wt(l*.3,l,6),h=new Pe({color:8965375,emissive:35071,emissiveIntensity:.5,roughness:.1,metalness:.9,transparent:!0,opacity:.85,flatShading:!0}),d=new K(c,h);d.position.set((Math.random()-.5)*500,Vt(-10,40),(Math.random()-.5)*900-200),d.rotation.set((Math.random()-.5)*Math.PI*.3,Math.random()*Math.PI*2,(Math.random()-.5)*Math.PI*.3),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===6)for(let o=0;o<18;o++){const l=Vt(20,50),c=new un(l,24,24),h=new Pe({color:4504575,emissive:1149183,emissiveIntensity:.7,roughness:.6,transparent:!0,opacity:.5}),d=new K(c,h);d.position.set((Math.random()-.5)*500,Vt(-30,80),(Math.random()-.5)*900-250),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===7)for(let o=0;o<28;o++){const l=Vt(10,35),c=new ta(l,1),h=new Pe({color:3342353,emissive:11141188,emissiveIntensity:.5,roughness:.9,flatShading:!0}),d=new K(c,h);d.position.set((Math.random()-.5)*450,(Math.random()-.5)*140,(Math.random()-.5)*900-250),d.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===8){const o=new un(90,48,48),l=new Ie({color:0}),c=new K(o,l);c.position.set(0,0,-600),this.scene.add(c),this.environmentObjects.push(c);const h=new Bs(110,220,96),d=new Ie({color:16746564,side:Zt,transparent:!0,opacity:.7,blending:ln}),u=new K(h,d);u.rotation.x=Math.PI/1.8,u.position.copy(c.position),this.scene.add(u),this.environmentObjects.push(u)}else if(this.levelId===9)for(let o=0;o<16;o++){const l=Vt(25,55),c=new Ut(4,l,4),h=new Pe({color:65535,emissive:65535,emissiveIntensity:1,roughness:.1,metalness:.9,transparent:!0,opacity:.9}),d=new K(c,h);d.position.set((Math.random()-.5)*280,Vt(-5,45),(Math.random()-.5)*500-250),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===10)for(let o=0;o<35;o++){const l=Vt(6,22),c=new Ys(l,0),h=new Pe({color:5579281,emissive:16729088,emissiveIntensity:.6,roughness:.8,flatShading:!0}),d=new K(c,h);d.position.set((Math.random()-.5)*520,(Math.random()-.5)*160,(Math.random()-.5)*900-260),d.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===11)for(let o=0;o<40;o++){const l=Vt(2,8),c=new Ut(l,l,l),h=new Ie({color:65280,wireframe:!0,transparent:!0,opacity:.4}),d=new K(c,h);d.position.set((Math.random()-.5)*400,Vt(-20,60),(Math.random()-.5)*800-200),this.scene.add(d),this.environmentObjects.push(d)}else if(this.levelId===12){const o=new un(400,32,32),l=new Ie({color:16729088}),c=new K(o,l);c.position.set(0,-300,-800),this.scene.add(c),this.environmentObjects.push(c);for(let h=0;h<30;h++){const d=new Ks(Vt(5,15)),u=new Ie({color:16776960}),f=new K(d,u);f.position.set((Math.random()-.5)*500,Vt(0,100),(Math.random()-.5)*600-200),this.scene.add(f),this.environmentObjects.push(f)}}else if(this.levelId===13)for(let o=0;o<20;o++){const l=Vt(2,5),c=Vt(20,80),h=new Ut(l,c,l),d=new Pe({color:5592422,roughness:.7,metalness:.8}),u=new K(h,d);u.position.set((Math.random()-.5)*300,Vt(-50,50),(Math.random()-.5)*600-200),u.rotation.set(Math.random(),Math.random(),Math.random()),this.scene.add(u),this.environmentObjects.push(u)}else if(this.levelId===14)for(let o=0;o<10;o++){const l=new Wt(30,40,4),c=new Pe({color:16766720,metalness:.8,roughness:.2,flatShading:!0}),h=new K(l,c);h.position.set((Math.random()-.5)*400,-30,(Math.random()-.5)*800-200),this.scene.add(h),this.environmentObjects.push(h)}else if(this.levelId===15)for(let o=0;o<20;o++){const l=new Ut(10,60,10),c=new Pe({color:43605,emissive:17442,roughness:.4}),h=new K(l,c);h.position.set((Math.random()-.5)*300,(Math.random()-.5)*100,(Math.random()-.5)*800-200),this.scene.add(h),this.environmentObjects.push(h)}else if(this.levelId===16)for(let o=0;o<8;o++){const l=new Ci(60,2,16,64),c=new Pe({color:13434879,emissive:35071,emissiveIntensity:.5}),h=new K(l,c);h.position.set(0,0,-200-o*200),this.scene.add(h),this.environmentObjects.push(h)}}initTerrain(){for(let e=-1;e<this.renderDistance;e++)this.createChunk(e*this.chunkSize)}createChunk(e){const t=new Jt,n=new Ni(this.chunkSize,this.chunkSize,64,64),i=n.attributes.position;for(let o=0;o<i.count;o++){const l=i.getX(o),c=Math.abs(l);let h=0;c>20&&(h=Math.random()*30*((c-20)/50),this.levelId===3&&(h*=1.5)),i.setZ(o,h)}n.computeVertexNormals();let r;this.levelId===1?r=new lt({color:2228275,emissive:11141290,emissiveIntensity:.3,wireframe:!0,roughness:.1,metalness:.9,clearcoat:1,reflectivity:1}):this.levelId===2?r=new Pe({color:4469538,emissive:4465152,emissiveIntensity:.1,wireframe:!0,roughness:.9}):this.levelId===3?r=new Pe({color:1114146,emissive:5570594,emissiveIntensity:.4,wireframe:!0,roughness:.5}):this.levelId===4?r=new Pe({color:2228241,emissive:6684706,emissiveIntensity:.6,wireframe:!0,roughness:.4}):this.levelId===5?r=new Pe({color:1127236,emissive:35071,emissiveIntensity:.7,wireframe:!0,roughness:.2,metalness:.5}):this.levelId===6?r=new Pe({color:6178,emissive:1153535,emissiveIntensity:.6,wireframe:!0,roughness:.3,metalness:.4}):this.levelId===7?r=new Pe({color:1441803,emissive:11141188,emissiveIntensity:.7,wireframe:!0,roughness:.4}):this.levelId===8?r=new Pe({color:2232326,emissive:16737792,emissiveIntensity:.6,wireframe:!0,roughness:.5}):this.levelId===9?r=new Pe({color:133140,emissive:65535,emissiveIntensity:.8,wireframe:!0,roughness:.25,metalness:.6}):this.levelId===10?r=new Pe({color:2293763,emissive:16720384,emissiveIntensity:.8,wireframe:!0,roughness:.35,metalness:.4}):this.levelId===11?r=new Ie({color:13056,wireframe:!0}):this.levelId===12?r=new Pe({color:4460800,emissive:16724736,emissiveIntensity:.4,wireframe:!0}):this.levelId===13?r=new Pe({color:2236962,roughness:.6,metalness:.7,wireframe:!0}):this.levelId===14?r=new Pe({color:4469504,emissive:16766720,emissiveIntensity:.4,wireframe:!0}):this.levelId===15?r=new Pe({color:8721,emissive:65348,emissiveIntensity:.5,wireframe:!0}):this.levelId===16?r=new Pe({color:4386,emissive:65535,emissiveIntensity:.6,wireframe:!0,transparent:!0,opacity:.5}):this.levelId>=90&&(r=new Ie({color:this.levelId===92?16711680:65280,wireframe:!0,transparent:!0,opacity:.3}));const a=new K(n,r);a.rotation.x=-Math.PI/2,a.position.set(0,0,0),t.add(a),this.levelId,t.position.z=-e-this.chunkSize/2,t.position.y=-10,this.scene.add(t),this.chunks.push(t)}update(e,t){this.time+=e,this.warpLines.forEach(a=>{const o=this.moveSpeed*(1+this.warpFactor*15);a.position.z+=o*e,a.scale.z=1+this.warpFactor*30,a.material.opacity=this.warpFactor>0?this.warpFactor*.5:0,a.position.z>50&&(a.position.z=-800,a.position.x=(Math.random()-.5)*200,a.position.y=(Math.random()-.5)*200)});let n=0;t>3e3?n=Math.sin(this.time*.5)*.8+Math.sin(this.time*.2)*.4:t>2500&&(n=Math.sin(this.time*1)*.2),this.curve+=(n-this.curve)*e*2,this.starMesh.rotation.z+=e*.05+this.curve*e*.1;const i=this.moveSpeed*e,r=this.curve*30*e;for(let a=this.chunks.length-1;a>=0;a--){const o=this.chunks[a];if(o.position.z+=i,o.position.x-=r,o.rotation.z=this.curve*.1,o.position.z>this.chunkSize){let l=1/0;this.chunks.forEach(c=>l=Math.min(l,c.position.z)),o.position.z=l-this.chunkSize}}return this.stardust&&this.stardust.update(e,this.time,this.moveSpeed,r),this.levelId===1&&this.landingHUD&&this.landingHUD.update(this.time),this.animatedBgObjects.forEach(a=>{a.update&&a.update(this.time)}),this.curve}}function nh(s,e){if(e===iu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ko||e===Uh){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ko)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function q_(s){const e=new Map,t=new Map,n=s.clone();return ld(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ld(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)ld(s.children[n],e.children[n],t)}class cd extends ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Z_(t)}),this.register(function(t){return new J_(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new ly(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new K_(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new Q_(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new j_(t)}),this.register(function(t){return new ih(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ih(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new hy(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ks.extractUrlBase(e);a=ks.resolveURL(c,this.path)}else a=ks.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Zh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===hd){try{a[je.KHR_BINARY_GLTF]=new dy(e)}catch(d){i&&i(d);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new wy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:a[d]=new Y_;break;case je.KHR_DRACO_MESH_COMPRESSION:a[d]=new uy(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[d]=new fy;break;case je.KHR_MESH_QUANTIZATION:a[d]=new py;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function $_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function St(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class j_{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Qt);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xt(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new In(h),c.distance=d;break;case"spot":c=new Qh(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Y_{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return Ie}extendParams(e,t,n){const i=[];e.color=new me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(i)}}class K_{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Z_{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(i)}}class J_{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Q_{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class ey{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class ty{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class ny{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}}class iy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}}class sy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(i)}}class ry{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class ay{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?lt:null}extendMaterialParams(e,t){const n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class oy{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class ly{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class cy{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class ih{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class hy{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==dn.TRIANGLES&&c.mode!==dn.TRIANGLE_STRIP&&c.mode!==dn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const m of d){const _=new We,g=new I,p=new ei,v=new I(1,1,1),S=new nf(m.geometry,m.material,u);for(let M=0;M<u;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,_.compose(g,p,v));for(const M in l)if(M==="_COLOR_0"){const A=l[M];S.instanceColor=new Go(A.array,A.itemSize,A.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,l[M]);gt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const hd="glTF",Ps=12,sh={JSON:1313821514,BIN:5130562};class dy{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ps),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ps,r=new DataView(e,Ps);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===sh.JSON){const c=new Uint8Array(e,Ps+a,o);this.content=n.decode(c)}else if(l===sh.BIN){const c=Ps+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class uy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const d=jo[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=jo[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],f=ns[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}d(f)},o,c,Qt,u)})})}}class fy{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class py{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class dd extends ms{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,m=e*c,_=m-c,g=-2*f+3*u,p=f-u,v=1-g,S=p-u+d;for(let M=0;M!==o;M++){const A=a[_+M+o],E=a[_+M+l]*h,R=a[m+M+o],x=a[m+M]*h;r[M]=v*A+S*E+g*R+p*x}return r}}const my=new ei;class gy extends dd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return my.fromArray(r).normalize().toArray(r),r}}const dn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rh={9728:At,9729:Ct,9984:Ch,9985:Nr,9986:Ns,9987:Yn},ah={33071:Dn,33648:Vr,10497:rs},Xa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_y={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},qa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),s.DefaultMaterial}function Si(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function vy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function My(s){let e;const t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$a(t.attributes):e=s.indices+":"+$a(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+$a(s.targets[n]);return e}function $a(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Yo(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Sy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const by=new We;class wy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Js(this.options.manager):this.textureLoader=new Lf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Si(r,o,i),Pn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(ks.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Xa[i.type],o=ns[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Tt(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Xa[i.type],c=ns[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==d){const p=Math.floor(u/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=t.cache.get(v);S||(_=new c(o,p*f,i.count*f/h),S=new Yu(_,f/h),t.cache.add(v,S)),g=new ml(S,l,u%f/h,m)}else o===null?_=new c(i.count*l):_=new c(o,u,i.count*l),g=new Tt(_,l,m);if(i.sparse!==void 0){const p=Xa.SCALAR,v=ns[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,A=new v(a[1],S,i.sparse.count*p),E=new c(a[2],M,i.sparse.count*l);o!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,x=A.length;R<x;R++){const w=A[R];if(g.setX(w,E[R*l]),l>=2&&g.setY(w,E[R*l+1]),l>=3&&g.setZ(w,E[R*l+2]),l>=4&&g.setW(w,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return h.magFilter=rh[u.magFilter]||Ct,h.minFilter=rh[u.minFilter]||Yn,h.wrapS=ah[u.wrapS]||rs,h.wrapT=ah[u.wrapT]||rs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==At&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(_){const g=new Ft(_);g.needsUpdate=!0,u(g)}),t.load(ks.resolveURL(d,r.path),m,void 0,f)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Pn(d,a),d.userData.mimeType=a.mimeType||Sy(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ea,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Xh,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Pe}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){const d=i[je.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new me(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Qt),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,kt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);const h=r.alphaMode||qa.OPAQUE;if(h===qa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===qa.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ie&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Ie&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ie){const d=r.emissiveFactor;o.emissive=new me().setRGB(d[0],d[1],d[2],Qt)}return r.emissiveTexture!==void 0&&a!==Ie&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){const d=new a(o);return r.name&&(d.name=r.name),Pn(d,r),t.associations.set(d,{materials:e}),r.extensions&&Si(i,d,r),d})}createUniqueName(e){const t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return oh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=My(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=oh(new _t,c,t),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?yy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,m=h.length;f<m;f++){const _=h[f],g=a[f];let p;const v=c[f];if(g.mode===dn.TRIANGLES||g.mode===dn.TRIANGLE_STRIP||g.mode===dn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Qu(_,v):new K(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===dn.TRIANGLE_STRIP?p.geometry=nh(p.geometry,Uh):g.mode===dn.TRIANGLE_FAN&&(p.geometry=nh(p.geometry,ko));else if(g.mode===dn.LINES)p=new of(_,v);else if(g.mode===dn.LINE_STRIP)p=new xl(_,v);else if(g.mode===dn.LINE_LOOP)p=new lf(_,v);else if(g.mode===dn.POINTS)p=new vl(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&vy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Pn(p,r),g.extensions&&Si(i,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Si(i,d[0],r),d[0];const u=new Jt;r.extensions&&Si(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Ho.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Qs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const d=a[c];if(d){o.push(d);const u=new We;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _l(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],m=d[2],_=d[3],g=d[4],p=[];for(let S=0,M=u.length;S<M;S++){const A=u[S],E=f[S],R=m[S],x=_[S],w=g[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const F=n._createAnimationTracks(A,E,R,x,w);if(F)for(let C=0;C<F.length;C++)p.push(F[C])}const v=new Sf(r,void 0,p);return Pn(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,by)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){const f=h.userData.pivot,m=d[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Wh:c.length>1?h=new Jt:c.length===1?h=c[0]:h=new gt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Pn(h,r),r.extensions&&Si(n,h,r),r.matrix!==void 0){const d=new We;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Jt;n.name&&(r.name=i.createUniqueName(n.name)),Pn(r,n),n.extensions&&Si(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){const u=l[h];u.parent!==null?r.add(q_(u)):r.add(u)}const c=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof On||u instanceof Ft)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];hi[r.path]===hi.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(hi[r.path]){case hi.weights:c=cs;break;case hi.rotation:c=hs;break;case hi.translation:case hi.scale:c=ds;break;default:n.itemSize===1?c=cs:c=ds;break}const h=i.interpolation!==void 0?_y[i.interpolation]:Xs,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const m=new c(l[u]+"."+hi[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Yo(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof hs?gy:dd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ey(s,e,t){const n=e.attributes,i=new kn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=Yo(ns[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const _=Yo(ns[u.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new zn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function oh(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=jo[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ke.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Pn(s,e),Ey(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?xy(s,e.targets,t):s})}const lh=new cd;async function Ko(s,{tint:e=65535,scaleTarget:t=4,flipY:n=!0}={}){if(!s)throw new Error("No model url provided to loadAndPrepare");let i;try{i=await lh.loadAsync(s)}catch(d){const u=[];s.startsWith("/")||u.push(`/${s}`);const f=s.replace(/\.(gltf|glb)$/i,"");u.push(`${f}.glb`,`${f}.gltf`);for(const m of u)try{i=await lh.loadAsync(m);break}catch{}if(!i)throw d}const r=i.scene||i.scenes?.[0];if(!r)throw new Error("No scene found in GLTF");const a=r.clone(!0),l=new kn().setFromObject(a).getSize(new I),c=Math.max(l.x||1,l.y||1,l.z||1),h=t&&c>0?t/c:1;return a.scale.setScalar(h),n&&(a.rotation.y=Math.PI),a.traverse(d=>{if(d.isMesh)try{if(d.material&&(d.material=d.material.clone()),d.material instanceof Pe||d.material instanceof lt)d.material.emissive=new me(e),d.material.emissiveIntensity=d.material.emissiveIntensity||.2;else{const u=d.material&&d.material.color?d.material.color.getHex():4369;d.material=new lt({color:u,emissive:new me(e),emissiveIntensity:.2,roughness:.1,metalness:1,transparent:d.material&&d.material.transparent?d.material.transparent:!0,opacity:d.material&&d.material.opacity?d.material.opacity:.9})}try{const u=new K(d.geometry.clone(),zs(e,{opacity:.8,blending:ln}));u.renderOrder=(d.renderOrder||0)+1,d.add(u)}catch{}d.castShadow=!0,d.receiveShadow=!0}catch(u){console.warn("ship-model-loader child prepare issue",u)}}),a}function ud(s="",e="",t=20){if(!s||!e||!s.includes(e))return 0;const n=s.match(/([+-]?\d+)%/);return n?parseInt(n[1],10):t}class Ty{constructor(e){this.scene=e,this.mesh=new Jt,this._scratchEuler=new gn,this.scene.add(this.mesh),this.setShipModel({type:"interceptor"}),this.baseSpeed=40,this.baseShootCooldown=.15,this.speed=this.baseSpeed,this.bounds={x:45,y:20},this.targetRotation=new gn(0,0,0),this.shootTimer=0,this.shootCooldown=this.baseShootCooldown,this.secondaryTimer=0,this.secondaryCooldown=1.5,this.weaponLevel=0,this.loadoutBonuses={speedMultiplier:1,fireRateMultiplier:1,damageMultiplier:1,shieldBonus:0,creditsMultiplier:1,scoreMultiplier:1,hasAutoEvade:!1,evadeChance:0,shieldRechargeRate:1}}applyLoadout(e,t=null){this.loadoutBonuses={speedMultiplier:1,fireRateMultiplier:1,damageMultiplier:1,shieldBonus:0,creditsMultiplier:1,scoreMultiplier:1,hasAutoEvade:!1,evadeChance:0,shieldRechargeRate:1,ammoType:"default",secondaryDamageMultiplier:1};const n=e.find(r=>r.item_data?.category==="Ship Hull");if(n&&n.item_data?.shipConfig){this.setShipModel(n.item_data.shipConfig);const r=n.item_data.shipConfig.type;r==="bomber"?(this.loadoutBonuses.shieldBonus+=50,this.loadoutBonuses.speedMultiplier*=.8,this.loadoutBonuses.damageMultiplier+=.2):r==="scout"&&(this.loadoutBonuses.speedMultiplier*=1.3,this.loadoutBonuses.shieldBonus-=20)}else this.setShipModel({type:"interceptor"});const i=(r,a)=>ud(r||"",a,20)/100;if(e.forEach(r=>{if(r.item_data?.slot==="Hull")return;const a=r.item_data?.effect||"";(r.item_data?.category||"")==="Ammunition"&&(a.includes("Plasma")&&(this.loadoutBonuses.ammoType="plasma"),a.includes("Ion")&&(this.loadoutBonuses.ammoType="ion"),a.includes("Vortex")&&(this.loadoutBonuses.ammoType="vortex")),this.loadoutBonuses.speedMultiplier+=i(a,"Speed")+i(a,"Maneuverability"),this.loadoutBonuses.shieldBonus+=i(a,"Shield")*100+i(a,"Armor Integrity")*100,this.loadoutBonuses.damageMultiplier+=i(a,"Damage"),this.loadoutBonuses.fireRateMultiplier+=i(a,"Fire Rate"),this.loadoutBonuses.creditsMultiplier+=i(a,"UNI")+i(a,"Credit"),this.loadoutBonuses.scoreMultiplier+=i(a,"Score"),a.includes("Auto-Evasion")&&(this.loadoutBonuses.hasAutoEvade=!0,this.loadoutBonuses.evadeChance+=.15)}),t&&t.perk){const r=t.perk;r.includes("Shield Recharge")&&(this.loadoutBonuses.shieldRechargeRate+=.2),r.includes("Speed Boost")&&(this.loadoutBonuses.speedMultiplier+=.15),r.includes("Secondary Damage")&&(this.loadoutBonuses.secondaryDamageMultiplier+=.25),r.includes("Armor Integrity")&&(this.loadoutBonuses.shieldBonus+=40),r.includes("Fire Rate")&&(this.loadoutBonuses.fireRateMultiplier+=.15),r.includes("Auto-Evasion")&&(this.loadoutBonuses.evadeChance+=.15),r.includes("Loot Bonus")&&(this.loadoutBonuses.creditsMultiplier+=.5),r.includes("Primary Damage")&&(this.loadoutBonuses.damageMultiplier+=.2)}this.speed=this.baseSpeed*this.loadoutBonuses.speedMultiplier,this.shootCooldown=this.baseShootCooldown/this.loadoutBonuses.fireRateMultiplier}getMaxHealth(){return 100+this.loadoutBonuses.shieldBonus}getDamageMultiplier(){return this.loadoutBonuses.damageMultiplier}upgradeWeapon(){this.weaponLevel<2&&this.weaponLevel++}enableRapidFire(){this.shootCooldown=.08/this.loadoutBonuses.fireRateMultiplier}update(e,t){const n=performance.now()*.001,i=typeof store<"u"?store.getState().status:"playing";if(i==="menu"||i==="playing"){const c=Math.sin(n*2)*.15;this.mesh.position.y+=c*e,this.mesh.traverse(h=>{(h.name==="engine_glow"||h.material&&h.material.color&&h.material.color.r>.8&&h.material.color.g>.4)&&h.scale.setScalar(1+Math.sin(n*20)*.1)})}this.mesh.position.x+=t.move.x*this.speed*e,this.mesh.position.y+=t.move.y*this.speed*e,this.mesh.position.x=Math.max(-this.bounds.x,Math.min(this.bounds.x,this.mesh.position.x)),this.mesh.position.y=Math.max(-this.bounds.y,Math.min(this.bounds.y,this.mesh.position.y));const r=Math.PI/4,a=-t.move.x*r,o=t.move.y*(Math.PI/8);this.mesh.rotation.z+=(a-this.mesh.rotation.z)*5*e,this.mesh.rotation.x+=(o-this.mesh.rotation.x)*5*e;const l={primary:!1,secondary:!1};return this.shootTimer-=e,(t.shoot||t.autoShoot)&&this.shootTimer<=0&&(this.shootTimer=this.shootCooldown,l.primary=!0),this.secondaryTimer-=e,t.shootSecondary&&this.secondaryTimer<=0&&(this.secondaryTimer=this.secondaryCooldown,l.secondary=!0),l}reset(){this.mesh.position.set(0,0,0),this.mesh.rotation.set(0,0,0),this.weaponLevel=0,this.shootCooldown=this.baseShootCooldown,this.loadoutBonuses={speedMultiplier:1,fireRateMultiplier:1,damageMultiplier:1,shieldBonus:0,creditsMultiplier:1,scoreMultiplier:1,hasAutoEvade:!1},this.speed=this.baseSpeed}clearMesh(){for(;this.mesh.children.length>0;){const e=this.mesh.children[0];e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),this.mesh.remove(e)}}async setShipModel(e){const t=e.type||"interceptor";if(this.currentShipType===t&&this.mesh.children.length>0)return;this.currentShipType=t,this.clearMesh();const n={bomber:16733491,scout:3399167,interceptor:65535},i=n[t]||n.interceptor;try{const r=await Ko("/s.gltf",{tint:i,scaleTarget:4,flipY:!0});this.mesh.add(r);return}catch(r){console.warn("ship-model-loader failed to load /s.gltf, falling back to procedural:",r)}t==="bomber"?this.createBomberShip():t==="scout"?this.createScoutShip():this.createDefaultShip()}createDefaultShip(){const e=new Wt(1,4,8),t=new lt({color:4369,roughness:.15,metalness:1,emissive:17578,emissiveIntensity:.4,clearcoat:1}),n=new K(e,t);n.castShadow=!0,n.rotation.x=-Math.PI/2;const i=new K(e.clone(),zs(65535,{opacity:.9,blending:ln}));n.add(i),this.mesh.add(n);const r=new Xt(.3,.1,1,6),a=new Ie({color:16755200}),o=new K(r,a);o.rotation.x=-Math.PI/2,o.position.set(-1,0,1.5),o.add(new K(r.clone(),new Ie({color:16755200,wireframe:!0,transparent:!0,opacity:.5}))),this.mesh.add(o);const l=new K(r,a);l.rotation.x=-Math.PI/2,l.position.set(1,0,1.5),this.mesh.add(l);const c=new _t,h=new Float32Array([0,0,1,3,0,2,0,0,-1]);c.setAttribute("position",new Tt(h,3)),c.computeVertexNormals();const d=new Pe({color:35071,side:Zt}),u=new K(c,d);u.position.set(.5,0,0),this.mesh.add(u);const f=new K(c,d);f.position.set(-.5,0,0),f.scale.x=-1,this.mesh.add(f)}createBomberShip(){const e=new Ut(1.5,1.2,5),t=new lt({color:659466,roughness:.4,metalness:.8,emissive:2245666,emissiveIntensity:.2,clearcoat:.5,sheen:1,sheenRoughness:.5}),n=new K(e,t);n.castShadow=!0;const i=new K(e.clone(),new Ie({color:4521796,wireframe:!0,transparent:!0,opacity:.5}));n.add(i),this.mesh.add(n);const r=new K(new Ut(1.2,.5,2),new lt({color:16755200,metalness:1,roughness:.05,clearcoat:1,transmission:.2,thickness:1}));r.position.set(0,.6,-.5),this.mesh.add(r);const a=new Ut(4,.2,2.5),o=new Pe({color:4478276}),l=new K(a,o);l.position.set(0,-.2,1),this.mesh.add(l);const c=new Xt(.4,.3,1.5,8),h=new Ie({color:16729088});[-1.8,-.8,.8,1.8].forEach(d=>{const u=new K(c,h);u.rotation.x=-Math.PI/2,u.position.set(d,0,2.5),this.mesh.add(u)})}createScoutShip(){const e=new Wt(.6,6,4),t=new lt({color:328965,roughness:.1,metalness:1,emissive:65535,emissiveIntensity:.1,clearcoat:1,clearcoatRoughness:0}),n=new K(e,t);n.castShadow=!0,n.rotation.x=-Math.PI/2;const i=new K(e.clone(),new Ie({color:65535,wireframe:!0,transparent:!0,opacity:.6}));n.add(i),this.mesh.add(n);const r=new _t,a=new Float32Array([0,0,0,2,0,1,0,0,2]);r.setAttribute("position",new Tt(a,3)),r.computeVertexNormals();const o=new Pe({color:3355443,side:Zt});for(let c=0;c<4;c++){const h=new K(r,o);h.position.set(0,0,.5),h.rotation.z=Math.PI/4+c*Math.PI/2,h.scale.setScalar(.8),this.mesh.add(h)}const l=new K(new Xt(.4,.1,1,8),new Ie({color:65535}));l.rotation.x=-Math.PI/2,l.position.set(0,0,3),this.mesh.add(l)}}function Kr({src:s,alt:e="",width:t,height:n,sizes:i="100vw",lazy:r=!0,className:a=""}){const o=s.replace(/\.(png|jpg|jpeg)$/i,""),l=s.match(/\.(png|jpg|jpeg)$/i)?.[1]||"png",c=document.createElement("picture"),h=document.createElement("source");h.type="image/avif",h.srcset=`${o}.avif`,i&&(h.sizes=i),c.appendChild(h);const d=document.createElement("source");d.type="image/webp",d.srcset=`${o}.webp`,i&&(d.sizes=i),c.appendChild(d);const u=document.createElement("img");if(u.src=s,u.alt=e,t&&(u.width=t),n&&(u.height=n),r&&(u.loading="lazy"),a&&(u.className=a),t){const f=[`${s} 1x`,`${o}@2x.${l} 2x`,`${o}@3x.${l} 3x`].join(", ");u.srcset=f}return c.appendChild(u),c}async function Ay(s){const e=[{ext:"avif",type:"image/avif"},{ext:"webp",type:"image/webp"},{ext:"png",type:"image/png"}];for(const t of e){const n=`${s}.${t.ext}`;try{if((await fetch(n,{method:"HEAD"})).ok)return n}catch{continue}}return`${s}.png`}class Cy{constructor(e,t){this.scene=e,this.entities=t,this.geos={asteroidDefault:new ts(3,0),dogfighter:new Wt(1.2,4,4).rotateX(Math.PI/2),reptilian:new Xt(1.5,1.5,8,8).rotateX(Math.PI/2),nordic:new Ci(3,.8,8,16),tallWhite:new Ut(1,10,2),mantis:new Wt(1,5,8),anunnaki:new Wt(4,6,4).rotateX(Math.PI/2).rotateY(Math.PI/4),sirian:new ts(2.5,1),venusian:new Xt(3,3,.2,16).rotateX(Math.PI/2),ufoDisc:new Xt(3.5,3.5,.5,16),ufoDome:new un(1.5,8,8,0,Math.PI*2,0,Math.PI/2),ufoRing:new Ci(3.6,.15,6,16)},this.mats={asteroidDefault:new lt({color:16711765,emissive:5570594,roughness:.4,metalness:.7,flatShading:!0,clearcoat:.2}),dogfighter:new lt({color:16755200,emissive:16729088,emissiveIntensity:.8,roughness:.2,metalness:.9,clearcoat:1}),reptilian:new lt({color:2263074,roughness:.8,metalness:.2,sheen:1,sheenColor:4500036}),nordic:new lt({color:15658751,metalness:1,roughness:.05,clearcoat:1}),tallWhite:new lt({color:16777215,emissive:11184810,emissiveIntensity:.2,roughness:.1,metalness:.5}),mantis:new lt({color:6736964,roughness:.6,metalness:.4,clearcoat:.3}),anunnaki:new lt({color:16766720,metalness:1,roughness:.1,clearcoat:1,clearcoatRoughness:.1}),sirian:new lt({color:17663,emissive:8840,roughness:.3,metalness:.8,clearcoat:.5}),venusian:new lt({color:16777215,metalness:1,roughness:0,clearcoat:1,clearcoatRoughness:0}),ufoDisc:new lt({color:8952234,roughness:.2,metalness:1,emissive:2241348,emissiveIntensity:.2,clearcoat:1}),ufoDome:new lt({color:65280,emissive:65280,emissiveIntensity:.8,roughness:0,transparent:!0,opacity:.7,transmission:.5,thickness:2})}}spawnAsteroid(e){const t=e===2,n=t?new Ys(4,0):this.geos.asteroidDefault,i=t?new Pe({color:8943462}):this.mats.asteroidDefault,r=new K(n,i);return r.position.set((Math.random()-.5)*80,Math.random()*40-10,-200),this.scene.add(r),{type:"asteroid",mesh:r,rotSpeed:{x:Math.random(),y:Math.random()},active:!0,health:1,hitRadius:5}}spawnGrey(e){const t=new Jt,n=new Xt(3.5,3.5,.5,16),i=new Pe({color:2576,roughness:.3,metalness:.8,emissive:2241348,emissiveIntensity:.1}),r=new K(n,i),a=new K(n.clone(),zs(65280,{opacity:.6}));r.add(a);const o=new un(1.5,16,16,0,Math.PI*2,0,Math.PI/2),l=new Pe({color:65280,emissive:65280,emissiveIntensity:.8,roughness:.1,transparent:!0,opacity:.9}),c=new K(o,l);c.position.y=.25;const h=new Ci(3.6,.15,8,24),d=new Ie({color:65280}),u=new K(h,d);u.rotation.x=Math.PI/2,t.add(r),t.add(c),t.add(u);const f=(Math.random()-.5)*90,m=(Math.random()-.5)*40;return t.position.set(f,m,-250),t.rotation.x=Math.PI*.6,this.scene.add(t),{type:"grey",mesh:t,active:!0,health:12,shootTimer:.5,hoverPhase:Math.random()*100,target:e,hitRadius:4.5}}spawnDogfighter(e){const t=new K(this.geos.dogfighter,this.mats.dogfighter);return t.add(new K(this.geos.dogfighter.clone(),zs(16755200,{opacity:.7}))),t.position.set((Math.random()-.5)*60,(Math.random()-.5)*30,-80),t.rotation.y=Math.PI,this.scene.add(t),{type:"dogfighter",mesh:t,active:!0,health:5,scoreValue:300,shootTimer:1,target:e,phaseOffset:Math.random()*10}}spawnReptilian(){const e=new Jt,t=new Xt(1.5,1.5,8,8);t.rotateX(Math.PI/2);const n=new Pe({color:334341,roughness:.9,metalness:.3}),i=new K(t,n),r=new K(t.clone(),new Ie({color:2293538,wireframe:!0,transparent:!0,opacity:.5}));i.add(r),e.add(i);for(let c=0;c<6;c++){const h=new Wt(.5,2),d=new K(h,n);d.position.set(0,0,(c-2.5)*1.5),d.rotation.z=c%2===0?Math.PI/2:-Math.PI/2;const u=new K(h.clone(),new Ie({color:2293538,wireframe:!0,transparent:!0,opacity:.4}));d.add(u),e.add(d)}const a=(Math.random()-.5)*70,o=(Math.random()-.5)*30;return e.position.set(a,o,-220),this.scene.add(e),{type:"reptilian",mesh:e,active:!0,health:4,scoreValue:150,shootTimer:Math.random()*2,velocity:new I(0,0,0)}}spawnNordic(){const e=new Ci(3,.8,16,32),t=new Pe({color:657946,metalness:.9,roughness:.1}),n=new K(e,t),i=new K(e.clone(),new Ie({color:43775,wireframe:!0,transparent:!0,opacity:.7}));n.add(i);const r=new un(1.5),a=new K(r,new Ie({color:43775})),o=new K(r.clone(),new Ie({color:65535,wireframe:!0,transparent:!0,opacity:1}));a.add(o),n.add(a);const l=(Math.random()-.5)*60,c=(Math.random()-.5)*20;return n.position.set(l,c,-220),this.scene.add(n),{type:"nordic",mesh:n,active:!0,health:3,scoreValue:200,shootTimer:Math.random()*1.5,velocity:new I(0,0,0)}}spawnTallWhite(){const e=new Ut(1,10,2),t=new Pe({color:16777215,emissive:11184810,emissiveIntensity:.2}),n=new K(e,t),i=new K(e.clone(),new Ie({color:16777215,wireframe:!0,transparent:!0,opacity:.6}));n.add(i);const r=(Math.random()-.5)*80,a=(Math.random()-.5)*40;return n.position.set(r,a,-220),this.scene.add(n),{type:"tallwhite",mesh:n,active:!0,health:5,scoreValue:250,shootTimer:Math.random()*2.5,velocity:new I(0,0,0)}}spawnMantis(){const e=new Jt,t=new Wt(1,5),n=new K(t,new Pe({color:662021})),i=new K(t.clone(),new Ie({color:6750020,wireframe:!0,transparent:!0,opacity:.6}));n.add(i),n.rotation.x=Math.PI/2,e.add(n);const r=new Ut(.2,4,.2),a=new Pe({color:662021}),o=new Ie({color:6750020,wireframe:!0,transparent:!0,opacity:.5});for(let d=0;d<4;d++){const u=new K(r,a);u.rotation.z=Math.PI/4+d*Math.PI/2;const f=new K(r.clone(),o);u.add(f),e.add(u)}const l=(Math.random()-.5)*70,c=(Math.random()-.5)*30;return e.position.set(l,c,-220),this.scene.add(e),{type:"mantis",mesh:e,active:!0,health:2,scoreValue:120,shootTimer:Math.random(),velocity:new I(0,0,0)}}spawnAnunnaki(){const e=new Wt(4,6,4);e.rotateX(Math.PI/2),e.rotateY(Math.PI/4);const t=new Pe({color:16766720,metalness:1,roughness:.2}),n=new K(e,t),i=new K(e.clone(),new Ie({color:16766720,wireframe:!0,transparent:!0,opacity:.8}));n.add(i);const r=(Math.random()-.5)*60,a=(Math.random()-.5)*20;return n.position.set(r,a,-220),this.scene.add(n),{type:"anunnaki",mesh:n,active:!0,health:8,scoreValue:400,shootTimer:2,velocity:new I(0,0,0)}}spawnSirian(){const e=new ts(2.5,1),t=new Pe({color:17663,emissive:8840,roughness:.5}),n=new K(e,t),i=new K(e.clone(),new Ie({color:35071,wireframe:!0,transparent:!0,opacity:.7}));n.add(i);const r=(Math.random()-.5)*70,a=(Math.random()-.5)*30;return n.position.set(r,a,-220),this.scene.add(n),{type:"sirian",mesh:n,active:!0,health:3,scoreValue:180,shootTimer:1.2,velocity:new I(0,0,0)}}spawnVenusian(){const e=new Xt(3,3,.2,32);e.rotateX(Math.PI/2);const t=new Pe({color:16777215,metalness:1,roughness:0}),n=new K(e,t),i=new K(e.clone(),new Ie({color:65535,wireframe:!0,transparent:!0,opacity:.6}));n.add(i);const r=(Math.random()-.5)*80,a=(Math.random()-.5)*30;return n.position.set(r,a,-220),this.scene.add(n),{type:"venusian",mesh:n,active:!0,health:2,scoreValue:220,shootTimer:.8,velocity:new I(0,0,0)}}spawnFighterSquad(e){const t=(Math.random()-.5)*40,n=Math.random()*20+5,i=-250;[{x:0,y:0,z:0},{x:-12,y:3,z:15},{x:12,y:3,z:15}].forEach(a=>{const o=new Wt(1.5,6,4);o.rotateX(Math.PI/2);const l=new Pe({color:16720384,emissive:11141120,emissiveIntensity:.5,roughness:.2,metalness:.9,flatShading:!0}),c=new K(o,l),h=new K(o.clone(),zs(16724736,{opacity:.7}));c.add(h),c.position.set(t+a.x,n+a.y,i+a.z),c.rotation.z=Math.PI,this.scene.add(c),e.push({type:"fighter",mesh:c,active:!0,health:2,shootTimer:Math.random()*1.5+.5,velocity:new I(0,0,0)})})}spawnPredator(e){const t=new Jt,n=new Wt(2,6,3);n.rotateX(Math.PI/2);const i=new Pe({color:328965,roughness:.6,metalness:.8,transparent:!0,opacity:1}),r=new K(n,i),a=new K(n.clone(),new Ie({color:16711680,wireframe:!0,transparent:!0,opacity:.8}));r.add(a),t.add(r);const o=new Xt(.3,.5,3);o.rotateX(Math.PI/2);const l=new K(o,new Pe({color:328965})),c=new K(o.clone(),new Ie({color:16711680,wireframe:!0,transparent:!0,opacity:.8}));l.add(c),l.position.set(1.5,.5,0),t.add(l);const h=new Ie({color:16711680}),d=new Ie({color:16711680,wireframe:!0,transparent:!0,opacity:1}),u=new un(.15,4,4),f=new K(u,h);f.position.set(.2,1,2.5);const m=new K(u,h);m.position.set(-.2,1,2.5);const _=new K(u,h);_.position.set(0,.7,2.5),[f,m,_].forEach(S=>{S.add(new K(u.clone(),d)),t.add(S)});const g=(Math.random()-.5)*80,p=(Math.random()-.5)*30;return t.position.set(g,p,-250),this.scene.add(t),{type:"predator",mesh:t,active:!0,health:8,scoreValue:600,shootTimer:1.5,cloakState:"visible",cloakTimer:0,target:e,velocity:new I(0,0,0)}}}class Ry{constructor(e,t){this.scene=e,this.entities=t}checkCollisions(e,t,n,i,r){const a=e.mesh.position;for(let o=this.entities.coins.length-1;o>=0;o--){const l=this.entities.coins[o];if(l.mesh.position.distanceToSquared(a)<16){let c=1;l.value===5&&(c=1.2),l.value===10&&(c=1.5),l.value===50&&(c=2),wn("powerup",.4,c),r(l.value),this.scene.remove(l.mesh),this.entities.coins.splice(o,1)}}for(let o=this.entities.powerups.length-1;o>=0;o--){const l=this.entities.powerups[o];l.mesh.position.distanceToSquared(a)<16&&(wn("powerup",.6),i(l.type),this.scene.remove(l.mesh),this.entities.powerups.splice(o,1),this.entities.createExplosion(l.mesh.position))}for(let o=this.entities.bullets.length-1;o>=0;o--){const l=this.entities.bullets[o];let c=!1;for(let h=this.entities.coins.length-1;h>=0;h--){const d=this.entities.coins[h];if(l.mesh.position.distanceToSquared(d.mesh.position)<9){this.entities.createExplosion(d.mesh.position),this.scene.remove(d.mesh),this.entities.coins.splice(h,1),c=!0;break}}if(c){this.scene.remove(l.mesh),this.entities.bullets.splice(o,1);continue}for(let h=this.entities.enemies.length-1;h>=0;h--){const d=this.entities.enemies[h];if(!d.active)continue;const u=d.hitRadius||(d.type==="fighter"?2.5:4);if(l.mesh.position.distanceToSquared(d.mesh.position)<u*u){const m=l.damage||1;d.health-=m,c=!0,l.isMissile&&this.entities.createExplosion(l.mesh.position,.5),d.health<=0?(this.entities.createExplosion(d.mesh.position,1.5),d.active=!1,t(d.scoreValue||100)):wn("laser",.1,2);break}}c&&(this.scene.remove(l.mesh),this.entities.bullets.splice(o,1))}for(let o=this.entities.enemies.length-1;o>=0;o--){const l=this.entities.enemies[o];if(!l.active)continue;const c=a.distanceToSquared(l.mesh.position),h=l.hitRadius||(l.type==="fighter"?3:5);c<h*h&&(this.entities.createExplosion(a.clone().add(l.mesh.position).multiplyScalar(.5)),l.active=!1,n(30))}for(let o=this.entities.enemyBullets.length-1;o>=0;o--){const l=this.entities.enemyBullets[o];if(l.mesh.position.distanceToSquared(a)<6.25){const c=e.loadoutBonuses?.evadeChance||0;Math.random()<c?wn("laser",.05,3):n(10),this.scene.remove(l.mesh),this.entities.enemyBullets.splice(o,1)}}}}class Iy{constructor(e,t){this.entities=e,this.player=t}updateEnemy(e,t,n,i,r){const a=-r*30*t,o=e.mesh;if(e.type==="asteroid"?(o.position.z+=(n+20)*t,o.rotation.x+=e.rotSpeed.x*t,o.rotation.y+=e.rotSpeed.y*t):e.type==="fighter"?this.updateFighter(e,t,n):e.type==="reptilian"?this.updateReptilian(e,t,n,i):e.type==="nordic"?this.updateNordic(e,t,n,i):e.type==="tallwhite"?this.updateTallWhite(e,t,n):e.type==="mantis"?this.updateMantis(e,t,n):e.type==="anunnaki"?this.updateAnunnaki(e,t,n):e.type==="sirian"?this.updateSirian(e,t,n):e.type==="venusian"?this.updateVenusian(e,t,n):e.type==="grey"?this.updateGrey(e,t,n):e.type==="dogfighter"?this.updateDogfighter(e,t,n,i):e.type==="predator"&&this.updatePredator(e,t,n),o.position.x+=a,e.type!=="dogfighter"&&o.position.z>20||!e.active){this.entities.scene.remove(o);const l=this.entities.enemies.indexOf(e);l!==-1&&this.entities.enemies.splice(l,1)}}updateFighter(e,t,n){const i=e.mesh;i.position.z+=(n+50)*t;const r=Math.sin(Date.now()*.003+i.position.z*.05);i.position.x+=r*10*t,i.rotation.z=r*.5+Math.PI,e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-30&&i.position.z>-200&&(this.entities.spawnEnemyBullet(i.position),e.shootTimer=1.2,wn("laser",.2,.6))}updateReptilian(e,t,n,i){const r=e.mesh;r.position.z+=(n+30)*t;const a=Date.now()*.002;r.position.x+=Math.sin(a)*15*t,r.position.z>-100&&r.position.z<-50&&(r.position.z+=100*t),e.shootTimer-=t,e.shootTimer<=0&&r.position.z<-20&&(this.entities.spawnEnemyBullet(r.position,null,2263074),e.shootTimer=.8)}updateNordic(e,t,n,i){const r=e.mesh;r.position.z+=(n+40)*t;const a=Date.now()*.001;if(r.position.x+=Math.cos(a)*40*t,r.position.y+=Math.sin(a)*20*t,e.shootTimer-=t,e.shootTimer<=0&&r.position.z<-20){const o=i.clone().sub(r.position).normalize();this.entities.spawnEnemyBullet(r.position,o,43775),e.shootTimer=2}}updateTallWhite(e,t,n){const i=e.mesh;e.moveState||(e.moveState="move"),e.moveTimer||(e.moveTimer=0),e.moveTimer-=t,e.moveTimer<=0&&(e.moveState=e.moveState==="move"?"stop":"move",e.moveTimer=e.moveState==="move"?1.5:1),e.moveState==="move"?i.position.z+=(n+80)*t:(i.position.z+=n*t,i.position.y+=Math.sin(Date.now()*.01)*20*t),e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20&&(this.entities.spawnEnemyBullet(i.position,null,16777215),e.shootTimer=1.5)}updateMantis(e,t,n){const i=e.mesh;i.position.z+=(n+50)*t;const r=Date.now()*.008;Math.sin(r)>.8?i.position.x+=100*t:Math.sin(r)<-.8&&(i.position.x-=100*t),e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20&&(this.entities.spawnEnemyBullet(i.position,null,6736964),e.shootTimer=.5)}updateAnunnaki(e,t,n){const i=e.mesh;if(i.position.z+=(n+10)*t,i.rotation.y+=t,e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20){const r=new I(0,0,1);this.entities.spawnEnemyBullet(i.position,r,16766720),e.shootTimer=2.5}}updateSirian(e,t,n){const i=e.mesh;i.position.z+=(n+35)*t;const r=Date.now()*.003;i.position.y+=Math.cos(r)*30*t,i.position.z+=Math.sin(r)*20*t,e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20&&(this.entities.spawnEnemyBullet(i.position,new I(-.2,0,1),17663),this.entities.spawnEnemyBullet(i.position,new I(.2,0,1),17663),e.shootTimer=1.8)}updateVenusian(e,t,n){const i=e.mesh;i.position.z+=(n+90)*t;const r=Date.now()*.004;i.position.x=Math.sin(r)*30,e.shootTimer-=t,e.shootTimer<=0&&i.position.z<-20&&(this.entities.spawnEnemyBullet(i.position,null,16764108),e.shootTimer=.4)}updateGrey(e,t,n){const i=e.mesh;i.position.z+=(n+40)*t;const r=Date.now()*.002+e.hoverPhase;if(i.position.x+=Math.sin(r*2)*25*t,i.position.y+=Math.cos(r*1.5)*15*t,i.rotation.z+=3*t,e.shootTimer-=t,e.shootTimer<=0&&i.position.z>-180&&i.position.z<-20){let a=new I(0,0,1);if(e.target&&(a=new I().subVectors(e.target.position,i.position).normalize()),this.entities.spawnEnemyBullet(i.position,a,65280),e.health<6){const o=a.clone().applyAxisAngle(new I(0,1,0),.2),l=a.clone().applyAxisAngle(new I(0,1,0),-.2);this.entities.spawnEnemyBullet(i.position,o,65280),this.entities.spawnEnemyBullet(i.position,l,65280)}e.shootTimer=1+Math.random(),wn("laser",.2,1.8)}}updateDogfighter(e,t,n,i){const r=e.mesh,a=Date.now()*.001+e.phaseOffset,o=e.target?e.target.position.x:0,l=e.target?e.target.position.y:0,c=Math.sin(a*1.5)*20,h=Math.cos(a*1.2)*10,d=-40+Math.sin(a*.5)*10,u=o+c,f=l+h;if(r.position.x+=(u-r.position.x)*2*t,r.position.y+=(f-r.position.y)*2*t,r.position.z+=(d-r.position.z)*2*t,r.lookAt(o,l,0),e.shootTimer-=t,e.shootTimer<=0){const m=new I(o-r.position.x,l-r.position.y,0-r.position.z).normalize();this.entities.spawnEnemyBullet(r.position,m),e.shootTimer=1.5}}updatePredator(e,t,n){const i=e.mesh;if(i.position.z+=(n+35)*t,e.target){const a=e.target.position.x,o=e.target.position.y;i.position.x+=(a-i.position.x)*1.5*t,i.position.y+=(o-i.position.y)*1.5*t}e.cloakTimer||(e.cloakTimer=3),e.cloakTimer-=t;const r=i.children[0];if(r&&r.material&&(e.cloakTimer<1?r.material.opacity+=(1-r.material.opacity)*5*t:e.cloakTimer<4&&(r.material.opacity+=(.1-r.material.opacity)*2*t)),e.cloakTimer<=0&&e.target){const a=new I().subVectors(e.target.position,i.position).normalize();this.entities.spawnEnemyBullet(i.position,a.multiplyScalar(1.5),16711680),wn("laser",.3,.5),e.cloakTimer=4+Math.random()}}}class Py{constructor(e){this.scene=e,this.currentLevel=1,this.bullets=[],this.enemyBullets=[],this.enemies=[],this.particles=[],this.powerups=[],this.coins=[],this.bulletPool=[],this.enemyBulletPool=[],this.particlePool=[],this.bulletSpeed=200,this._scratchVec=new I,this._scratchLateral=new I,this.playerBulletGeo=new Ml(.5,4,4,4),this.enemyBulletGeo=new un(.8,4,4),this.bulletMaterials={default:new Ie({color:65535}),plasma:new Ie({color:65280}),ion:new Ie({color:35071}),vortex:new Ie({color:17663}),enemy:new Ie({color:16724787})};const t=new Js;Ay("assets/images/particle").then(n=>{this.particleTexture=t.load(n)}).catch(()=>{this.particleTexture=t.load("assets/images/particle.png")}),this.enemyFactory=new Cy(e,this),this.collisionSystem=new Ry(e,this),this.enemyBehaviorSystem=new Iy(this,null)}spawnEnemyBullet(e,t=null,n=16724787){let i;if(this.enemyBulletPool.length>0)i=this.enemyBulletPool.pop(),i.mesh.visible=!0;else{const r=new K(this.enemyBulletGeo,this.bulletMaterials.enemy.clone());this.scene.add(r),i={mesh:r,velocity:new I}}i.mesh.position.copy(e),n!==16724787&&i.mesh.material.color.set(n),t?i.velocity.copy(t).multiplyScalar(120):i.velocity.set(0,0,120),this.enemyBullets.push(i)}spawnBullet(e,t=0,n="default"){let i;const r=n==="plasma"?1.25:n==="ion"?.8:n==="vortex"?1.5:1,a=this.bulletMaterials[n]||this.bulletMaterials.default;if(this.bulletPool.length>0)i=this.bulletPool.pop(),i.mesh.material=a,i.mesh.visible=!0;else{const o=new K(this.playerBulletGeo,a);this.scene.add(o),i={mesh:o,velocity:new I}}i.mesh.position.copy(e),i.mesh.rotation.set(Math.PI/2,0,t),i.velocity.set(Math.sin(t)*this.bulletSpeed,0,-Math.cos(t)*this.bulletSpeed),i.life=2,i.damage=r,i.ammoType=n,i.isMissile=!1,this.bullets.push(i),wn("laser",.15,1+Math.random()*.2)}spawnMissile(e){const t=new Wt(.8,3,8);t.rotateX(-Math.PI/2);const n=new Pe({color:16755200,emissive:16729088,emissiveIntensity:.5}),i=new K(t,n);i.position.copy(e),this.scene.add(i);const r=new I(0,0,-150);this.bullets.push({mesh:i,velocity:r,life:3,damage:5,isMissile:!0}),wn("explosion",.3,2)}spawnCoin(){const e=Math.random();let t=1,n=13467442,i,r=1;e<.6?(t=1,n=13467442,i=new Xt(1,1,.2,16),i.rotateX(Math.PI/2)):e<.85?(t=5,n=12632256,i=new Ut(1.5,1.5,1.5),r=1.1):e<.95?(t=10,n=16766720,i=new Ks(1.2),r=1.2):(t=50,n=10040012,i=new ts(1.5),r=1.3);const a=new Pe({color:n,emissive:n,emissiveIntensity:.6,roughness:.3,metalness:.9}),o=new K(i,a);o.scale.setScalar(r);const l=i.clone(),c=new Ie({color:n,wireframe:!0,transparent:!0,opacity:.8,blending:ln}),h=new K(l,c);o.add(h);const d=(Math.random()-.5)*60,u=(Math.random()-.5)*20;o.position.set(d,u,-200),this.scene.add(o),this.coins.push({value:t,mesh:o,rotationSpeed:Math.random()+1})}spawnPowerup(e=null,t=null){const n=Math.random();let i=t;i||(n<.4?i="health":n<.7?i="rapid":i="spread");let r=65280,a;i==="health"?(i="health",r=65280,a=new Ut(2,2,2)):n<.7?(i="rapid",r=16776960,a=new Ks(1.5)):(i="spread",r=65535,a=new ta(1.5));const o=new Pe({color:r,emissive:r,emissiveIntensity:.8,roughness:.2,metalness:.8}),l=new K(a,o),c=a.clone(),h=new Ie({color:r,wireframe:!0,transparent:!0,opacity:.9,blending:ln}),d=new K(c,h);l.add(d);const u=(Math.random()-.5)*60,f=(Math.random()-.5)*20,m=-200;e?e.x!==void 0&&e.y!==void 0&&e.z!==void 0?l.position.set(e.x,e.y,e.z):typeof e.copy=="function"?l.position.copy(e):l.position.set(u,f,m):l.position.set(u,f,m),this.scene.add(l),this.powerups.push({type:i,mesh:l,isFixed:!!e})}setLevel(e){this.currentLevel=e}spawnAsteroid(){const e=this.enemyFactory.spawnAsteroid(this.currentLevel);this.enemies.push(e)}spawnGrey(e){const t=this.enemyFactory.spawnGrey(e);this.enemies.push(t)}spawnDogfighter(e){const t=this.enemyFactory.spawnDogfighter(e);this.enemies.push(t)}spawnFighterSquad(){this.enemyFactory.spawnFighterSquad(this.enemies)}spawnPredator(e){const t=this.enemyFactory.spawnPredator(e);this.enemies.push(t)}createExplosion(e,t=1){wn("explosion",.5*t);const n=Math.floor(12*t);for(let i=0;i<n;i++){let r;if(this.particlePool.length>0)r=this.particlePool.pop(),r.mesh.visible=!0,r.mesh.material.opacity=1;else{const a=new Ni(2,2),o=new Ie({map:this.particleTexture,color:457209,transparent:!0,opacity:.8,depthWrite:!1,blending:Ri}),l=new K(a,o);this.scene.add(l),r={mesh:l,velocity:new I}}r.mesh.position.copy(e),r.mesh.scale.setScalar(t*.5),r.velocity.set((Math.random()-.5)*25*t,(Math.random()-.5)*25*t,(Math.random()-.5)*25*t),r.life=1,this.particles.push(r)}}update(e,t,n,i=0){const r=-i*30*e;this.enemyBehaviorSystem&&(this.enemyBehaviorSystem.player={position:n});for(let a=this.coins.length-1;a>=0;a--){const o=this.coins[a];o.mesh.position.z+=t*e,o.mesh.position.x+=r,o.mesh.rotation.z+=o.rotationSpeed*e,o.mesh.rotation.y+=o.rotationSpeed*.5*e,o.mesh.position.z>20&&(this.scene.remove(o.mesh),this.coins.splice(a,1))}for(let a=this.bullets.length-1;a>=0;a--){const o=this.bullets[a];o.mesh.position.addScaledVector(o.velocity,e),o.mesh.position.x+=r,o.life-=e,o.life<=0&&(o.mesh.visible=!1,this.bulletPool.push(this.bullets.splice(a,1)[0]))}for(let a=this.powerups.length-1;a>=0;a--){const o=this.powerups[a],l=o.isFixed?1.5:1;o.mesh.position.z+=t*e*l,o.mesh.position.x+=r,o.mesh.rotation.y+=e*2,o.mesh.rotation.x+=e,o.mesh.position.z>20&&(this.scene.remove(o.mesh),this.powerups.splice(a,1))}for(let a=this.enemyBullets.length-1;a>=0;a--){const o=this.enemyBullets[a];o.mesh.position.addScaledVector(o.velocity,e),o.mesh.position.x+=r,o.mesh.position.z>20&&(o.mesh.visible=!1,this.enemyBulletPool.push(this.enemyBullets.splice(a,1)[0]))}for(let a=this.enemies.length-1;a>=0;a--){const o=this.enemies[a];this.enemyBehaviorSystem.updateEnemy(o,e,t,n,i)}for(let a=this.particles.length-1;a>=0;a--){const o=this.particles[a];o.mesh.position.addScaledVector(o.velocity,e),o.mesh.position.x+=r,o.life-=e,o.mesh.material.opacity=o.life,o.mesh.rotation.z+=e*2,o.life<=0&&(o.mesh.visible=!1,this.particlePool.push(this.particles.splice(a,1)[0]))}}checkCollisions(e,t,n,i,r){this.collisionSystem.checkCollisions(e,t,n,i,r)}reset(){this.bullets.forEach(e=>this.scene.remove(e.mesh)),this.bullets=[],this.enemyBullets.forEach(e=>this.scene.remove(e.mesh)),this.enemyBullets=[],this.enemies.forEach(e=>this.scene.remove(e.mesh)),this.enemies=[],this.particles.forEach(e=>this.scene.remove(e.mesh)),this.particles=[],this.powerups.forEach(e=>this.scene.remove(e.mesh)),this.powerups=[],this.coins.forEach(e=>this.scene.remove(e.mesh)),this.coins=[]}}const fd=(s,e)=>{let t=e;const n=new Set;return{getState:()=>t,dispatch:i=>{t=s(t,i),n.forEach(r=>r(t))},subscribe:i=>(n.add(i),()=>n.delete(i))}},zr={score:0,health:100,status:"playing",metrics:{startTime:Date.now(),endTime:null,shotsFired:0,enemiesDestroyed:0,powerupsCollected:0,damageTaken:0},credits:0,inventory:[],equipped:{hull:null,core:null,ammo:null,engine:null,shields:null,tactical:null,cockpit:null,sub1:null,sub2:null},selectedLevel:1,gameMode:"missions",subFaction:null,gyroAvailable:!1,gyroEnabled:!1,touchControls:!1,mouseControls:!1},Ce={START_GAME:"START_GAME",ADD_SCORE:"ADD_SCORE",TAKE_DAMAGE:"TAKE_DAMAGE",HEAL:"HEAL",GAME_OVER:"GAME_OVER",RESET_GAME:"RESET_GAME",RECORD_METRIC:"RECORD_METRIC",SET_GYRO_AVAILABLE:"SET_GYRO_AVAILABLE",TOGGLE_GYRO:"TOGGLE_GYRO",TOGGLE_TOUCH:"TOGGLE_TOUCH",TOGGLE_MOUSE:"TOGGLE_MOUSE",SET_TOUCH:"SET_TOUCH",SET_STATUS:"SET_STATUS",ADD_CREDITS:"ADD_CREDITS",SET_CREDITS:"SET_CREDITS",SET_INVENTORY:"SET_INVENTORY",SET_EQUIPPED:"SET_EQUIPPED",SET_SUBFACTION:"SET_SUBFACTION"},pd=(s=zr,e)=>{switch(e.type){case Ce.SET_CREDITS:return{...s,credits:e.payload};case Ce.ADD_CREDITS:return{...s,credits:s.credits+e.payload};case Ce.SET_INVENTORY:return{...s,inventory:e.payload};case Ce.SET_EQUIPPED:return{...s,equipped:{...s.equipped,...e.payload}};case Ce.SET_SUBFACTION:return{...s,subFaction:e.payload};case Ce.SET_STATUS:return{...s,status:e.payload};case Ce.START_GAME:const t=e.payload?.maxHealth||100,n=e.payload?.mode||s.gameMode||"missions";return{...s,score:0,health:t,maxHealth:t,status:"playing",gameMode:n,metrics:{...zr.metrics,startTime:Date.now()}};case Ce.ADD_SCORE:return{...s,score:s.score+e.payload};case Ce.TAKE_DAMAGE:const i=Math.max(0,s.health-e.payload),r=i<=0;return{...s,health:i,status:r?"gameover":s.status,metrics:{...s.metrics,damageTaken:s.metrics.damageTaken+e.payload,endTime:r?Date.now():s.metrics.endTime}};case Ce.HEAL:{const c=s.maxHealth||100;return{...s,health:Math.min(c,s.health+e.payload)}}case Ce.GAME_OVER:return{...s,status:"gameover",metrics:{...s.metrics,endTime:Date.now()}};case Ce.RECORD_METRIC:const{type:a,count:o=1}=e.payload,l={};return a==="shot"&&(l.shotsFired=s.metrics.shotsFired+o),a==="kill"&&(l.enemiesDestroyed=s.metrics.enemiesDestroyed+o),a==="powerup"&&(l.powerupsCollected=s.metrics.powerupsCollected+o),{...s,metrics:{...s.metrics,...l}};case Ce.RESET_GAME:return{...s,score:0,health:100,status:"playing",metrics:{...zr.metrics,startTime:Date.now()}};case Ce.SET_GYRO_AVAILABLE:return{...s,gyroAvailable:e.payload};case Ce.TOGGLE_GYRO:return{...s,gyroEnabled:!s.gyroEnabled};case Ce.TOGGLE_TOUCH:return{...s,touchControls:!s.touchControls};case Ce.TOGGLE_MOUSE:return{...s,mouseControls:!s.mouseControls,gyroEnabled:!1};case Ce.SET_TOUCH:return{...s,touchControls:e.payload};default:return s}},ve=fd(pd,zr),ja=Object.freeze(Object.defineProperty({__proto__:null,actions:Ce,createStore:fd,gameReducer:pd,store:ve},Symbol.toStringTag,{value:"Module"})),ch=["abuse","scam","crypto","nft","hack","cheat","insult","toxic","profanity","threat","violence","harass","spam","ad","buy","sell","offensive_term_placeholder","badword1","badword2"];class Ly{static filter(e){if(!e)return"";let t=e;return ch.forEach(n=>{const i=new RegExp(`\\b${n}\\b`,"gi");t=t.replace(i,"***")}),t=t.replace(/(.)\1{10,}/g,"$1$1$1"),t}static isSafe(e){const t=e.toLowerCase();return!ch.some(n=>t.includes(n))}}function El(s,e="active",t,n){const i=document.querySelectorAll(`.${s}`);if(i.length===0)return;let r=null,a={autoHide:!1,contentSelector:null,dataAttr:["data-tab","data-filter","data-sector","data-mode"],onError:null};typeof t=="function"?r=t:typeof t=="object"&&Object.assign(a,t),typeof n=="object"&&Object.assign(a,n),i.forEach(l=>{l.addEventListener("click",c=>{try{const h=c.currentTarget;i.forEach(u=>u.classList.remove(e)),h.classList.add(e);let d=null;for(const u of a.dataAttr)if(d=h.getAttribute(u),d)break;a.autoHide&&a.contentSelector&&d&&document.querySelectorAll(`${a.contentSelector}`).forEach(f=>{f.style.display=f.id===`${a.contentSelector.replace(/^\./,"")}${d}`||f.getAttribute("data-content")===d?"block":"none"}),r&&d&&r(d)}catch(h){console.error("setupTabs error:",h),a.onError&&a.onError(h)}})}),!document.querySelector(`.${s}.${e}`)&&i.length>0&&i[0].classList.add(e)}function Di(s,e){const t=document.getElementById(s);t&&(e?(t.style.display=s.includes("modal")||s.includes("screen")?"flex":"block",t.offsetWidth,t.classList.add("open")):(t.classList.remove("open"),t.style.display="none"))}function Zo(s,{size:e=22,nameFallback:t="pilot"}={}){const n=document.createElement("div");n.style.cssText="display:flex; align-items:center; gap:8px; color:#fff; font-size:11px;";const i=s?.avatarUrl||`https://images.websim.com/avatar/${s?.username||t}`,r=document.createElement("div");r.style.cssText=`width:${e}px;height:${e}px;border-radius:4px;background-image:url('${i}'); background-size:cover; background-position:center; border:1px solid rgba(255,255,255,0.06);`;const a=document.createElement("div");return a.style.cssText="min-width:80px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;",a.innerText=s?.username||s?.id||(s?.clientId?s.clientId.substring(0,6):t),n.appendChild(r),n.appendChild(a),n}function Pi(s,{price:e=null,actionText:t="VIEW",actionClass:n="purchase-btn",onAction:i=null,classification:r=null,imageUtil:a=null}={}){const o=document.createElement("div");o.className="flip-card";const l=document.createElement("div");l.className="flip-card-inner";const c=r||s.classification||"UNCLASSIFIED",h=c==="TOP SECRET"?"#ff0055":c==="SECRET"?"#ff5500":"#06f9f9",d=document.createElement("div");d.className="flip-card-front";const u=s.imagePath||"assets/images/aliens/asset_alien_vanguard.png";d.innerHTML=`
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
    `;const f=document.createElement("div");f.className="flip-card-back",f.style.borderColor=h;const m=s.specs||{},_=Object.entries(m).slice(0,3).map(([g,p])=>`
        <div class="card-stat-row">
            <span class="card-stat-label">${g}</span>
            <span class="card-stat-val">${p}</span>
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
    `,l.appendChild(d),l.appendChild(f),o.appendChild(l),o.addEventListener("click",g=>{if(g.target.classList.contains(n)||g.target.closest(`.${n}`)){g.stopPropagation(),i&&i(s);return}o.classList.toggle("flipped")}),o}typeof window<"u"&&(window.toggleModal=Di,window.setupTabs=El,window.createFlipCard=Pi,window.renderPresenceEntry=Zo);class Dy{constructor(){this.room=new WebsimSocket,this.records=[],this.messages=[],this.currentUser=null,this.aiBusy=!1,this.scene=null,this.remoteShips={}}setScene(e){this.scene=e}async init(){await this.room.initialize(),this.currentUser=await window.websim.getCurrentUser();try{this.room.onmessage=e=>{const t=e.data||{};t.type==="mission:join"&&this.room.collection("chat").create({content:`[SYSTEM] ${t.username} joined mission ${t.levelId}`,type:"system"}).catch(()=>{})}}catch(e){console.warn("Failed to attach room onmessage handler",e)}this.room.collection("scores").subscribe(e=>{this.records=e.sort((t,n)=>n.score-t.score).slice(0,10),this.updateLeaderboardUI()}),this.room.collection("chat").subscribe(e=>{this.messages=e.sort((t,n)=>new Date(t.created_at)-new Date(n.created_at)),this.messages.length>50&&(this.messages=this.messages.slice(-50)),this.updateChatUI()}),this.room.subscribePresence(e=>{this.syncRemotePilots(e)}),this.room.subscribePresenceUpdateRequests((e,t)=>{e.type==="damage"&&(ve.dispatch({type:Ce.TAKE_DAMAGE,payload:e.amount}),console.log(`Hit by ${t}`))}),this.initChatInput()}inflictDamage(e,t){this.room&&this.room.requestPresenceUpdate(e,{type:"damage",amount:t,attackerId:this.room.clientId})}updatePlayerPresence(e,t=!0){if(!this.room)return;const i=ve.getState().status;this.room.updatePresence({x:e.x,y:e.y,alive:t,status:i,levelId:window.game?.world?.levelId||1})}syncRemotePilots(e){if(!this.scene)return;const t=this.room.clientId,n=window.game?.world?.levelId||1,i=new Set;Object.entries(e).forEach(([r,a])=>{if(r===t||a.levelId!==n)return;if(i.add(r),!this.remoteShips[r]){const d=this.createRemoteShipMesh(16746496);this.scene.add(d),this.remoteShips[r]=d}const o=this.remoteShips[r];if(!o)return;const l=typeof a.x=="number"?a.x:0,c=typeof a.y=="number"?a.y:0;o.position.set(l,c,0),o.visible=a.status==="playing"||a.status==="menu"}),Object.keys(this.remoteShips).forEach(r=>{if(!i.has(r)){const a=this.remoteShips[r];a&&this.scene&&this.scene.remove(a),delete this.remoteShips[r]}}),this.updatePresenceUI()}updatePresenceUI(){try{const e=document.getElementById("player-presence");if(!e||!this.room)return;e.innerHTML="";const t=this.room.peers||{},n=Object.entries(t);if(n.length===0){Object.keys(this.room.presence||{}).filter(r=>r!==this.room.clientId).forEach(r=>{const o=Zo({id:r},{size:22,nameFallback:r.substring(0,6)});e.appendChild(o)});return}n.forEach(([i,r])=>{if(i===this.room.clientId)return;const a=Zo({...r,id:i},{size:22,nameFallback:i.substring(0,6)});e.appendChild(a)})}catch(e){console.warn("Presence UI update failed",e)}}createRemoteShipMesh(e){const t=new Jt,n=new Wt(.9,3.5,8),i=new Pe({color:e,roughness:.4,metalness:.7,emissive:e,emissiveIntensity:.3}),r=new K(n,i);r.rotation.x=-Math.PI/2;const a=new K(n.clone(),new Ie({color:e,wireframe:!0,transparent:!0,opacity:.6}));r.add(a),t.add(r);const o=new Ut(2.2,.1,.6),l=new Pe({color:16759671,metalness:.6,roughness:.4}),c=new K(o,l);c.position.set(0,0,.5),t.add(c);const h=new Xt(.25,.1,.8,6),d=new Ie({color:16733440}),u=new K(h,d);return u.rotation.x=-Math.PI/2,u.position.set(0,0,1.4),t.add(u),t.position.set(0,0,0),t}async submitScore(e){if(this.currentUser)try{await this.room.collection("scores").create({score:Math.floor(e)})}catch(t){console.error("Score submit failed",t)}}updateLeaderboardUI(){const e=document.getElementById("lb-list");if(!e)return;e.innerHTML="",this.records.forEach(n=>{const i=document.createElement("div");i.className="lb-entry",this.currentUser&&n.username===this.currentUser.username&&i.classList.add("me"),i.innerHTML=`<span>${n.username}</span><span>${n.score}</span>`,e.appendChild(i)});const t=document.getElementById("leaderboard");if(t){const n=t.dataset.open==="true";t.style.display=n?"block":"none"}}updateChatUI(){const e=document.getElementById("chat-messages");e&&(e.innerHTML="",this.messages.forEach(t=>{this.appendMessageElement(e,t.username,t.content,t.type)}),e.scrollTop=e.scrollHeight)}appendMessageElement(e,t,n,i){const r=document.createElement("div");r.className=`chat-msg ${i||""}`;const a=document.createElement("span");a.className="chat-name",a.innerText=t+":";const o=document.createElement("span");o.className="chat-text",o.innerText=n,r.appendChild(a),r.appendChild(o),e.appendChild(r)}initChatInput(){const e=document.getElementById("chat-input");e&&(e.addEventListener("keydown",t=>t.stopPropagation()),e.addEventListener("keyup",t=>{t.stopPropagation(),t.key==="Enter"&&e.value.trim()!==""&&(this.handleUserMessage(e.value.trim()),e.value="")}))}filterText(e){return Ly.filter(e)}async handleUserMessage(e){const t=this.filterText(e);await this.room.collection("chat").create({content:t,type:"user"}),(e.toLowerCase().startsWith("/ai")||e.toLowerCase().includes("@helper"))&&this.triggerAIResponse(e)}async triggerAIResponse(e){if(this.aiBusy)return;this.aiBusy=!0;const t=document.getElementById("chat-messages"),n=document.createElement("div");n.className="chat-msg system",n.innerHTML='<span class="chat-text">Analying...</span>',t.appendChild(n),t.scrollTop=t.scrollHeight;try{const i=this.messages.slice(-5).map(l=>({role:l.username==="AI_Helper"?"assistant":"user",content:`${l.username}: ${l.content}`})),r=`You are a tactical flight computer for the Poly Infinite Shooter game. 
            The player is asking for help or chatting. Be brief, sci-fi, and helpful. 
            Current Score: ${document.getElementById("score").innerText}.
            If they ask about game features: You can tilt your device, use touch joysticks, or WASD/Arrows.`,o=(await window.websim.chat.completions.create({messages:[{role:"system",content:r},...i,{role:"user",content:e}]})).content;t.removeChild(n),await this.room.collection("chat").create({content:`[AI] ${o}`,type:"system"})}catch(i){console.error("AI Error",i),n.parentNode&&t.removeChild(n)}finally{this.aiBusy=!1}}}class Ny{constructor(){this.socket=new WebsimSocket,this.initialized=!1}async init(){this.initialized||(await this.socket.initialize(),this.initialized=!0)}async saveSession(e){this.initialized||await this.init();try{const t=await this.socket.collection("game_sessions").create({...e,client_version:"1.0.0",platform:navigator.platform});return console.log("Session saved to DB:",t.id),t}catch(t){throw console.error("Database Write Error:",t),t}}async getUserStats(){this.initialized||await this.init();const e=await this.socket.collection("game_sessions").getList(),t=await window.websim.getCurrentUser(),n=e.filter(r=>r.username===t.username),i={totalGames:n.length,totalScore:0,highScore:0,totalKills:0};return n.forEach(r=>{i.totalScore+=r.score||0,i.highScore=Math.max(i.highScore,r.score||0),i.totalKills+=r.enemiesDestroyed||0}),i}async getAllScores(){this.initialized||await this.init();try{const e=await this.socket.collection("game_sessions").getList();if(!e||!e.length)return[];const t=new Map;return e.forEach(n=>{if(typeof n.score!="number")return;const i=t.get(n.username);(!i||n.score>i.score)&&t.set(n.username,{username:n.username,score:n.score})}),Array.from(t.values()).sort((n,i)=>i.score-n.score)}catch(e){return console.error("Failed to load scores:",e),[]}}async getAccount(){this.initialized||await this.init();const e=await window.websim.getCurrentUser(),t=await this.socket.collection("accounts").filter({username:e.username}).getList();return t.length>0?t[0]:await this.socket.collection("accounts").create({username:e.username,balance:100})}async addTransaction(e,t,n){this.initialized||await this.init();const i=await this.getAccount(),r=Math.max(0,i.balance+t);return await this.socket.collection("accounts").update(i.id,{balance:r}),await this.socket.collection("transactions").create({account_id:i.id,username:i.username,type:e,amount:t,description:n,timestamp:Date.now()}),r}async getTransactions(){this.initialized||await this.init();const e=await this.getAccount();return(await this.socket.collection("transactions").filter({account_id:e.id}).getList()).sort((n,i)=>i.timestamp-n.timestamp)}async getInventory(){this.initialized||await this.init();const e=await window.websim.getCurrentUser();return await this.socket.collection("inventory").filter({username:e.username}).getList()}async getMarketListings(){this.initialized||await this.init();try{const e=await this.socket.collection("market_listings_v2").filter({active:!0}).getList();if(!e||e.length===0)return[];const t=e.map(n=>({id:n.id,seller:n.seller,seller_id:n.seller_id,item_data:n.item_data,price:n.price,active:!!n.active,listed_at:n.listed_at||0,original_item_id:n.original_item_id||null}));return t.sort((n,i)=>(i.listed_at||0)-(n.listed_at||0)),t}catch(e){return console.error("Failed to load market listings:",e),[]}}subscribeMarketListings(e){return this.socket.collection("market_listings_v2").filter({active:!0}).subscribe(e)}async createListing(e,t){this.initialized||await this.init();try{const i=(await this.socket.collection("inventory").getList()).find(r=>r.id===e);if(!i)throw new Error("Item not found in inventory");await this.socket.collection("market_listings_v2").create({seller:i.username,item_data:i.item_data,price:parseInt(t),active:!0,original_item_id:e,listed_at:Date.now()}),await this.socket.collection("inventory").delete(e)}catch(n){throw console.error("Failed to create listing:",n),n}}async seedMarket(){this.initialized||await this.init();try{const{militarySystems:e}=await mn(async()=>{const{militarySystems:a}=await Promise.resolve().then(()=>nx);return{militarySystems:a}},void 0,import.meta.url),{FACTIONS:t}=await mn(async()=>{const{FACTIONS:a}=await Promise.resolve().then(()=>el);return{FACTIONS:a}},void 0,import.meta.url),n=Object.values(t),i=8+Math.floor(Math.random()*5),r=[...e].sort(()=>Math.random()-.5);for(let a=0;a<i;a++){const o=r[a],l=150+a*50,c=Math.floor(Math.random()*100),h=(o.classification||"").toUpperCase(),d=(o.category||"").toLowerCase();let u=1;h==="TOP SECRET"||d.includes("ancient")?u=4:(d.includes("orbital")||d.includes("heavy"))&&(u=2);const f=(l+c)*u,m=n[Math.floor(Math.random()*n.length)];await this.socket.collection("market_listings_v2").create({seller:m.name+" R&D",seller_id:m.id,item_data:o,price:f,active:!0,original_item_id:"sys_"+Date.now()+"_"+a,listed_at:Date.now()})}}catch(e){console.error("Failed to seed market:",e)}}async getFactionStandings(){this.initialized||await this.init();const e=await window.websim.getCurrentUser(),t=await this.socket.collection("faction_standings").filter({username:e.username}).getList();if(t.length>0)return t[0].data;const n={spaceforce:10,asgardian:0,helix:-5,dsi:0,crimson:-50};return await this.socket.collection("faction_standings").create({username:e.username,data:n}),n}async updateFactionStanding(e,t){this.initialized||await this.init();const n=await window.websim.getCurrentUser(),i=await this.socket.collection("faction_standings").filter({username:n.username}).getList();if(i.length>0){const r=i[0].data||{};r[e]=Math.max(-100,Math.min(100,(r[e]||0)+t));const{FACTIONS:a}=await mn(async()=>{const{FACTIONS:l}=await Promise.resolve().then(()=>el);return{FACTIONS:l}},void 0,import.meta.url),o=a[e];return o&&(o.enemies.forEach(l=>{r[l]=Math.max(-100,Math.min(100,(r[l]||0)-t*.5))}),o.allies.forEach(l=>{r[l]=Math.max(-100,Math.min(100,(r[l]||0)+t*.3))})),await this.socket.collection("faction_standings").update(i[0].id,{data:r}),r}}async saveEquipped(e){this.initialized||await this.init();const t=await window.websim.getCurrentUser(),n=await this.socket.collection("equipped_config").filter({username:t.username}).getList();n.length>0?await this.socket.collection("equipped_config").update(n[0].id,{config:e}):await this.socket.collection("equipped_config").create({username:t.username,config:e})}async getEquipped(){this.initialized||await this.init();const e=await window.websim.getCurrentUser(),t=await this.socket.collection("equipped_config").filter({username:e.username}).getList();return t.length>0?t[0].config:null}async saveSubFaction(e){this.initialized||await this.init();const t=await window.websim.getCurrentUser(),n=await this.socket.collection("user_subfaction").filter({username:t.username}).getList();n.length>0?await this.socket.collection("user_subfaction").update(n[0].id,{data:e}):await this.socket.collection("user_subfaction").create({username:t.username,data:e})}async getSubFaction(){this.initialized||await this.init();const e=await window.websim.getCurrentUser(),t=await this.socket.collection("user_subfaction").filter({username:e.username}).getList();return t.length>0?t[0].data:null}async purchaseListing(e){this.initialized||await this.init();try{const n=(await this.socket.collection("market_listings_v2").getList()).find(r=>r.id===e);if(!n||!n.active)throw new Error("Listing unavailable or already sold");const i=await this.getAccount();if(i.balance<n.price)throw new Error("Insufficient funds");if(await this.addTransaction("spend",-n.price,`Purchased ${n.item_data?.name||"item"}`),n.seller!=="System Supply"){const r=await this.socket.collection("accounts").filter({username:n.seller}).getList();if(r.length>0){const a=r[0];await this.socket.collection("accounts").update(a.id,{balance:a.balance+n.price})}}return await this.socket.collection("inventory").create({username:i.username,item_data:n.item_data,acquired_at:Date.now()}),await this.socket.collection("market_listings_v2").update(n.id,{active:!1,sold_at:Date.now(),buyer:i.username}),!0}catch(t){throw console.error("Purchase failed:",t),t}}}const Be=new Ny,Hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class er{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Uy=new Qs(-1,1,1,-1,0,1);class Fy extends _t{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const Oy=new Fy;class md{constructor(e){this._mesh=new K(Oy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Uy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class By extends er{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yr.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new md(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class hh extends er{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class ky extends er{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class zy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Le);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new By(Hr),this.copyPass.material.blending=Un,this.timer=new Uf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hh!==void 0&&(a instanceof hh?n=!0:a instanceof ky&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Hy extends er{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new me}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const Gy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class us extends er{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:cn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new tn(r,a,{type:cn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new tn(r,a,{type:cn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=Gy;this.highPassUniforms=Yr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yr.clone(Hr.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader,premultipliedAlpha:!0,blending:ln,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new me,this._oldClearAlpha=1,this._basic=new Ie,this._fsQuad=new md(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Le(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=us.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=us.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}us.BlurDirectionX=new Le(1,0);us.BlurDirectionY=new Le(0,1);class Vy{constructor(){this.scene=new Hh,this.camera=new qt(60,window.innerWidth/window.innerHeight,.1,1e3),this.camera.position.set(0,5,15),this.camera.lookAt(0,0,-20),this.renderer=new ad({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=il,this.renderer.toneMappingExposure=.5,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=xh,this.composer=null,this.bloomPass=null,this.menuCameraAngle=0,this.shakeIntensity=0}init(e){if(!e)return;e.appendChild(this.renderer.domElement),this.composer=new zy(this.renderer);const t=new Hy(this.scene,this.camera);this.composer.addPass(t),this.bloomPass=new us(new Le(window.innerWidth,window.innerHeight),1.2,.6,.8),this.bloomPass.enabled=!0,this.composer.addPass(this.bloomPass),this.renderer.toneMappingExposure=.65,window.addEventListener("resize",()=>this.onWindowResize(),!1)}setBrightness(e){this.renderer.toneMappingExposure=e}toggleBloom(e){this.bloomPass&&(this.bloomPass.enabled=e)}onWindowResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer&&this.composer.setSize(window.innerWidth,window.innerHeight)}shake(e=1){const t=Math.min(e,4);this.shakeIntensity=Math.max(this.shakeIntensity,t)}updateMenuCamera(e){if(!e||e<=0)return;this.menuCameraAngle+=e*.15;const t=45,n=18,i=-50,r=Math.cos(this.menuCameraAngle)*t,a=Math.sin(this.menuCameraAngle)*t+i;this.camera.position.set(r,n,a),this.camera.lookAt(0,0,i)}render(){if(this.shakeIntensity>.01){const e=this.shakeIntensity;this.camera.position.x+=(Math.random()-.5)*e,this.camera.position.y+=(Math.random()-.5)*e,this.shakeIntensity*=.9}this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}const Gr=(s,e)=>{const t=e.x-s.x,n=e.y-s.y;return Math.sqrt(t*t+n*n)},Wy=(s,e)=>{const t=e.x-s.x,n=e.y-s.y;return qy(Math.atan2(n,t))},Xy=(s,e,t)=>{const n={x:0,y:0};return t=Jo(t),n.x=s.x-e*Math.cos(t),n.y=s.y-e*Math.sin(t),n},Jo=s=>s*(Math.PI/180),qy=s=>s*(180/Math.PI),$y=s=>isNaN(s.buttons)?s.pressure!==0:s.buttons!==0,Ya=new Map,dh=s=>{Ya.has(s)&&clearTimeout(Ya.get(s)),Ya.set(s,setTimeout(s,100))},Zr=(s,e,t)=>{const n=e.split(/[ ,]+/g);let i;for(let r=0;r<n.length;r+=1)i=n[r],s.addEventListener?s.addEventListener(i,t,!1):s.attachEvent&&s.attachEvent(i,t)},uh=(s,e,t)=>{const n=e.split(/[ ,]+/g);let i;for(let r=0;r<n.length;r+=1)i=n[r],s.removeEventListener?s.removeEventListener(i,t):s.detachEvent&&s.detachEvent(i,t)},gd=s=>(s.preventDefault(),s.type.match(/^touch/)?s.changedTouches:s),fh=()=>{const s=window.pageXOffset!==void 0?window.pageXOffset:(document.documentElement||document.body.parentNode||document.body).scrollLeft,e=window.pageYOffset!==void 0?window.pageYOffset:(document.documentElement||document.body.parentNode||document.body).scrollTop;return{x:s,y:e}},ph=(s,e)=>{e.top||e.right||e.bottom||e.left?(s.style.top=e.top,s.style.right=e.right,s.style.bottom=e.bottom,s.style.left=e.left):(s.style.left=e.x+"px",s.style.top=e.y+"px")},Tl=(s,e,t)=>{const n=_d(s);for(let i in n)if(n.hasOwnProperty(i))if(typeof e=="string")n[i]=e+" "+t;else{let r="";for(let a=0,o=e.length;a<o;a+=1)r+=e[a]+" "+t+", ";n[i]=r.slice(0,-2)}return n},jy=(s,e)=>{const t=_d(s);for(let n in t)t.hasOwnProperty(n)&&(t[n]=e);return t},_d=s=>{const e={};return e[s]="",["webkit","Moz","o"].forEach(function(n){e[n+s.charAt(0).toUpperCase()+s.slice(1)]=""}),e},Ka=(s,e)=>{for(let t in e)e.hasOwnProperty(t)&&(s[t]=e[t]);return s},Yy=(s,e)=>{const t={};for(let n in s)s.hasOwnProperty(n)&&e.hasOwnProperty(n)?t[n]=e[n]:s.hasOwnProperty(n)&&(t[n]=s[n]);return t},Qo=(s,e)=>{if(s.length)for(let t=0,n=s.length;t<n;t+=1)e(s[t]);else e(s)},Ky=(s,e,t)=>({x:Math.min(Math.max(s.x,e.x-t),e.x+t),y:Math.min(Math.max(s.y,e.y-t),e.y+t)});var Zy="ontouchstart"in window,Jy=!!window.PointerEvent,Qy=!!window.MSPointerEvent,Ls={touch:{start:"touchstart",move:"touchmove",end:"touchend, touchcancel"},mouse:{start:"mousedown",move:"mousemove",end:"mouseup"},pointer:{start:"pointerdown",move:"pointermove",end:"pointerup, pointercancel"},MSPointer:{start:"MSPointerDown",move:"MSPointerMove",end:"MSPointerUp"}},Qi,Zs={};Jy?Qi=Ls.pointer:Qy?Qi=Ls.MSPointer:Zy?(Qi=Ls.touch,Zs=Ls.mouse):Qi=Ls.mouse;function ti(){}ti.prototype.on=function(s,e){var t=this,n=s.split(/[ ,]+/g),i;t._handlers_=t._handlers_||{};for(var r=0;r<n.length;r+=1)i=n[r],t._handlers_[i]=t._handlers_[i]||[],t._handlers_[i].push(e);return t};ti.prototype.off=function(s,e){var t=this;return t._handlers_=t._handlers_||{},s===void 0?t._handlers_={}:e===void 0?t._handlers_[s]=null:t._handlers_[s]&&t._handlers_[s].indexOf(e)>=0&&t._handlers_[s].splice(t._handlers_[s].indexOf(e),1),t};ti.prototype.trigger=function(s,e){var t=this,n=s.split(/[ ,]+/g),i;t._handlers_=t._handlers_||{};for(var r=0;r<n.length;r+=1)i=n[r],t._handlers_[i]&&t._handlers_[i].length&&t._handlers_[i].forEach(function(a){a.call(t,{type:i,target:t},e)})};ti.prototype.config=function(s){var e=this;e.options=e.defaults||{},s&&(e.options=Yy(e.options,s))};ti.prototype.bindEvt=function(s,e){var t=this;return t._domHandlers_=t._domHandlers_||{},t._domHandlers_[e]=function(){typeof t["on"+e]=="function"?t["on"+e].apply(t,arguments):console.warn('[WARNING] : Missing "on'+e+'" handler.')},Zr(s,Qi[e],t._domHandlers_[e]),Zs[e]&&Zr(s,Zs[e],t._domHandlers_[e]),t};ti.prototype.unbindEvt=function(s,e){var t=this;return t._domHandlers_=t._domHandlers_||{},uh(s,Qi[e],t._domHandlers_[e]),Zs[e]&&uh(s,Zs[e],t._domHandlers_[e]),delete t._domHandlers_[e],this};function Pt(s,e){return this.identifier=e.identifier,this.position=e.position,this.frontPosition=e.frontPosition,this.collection=s,this.defaults={size:100,threshold:.1,color:"white",fadeTime:250,dataOnly:!1,restJoystick:!0,restOpacity:.5,mode:"dynamic",zone:document.body,lockX:!1,lockY:!1,shape:"circle"},this.config(e),this.options.mode==="dynamic"&&(this.options.restOpacity=0),this.id=Pt.id,Pt.id+=1,this.buildEl().stylize(),this.instance={el:this.ui.el,on:this.on.bind(this),off:this.off.bind(this),show:this.show.bind(this),hide:this.hide.bind(this),add:this.addToDom.bind(this),remove:this.removeFromDom.bind(this),destroy:this.destroy.bind(this),setPosition:this.setPosition.bind(this),resetDirection:this.resetDirection.bind(this),computeDirection:this.computeDirection.bind(this),trigger:this.trigger.bind(this),position:this.position,frontPosition:this.frontPosition,ui:this.ui,identifier:this.identifier,id:this.id,options:this.options},this.instance}Pt.prototype=new ti;Pt.constructor=Pt;Pt.id=0;Pt.prototype.buildEl=function(s){return this.ui={},this.options.dataOnly?this:(this.ui.el=document.createElement("div"),this.ui.back=document.createElement("div"),this.ui.front=document.createElement("div"),this.ui.el.className="nipple collection_"+this.collection.id,this.ui.back.className="back",this.ui.front.className="front",this.ui.el.setAttribute("id","nipple_"+this.collection.id+"_"+this.id),this.ui.el.appendChild(this.ui.back),this.ui.el.appendChild(this.ui.front),this)};Pt.prototype.stylize=function(){if(this.options.dataOnly)return this;var s=this.options.fadeTime+"ms",e=jy("borderRadius","50%"),t=Tl("transition","opacity",s),n={};return n.el={position:"absolute",opacity:this.options.restOpacity,display:"block",zIndex:999},n.back={position:"absolute",display:"block",width:this.options.size+"px",height:this.options.size+"px",left:0,marginLeft:-this.options.size/2+"px",marginTop:-this.options.size/2+"px",background:this.options.color,opacity:".5"},n.front={width:this.options.size/2+"px",height:this.options.size/2+"px",position:"absolute",display:"block",left:0,marginLeft:-this.options.size/4+"px",marginTop:-this.options.size/4+"px",background:this.options.color,opacity:".5",transform:"translate(0px, 0px)"},Ka(n.el,t),this.options.shape==="circle"&&Ka(n.back,e),Ka(n.front,e),this.applyStyles(n),this};Pt.prototype.applyStyles=function(s){for(var e in this.ui)if(this.ui.hasOwnProperty(e))for(var t in s[e])this.ui[e].style[t]=s[e][t];return this};Pt.prototype.addToDom=function(){return this.options.dataOnly||document.body.contains(this.ui.el)?this:(this.options.zone.appendChild(this.ui.el),this)};Pt.prototype.removeFromDom=function(){return this.options.dataOnly||!document.body.contains(this.ui.el)?this:(this.options.zone.removeChild(this.ui.el),this)};Pt.prototype.destroy=function(){clearTimeout(this.removeTimeout),clearTimeout(this.showTimeout),clearTimeout(this.restTimeout),this.trigger("destroyed",this.instance),this.removeFromDom(),this.off()};Pt.prototype.show=function(s){var e=this;return e.options.dataOnly||(clearTimeout(e.removeTimeout),clearTimeout(e.showTimeout),clearTimeout(e.restTimeout),e.addToDom(),e.restCallback(),setTimeout(function(){e.ui.el.style.opacity=1},0),e.showTimeout=setTimeout(function(){e.trigger("shown",e.instance),typeof s=="function"&&s.call(this)},e.options.fadeTime)),e};Pt.prototype.hide=function(s){var e=this;if(e.options.dataOnly)return e;if(e.ui.el.style.opacity=e.options.restOpacity,clearTimeout(e.removeTimeout),clearTimeout(e.showTimeout),clearTimeout(e.restTimeout),e.removeTimeout=setTimeout(function(){var t=e.options.mode==="dynamic"?"none":"block";e.ui.el.style.display=t,typeof s=="function"&&s.call(e),e.trigger("hidden",e.instance)},e.options.fadeTime),e.options.restJoystick){const t=e.options.restJoystick,n={};n.x=t===!0||t.x!==!1?0:e.instance.frontPosition.x,n.y=t===!0||t.y!==!1?0:e.instance.frontPosition.y,e.setPosition(s,n)}return e};Pt.prototype.setPosition=function(s,e){var t=this;t.frontPosition={x:e.x,y:e.y};var n=t.options.fadeTime+"ms",i={};i.front=Tl("transition",["transform"],n);var r={front:{}};r.front={transform:"translate("+t.frontPosition.x+"px,"+t.frontPosition.y+"px)"},t.applyStyles(i),t.applyStyles(r),t.restTimeout=setTimeout(function(){typeof s=="function"&&s.call(t),t.restCallback()},t.options.fadeTime)};Pt.prototype.restCallback=function(){var s=this,e={};e.front=Tl("transition","none",""),s.applyStyles(e),s.trigger("rested",s.instance)};Pt.prototype.resetDirection=function(){this.direction={x:!1,y:!1,angle:!1}};Pt.prototype.computeDirection=function(s){var e=s.angle.radian,t=Math.PI/4,n=Math.PI/2,i,r,a;if(e>t&&e<t*3&&!s.lockX?i="up":e>-t&&e<=t&&!s.lockY?i="left":e>-t*3&&e<=-t&&!s.lockX?i="down":s.lockY||(i="right"),s.lockY||(e>-n&&e<n?r="left":r="right"),s.lockX||(e>0?a="up":a="down"),s.force>this.options.threshold){var o={},l;for(l in this.direction)this.direction.hasOwnProperty(l)&&(o[l]=this.direction[l]);var c={};this.direction={x:r,y:a,angle:i},s.direction=this.direction;for(l in o)o[l]===this.direction[l]&&(c[l]=!0);if(c.x&&c.y&&c.angle)return s;(!c.x||!c.y)&&this.trigger("plain",s),c.x||this.trigger("plain:"+r,s),c.y||this.trigger("plain:"+a,s),c.angle||this.trigger("dir dir:"+i,s)}else this.resetDirection();return s};function bt(s,e){var t=this;t.nipples=[],t.idles=[],t.actives=[],t.ids=[],t.pressureIntervals={},t.manager=s,t.id=bt.id,bt.id+=1,t.defaults={zone:document.body,multitouch:!1,maxNumberOfNipples:10,mode:"dynamic",position:{top:0,left:0},catchDistance:200,size:100,threshold:.1,color:"white",fadeTime:250,dataOnly:!1,restJoystick:!0,restOpacity:.5,lockX:!1,lockY:!1,shape:"circle",dynamicPage:!1,follow:!1},t.config(e),(t.options.mode==="static"||t.options.mode==="semi")&&(t.options.multitouch=!1),t.options.multitouch||(t.options.maxNumberOfNipples=1);const n=getComputedStyle(t.options.zone.parentElement);return n&&n.display==="flex"&&(t.parentIsFlex=!0),t.updateBox(),t.prepareNipples(),t.bindings(),t.begin(),t.nipples}bt.prototype=new ti;bt.constructor=bt;bt.id=0;bt.prototype.prepareNipples=function(){var s=this,e=s.nipples;e.on=s.on.bind(s),e.off=s.off.bind(s),e.options=s.options,e.destroy=s.destroy.bind(s),e.ids=s.ids,e.id=s.id,e.processOnMove=s.processOnMove.bind(s),e.processOnEnd=s.processOnEnd.bind(s),e.get=function(t){if(t===void 0)return e[0];for(var n=0,i=e.length;n<i;n+=1)if(e[n].identifier===t)return e[n];return!1}};bt.prototype.bindings=function(){var s=this;s.bindEvt(s.options.zone,"start"),s.options.zone.style.touchAction="none",s.options.zone.style.msTouchAction="none"};bt.prototype.begin=function(){var s=this,e=s.options;if(e.mode==="static"){var t=s.createNipple(e.position,s.manager.getIdentifier());t.add(),s.idles.push(t)}};bt.prototype.createNipple=function(s,e){var t=this,n=t.manager.scroll,i={},r=t.options,a={x:t.parentIsFlex?n.x:n.x+t.box.left,y:t.parentIsFlex?n.y:n.y+t.box.top};if(s.x&&s.y)i={x:s.x-a.x,y:s.y-a.y};else if(s.top||s.right||s.bottom||s.left){var o=document.createElement("DIV");o.style.display="hidden",o.style.top=s.top,o.style.right=s.right,o.style.bottom=s.bottom,o.style.left=s.left,o.style.position="absolute",r.zone.appendChild(o);var l=o.getBoundingClientRect();r.zone.removeChild(o),i=s,s={x:l.left+n.x,y:l.top+n.y}}var c=new Pt(t,{color:r.color,size:r.size,threshold:r.threshold,fadeTime:r.fadeTime,dataOnly:r.dataOnly,restJoystick:r.restJoystick,restOpacity:r.restOpacity,mode:r.mode,identifier:e,position:s,zone:r.zone,frontPosition:{x:0,y:0},shape:r.shape});return r.dataOnly||(ph(c.ui.el,i),ph(c.ui.front,c.frontPosition)),t.nipples.push(c),t.trigger("added "+c.identifier+":added",c),t.manager.trigger("added "+c.identifier+":added",c),t.bindNipple(c),c};bt.prototype.updateBox=function(){var s=this;s.box=s.options.zone.getBoundingClientRect()};bt.prototype.bindNipple=function(s){var e=this,t,n=function(i,r){t=i.type+" "+r.id+":"+i.type,e.trigger(t,r)};s.on("destroyed",e.onDestroyed.bind(e)),s.on("shown hidden rested dir plain",n),s.on("dir:up dir:right dir:down dir:left",n),s.on("plain:up plain:right plain:down plain:left",n)};bt.prototype.pressureFn=function(s,e,t){var n=this,i=0;clearInterval(n.pressureIntervals[t]),n.pressureIntervals[t]=setInterval((function(){var r=s.force||s.pressure||s.webkitForce||0;r!==i&&(e.trigger("pressure",r),n.trigger("pressure "+e.identifier+":pressure",r),i=r)}).bind(n),100)};bt.prototype.onstart=function(s){var e=this,t=e.options,n=s;s=gd(s),e.updateBox();var i=function(r){e.actives.length<t.maxNumberOfNipples?e.processOnStart(r):n.type.match(/^touch/)&&(Object.keys(e.manager.ids).forEach(function(a){if(Object.values(n.touches).findIndex(function(l){return l.identifier===a})<0){var o=[s[0]];o.identifier=a,e.processOnEnd(o)}}),e.actives.length<t.maxNumberOfNipples&&e.processOnStart(r))};return Qo(s,i),e.manager.bindDocument(),!1};bt.prototype.processOnStart=function(s){var e=this,t=e.options,n,i=e.manager.getIdentifier(s),r=s.force||s.pressure||s.webkitForce||0,a={x:s.pageX,y:s.pageY},o=e.getOrCreate(i,a);o.identifier!==i&&e.manager.removeIdentifier(o.identifier),o.identifier=i;var l=function(h){h.trigger("start",h),e.trigger("start "+h.id+":start",h),h.show(),r>0&&e.pressureFn(s,h,h.identifier),e.processOnMove(s)};if((n=e.idles.indexOf(o))>=0&&e.idles.splice(n,1),e.actives.push(o),e.ids.push(o.identifier),t.mode!=="semi")l(o);else{var c=Gr(a,o.position);if(c<=t.catchDistance)l(o);else{o.destroy(),e.processOnStart(s);return}}return o};bt.prototype.getOrCreate=function(s,e){var t=this,n=t.options,i;return/(semi|static)/.test(n.mode)?(i=t.idles[0],i?(t.idles.splice(0,1),i):n.mode==="semi"?t.createNipple(e,s):(console.warn("Coudln't find the needed nipple."),!1)):(i=t.createNipple(e,s),i)};bt.prototype.processOnMove=function(s){var e=this,t=e.options,n=e.manager.getIdentifier(s),i=e.nipples.get(n),r=e.manager.scroll;if(!$y(s)){this.processOnEnd(s);return}if(!i){console.error("Found zombie joystick with ID "+n),e.manager.removeIdentifier(n);return}if(t.dynamicPage){var a=i.el.getBoundingClientRect();i.position={x:r.x+a.left,y:r.y+a.top}}i.identifier=n;var o=i.options.size/2,l={x:s.pageX,y:s.pageY};t.lockX&&(l.y=i.position.y),t.lockY&&(l.x=i.position.x);var c=Gr(l,i.position),h=Wy(l,i.position),d=Jo(h),u=c/o,f={distance:c,position:l},m,_;if(i.options.shape==="circle"?(m=Math.min(c,o),_=Xy(i.position,m,h)):(_=Ky(l,i.position,o),m=Gr(_,i.position)),t.follow){if(c>o){let S=l.x-_.x,M=l.y-_.y;i.position.x+=S,i.position.y+=M,i.el.style.top=i.position.y-(e.box.top+r.y)+"px",i.el.style.left=i.position.x-(e.box.left+r.x)+"px",c=Gr(l,i.position)}}else l=_,c=m;var g=l.x-i.position.x,p=l.y-i.position.y;i.frontPosition={x:g,y:p},t.dataOnly||(i.ui.front.style.transform="translate("+g+"px,"+p+"px)");var v={identifier:i.identifier,position:l,force:u,pressure:s.force||s.pressure||s.webkitForce||0,distance:c,angle:{radian:d,degree:h},vector:{x:g/o,y:-p/o},raw:f,instance:i,lockX:t.lockX,lockY:t.lockY};v=i.computeDirection(v),v.angle={radian:Jo(180-h),degree:180-h},i.trigger("move",v),e.trigger("move "+i.id+":move",v)};bt.prototype.processOnEnd=function(s){var e=this,t=e.options,n=e.manager.getIdentifier(s),i=e.nipples.get(n),r=e.manager.removeIdentifier(i.identifier);i&&(t.dataOnly||i.hide(function(){t.mode==="dynamic"&&(i.trigger("removed",i),e.trigger("removed "+i.id+":removed",i),e.manager.trigger("removed "+i.id+":removed",i),i.destroy())}),clearInterval(e.pressureIntervals[i.identifier]),i.resetDirection(),i.trigger("end",i),e.trigger("end "+i.id+":end",i),e.ids.indexOf(i.identifier)>=0&&e.ids.splice(e.ids.indexOf(i.identifier),1),e.actives.indexOf(i)>=0&&e.actives.splice(e.actives.indexOf(i),1),/(semi|static)/.test(t.mode)?e.idles.push(i):e.nipples.indexOf(i)>=0&&e.nipples.splice(e.nipples.indexOf(i),1),e.manager.unbindDocument(),/(semi|static)/.test(t.mode)&&(e.manager.ids[r.id]=r.identifier))};bt.prototype.onDestroyed=function(s,e){var t=this;t.nipples.indexOf(e)>=0&&t.nipples.splice(t.nipples.indexOf(e),1),t.actives.indexOf(e)>=0&&t.actives.splice(t.actives.indexOf(e),1),t.idles.indexOf(e)>=0&&t.idles.splice(t.idles.indexOf(e),1),t.ids.indexOf(e.identifier)>=0&&t.ids.splice(t.ids.indexOf(e.identifier),1),t.manager.removeIdentifier(e.identifier),t.manager.unbindDocument()};bt.prototype.destroy=function(){var s=this;s.unbindEvt(s.options.zone,"start"),s.nipples.forEach(function(t){t.destroy()});for(var e in s.pressureIntervals)s.pressureIntervals.hasOwnProperty(e)&&clearInterval(s.pressureIntervals[e]);s.trigger("destroyed",s.nipples),s.manager.unbindDocument(),s.off()};function Ot(s){var e=this;e.ids={},e.index=0,e.collections=[],e.scroll=fh(),e.config(s),e.prepareCollections();var t=function(){var i;e.collections.forEach(function(r){r.forEach(function(a){i=a.el.getBoundingClientRect(),a.position={x:e.scroll.x+i.left,y:e.scroll.y+i.top}})})};Zr(window,"resize",function(){dh(t)});var n=function(){e.scroll=fh()};return Zr(window,"scroll",function(){dh(n)}),e.collections}Ot.prototype=new ti;Ot.constructor=Ot;Ot.prototype.prepareCollections=function(){var s=this;s.collections.create=s.create.bind(s),s.collections.on=s.on.bind(s),s.collections.off=s.off.bind(s),s.collections.destroy=s.destroy.bind(s),s.collections.get=function(e){var t;return s.collections.every(function(n){return t=n.get(e),!t}),t}};Ot.prototype.create=function(s){return this.createCollection(s)};Ot.prototype.createCollection=function(s){var e=this,t=new bt(e,s);return e.bindCollection(t),e.collections.push(t),t};Ot.prototype.bindCollection=function(s){var e=this,t,n=function(i,r){t=i.type+" "+r.id+":"+i.type,e.trigger(t,r)};s.on("destroyed",e.onDestroyed.bind(e)),s.on("shown hidden rested dir plain",n),s.on("dir:up dir:right dir:down dir:left",n),s.on("plain:up plain:right plain:down plain:left",n)};Ot.prototype.bindDocument=function(){var s=this;s.binded||(s.bindEvt(document,"move").bindEvt(document,"end"),s.binded=!0)};Ot.prototype.unbindDocument=function(s){var e=this;(!Object.keys(e.ids).length||s===!0)&&(e.unbindEvt(document,"move").unbindEvt(document,"end"),e.binded=!1)};Ot.prototype.getIdentifier=function(s){var e;return s?(e=s.identifier===void 0?s.pointerId:s.identifier,e===void 0&&(e=this.latest||0)):e=this.index,this.ids[e]===void 0&&(this.ids[e]=this.index,this.index+=1),this.latest=e,this.ids[e]};Ot.prototype.removeIdentifier=function(s){var e={};for(var t in this.ids)if(this.ids[t]===s){e.id=t,e.identifier=this.ids[t],delete this.ids[t];break}return e};Ot.prototype.onmove=function(s){var e=this;return e.onAny("move",s),!1};Ot.prototype.onend=function(s){var e=this;return e.onAny("end",s),!1};Ot.prototype.oncancel=function(s){var e=this;return e.onAny("end",s),!1};Ot.prototype.onAny=function(s,e){var t=this,n,i="processOn"+s.charAt(0).toUpperCase()+s.slice(1);e=gd(e);var r=function(o,l,c){c.ids.indexOf(l)>=0&&(c[i](o),o._found_=!0)},a=function(o){n=t.getIdentifier(o),Qo(t.collections,r.bind(null,o,n)),o._found_||t.removeIdentifier(n)};return Qo(e,a),!1};Ot.prototype.destroy=function(){var s=this;s.unbindDocument(!0),s.ids={},s.index=0,s.collections.forEach(function(e){e.destroy()}),s.off()};Ot.prototype.onDestroyed=function(s,e){var t=this;if(t.collections.indexOf(e)<0)return!1;t.collections.splice(t.collections.indexOf(e),1)};const mh=new Ot,bi={create:function(s){return mh.create(s)},factory:mh};class ex{constructor(){this.playerMesh=null,this.input={move:{x:0,y:0},shoot:!1,shootSecondary:!1,autoShoot:!1},this.mousePos={x:0,y:0},this.keys={},this.gyroData={beta:0,gamma:0},this.joystickInput={x:0,y:0},this.chatFocused=!1,this.joystickLeft=null,this.joystickRight=null}init(){window.addEventListener("keydown",e=>{this.keys[e.code]=!0,e.code==="Space"&&(this.input.shoot=!0)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1,e.code==="Space"&&(this.input.shoot=!1)}),window.addEventListener("mousemove",e=>{this.mousePos.x=e.clientX/window.innerWidth*2-1,this.mousePos.y=-(e.clientY/window.innerHeight)*2+1}),window.addEventListener("mousedown",e=>{ve.getState().mouseControls&&(e.button===0&&(this.input.shoot=!0),e.button===2&&(this.input.shootSecondary=!0))}),window.addEventListener("mouseup",e=>{ve.getState().mouseControls&&(e.button===0&&(this.input.shoot=!1),e.button===2&&(this.input.shootSecondary=!1))}),window.addEventListener("contextmenu",e=>{ve.getState().mouseControls&&e.preventDefault()}),window.addEventListener("deviceorientation",e=>{this.gyroData.beta=e.beta||0,this.gyroData.gamma=e.gamma||0}),this.initJoysticks()}setPlayerMesh(e){this.playerMesh=e}setChatFocus(e){this.chatFocused=e}initJoysticks(){const e=document.getElementById("joystick-zone-left"),t=document.getElementById("joystick-zone-right"),n=bi&&bi.create?bi:bi&&bi.default?bi.default:bi;e&&n&&typeof n.create=="function"&&(this.joystickLeft=n.create({zone:e,mode:"dynamic",color:"cyan",size:140,restOpacity:.25}),this.joystickLeft.on("move",(i,r)=>{this.joystickInput=r.vector}),this.joystickLeft.on("end",()=>{this.joystickInput={x:0,y:0}})),t&&n&&typeof n.create=="function"&&(this.joystickRight=n.create({zone:t,mode:"dynamic",color:"magenta",size:140,restOpacity:.25}),this.joystickRight.on("move",(i,r)=>{this.input.shoot=r.distance>.1}),this.joystickRight.on("end",()=>{this.input.shoot=!1}))}update(){if(this.chatFocused)return this.input.move.x=0,this.input.move.y=0,this.input.shoot=!1,this.input;this.input.move.x=0,this.input.move.y=0,this.keys.KeyW||this.keys.ArrowUp?this.input.move.y=1:(this.keys.KeyS||this.keys.ArrowDown)&&(this.input.move.y=-1),this.keys.KeyA||this.keys.ArrowLeft?this.input.move.x=-1:(this.keys.KeyD||this.keys.ArrowRight)&&(this.input.move.x=1),(this.joystickInput.x!==0||this.joystickInput.y!==0)&&(this.input.move.x=this.joystickInput.x,this.input.move.y=this.joystickInput.y);const e=ve.getState();if(e.gyroEnabled){let n=0,i=0;const r=screen.orientation&&screen.orientation.angle||window.orientation||0;if(r===0||r===180)n=this.gyroData.gamma*.05,i=this.gyroData.beta*.05;else{const a=r===90?1:-1;n=Math.max(-1,Math.min(1,this.gyroData.beta*.05*a)),i=Math.max(-1,Math.min(1,-this.gyroData.gamma*.05*a))}Math.abs(n)>.05&&(this.input.move.x=n),Math.abs(i)>.05&&(this.input.move.y=i)}if(e.mouseControls&&this.playerMesh){const t={x:45,y:20},n=this.mousePos.x*t.x*1.2,i=this.mousePos.y*t.y*1.2,r=n-this.playerMesh.position.x,a=i-this.playerMesh.position.y;this.input.move.x=Ho.clamp(r*2,-1,1),this.input.move.y=Ho.clamp(a*2,-1,1)}return this.input}}const Al={spaceforce:{id:"spaceforce",name:"United Terran SpaceForce",icon:"🛡️",description:"The official military arm of the Terran Coalition. Focuses on order and orbital safety.",color:"#06f9f9",allies:["dsi","atlantic"],enemies:["crimson","draconian"],subFactions:[{id:"orbital_guard",name:"Orbital Guard",specialty:"Planetary Defense",perk:"20% Shield Recharge"},{id:"frontier_scouts",name:"Frontier Scouts",specialty:"Long Range Recon",perk:"15% Speed Boost"}],benefits:"Access to military-grade hulls and discounted repairs at HQ.",risks:"Strict engagement protocols; loss of standing for attacking neutrals.",gamification:{bountyMultiplier:1,marketMultiplier:1,spawnModifier:0,rewardMultiplier:1,spawnBias:0,priceBias:0,reputationDecay:.01}},asgardian:{id:"asgardian",name:"Asgardian Vanguard",icon:"⚡",description:"A heavy-weapons conglomerate focused on kinetic superiority and ancient Norse tradition.",color:"#fbbf24",allies:["atlantic"],enemies:["helix","draconian"],subFactions:[{id:"valkyrie_corps",name:"Valkyrie Corps",specialty:"Precision Strikes",perk:"25% Secondary Damage"},{id:"einherjar_heavy",name:"Einherjar Heavy",specialty:"Capital Sieges",perk:"20% Armor Integrity"}],benefits:"Deep discounts on Heavy/Kinetic systems.",risks:"Targeted by Helix Syndicate hackers and Draconian hunters.",gamification:{bountyMultiplier:1.1,marketMultiplier:.95,spawnModifier:.05,rewardMultiplier:1.05,spawnBias:.04,priceBias:-.05,reputationDecay:.012}},helix:{id:"helix",name:"Helix Syndicate",icon:"🐍",description:"Trans-stellar corporate entity specializing in biotech, cybernetics, and EW.",color:"#22c55e",allies:["crimson"],enemies:["dsi","asgardian"],subFactions:[{id:"neuro_lab",name:"Neuro-Link Lab",specialty:"Pilot Augmentation",perk:"15% Fire Rate"},{id:"shadow_runners",name:"Shadow Runners",specialty:"Corporate Sabotage",perk:"30% Jamming Radius"}],benefits:"Exclusive access to experimental AI command buffers.",risks:"Legal pursuit by DSI; higher black market prices due to notoriety.",gamification:{bountyMultiplier:1.2,marketMultiplier:1.15,spawnModifier:-.05,rewardMultiplier:1.15,spawnBias:-.02,priceBias:.12,reputationDecay:.02}},dsi:{id:"dsi",name:"Deep Space Intelligence",icon:"👁️",description:"The Coalition intelligence agency. Operates in the shadows to prevent systemic collapse.",color:"#a855f7",allies:["spaceforce"],enemies:["helix","crimson"],subFactions:[{id:"ghost_unit",name:"Ghost Unit",specialty:"Infiltration",perk:"40% Radar Stealth"},{id:"oracle_net",name:"Oracle Network",specialty:"Predictive Analysis",perk:"15% Auto-Evasion"}],benefits:"Early warning of threat spawns; identifies elite bounties.",risks:'Disliked by corporate entities; often assigned "suicide" intel missions.',gamification:{bountyMultiplier:1.05,marketMultiplier:1,spawnModifier:-.1,rewardMultiplier:1.02,spawnBias:-.08,priceBias:0,reputationDecay:.008}},crimson:{id:"crimson",name:"The Crimson Void",icon:"🏴‍☠️",description:"A lawless collection of pirates, deserters, and rim-world rebels.",color:"#ef4444",allies:["helix"],enemies:["spaceforce","dsi","asgardian","atlantic"],subFactions:[{id:"void_raiders",name:"Void Raiders",specialty:"Hit and Run",perk:"50% Loot Bonus"},{id:"iron_sabres",name:"Iron Sabres",specialty:"Mercenary Ops",perk:"20% Primary Damage"}],benefits:"Highest sell prices for salvaged gear; no regulations.",risks:"Bounty hunters from all other factions will spawn regularly.",gamification:{bountyMultiplier:1.5,marketMultiplier:1.4,spawnModifier:.25,rewardMultiplier:1.4,spawnBias:.25,priceBias:.35,reputationDecay:.03}},atlantic:{id:"atlantic",name:"Atlantic Federation",icon:"🌎",description:"Civilian federation focusing on trade, logistics and humanitarian corridors.",color:"#3b82f6",allies:["spaceforce","asgardian"],enemies:["crimson"],subFactions:[{id:"merchant_guild",name:"Merchant Guild",specialty:"Trade",perk:"10% Market Prices"},{id:"civ_defense",name:"Civil Defense",specialty:"Escort",perk:"10% Shield Support"}],benefits:"Stable markets and lower repair costs at civilian docks.",risks:"Limited access to black ops hardware.",gamification:{bountyMultiplier:.9,marketMultiplier:.9,spawnModifier:-.05,rewardMultiplier:.95,spawnBias:-.03,priceBias:-.1,reputationDecay:.005}},builders:{id:"builders",name:"Ancient Builders",icon:"🏛️",description:"Mysterious precursor custodians; control relic caches and prototype artifacts.",color:"#ffffff",allies:[],enemies:[],subFactions:[{id:"archon_custodians",name:"Archon Custodians",specialty:"Relic Safeguard",perk:"Unlocks Precursor Codex"}],benefits:"Access to rare artifacts; occasional event missions yield massive score bonuses.",risks:"Relic hunts attract all factions.",gamification:{bountyMultiplier:2,marketMultiplier:3,spawnModifier:.5,rewardMultiplier:3,spawnBias:.5,priceBias:2,reputationDecay:.001}}};function Cl(s){return s>75?{label:"Exalted",discount:.3,threat:0,gamification:{bountyMultiplier:1.5,marketMultiplier:.85,spawnModifier:-.25}}:s>25?{label:"Friendly",discount:.1,threat:.05,gamification:{bountyMultiplier:1.2,marketMultiplier:.95,spawnModifier:-.1}}:s>-25?{label:"Neutral",discount:0,threat:.1,gamification:{bountyMultiplier:1,marketMultiplier:1,spawnModifier:0}}:s>-75?{label:"Unfriendly",discount:-.2,threat:.3,gamification:{bountyMultiplier:.9,marketMultiplier:1.1,spawnModifier:.2}}:{label:"Hostile",discount:-.5,threat:.6,gamification:{bountyMultiplier:.7,marketMultiplier:1.4,spawnModifier:.5}}}const el=Object.freeze(Object.defineProperty({__proto__:null,FACTIONS:Al,getPoliticalStandingEffect:Cl},Symbol.toStringTag,{value:"Module"}));function Hs(s,e="info",t={}){try{if(window.toast&&typeof window.toast[e]=="function"){window.toast[e](s,t);return}const n=document.createElement("div");n.innerText=`[${e.toUpperCase()}] ${s}`,n.style.cssText="position:fixed;right:16px;bottom:16px;background:#062626;color:#fff;padding:8px 12px;border-radius:6px;z-index:99999;font-family:Orbitron, sans-serif;",document.body.appendChild(n),setTimeout(()=>n.remove(),t.durationMs||3500)}catch{console.log(`${e}: ${s}`)}}class tx{constructor(){this.listingsContainer=null,this.inventoryContainer=null,this.balanceDisplay=null,this.currentFilter="all",this.searchTerm="",this.unsubscribeMarket=null}init(){this.listingsContainer=document.getElementById("market-listings"),this.inventoryContainer=document.getElementById("inventory-list"),this.balanceDisplay=document.getElementById("market-balance");const e=document.getElementById("close-market-btn");e&&e.addEventListener("click",()=>this.close());const t=document.getElementById("market-search");t&&t.addEventListener("input",i=>{this.searchTerm=i.target.value,this.loadListings()});const n=document.getElementById("restore-purchases-btn");n&&n.addEventListener("click",()=>{Hs("Synchronizing with Coalition Data Vault... Simulation assets restored.","info"),this.loadMarketData()}),El("market-filter-btn","active",i=>{this.currentFilter=i,this.loadListings()})}async open(){Di("market-modal",!0),await this.loadMarketData(),this.unsubscribeMarket&&this.unsubscribeMarket(),this.unsubscribeMarket=Be.subscribeMarketListings(e=>{this.handleMarketUpdate(e)})}close(){Di("market-modal",!1),this.unsubscribeMarket&&(this.unsubscribeMarket(),this.unsubscribeMarket=null)}async handleMarketUpdate(e){if(!this.listingsContainer)return;const{matchesMarketFilter:t}=await mn(async()=>{const{matchesMarketFilter:i}=await Promise.resolve().then(()=>gh);return{matchesMarketFilter:i}},void 0,import.meta.url),n=e.filter(i=>t(i,this.currentFilter,this.searchTerm));this.renderListings(n)}async loadMarketData(){try{const e=await Be.getAccount();this.balanceDisplay&&(this.balanceDisplay.innerText=e.balance),ve.dispatch({type:Ce.SET_CREDITS,payload:e.balance}),await this.loadListings(),await this.loadInventory()}catch(e){console.error("Market Load Error:",e)}}async loadListings(){if(this.listingsContainer)try{const e=await Be.getMarketListings();if(!e||e.length<3){await Be.seedMarket();return}const{matchesMarketFilter:t}=await mn(async()=>{const{matchesMarketFilter:i}=await Promise.resolve().then(()=>gh);return{matchesMarketFilter:i}},void 0,import.meta.url),n=e.filter(i=>t(i,this.currentFilter,this.searchTerm));this.renderListings(n)}catch(e){console.error("Market Listings Error",e),this.listingsContainer.innerHTML='<div style="color:#f00; padding:20px;">Market Offline. Database Error.</div>'}}renderListings(e){if(this.listingsContainer.innerHTML="",e.length===0){this.listingsContainer.innerHTML='<div style="color:#555; padding:20px; text-align:center; font-size:12px;">No systems match current filters or search term.</div>';return}e.forEach(t=>{const n=Pi(t.item_data,{price:t.price,actionText:`BUY FOR ${t.price} UNI`,onAction:()=>this.handlePurchase(t),imageUtil:Kr});this.listingsContainer.appendChild(n)})}async handlePurchase(e){try{const t=await Be.getFactionStandings(),n=e.seller_id||"spaceforce",i=t[n]||0,r=Cl(i);if(i<-50){const a=e.seller?.split(" ")[0].toUpperCase()||"FACTION";throw new Error(`${a} EMBARGO: You are barred from purchasing hardware from this source.`)}await Be.purchaseListing(e.id),await Be.updateFactionStanding(n,5),Hs(`Purchase successful: ${e.item_data?.name||"item"}`,"success"),await this.loadMarketData(),window.game&&await window.game.loadUserData()}catch(t){Hs(`Purchase failed: ${t.message}`,"error")}}async loadInventory(){if(!this.inventoryContainer)return;const e=await Be.getInventory();if(this.inventoryContainer.innerHTML="",e.length===0){this.inventoryContainer.innerHTML='<div style="color:#555; padding:10px; font-size:12px;">Storage empty. Acquire systems via Depot above.</div>';return}e.forEach(t=>{const n=Pi(t.item_data,{actionText:"LIST FOR SALE",actionClass:"sell-item-btn",imageUtil:Kr,onAction:async()=>{const i=prompt(`Establish market price for ${t.item_data.name} in UNI credits:`,"100");if(i&&!isNaN(i)&&parseInt(i)>0)try{await Be.createListing(t.id,parseInt(i)),this.loadMarketData(),window.game&&window.game.loadUserData()}catch(r){alert(`Listing failed: ${r.message}`)}}});n.style.height="260px",n.style.minWidth="180px",this.inventoryContainer.appendChild(n)})}}const tl=[{id:"E1",code:"AB",title:"Airman Basic",tier:"Enlisted",minScore:0,color:"#9ca3af",patch:"▢",medals:0,pins:0,description:"Basic entry-level rank. Focusing on foundational orbital flight training.",gamification:{creditsMultiplier:1,scoreMultiplier:1,unlocks:[]}},{id:"E2",code:"A1C",title:"Airman First Class",tier:"Enlisted",minScore:2e3,color:"#cbd5e1",patch:"▢▢",medals:0,pins:1,description:"Demonstrated proficiency in standard patrol maneuvers.",gamification:{creditsMultiplier:1.02,scoreMultiplier:1.01,unlocks:["basic_market_access"]}},{id:"E3",code:"SrA",title:"Senior Airman",tier:"Enlisted",minScore:5e3,color:"#e2e8f0",patch:"▢▢▢",medals:0,pins:2,description:"Experienced pilot capable of leading reconnaissance sorties.",gamification:{creditsMultiplier:1.05,scoreMultiplier:1.03,unlocks:["inventory_slot_1"]}},{id:"E4",code:"Spc4",title:"Specialist 4",tier:"Enlisted",minScore:12e3,color:"#94a3b8",patch:"▲",medals:1,pins:2,description:"Technical expert in specialized spacecraft systems.",gamification:{creditsMultiplier:1.08,scoreMultiplier:1.05,unlocks:["advanced_repair_discount"]}},{id:"E5",code:"Sgt",title:"Sergeant",tier:"NCO",minScore:25e3,color:"#22c55e",patch:"▲▲",medals:1,pins:3,description:"The backbone of the squadron. Leads tactical fireteams.",gamification:{creditsMultiplier:1.12,scoreMultiplier:1.07,unlocks:["squad_comm_slot"]}},{id:"E6",code:"TSgt",title:"Tech Sergeant",tier:"NCO",minScore:45e3,color:"#4ade80",patch:"▲▲▲",medals:2,pins:3,description:"Master of electronic warfare and fleet technical readiness.",gamification:{creditsMultiplier:1.18,scoreMultiplier:1.1,unlocks:["ew_discount","priority_market_listings"]}},{id:"E7",code:"MSgt",title:"Master Sergeant",tier:"NCO",minScore:75e3,color:"#16a34a",patch:"◆",medals:2,pins:4,description:"Senior non-commissioned officer overseeing wing operations.",gamification:{creditsMultiplier:1.25,scoreMultiplier:1.15,unlocks:["extra_inventory_slot"]}},{id:"O1",code:"2LT",title:"Second Lieutenant",tier:"Officer",minScore:12e4,color:"#38bdf8",patch:"★",medals:3,pins:4,description:"Entry-level commissioned officer. Commencing leadership of small flights.",gamification:{creditsMultiplier:1.3,scoreMultiplier:1.2,unlocks:["officer_market_access"]}},{id:"O2",code:"1LT",title:"First Lieutenant",tier:"Officer",minScore:18e4,color:"#0ea5e9",patch:"★★",medals:3,pins:5,description:"Seasoned combat leader with multiple confirmed mission successes.",gamification:{creditsMultiplier:1.4,scoreMultiplier:1.25,unlocks:["reduced_bounty_penalty"]}},{id:"O3",code:"CPT",title:"Captain",tier:"Officer",minScore:26e4,color:"#0284c7",patch:"★★★",medals:4,pins:5,description:"Squadron Commander. Responsible for mission-critical deployments.",gamification:{creditsMultiplier:1.6,scoreMultiplier:1.35,unlocks:["command_bonus_missions"]}},{id:"O4",code:"MAJ",title:"Major",tier:"Officer",minScore:38e4,color:"#facc15",patch:"★◆",medals:4,pins:6,description:"Tactical analyst and high-orbit deployment coordinator.",gamification:{creditsMultiplier:1.8,scoreMultiplier:1.5,unlocks:["increased_market_visibility"]}},{id:"O5",code:"LTC",title:"Lieutenant Colonel",tier:"Officer",minScore:55e4,color:"#fbbf24",patch:"★★◆",medals:5,pins:6,description:"Battalion-level commander managing multi-sector campaigns.",gamification:{creditsMultiplier:2,scoreMultiplier:1.7,unlocks:["elite_contracts"]}},{id:"O6",code:"COL",title:"Colonel",tier:"Officer",minScore:8e5,color:"#eab308",patch:"★★★◆",medals:5,pins:7,description:"Regimental leader. Commands entire Delta units.",gamification:{creditsMultiplier:2.2,scoreMultiplier:1.9,unlocks:["command_market_influence"]}},{id:"O7",code:"BG",title:"Brigadier General",tier:"Flag",minScore:12e5,color:"#f97316",patch:"✦",medals:6,pins:7,description:"First-tier Flag Officer. Strategic oversight of planetary defense.",gamification:{creditsMultiplier:2.5,scoreMultiplier:2.1,unlocks:["flagship_contracts"]}},{id:"O8",code:"MG",title:"Major General",tier:"Flag",minScore:18e5,color:"#fb923c",patch:"✦✦",medals:6,pins:8,description:"Force projection expert. Manages deep-space battle groups.",gamification:{creditsMultiplier:3,scoreMultiplier:2.4,unlocks:["strategic_bounties"]}},{id:"O9",code:"LTG",title:"Lieutenant General",tier:"Flag",minScore:26e5,color:"#f97316",patch:"✦✦✦",medals:7,pins:8,description:"High Command member. Architect of galactic security protocols.",gamification:{creditsMultiplier:3.5,scoreMultiplier:2.8,unlocks:["global_market_discount"]}},{id:"O10",code:"GEN",title:"Fleet General",tier:"Flag",minScore:4e6,color:"#ea580c",patch:"✦✦✦✦",medals:8,pins:9,description:"The pinnacle of military achievement. Supreme Fleet authority.",gamification:{creditsMultiplier:4,scoreMultiplier:3.2,unlocks:["fleet_commander_rewards"]}},{id:"CINC",code:"CINC",title:"Commander in Chief",tier:"Supreme",minScore:8e6,color:"#fde047",patch:"✪✪✪",medals:12,pins:12,description:"The President of the United Terran Coalition. The ultimate authority over all SpaceForce assets.",gamification:{creditsMultiplier:5,scoreMultiplier:4,unlocks:["creator_channel","legendary_contracts"]}}];function yd(s={}){const e=Number(s.totalScore||0),t=Number(s.highScore||0),n=Math.max(e,t);let i=tl[0];for(const r of tl)if(n>=r.minScore)i=r;else break;return i}const xd=[{id:"orbital",name:"Orbital Warfare",code:"DELTA-9",icon:"🎯",effect:"Kinetic bombardment and heavy strike platforms.",imagePath:"assets/images/categories/asset_category_orbital.png",classification:"SECRET",category:"TECH WING"},{id:"electronic",name:"Electronic Warfare",code:"DELTA-3",icon:"📡",effect:"Signal denial, jamming, and EM pulse technology.",imagePath:"assets/images/categories/asset_category_electronic.png",classification:"SECRET",category:"TECH WING"},{id:"navigation",name:"Navigation Warfare",code:"DELTA-8",icon:"🦈",effect:"Advanced propulsion and GPS spoofing systems.",imagePath:"assets/images/categories/asset_category_navigation.png",classification:"CONFIDENTIAL",category:"TECH WING"},{id:"cyber",name:"Cyber Warfare",code:"DELTA-6",icon:"💻",effect:"Digital infiltration and virus injection protocols.",imagePath:"assets/images/categories/asset_category_cyber.png",classification:"TOP SECRET",category:"TECH WING"},{id:"sda",name:"Domain Awareness",code:"DELTA-2",icon:"👁️",effect:"Stealth detection and long-range orbital recon.",imagePath:"assets/images/categories/asset_category_sda.png",classification:"SECRET",category:"TECH WING"},{id:"missile",name:"Missile Warning",code:"DELTA-4",icon:"🛡️",effect:"Early warning systems and point-defense shields.",imagePath:"assets/images/categories/asset_category_missile.png",classification:"CONFIDENTIAL",category:"TECH WING"},{id:"comms",name:"Satellite Comms",code:"DELTA-8",icon:"🛰️",effect:"Secure constellation mesh-link and signal relay.",imagePath:"assets/images/categories/asset_category_comms.png",classification:"UNCLASSIFIED",category:"TECH WING"}],vd=[{id:"sys_omega_core",name:"OMEGA Singularity Core",designation:"AN/SLQ-99(V)1",category:"Core Processing",slot:"Core System",classification:"TOP SECRET",code:"999",icon:"☄️",effect:"+60% Fire Rate, +30% Damage",imagePath:"assets/images/systems/sys_omega_core.png",specs:{manufacturer:"Void Dynamics",power:"12.0 MW",mass:"450 kg",reliability:"94.2% MTBF"},gamification:{bountyMultiplier:1.6,marketMultiplier:1.2,spawnModifier:.15}},{id:"hull_vanguard_plus",name:"VANGUARD-X Frame",designation:"HULL-PRT-X",category:"Ship Hull",slot:"Hull",classification:"SECRET",code:"909",icon:"🏗️",effect:"Balanced +30% Hull Integrity, Sleek Profile",imagePath:"assets/images/aliens/asset_alien_vanguard.png",specs:{manufacturer:"SpaceForce R&D",power:"Passive",mass:"1,500 kg",reliability:"99.9% MTBF"},shipConfig:{type:"interceptor"},gamification:{bountyMultiplier:1.1,marketMultiplier:1,spawnModifier:-.02}},{id:"sys_aegis_7",name:"AEGIS-7 Multi-Core",designation:"AN/SLQ-7(V)3",category:"Core Processing",slot:"Core System",classification:"SECRET",code:"047",icon:"🧠",effect:"+40% Fire Rate, +15% Recharge Rate",imagePath:"assets/images/systems/sys_aegis_7.png",specs:{manufacturer:"Lockheed Martin Space",power:"2.4 MW",mass:"850 kg",reliability:"99.7% MTBF"},gamification:{bountyMultiplier:1.15,marketMultiplier:.98,spawnModifier:.02}},{id:"sys_odin_kd",name:"ODIN Kinetic Driver",designation:"M-870 KEW System",category:"Orbital Strike Weapon",slot:"Core System",classification:"TOP SECRET",code:"112",icon:"🎯",effect:"Unlocks Orbital Strike Capability",imagePath:"assets/images/gallery/orbital warfare.jpg",specs:{manufacturer:"Raytheon Technologies",power:"8.5 MW Peak",mass:"1,200 kg",reliability:"98.2% MTBF"}},{id:"sys_viper_ew",name:"VIPER EW Suite",designation:"AN/ALQ-249(V)1",category:"Electronic Warfare",slot:"Core System",classification:"SECRET",code:"089",icon:"📡",effect:"Jamming Radius +50%, Enemy Lock -30%",imagePath:"assets/images/gallery/serpents.jpg",specs:{manufacturer:"Northrop Grumman",power:"1.8 MW",mass:"420 kg",reliability:"99.1% MTBF"}},{id:"ammo_plasma",name:"Plasma Cell Crate",designation:"AMC-PL-02",category:"Ammunition",slot:"Ammo Type",classification:"CONFIDENTIAL",code:"A02",icon:"📦",effect:"Primary Fire: +25% Damage, Green Tracers",imagePath:"assets/images/gallery/7.jpg",specs:{manufacturer:"Sol Munitions",count:"1,000 Units",mass:"120 kg",projectile:"High-Energy Plasma"}},{id:"ammo_ion",name:"Ion Core Crate",designation:"AMC-ION-05",category:"Ammunition",slot:"Ammo Type",classification:"SECRET",code:"A05",icon:"⚡",effect:"Primary Fire: Lowers Enemy Speed, Blue Tracers",imagePath:"assets/images/gallery/serpents.jpg",specs:{manufacturer:"Tesla Orbital",count:"800 Units",mass:"150 kg",projectile:"Charged Ions"}},{id:"ammo_vortex",name:"Vortex Shredder Crate",designation:"AMC-VX-09",category:"Ammunition",slot:"Ammo Type",classification:"TOP SECRET",code:"A09",icon:"🌀",effect:"Primary Fire: Small Area Damage, Blue Tracers",imagePath:"assets/images/effects/ammo_vortex.png",specs:{manufacturer:"Void Dynamics",count:"500 Units",mass:"200 kg",projectile:"Miniature Singularity"}},{id:"sub_iridium_plate",name:"Iridium Hull Plating",designation:"SUB-ARM-01",category:"Subsystem Upgrade",slot:"Subsystem",classification:"CONFIDENTIAL",code:"S01",icon:"💎",effect:"Armor Integrity +25%, Damage Mitigation +10%",imagePath:"assets/images/gallery/sentile.jpg",rarity:"Uncommon",specs:{manufacturer:"Vulcan Foundries",power:"Passive",mass:"340 kg",reliability:"99.9% MTBF"}},{id:"sub_flux_capacitor",name:"Flux Energy Capacitor",designation:"SUB-PWR-04",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"S04",icon:"🔋",effect:"Shield Recharge Rate +30%, Boost Cooldown -15%",imagePath:"assets/images/gallery/space comms.jpg",rarity:"Rare",specs:{manufacturer:"Tesla Orbital",power:"0.8 MW Draw",mass:"120 kg",reliability:"98.5% MTBF"}},{id:"sub_chrome_nozzle",name:"Hyper-Flow Injectors",designation:"SUB-PROP-09",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"S09",icon:"🔥",effect:"Max Speed +20%, Maneuverability +15%",imagePath:"assets/images/gallery/spaceforce sharks.jpg",rarity:"Rare",specs:{manufacturer:"Cochrane Propulsion",power:"1.2 MW Draw",mass:"85 kg",reliability:"97.2% MTBF"}},{id:"gen_void_barrier",name:"Void Barrier Gen",designation:"SHD-V2",category:"Defensive Systems",slot:"Shield Generator",classification:"SECRET",code:"S2",icon:"🛡️",effect:"+60% Shield Capacity",imagePath:"assets/images/gallery/orbital warfare.jpg",specs:{manufacturer:"Aegis Dynamics",power:"4.5 MW",mass:"300 kg",reliability:"99.9% MTBF"}},{id:"gen_pulsar",name:"Pulsar Shield",designation:"SHD-PUL-01",category:"Defensive Systems",slot:"Shield Generator",classification:"CONFIDENTIAL",code:"P01",icon:"✨",effect:"+30% Shield Capacity, Fast Recharge",imagePath:"assets/images/gallery/space comms.jpg",specs:{manufacturer:"Raytheon",power:"3.2 MW",mass:"200 kg",reliability:"98.5% MTBF"}},{id:"eng_warp_drive",name:"Warp-Pulse Drive",designation:"ENG-WP-04",category:"Propulsion",slot:"Engine System",classification:"SECRET",code:"W04",icon:"🚀",effect:"+40% Speed, +20% Maneuverability",imagePath:"assets/images/systems/eng_warp_drive.png",specs:{manufacturer:"Cochrane Propulsion",power:"10 MW",mass:"600 kg",reliability:"95% MTBF"}},{id:"tac_oracle",name:"Oracle Targeter",designation:"TAC-ORC-9",category:"Targeting",slot:"Tactical Suite",classification:"TOP SECRET",code:"T99",icon:"🎯",effect:"+50% Critical Damage",imagePath:"assets/images/gallery/ghosts.jpg",specs:{manufacturer:"DSI Black Ops",power:"1.5 MW",mass:"50 kg",reliability:"100% MTBF"}},{id:"avi_link",name:"Neuro-Link Interface",designation:"AVI-NX-1",category:"Avionics",slot:"Avionics",classification:"SECRET",code:"A01",icon:"🧠",effect:"+20% Fire Rate, Auto-Aim Assist",imagePath:"assets/images/aliens/asset_alien_nordic.png",specs:{manufacturer:"Helix Biotech",power:"0.5 MW",mass:"10 kg",reliability:"99.2% MTBF"}},{id:"hull_titan",name:"TITAN Heavy Hull",designation:"HULL-HVY-9",category:"Ship Hull",slot:"Hull",classification:"SECRET",code:"901",icon:"⛴️",effect:"Unlocks Bomber Class (High Armor, Low Speed)",imagePath:"assets/images/gallery/orbital warfare.jpg",specs:{manufacturer:"Ironworks Inc",power:"Passive",mass:"4,500 kg",reliability:"99.9% MTBF"},shipConfig:{type:"bomber"}},{id:"hull_spectre",name:"SPECTRE Stealth Hull",designation:"HULL-STL-X",category:"Ship Hull",slot:"Hull",classification:"TOP SECRET",code:"902",icon:"✈️",effect:"Unlocks Scout Class (High Speed, Low Armor)",imagePath:"assets/images/gallery/ghosts.jpg",specs:{manufacturer:"Void Works",power:"Passive",mass:"800 kg",reliability:"98.5% MTBF"},shipConfig:{type:"scout"}},{id:"hull_vanguard",name:"VANGUARD Prototype",designation:"HULL-PRT-0",category:"Ship Hull",slot:"Hull",classification:"SECRET",code:"905",icon:"🚀",effect:"Unlocks Prototype Model (Balanced Stats)",imagePath:"assets/images/gallery/spaceforce sharks.jpg",specs:{manufacturer:"SpaceForce R&D",power:"Passive",mass:"1,200 kg",reliability:"99.0% MTBF"},shipConfig:{type:"interceptor"}},{id:"sys_sentinel_array",name:"SENTINEL Scan Array",designation:"AN/APY-12(V)4",category:"Intelligence Systems",slot:"Core System",classification:"SECRET",code:"204",icon:"👁️",effect:"+20% Damage, +15% Score Multiplier",imagePath:"assets/images/systems/sys_sentinel_array.png",specs:{manufacturer:"DSI Black Ops",power:"1.2 MW",mass:"320 kg",reliability:"99.9% MTBF"}},{id:"sys_thor_strike",name:"THOR Hammer Link",designation:"M-990 KEW-II",category:"Orbital Strike System",slot:"Core System",classification:"TOP SECRET",code:"888",icon:"🔨",effect:"+50% Damage, Unlocks Thor's Hammer Protocol",imagePath:"assets/images/gallery/orbital warfare.jpg",specs:{manufacturer:"Asgardian Vanguard",power:"12 MW Peak",mass:"2,100 kg",reliability:"97.5% MTBF"}},{id:"sub_quantum_buffer",name:"Quantum Reality Anchor",designation:"SUB-QNT-01",category:"Subsystem Upgrade",slot:"Subsystem",classification:"TOP SECRET",code:"S77",icon:"⚛️",rarity:"Epic",effect:"Grants Auto-Evasion, +10% Shield Cap",imagePath:"assets/images/systems/sub_quantum_anchor.png",specs:{manufacturer:"Builders Foundation",power:"Sub-Spatial",mass:"0.01 kg",reliability:"Unknown"}},{id:"sub_cryo_core",name:"Cryo-Liquid Cooler",designation:"SUB-THRM-05",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"S22",icon:"❄️",rarity:"Rare",effect:"+35% Fire Rate, Prevents Heat Decay",imagePath:"assets/images/gallery/5.jpg",specs:{manufacturer:"Helix Lab-6",power:"0.5 MW",mass:"180 kg",reliability:"98.8% MTBF"}},{id:"sub_stellar_sail",name:"Solar-Wind Injector",designation:"SUB-PROP-X1",category:"Subsystem Upgrade",slot:"Subsystem",classification:"CONFIDENTIAL",code:"S99",icon:"⛵",rarity:"Uncommon",effect:"+25% Speed, +20% Maneuverability",imagePath:"assets/images/backgrounds/2.webp",specs:{manufacturer:"Cochrane Propulsion",power:"Ambient",mass:"45 kg",reliability:"99.5% MTBF"}},{id:"sub_plasma_collector",name:"Plasma Fuel Funnel",designation:"SUB-ECON-02",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"M01",icon:"🔋",rarity:"Rare",effect:"+40% UNI Credit Multiplier, -5% Max Speed",imagePath:"assets/images/systems/sub_plasma_collector.png",specs:{manufacturer:"Crimson Salvage Corp",power:"0.2 MW",mass:"90 kg",reliability:"94.0% MTBF"}},{id:"sys_hyper_processor",name:"Hyper-Tasking CPU",designation:"AN/UYK-88",category:"Core Processing",slot:"Core System",classification:"TOP SECRET",code:"CPU-X",icon:"🧠",effect:"+25% Score Multiplier, +10% Fire Rate",imagePath:"assets/images/systems/sys_hyper_processor.png",specs:{manufacturer:"Void Dynamics",power:"5.5 MW",mass:"12 kg",reliability:"99.99% MTBF"}},{id:"sub_neutron_plating",name:"Neutron Hull Plating",designation:"SUB-HULL-12",category:"Subsystem Upgrade",slot:"Subsystem",classification:"CONFIDENTIAL",code:"S12",icon:"🛡️",rarity:"Common",effect:"+30% Armor Integrity, +10% Score Multiplier",imagePath:"assets/images/systems/sub_neutron_plating.png",specs:{manufacturer:"Vulcan Foundries",power:"Passive",mass:"400 kg",reliability:"100% MTBF"}},{id:"sub_nebula_shield",name:"Ionized Dust Shroud",designation:"SUB-DEF-44",category:"Subsystem Upgrade",slot:"Subsystem",classification:"SECRET",code:"S44",icon:"🌫️",rarity:"Rare",effect:"+25% Shield Capacity, -10% Speed",imagePath:"assets/images/backgrounds/4.avif",specs:{manufacturer:"Deep Space R&D",power:"2.1 MW",mass:"650 kg",reliability:"98.2% MTBF"}},{id:"mkt_holo_trade_orb",name:"Holo-Trade Orb",designation:"MKT-HTO-01",category:"Market Exclusive",slot:"Subsystem",classification:"CONFIDENTIAL",code:"M01",icon:"🟢",rarity:"Epic",effect:"Grants temporary market price visibility and +10% sell value for 3 sorties",imagePath:"assets/images/market/market_holo_trade_orb.png",specs:{manufacturer:"Mercury Exchange",power:"Passive",mass:"0.8 kg",reliability:"99.0% MTBF"}},{id:"mkt_ancient_relic",name:"Precursor Relic Shard",designation:"MKT-PRS-07",category:"Artifact",slot:"Subsystem",classification:"TOP SECRET",code:"M07",icon:"🔶",rarity:"Legendary",effect:"Unlocks a hidden Codex entry and grants +50% score for 60s once per mission",imagePath:"assets/images/market/market_precursor_relic.png",specs:{provenance:"Unknown",power:"Unknown",mass:"0.02 kg",condition:"Stable (Ancient tech)"}},{id:"mkt_ai_core",name:"Ledger AI Core (Limited)",designation:"MKT-AIC-03",category:"Utility",slot:"Avionics",classification:"SECRET",code:"M03",icon:"🤖",rarity:"Rare",effect:"Increases credits multiplier by +30% and provides brief AI hints in Hangar",imagePath:"assets/images/market/market_ai_core.png",specs:{manufacturer:"Helix Syndicate (Black Ops)",power:"0.4 MW",mass:"6 kg",reliability:"97.5% MTBF"}}],nx=Object.freeze(Object.defineProperty({__proto__:null,TECH_CATEGORIES:xd,militarySystems:vd},Symbol.toStringTag,{value:"Module"}));class vs{constructor(e){this.modalId=e}async open(){Di(this.modalId,!0),await this.load()}close(){Di(this.modalId,!1)}async load(){}}function ix(s,{useHueGradient:e=!0,colors:t=null,size:n={width:"100%",height:"12px"}}={}){const i=document.createElement("div");if(e){const r=s*70%360;i.style.cssText=`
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
        `}return i}function Md(s,{gridCols:e=4,gap:t="4px",maxWidth:n="160px",useHueGradient:i=!0,colors:r=null}={}){const a=document.createElement("div");a.style.cssText=`
        display: grid;
        grid-template-columns: repeat(${e}, 1fr);
        gap: ${t};
        max-width: ${n};
    `;for(let o=0;o<s;o++){const l=ix(o,{useHueGradient:i,colors:r});a.appendChild(l)}return a}function sx(s,{gap:e="6px",size:t="10px"}={}){const n=document.createElement("div");n.style.cssText=`
        display: flex;
        gap: ${e};
        flex-wrap: wrap;
    `;for(let i=0;i<s;i++){const r=document.createElement("div");r.style.cssText=`
            width: ${t};
            height: ${t};
            border-radius: 50%;
            background: radial-gradient(circle at 30% 30%, #fff 0%, #ffd700 50%, #b8860b 100%);
            box-shadow: 0 1px 2px rgba(0,0,0,0.5);
        `,n.appendChild(r)}return n}const Pr={updateTitle(s,e){s&&(s.innerText=e.title,s.style.color=e.color)},updatePatch(s,e){s&&(s.innerText=e.patch,s.style.color=e.color,s.style.textShadow=`0 0 15px ${e.color}`)},updateMedals(s,e){if(!s)return;if(s.innerHTML="",e.medals===0){s.innerHTML='<span style="color:#444; font-size:10px;">NO MEDALS AWARDED</span>';return}const t=Md(e.medals,{useHueGradient:!0});s.appendChild(t)},updatePins(s,e){if(!s)return;if(s.innerHTML="",e.pins===0){s.innerHTML='<span style="color:#444; font-size:10px;">NO CAMPAIGN PINS</span>';return}const t=sx(e.pins);s.appendChild(t)}};class rx extends vs{constructor(){super("codex-modal")}async load(){await this.loadCodexSections()}async loadCodexSections(){const e=[{id:"codex-ranks",path:"src/ui/codex-ranks.html",after:()=>this.renderRankGrid()},{id:"codex-systems",path:"src/ui/codex-systems.html",after:()=>this.renderSystemsGrid("all")},{id:"codex-factions",path:"src/ui/codex-factions.html"},{id:"codex-xenology",path:"src/ui/codex-xenology.html"}];for(const t of e){const n=document.getElementById(t.id);if(n)try{const i=await fetch(t.path).then(r=>r.text());n.innerHTML=i,t.after&&t.after()}catch(i){console.error(`Failed to load codex file: ${t.path}`,i)}}El("codex-tab","active",t=>{document.querySelectorAll(".codex-section").forEach(r=>r.style.display="none");const i=document.getElementById(`codex-${t}`);i&&(i.style.display="block")}),document.addEventListener("click",t=>{if(t.target.classList.contains("codex-system-filter")){const n=t.target;document.querySelectorAll(".codex-system-filter").forEach(a=>a.classList.remove("active")),n.classList.add("active");const r=n.getAttribute("data-filter");this.renderSystemsGrid(r)}})}renderSystemsGrid(e="all"){const t=document.getElementById("codex-system-grid");if(!t)return;t.innerHTML="",vd.filter(i=>e==="all"?!0:e==="main"?!i.category.includes("Subsystem")&&!i.category.includes("Hull"):e==="subsystem"?i.category.includes("Subsystem"):e==="hull"?i.category.includes("Hull"):!0).forEach(i=>{const r=Pi(i,{actionText:"ANALYZE",imageUtil:Kr});t.appendChild(r)})}renderRankGrid(){const e=document.getElementById("rank-grid");e&&(e.innerHTML="",tl.forEach(t=>{const n=document.createElement("div");n.classList.add("card-base","rank-card"),n.style.cssText=`
                border-left: 4px solid ${t.color};
                display: flex;
                flex-direction: column;
                gap: 12px;
                transition: transform 0.2s, background 0.2s;
                position: relative;
                overflow: hidden;
            `;const i=Md(t.medals,{gridCols:5,gap:"2px",maxWidth:"100%",useHueGradient:!1,colors:["#f00","#00f","#ff0","#0f0","#f0f"]}),r=document.createElement("div");r.style.cssText="display:flex; justify-content:space-between; align-items:start;";const a=document.createElement("div"),o=document.createElement("div");o.style.cssText=`font-size:10px; color:${t.color}; font-weight:bold; text-transform:uppercase; letter-spacing:1px;`,o.innerText=`${t.tier} // ${t.code}`;const l=document.createElement("div");l.style.cssText="font-size:18px; color:#fff; font-weight:bold; margin-top:2px;",l.innerText=t.title,a.appendChild(o),a.appendChild(l);const c=document.createElement("div");c.style.cssText=`font-size:32px; color:${t.color}; text-shadow:0 0 10px ${t.color}66;`,c.innerText=t.patch,r.appendChild(a),r.appendChild(c);const h=document.createElement("div");h.style.cssText="color:#888; font-size:12px; line-height:1.4; min-height:3em;",h.innerText=t.description||"";const d=document.createElement("div");d.style.cssText="display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:8px; border-top:1px solid rgba(255,255,255,0.05);";const u=document.createElement("div");u.style.cssText="font-size:10px; color:#0ff; font-family:monospace;",u.innerText=`REQ: ${t.minScore.toLocaleString()}`,d.appendChild(u),d.appendChild(i),n.appendChild(r),n.appendChild(h),n.appendChild(d),e.appendChild(n)}))}}function ax(s,e,t,{clear:n=!0,gridClass:i="grid-container",emptyMessage:r="No items to display"}={}){if(s){if(n&&(s.innerHTML=""),e.length===0){s.innerHTML=`<div style="color:#888; text-align:center; padding:40px; font-style:italic;">${r}</div>`;return}i&&s.classList.add(i),e.forEach(a=>{try{const o=t(a);o&&s.appendChild(o)}catch(o){console.error("GridRenderer: Error rendering item",a,o)}})}}function ox(s,e,t,{clear:n=!0,emptyMessage:i="No entries to display",spacing:r="8px"}={}){ax(s,e,t,{clear:n,gridClass:"list-container",emptyMessage:i}),s&&r&&(s.style.display="flex",s.style.flexDirection="column",s.style.gap=r)}function lx(s,{rankColor:e="#888",highlightTopN:t=3}={}){const{rank:n,label:i,value:r}=s;let a=e;n===1&&(a="#ffd700"),n===2&&(a="#c0c0c0"),n===3&&(a="#cd7f32");const o=document.createElement("div");o.style.cssText=`
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 24px;
        background: rgba(22,47,47,${n<=t?"0.6":"0.3"});
        border: 1px solid rgba(255,255,255,0.1);
        border-left: 3px solid ${a};
        border-radius: 4px;
        transition: background 0.2s;
    `;const l=document.createElement("div");l.style.cssText="display: flex; align-items: center; gap: 20px;";const c=document.createElement("div");c.style.cssText=`font-size: 24px; font-weight: bold; color: ${a}; min-width: 40px;`,c.innerText=`#${n}`;const h=document.createElement("div");h.style.cssText="color: #fff; font-size: 18px; font-weight: 500;",h.innerText=i,l.appendChild(c),l.appendChild(h);const d=document.createElement("div");return d.style.cssText="color: #0ff; font-size: 24px; font-weight: bold;",d.innerText=r,o.appendChild(l),o.appendChild(d),o.addEventListener("mouseenter",()=>{o.style.background=`rgba(22,47,47,${n<=t?"0.8":"0.5"})`}),o.addEventListener("mouseleave",()=>{o.style.background=`rgba(22,47,47,${n<=t?"0.6":"0.3"})`}),o}class cx extends vs{constructor(){super("leaderboard-modal")}async load(){await this.loadGlobalLeaderboard()}async loadGlobalLeaderboard(){const e=document.getElementById("global-leaderboard");if(e){e.innerHTML='<div style="color:#0ff; text-align:center; padding:40px;">Loading...</div>';try{const n=(await Be.getAllScores()).slice(0,20);ox(e,n,(i,r)=>{const a=r+1;return lx({rank:a,label:i.username,value:i.score.toLocaleString()})},{emptyMessage:"No missions recorded yet. Fly a sortie to appear on the Top Pilots board."})}catch(t){console.error("Failed to load leaderboard:",t),e.innerHTML='<div style="color:#ff0055; text-align:center; padding:40px;">Failed to load leaderboard</div>'}}}}function Sd(s,e,{text:t=!1,html:n=!1,styles:i=null,classList:r=null,attributes:a=null,format:o=null}={}){const l=document.getElementById(s);if(!l)return console.warn(`Element with id "${s}" not found`),null;let c=e;return o&&typeof o=="function"&&(c=o(e)),n?l.innerHTML=c:t||typeof c=="string"?l.innerText=c:typeof c=="number"&&(l.innerText=c.toLocaleString()),i&&Object.assign(l.style,i),r&&(Array.isArray(r.add)&&l.classList.add(...r.add),Array.isArray(r.remove)&&l.classList.remove(...r.remove),typeof r.toggle=="string"&&l.classList.toggle(r.toggle)),a&&Object.entries(a).forEach(([h,d])=>{d===null?l.removeAttribute(h):l.setAttribute(h,d)}),l}function hx(s,{format:e="number",styles:t=null}={}){const n=i=>{switch(e){case"number":return typeof i=="number"?i.toLocaleString():i;case"percentage":return`${i}%`;case"currency":return`${i.toLocaleString()} UNI`;default:return i}};Object.entries(s).forEach(([i,r])=>{Sd(i,r,{text:!0,format:n,styles:t})})}class dx extends vs{constructor(){super("profile-modal")}async load(){await this.loadProfileStats()}async loadProfileStats(){try{const e=await Be.getUserStats(),t=yd(e);Pr.updateTitle(document.getElementById("rank-title"),t),Pr.updatePatch(document.getElementById("rank-patch"),t),Pr.updateMedals(document.getElementById("rank-medals"),t),Pr.updatePins(document.getElementById("rank-pins"),t),hx({"stat-total-games":e.totalGames||0,"stat-high-score":e.highScore||0,"stat-total-kills":e.totalKills||0,"stat-total-score":e.totalScore||0},{format:"number"});const n=await Be.getAccount();Sd("pilot-credits-modal",n.balance,{format:a=>a.toLocaleString()});const i=await Be.getInventory(),r=document.getElementById("pilot-inventory-list");r&&(r.innerHTML="",i.length===0?r.innerHTML='<div style="color:#555; font-style:italic;">No upgrades installed. Visit the Market.</div>':i.forEach(a=>{const o=document.createElement("div");o.classList.add("card-base","card-hover"),o.innerHTML=`
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div style="font-size:20px;">${a.item_data?.icon||"📦"}</div>
                                <div style="overflow:hidden;">
                                    <div class="text-primary" style="font-size:12px; font-weight:bold; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${a.item_data?.name||"System"}</div>
                                    <div class="text-muted" style="font-size:10px;">${a.item_data?.category||"Upgrade"}</div>
                                </div>
                            </div>
                        `,r.appendChild(o)}))}catch(e){console.error("Failed to load profile stats:",e)}}}class ux{constructor(e){this.game=e}init(){const e=document.getElementById("settings-btn"),t=document.getElementById("settings-modal"),n=document.getElementById("close-settings"),i=document.getElementById("camera-btn"),r=document.getElementById("leaderboard-toggle-btn"),a=document.getElementById("gyro-toggle"),o=document.getElementById("touch-toggle"),l=document.getElementById("mouse-toggle"),c=document.getElementById("brightness-slider"),h=document.getElementById("crt-toggle"),d=document.getElementById("bloom-toggle"),u=(m,_)=>{if(!m)return;const g=ve.getState();m.innerText=g[_]?"ON":"OFF",m.classList.toggle("active",!!g[_])};if(e&&t&&e.addEventListener("click",()=>{console.log("Settings button clicked"),t.classList.add("open")}),n&&t&&n.addEventListener("click",()=>t.classList.remove("open")),i&&this.game&&typeof this.game.toggleCameraMode=="function"&&i.addEventListener("click",()=>this.game.toggleCameraMode()),r&&r.addEventListener("click",()=>{const m=document.getElementById("leaderboard");if(!m)return;const _=m.style.display==="block";m.style.display=_?"none":"block",m.dataset.open=(!_).toString()}),a&&a.addEventListener("click",()=>{console.log("Gyro toggle pressed"),this.handleGyroToggle()}),o&&o.addEventListener("click",()=>{ve.dispatch({type:Ce.TOGGLE_TOUCH}),u(o,"touchControls")}),l&&l.addEventListener("click",()=>{ve.dispatch({type:Ce.TOGGLE_MOUSE}),u(l,"mouseControls")}),u(a,"gyroEnabled"),u(o,"touchControls"),u(l,"mouseControls"),c){if(this.game.rendererManager){c.value=this.game.rendererManager.renderer.toneMappingExposure;const m=document.getElementById("brightness-value");m&&(m.innerText=c.value)}c.addEventListener("input",m=>{const _=parseFloat(m.target.value),g=document.getElementById("brightness-value");g&&(g.innerText=_.toFixed(2)),this.game.rendererManager&&this.game.rendererManager.setBrightness(_)})}h&&(h.addEventListener("click",()=>{const m=document.querySelector(".crt-static-overlay"),_=document.querySelector(".scanline-moving");m.style.display!=="none"?(m.style.display="none",_.style.display="none",h.innerText="OFF",h.classList.remove("active")):(m.style.display="block",_.style.display="block",h.innerText="ON",h.classList.add("active"))}),h.classList.add("active"),h.innerText="ON"),d&&(d.addEventListener("click",()=>{if(this.game.rendererManager){const m=!this.game.rendererManager.bloomPass.enabled;this.game.rendererManager.toggleBloom(m),d.innerText=m?"ON":"OFF",d.classList.toggle("active",m)}}),this.game.rendererManager&&(this.game.rendererManager.toggleBloom(!0),d.innerText="ON",d.classList.add("active")));const f=document.getElementById("restore-settings-btn");f&&f.addEventListener("click",()=>{confirm("Reset simulation parameters to factory standards?")&&location.reload()})}handleGyroToggle(){ve.getState().gyroAvailable?ve.dispatch({type:Ce.TOGGLE_GYRO}):typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"?DeviceOrientationEvent.requestPermission().then(t=>{t==="granted"&&(ve.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0}),ve.dispatch({type:Ce.TOGGLE_GYRO}))}).catch(console.error):(ve.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0}),ve.dispatch({type:Ce.TOGGLE_GYRO}))}}class fx extends vs{constructor(){super("factions-modal")}async open(){const e=await Be.getSubFaction();e&&mn(async()=>{const{store:t,actions:n}=await Promise.resolve().then(()=>ja);return{store:t,actions:n}},void 0,import.meta.url).then(({store:t,actions:n})=>{t.dispatch({type:n.SET_SUBFACTION,payload:e})}),await super.open()}async load(){await this.loadFactions()}async loadFactions(){const e=document.getElementById("faction-list");if(!e)return;const t=await Be.getFactionStandings(),i=(await mn(async()=>{const{store:o}=await Promise.resolve().then(()=>ja);return{store:o}},void 0,import.meta.url)).store.getState().subFaction;e.innerHTML="",Object.values(Al).forEach(o=>{const l=t[o.id]||0,c=Cl(l),h=document.createElement("div");h.style.cssText=`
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
            `,e.appendChild(h)}),e.querySelectorAll(".join-sub-btn").forEach(o=>{o.onclick=async l=>{const c=l.currentTarget.getAttribute("data-faction"),h=l.currentTarget.getAttribute("data-sub"),d=l.currentTarget.getAttribute("data-perk"),u={factionId:c,subId:h,perk:d};await Be.saveSubFaction(u);const{store:f,actions:m}=await mn(async()=>{const{store:_,actions:g}=await Promise.resolve().then(()=>ja);return{store:_,actions:g}},void 0,import.meta.url);if(f.dispatch({type:m.SET_SUBFACTION,payload:u}),this.loadFactions(),window.game&&window.game.player){const _=Object.values(f.getState().equipped).filter(Boolean);window.game.player.applyLoadout(_,u)}}});const a=document.getElementById("political-news");if(a){const o=["SpaceForce increases patrols in Crimson-adjacent sectors. Tensions high.","Helix Syndicate stock surges following 'unexplained' DSI data breach.","Asgardian Vanguard signs mutual defense pact with Atlantic Federation.","Rumors of Ancient technology discovery causing a diplomatic scramble.","Crimson Void raiders spotted near Saturn Belt; civilian vessels warned."];a.innerText=`"${o[Math.floor(Math.random()*o.length)]}"`}}}function bd(s,e,t=""){const n=(s.item_data?.category||"").toLowerCase(),i=(s.item_data?.name||"").toLowerCase(),r=(t||"").toLowerCase();if(r&&!i.includes(r)&&!n.includes(r))return!1;if(e==="all")return!0;const a={orbital:()=>n.includes("orbital")||i.includes("odin")||i.includes("thor")||n.includes("strike"),electronic:()=>n.includes("electronic")||n.includes("electromagnetic")||i.includes("viper")||i.includes("serpent"),cyber:()=>n.includes("cyber")||i.includes("chimera")||i.includes("oracle"),navigation:()=>n.includes("navigation")||n.includes("propulsion")||i.includes("shark")||i.includes("warp"),sda:()=>n.includes("space domain")||n.includes("stealth")||n.includes("recon")||i.includes("ghost")||i.includes("argus"),missile:()=>n.includes("missile")||n.includes("warning")||i.includes("sentinel")||i.includes("aegis"),comms:()=>n.includes("satellite")||n.includes("communications")||i.includes("constellation")||i.includes("phoenix"),hull:()=>n.includes("hull")||i.includes("hull"),subsystem:()=>n.includes("subsystem")};return a[e]?a[e]():!0}const gh=Object.freeze(Object.defineProperty({__proto__:null,matchesMarketFilter:bd},Symbol.toStringTag,{value:"Module"}));class px extends vs{constructor(){super("loadout-modal"),this.scene=null,this.camera=null,this.renderer=null,this.shipMesh=null,this.loader=new cd,this.currentSlot=null,this.tempEquipped={},this.currentPage="dashboard",this.overrideActive=!1,this.currentCategoryFilter="all"}async load(){this.tempEquipped={...ve.getState().equipped},this.initPreview(),this.setupNavigation(),this.setupOverrideToggle(),this.renderSlots(),this.updatePreviewStats(),this.updateBalance(),this.switchPage("dashboard")}close(){if(super.close(),this.renderer){this.renderer.dispose();const e=document.getElementById("ship-preview-container");e&&(e.innerHTML=""),this.renderer=null}}initPreview(){const e=document.getElementById("ship-preview-container");if(!e||this.renderer)return;this.scene=new Hh,this.camera=new qt(40,e.clientWidth/e.clientHeight,.1,1e3),this.camera.position.set(12,6,12),this.camera.lookAt(0,0,0),this.renderer=new ad({antialias:!0,alpha:!0}),this.renderer.setSize(e.clientWidth,e.clientHeight),this.renderer.setPixelRatio(window.devicePixelRatio),e.appendChild(this.renderer.domElement);const t=new Wo(16777215,.8);this.scene.add(t);const n=new xt(65535,2.5);n.position.set(5,15,5),this.scene.add(n),this.updateShipPreview();const i=()=>{this.renderer&&(requestAnimationFrame(i),this.shipMesh&&(this.shipMesh.rotation.y+=.005),this.renderer.render(this.scene,this.camera))};i()}setupNavigation(){document.querySelectorAll(".designer-nav-item[data-target]").forEach(i=>{i.onclick=()=>{const r=i.getAttribute("data-target");this.switchPage(r)}});const t=document.getElementById("commit-loadout-btn");t&&(t.onclick=async()=>{ve.dispatch({type:Ce.SET_EQUIPPED,payload:this.tempEquipped}),await Be.saveEquipped(this.tempEquipped),this.close(),window.game&&window.game.player&&window.game.player.applyLoadout(Object.values(this.tempEquipped).filter(Boolean))});const n=document.getElementById("close-loadout-btn");n&&(n.onclick=()=>this.close())}switchPage(e){if(!document.getElementById("designer-pages-host"))return;const n=["dashboard","slots","inventory","market","config"];document.querySelectorAll(".designer-nav-item[data-target]").forEach(r=>{r.getAttribute("data-target")===e?r.classList.add("active"):r.classList.remove("active")}),n.forEach(r=>{const a=document.getElementById(`designer-page-${r}`);a&&(a.classList.remove("active","page-left","page-right"),r===e?a.classList.add("active"):n.indexOf(r)<n.indexOf(e)?a.classList.add("page-left"):a.classList.add("page-right"))}),this.currentPage=e,e==="inventory"&&this.renderInventory(),e==="market"&&this.renderMarket(),e==="config"&&this.renderDetailedConfig()}renderSlots(){document.getElementById("designer-pages-host");const e=document.getElementById("designer-page-slots");if(!e)return;e.querySelectorAll(".loadout-slot-box").forEach(n=>{const i=n.getAttribute("data-slot"),r=this.tempEquipped[i],a=n.querySelector(".slot-content"),o=n.querySelector(".slot-image");r?(a.innerText=r.item_data.name.toUpperCase(),a.style.color="#0ff",n.style.borderColor="#0ff",o&&r.item_data.imagePath&&(o.style.display="block",o.style.backgroundImage=`url(${r.item_data.imagePath})`)):(a.innerText="EMPTY",a.style.color="#555",n.style.borderColor="#333",o&&(o.style.display="none")),n.onclick=()=>{this.currentSlot=i;const l=document.getElementById("active-slot-hint");l&&(l.innerText=`INTEGRATION: ${i.toUpperCase()}`),this.switchPage("inventory")}})}async renderInventory(){const e=document.getElementById("designer-inventory-list");if(!e)return;e.innerHTML="";const n=(ve.getState().inventory||[]).filter(r=>this.isItemValidForSlot(r.item_data,this.currentSlot));n.length===0&&(e.innerHTML=`<div style="color:#555; text-align:center; padding:40px; border:1px dashed #333; font-size:10px;">NO COMPATIBLE ${this.currentSlot?.toUpperCase()} MODULES IN STORAGE.</div>`);const i=(r=0)=>`<div style="position:absolute; top:8px; right:8px; background:rgba(0,0,0,0.6); padding:4px 6px; border-radius:4px; font-size:10px; color:#ffdd57; box-shadow:0 0 6px rgba(255,221,87,0.12);">LV ${r}</div>`;for(const r of n){const a=r.upgrade_level||0,o=document.createElement("div");o.style.position="relative",o.style.marginBottom="15px";const l=Pi(r.item_data,{actionText:"INSTALL",imageUtil:Kr,onAction:()=>{this.tempEquipped[this.currentSlot]=r,this.renderSlots(),this.updateShipPreview(),this.updatePreviewStats(),this.switchPage("slots");const m=document.getElementById("component-schematic-view"),_=document.getElementById("schematic-image"),g=document.getElementById("schematic-label");r.item_data.imagePath&&(m.style.display="flex",_.style.backgroundImage=`url(${r.item_data.imagePath})`,g.innerText=r.item_data.name.toUpperCase())}});l.style.height="240px",l.style.pointerEvents="auto",o.appendChild(l);const c=document.createElement("div");c.innerHTML=i(a),c.style.pointerEvents="none",o.appendChild(c);const h=document.createElement("div");h.style.display="flex",h.style.gap="8px",h.style.marginTop="8px",h.style.justifyContent="flex-end";const d=document.createElement("button");d.className="toggle-btn",d.style.padding="6px 10px",d.style.fontSize="10px",d.innerText="UPGRADE",d.onclick=async m=>{m.stopPropagation();try{const _=(r.upgrade_level||0)+1;r.id?(await Be.socket.collection("inventory").update(r.id,{...r,upgrade_level:_}),await this.refreshData(),await this.renderInventory(),this.updatePreviewStats(),alert(`Upgraded ${r.item_data.name} to LV ${_}`)):(r.upgrade_level=_,c.innerHTML=i(_),this.updatePreviewStats())}catch(_){console.error("Upgrade failed",_),alert("Upgrade failed: "+(_.message||"unknown"))}};const u=document.createElement("button");u.className="toggle-btn",u.style.padding="6px 10px",u.style.fontSize="10px",u.innerText="INSPECT",u.onclick=m=>{m.stopPropagation();const _=`${r.item_data.name}
Category: ${r.item_data.category}
Effect: ${r.item_data.effect}
Upgrade Level: ${r.upgrade_level||0}`;Hs(_,"info",{durationMs:5e3})},h.appendChild(u),h.appendChild(d);const f=document.createElement("div");f.style.display="flex",f.style.justifyContent="flex-end",f.style.marginTop="8px",f.appendChild(h),o.appendChild(f),e.appendChild(o)}}async renderMarket(){const e=document.getElementById("designer-market-list");if(!e)return;e.innerHTML='<div style="color:#0ff; padding:20px; font-size:10px;">SCANNING DEPOT FREQUENCIES...</div>';const t=await Be.getMarketListings();e.innerHTML="";const n=(i=0)=>`<div style="position:absolute; top:8px; right:8px; background:rgba(0,0,0,0.6); padding:4px 6px; border-radius:4px; font-size:10px; color:#ffdd57; box-shadow:0 0 6px rgba(255,221,87,0.12);">LV ${i}</div>`;if(this.currentCategoryFilter==="all")xd.forEach(i=>{const r=Pi(i,{actionText:"ACCESS WING",onAction:()=>{this.currentCategoryFilter=i.id,this.renderMarket()}});r.style.height="200px",r.style.marginBottom="15px",e.appendChild(r)});else{const i=document.createElement("button");i.className="toggle-btn",i.style.width="100%",i.style.marginBottom="15px",i.innerText="← BACK TO WINGS",i.onclick=()=>{this.currentCategoryFilter="all",this.renderMarket()},e.appendChild(i),t.filter(a=>bd(a,this.currentCategoryFilter)).forEach(a=>{const o=document.createElement("div");o.style.position="relative",o.style.marginBottom="15px";const l=Pi(a.item_data,{price:a.price,actionText:`ACQUIRE (${a.price})`,onAction:async()=>{try{await Be.purchaseListing(a.id)&&(await this.refreshData(),this.renderMarket())}catch(m){alert(m.message)}}});l.style.height="240px",o.appendChild(l);const c=document.createElement("div"),h=a.upgrade_level||0;c.innerHTML=n(h),c.style.pointerEvents="none",o.appendChild(c);const d=document.createElement("div");d.style.display="flex",d.style.justifyContent="flex-end",d.style.gap="8px",d.style.marginTop="8px";const u=document.createElement("button");u.className="toggle-btn",u.style.padding="6px 10px",u.style.fontSize="10px",u.innerText="INSPECT",u.onclick=m=>{m.stopPropagation(),alert(`${a.item_data.name}

Effect: ${a.item_data.effect}
Price: ${a.price} UNI`)};const f=document.createElement("button");f.className="toggle-btn",f.style.padding="6px 10px",f.style.fontSize="10px",f.innerText="PREVIEW",f.onclick=m=>{m.stopPropagation(),Hs(`Previewing ${a.item_data.name} in the designer preview.`,"info"),this.isItemValidForSlot(a.item_data,"hull")&&(this.tempEquipped.hull={item_data:a.item_data},this.updateShipPreview(),this.updatePreviewStats())},d.appendChild(u),d.appendChild(f),o.appendChild(d),e.appendChild(o)})}}renderDetailedConfig(){const e=document.getElementById("detailed-analysis-list");e&&(e.innerHTML='<p style="color:#888; font-size:10px;">Performing hull integrity sweep...</p>',setTimeout(()=>{this.updatePreviewStats()},500))}async refreshData(){const e=await Be.getAccount(),t=await Be.getInventory();ve.dispatch({type:Ce.SET_CREDITS,payload:e.balance}),ve.dispatch({type:Ce.SET_INVENTORY,payload:t}),this.updateBalance()}updateBalance(){const e=document.getElementById("designer-market-balance");e&&(e.innerText=ve.getState().credits.toLocaleString())}isItemValidForSlot(e,t){if(!e||!t)return!1;const n=e.slot||"";return t==="hull"?n==="Hull":t==="core"?n==="Core System":t==="ammo"?n==="Ammo Type":t==="engine"?n==="Engine System":t==="shields"?n==="Shield Generator":t==="tactical"?n==="Tactical Suite":t==="cockpit"?n==="Avionics":t==="sub1"||t==="sub2"?n==="Subsystem":!1}async updateShipPreview(){this.shipMesh&&this.scene.remove(this.shipMesh),this.shipMesh=new Jt,this.scene.add(this.shipMesh);const t=this.tempEquipped.hull?.item_data?.shipConfig?.type||"interceptor";try{const n={bomber:16733491,scout:3399167,interceptor:65535},i=n[t]||n.interceptor,r=await Ko("/models/interceptor.glb",{tint:i,scaleTarget:6}).catch(()=>Ko("/s.gltf",{tint:i,scaleTarget:6}));if(!r)throw new Error("No model returned from loadAndPrepare");r.rotation.y=Math.PI,r.traverse(a=>{a.isMesh&&a.material&&(a.material=a.material.clone?a.material.clone():a.material,a.material.emissive=a.material.emissive||new me(i),a.material.emissiveIntensity=a.material.emissiveIntensity||.5)}),this.shipMesh.add(r),document.getElementById("preview-ship-name").innerText=`${t.toUpperCase()} CLASS`}catch(n){console.error("Preview failed",n)}}updatePreviewStats(){const e=document.getElementById("preview-ship-stats"),t=document.getElementById("detailed-analysis-list");if(!e)return;let n=100,i=100,r=100,a=40,o=25;const l=this.tempEquipped.hull?.item_data?.shipConfig?.type||"interceptor";l==="bomber"&&(n-=20,i+=50,r+=20,a+=30,o+=10),l==="scout"&&(n+=30,i-=20,a-=10,o+=20),Object.values(this.tempEquipped).forEach(d=>{if(!d||d.item_data?.slot==="Hull")return;const u=d.item_data.effect||"",f=m=>ud(u||"",m,15);n+=f("Speed")+f("Maneuverability"),i+=f("Shield")+f("Armor Integrity"),r+=f("Damage"),a+=5,o+=8}),this.overrideActive&&(r*=1.4,n*=1.2,a*=2.5,o*=1.5,i*=.8);const c=(d,u,f)=>`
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
        `;e.innerHTML=h,t&&(t.innerHTML=h)}setupOverrideToggle(){const e=document.getElementById("modular-override-toggle");e&&(e.onclick=()=>{if(this.overrideActive=!this.overrideActive,e.innerText=this.overrideActive?"ACTIVE":"OFFLINE",e.classList.toggle("active",this.overrideActive),e.style.background=this.overrideActive?"rgba(255,0,255,0.2)":"rgba(255,0,255,0.05)",this.updatePreviewStats(),this.shipMesh){const t=this.overrideActive?16711935:65535;this.shipMesh.traverse(n=>{n.isMesh&&n.material&&(n.material.emissive.set(t),n.material.emissiveIntensity=this.overrideActive?1.5:.5)})}})}}class mx extends vs{constructor(){super("logs-modal"),this.project=null}async init(){const e=document.getElementById("open-logs-btn"),t=document.getElementById("close-logs-btn"),n=document.getElementById("post-log-btn"),i=document.getElementById("refresh-logs-btn");e&&(e.onclick=()=>this.open()),t&&(t.onclick=()=>this.close()),n&&(n.onclick=()=>this.postNewLog()),i&&(i.onclick=()=>this.loadLogs()),window.websim.addEventListener("comment:created",r=>{document.getElementById("logs-modal").style.display==="block"&&this.loadLogs()})}async load(){await this.loadLogs()}async postNewLog(){try{const e=prompt("COALITION SUPPORT (Optional): Enter UNI amount to tip the development fleet (min 10) or leave blank for standard log.",""),t=e?parseInt(e):0;await window.websim.postComment({content:"",credits:t>=10?t:0})}catch(e){console.error("Log Post failed",e)}}async loadLogs(){const e=document.getElementById("logs-feed-list");if(e)try{this.project||(this.project=await window.websim.getCurrentProject());const i=(await(await fetch(`/api/v1/projects/${this.project.id}/comments?first=20`)).json()).comments.data;if(e.innerHTML="",i.length===0){e.innerHTML='<div class="text-center py-20 text-gray-600 uppercase text-xs tracking-widest">No log entries found. Be the first to report.</div>';return}i.forEach(r=>{const a=r.comment,o=new Date(a.created_at).toLocaleDateString(),l=a.card_data?.type==="tip_comment",c=a.card_data?.credits_spent||0,h=document.createElement("div");h.className="glass-panel p-4 border-l-2 mb-4 hover:bg-white/5 transition-all",h.style.borderColor=l?"#facc15":"#06f9f933",h.innerHTML=`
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
                `,e.appendChild(h)})}catch(t){console.error("Load Logs Error",t),e.innerHTML='<div class="text-red-500 py-10 text-center text-xs">COMMUNICATION LINK FAILURE</div>'}}}function gx(s,e=null){const t={};return Object.entries(s).forEach(([n,i])=>{const r=document.getElementById(n);if(!r){console.warn(`bindElements: Element with id "${n}" not found`);return}t[n]=r,Object.entries(i).forEach(([a,o])=>{try{let l;if(typeof o=="string"&&e)if(typeof e[o]=="function")l=e[o].bind(e);else{console.warn(`bindElements: Method "${o}" not found on context`);return}else if(typeof o=="function")l=e?o.bind(e):o;else{console.warn(`bindElements: Invalid handler for ${n}.${a}`);return}r.addEventListener(a,l)}catch(l){console.error(`bindElements: Error binding ${a} to ${n}:`,l)}})}),t}function _x(s,e=null){const t={};return Object.entries(s).forEach(([n,i])=>{t[n]={click:i}}),gx(t,e)}function _h(s,e,t,n){const i=document.getElementById(s);return i?(i.addEventListener(t,r=>{const a=r.target.closest(e);a&&n.call(a,r)}),i):(console.warn(`bindDelegated: Parent element "${s}" not found`),null)}class yx{constructor(e){this.game=e,this.unsubscribe=null,this.market=new tx,this.codexController=new rx,this.leaderboardController=new cx,this.profileController=new dx,this.settingsController=new ux(e),this.factionsController=new fx,this.loadoutController=new px,this.logsController=new mx}async init(){await this.loadTemplates(),this.logsController.init(),this.game&&this.game.hangarManager&&typeof this.game.hangarManager.setupSectorTabs=="function"&&this.game.hangarManager.setupSectorTabs(),this.game&&this.game.hangarManager&&typeof this.game.hangarManager.setupModeTabs=="function"&&this.game.hangarManager.setupModeTabs(),this.market.init(),_x({"open-market-btn":()=>this.market.open(),"open-codex-btn":()=>this.codexController.open(),"close-codex-btn":()=>this.codexController.close(),"open-leaderboard-btn":()=>this.leaderboardController.open(),"close-leaderboard-btn":()=>this.leaderboardController.close(),"open-profile-btn":()=>this.profileController.open(),"close-profile-btn":()=>this.profileController.close(),"open-factions-btn":()=>this.factionsController.open(),"close-factions-btn":()=>this.factionsController.close(),"open-loadout-btn":()=>this.loadoutController.open(),"close-loadout-btn":()=>this.loadoutController.close(),"open-deployment-btn":()=>Di("deployment-modal",!0),"close-deployment-btn":()=>Di("deployment-modal",!1),"restart-btn":()=>this.handleRestart()},this),this.codexController.init(),this.loadPilotProfile();const e=document.getElementById("chat-toggle-btn");e&&e.addEventListener("click",()=>this.handleChatToggle());const t=document.getElementById("chat-input");t&&(t.addEventListener("focus",()=>{this.game.inputManager&&this.game.inputManager.setChatFocus(!0)}),t.addEventListener("blur",()=>{this.game.inputManager&&this.game.inputManager.setChatFocus(!1)}));const n=async()=>{try{await H_()}catch(r){console.warn("startAudio/initAudio error:",r)}G_()};if(window.addEventListener("click",n,{once:!0}),window.addEventListener("touchstart",n,{once:!0}),this.settingsController.init(),window.matchMedia("(hover: none)").matches){ve.dispatch({type:Ce.SET_TOUCH,payload:!0}),console.log("Touch device detected, enabling touch controls");const r=()=>{typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"?DeviceOrientationEvent.requestPermission().then(a=>{a==="granted"&&(ve.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0}),ve.getState().gyroEnabled||ve.dispatch({type:Ce.TOGGLE_GYRO}))}).catch(a=>console.log("Gyro permission rejected/error",a)):window.DeviceOrientationEvent&&(ve.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0}),ve.getState().gyroEnabled||ve.dispatch({type:Ce.TOGGLE_GYRO})),window.removeEventListener("click",r),window.removeEventListener("touchstart",r)};window.addEventListener("click",r),window.addEventListener("touchstart",r)}else ve.getState().mouseControls||(console.log("Desktop detected, auto-enabling mouse controls"),ve.dispatch({type:Ce.TOGGLE_MOUSE}));this.unsubscribe=ve.subscribe(r=>this.render(r)),this.render(ve.getState()),this.codexController.init()}async loadTemplates(){const e=document.getElementById("ui-layer"),t=["hangar.html","market.html","game-hud.html","game-over.html","settings.html","leaderboard.html","profile.html","codex.html","factions.html","designer/shell.html","designer/page-slots.html","designer/page-inventory.html","designer/page-market.html","designer/page-config.html","logs.html"];for(const n of t)try{const r=await(await fetch(`./src/ui/${n}`)).text(),a=document.createElement("div");for(a.innerHTML=r;a.firstChild;)e.appendChild(a.firstChild)}catch(i){console.error(`Failed to load template ${n}:`,i)}}render(e){const t=document.getElementById("score");t&&(t.innerText=(e.score||0).toLocaleString().padStart(6,"0"));const n=e.maxHealth||100,i=document.getElementById("health-percent-text"),r=Math.max(0,Math.floor(e.health/n*100));i&&(i.innerText=`${r}%`);const a=document.getElementById("menu-credits");a&&(a.innerText=Math.floor(e.credits||0).toLocaleString());const o=document.getElementById("health-fill"),l=e.health/n*100;o&&(o.style.width=`${Math.max(0,l)}%`);const c=document.getElementById("active-loadout");if(c&&e.status==="playing"&&e.inventory.length>0){c.style.display="block";const S=e.inventory.slice(0,3).map(M=>`• ${M.item_data?.name||"System"}`).join("<br>");c.innerHTML=`<div style="margin-bottom:4px; font-weight:bold;">ACTIVE SYSTEMS</div>${S}`}else c&&(c.style.display="none");const h=document.getElementById("gyro-toggle");if(h){const S=e.gyroEnabled?"ON":"OFF";h.innerText=S,h.classList.toggle("active",e.gyroEnabled)}const d=document.getElementById("touch-toggle");if(d){const S=e.touchControls?"ON":"OFF";d.innerText=S,d.classList.toggle("active",e.touchControls)}const u=document.getElementById("mouse-toggle");if(u){const S=e.mouseControls?"ON":"OFF";u.innerText=S,u.classList.toggle("active",e.mouseControls)}const f=e.touchControls&&e.status==="playing"?"block":"none",m=document.getElementById("joystick-zone-left"),_=document.getElementById("joystick-zone-right");m&&(m.style.display=f),_&&(_.style.display=f);const g=document.getElementById("chat-container"),p=document.getElementById("leaderboard");e.status!=="menu"&&e.status!=="playing"&&(g&&(g.style.display="none"),p&&(p.style.display="none"));const v=document.getElementById("game-over");e.status==="gameover"&&v.style.display!=="flex"?this.showGameOver(e.score):e.status==="playing"&&v.style.display==="flex"&&(v.style.display="none",v.classList.remove("visible"))}async loadPilotProfile(){try{const e=await window.websim.getCurrentUser(),t=`https://images.websim.com/avatar/${e.username}`,n=document.getElementById("pilot-avatar");n&&(n.style.backgroundImage=`url('${t}')`,n.setAttribute("role","img"),n.setAttribute("aria-label",`${e.username} pilot avatar`));const i=document.getElementById("pilot-avatar-hud");i&&(i.style.backgroundImage=`url('${t}')`,i.setAttribute("role","img"),i.setAttribute("aria-label",`${e.username} pilot avatar (in-flight)`));const r=document.getElementById("pilot-callsign");r&&(r.querySelector("span").innerText=e.username.toUpperCase());const a=document.getElementById("pilot-avatar-modal");a&&(a.style.backgroundImage=`url('${t}')`);const o=document.getElementById("pilot-callsign-modal");o&&(o.innerText=e.username.toUpperCase());const l=document.getElementById("pilot-profile-gameover");if(l){const f=l.querySelector("div");f.style.backgroundImage=`url('${t}')`,f.setAttribute("role","img"),f.setAttribute("aria-label",`${e.username} pilot avatar`)}const c=document.getElementById("pilot-name-gameover");c&&(c.innerText=e.username.toUpperCase());const h=await Be.getUserStats(),d=yd(h),u=document.getElementById("hud-rank-chip");u&&(u.style.display="block",u.innerText=d.code,u.style.borderColor=d.color,u.style.color=d.color,u.title=d.title,u.style.boxShadow=`0 0 5px ${d.color}40`)}catch(e){console.error("Failed to load pilot profile:",e)}}showGameOver(e){const t=document.getElementById("game-over");t.style.display="flex",t.offsetWidth,t.classList.add("visible"),document.getElementById("final-score").innerText=e;const n=ve.getState(),i=((n.metrics.endTime||Date.now())-n.metrics.startTime)/1e3,r=Math.floor(i/60),a=Math.floor(i%60),o=document.getElementById("session-duration");o&&(o.innerText=`${r}:${a.toString().padStart(2,"0")}`);const l=document.getElementById("enemies-killed");l&&(l.innerText=n.metrics.enemiesDestroyed||0);const c=document.getElementById("shots-fired");c&&(c.innerText=n.metrics.shotsFired||0);const h=document.getElementById("earned-credits");h&&(h.innerText=`+${Math.floor(e/10)}`)}handleRestart(){const e=document.getElementById("game-over");e&&(e.style.display="none",e.classList.remove("visible")),this.game.showHangar()}handleChatToggle(){const e=document.getElementById("chat-container");if(e){const t=e.style.display==="none";e.style.display=t?"flex":"none"}}}class xx{constructor(){this.systemPrompt=`You are "Ledger", a sentient AI accountant for a futuristic space pilot. 
        Your personality is dry, precise, and slightly judgmental about spending, but helpful.
        You track "Uni" credits.
        Analyze the provided transaction history and give a brief financial status update.
        Warn if spending is high. Congratulate on income.
        Keep it under 50 words.`}async generateReport(){try{const e=await Be.getAccount(),n=(await Be.getTransactions()).slice(0,5).map(a=>`${new Date(a.timestamp).toLocaleDateString()}: ${a.type.toUpperCase()} ${a.amount} Uni - ${a.description}`).join(`
`),i=`Current Balance: ${e.balance} Uni.
            Recent Transactions:
            ${n}
            
            Provide a financial status report to the pilot.`;return(await window.websim.chat.completions.create({messages:[{role:"system",content:this.systemPrompt},{role:"user",content:i}]})).content}catch(e){return console.error("Accountant Offline",e),"Ledger System Offline. Unable to process financial report."}}}const vx=[{id:1,sector:"frontier",name:"Sector Alpha",threshold:0,difficulty:"Standard",reward:"500 CR"},{id:2,sector:"frontier",name:"Saturn Belt",threshold:1500,difficulty:"Veteran",reward:"1500 CR"},{id:3,sector:"frontier",name:"Black Hole",threshold:3e3,difficulty:"Elite",reward:"3000 CR"},{id:4,sector:"deep-space",name:"Crimson Void",threshold:5e3,difficulty:"Legendary",reward:"5000 CR"},{id:5,sector:"deep-space",name:"Crystal Expanse",threshold:7500,difficulty:"Extreme",reward:"10000 CR"},{id:6,sector:"deep-space",name:"Quantum Storm",threshold:1e4,difficulty:"Extreme",reward:"15000 CR"},{id:7,sector:"void",name:"Singularity Edge",threshold:15e3,difficulty:"Impossible",reward:"25000 CR"},{id:8,sector:"void",name:"Event Horizon",threshold:2e4,difficulty:"Impossible",reward:"40000 CR"},{id:9,sector:"experimental",name:"Nexus Arena",threshold:25e3,difficulty:"Classified",reward:"60000 CR"},{id:10,sector:"experimental",name:"Omega Protocol",threshold:5e4,difficulty:"Classified",reward:"100000 CR"},{id:11,sector:"black-ops",name:"Cyber Core",threshold:75e3,difficulty:"Inhuman",reward:"150000 CR"},{id:12,sector:"black-ops",name:"Solar Flare",threshold:1e5,difficulty:"Inferno",reward:"250000 CR"},{id:13,sector:"black-ops",name:"Derelict Station",threshold:15e4,difficulty:"Nightmare",reward:"500000 CR"},{id:14,sector:"ancient-ruins",name:"Temple of Sol",threshold:2e5,difficulty:"Ancient",reward:"750000 CR"},{id:15,sector:"ancient-ruins",name:"Emerald City",threshold:35e4,difficulty:"Mythic",reward:"1000000 CR"},{id:16,sector:"ancient-ruins",name:"Stargate Nexus",threshold:5e5,difficulty:"Divine",reward:"2500000 CR"},{id:90,sector:"dogfight",name:"Drone Simulation",threshold:0,difficulty:"Training",reward:"500 CR",type:"pvai"},{id:91,sector:"dogfight",name:"Ace Dogfight",threshold:5e3,difficulty:"Hardcore",reward:"5000 CR",type:"pvai"},{id:92,sector:"dogfight",name:"Live Fire Arena",threshold:1e3,difficulty:"PvP",reward:"Bounty",type:"pvp"},{id:93,sector:"dogfight",name:"Elite Squadron",threshold:7500,difficulty:"Extreme",reward:"7500 CR",type:"pvai"},{id:94,sector:"dogfight",name:"Endless Swarm",threshold:1e4,difficulty:"Survival",reward:"10000 CR",type:"pvai"}];class Mx{constructor(e){this.game=e,this.accountant=new xx,this.currentMode="missions"}init(){this.currentSector="frontier"}setupSectorTabs(){_h(document,".sector-tab","click",e=>{const t=e.target.getAttribute("data-sector");this.switchSector(t)})}setupModeTabs(){_h(document,".mode-tab","click",e=>{const t=e.currentTarget.getAttribute("data-mode");this.switchMode(t)}),this.switchMode(this.currentMode||"missions")}switchMode(e){this.currentMode=e,document.querySelectorAll(".mode-tab").forEach(n=>{n.getAttribute("data-mode")===e?n.classList.add("active"):n.classList.remove("active")}),Be.getUserStats().then(n=>this.renderLevelList(n.highScore)).catch(n=>{console.error("Failed to refresh levels after mode switch:",n);const i=ve.getState(),r=typeof i?.highScore=="number"?i.highScore:0;this.renderLevelList(r)})}switchSector(e){this.currentSector=e,document.querySelectorAll(".sector-tab").forEach(n=>{n.getAttribute("data-sector")===e?n.classList.add("active"):n.classList.remove("active")}),Be.getUserStats().then(n=>this.renderLevelList(n.highScore))}show(){ve.dispatch({type:Ce.SET_STATUS,payload:"menu"});const e=document.getElementById("hangar-screen");e&&(e.style.display="flex");const t=document.getElementById("game-hud");t&&(t.style.display="none"),this.loadUserData()}hide(){const e=document.getElementById("hangar-screen");e&&(e.style.display="none")}async fetchMissionBriefing(e,t){const n=document.getElementById("briefing-msg"),i=document.getElementById("briefing-panel");if(!(!n||!i)){i.style.display="block",n.innerText="CALIBRATING DEPLOYMENT VECTORS...";try{const r=`You are the United Terran Coalition Tactical AI. 
            Generate a short, intense mission briefing (max 40 words) for a pilot deploying to ${e} in the ${t} sector. 
            Focus on high-stakes military sci-fi flavor. Do not use generic greetings.`,a=await window.websim.chat.completions.create({messages:[{role:"system",content:r}]});n.innerText=a.content}catch{n.innerText=`INTEL UNAVAILABLE: PROCEED TO ${e} WITH CAUTION.`}}}async loadUserData(){try{const e=await Be.getAccount(),t=await Be.getUserStats(),n=await Be.getInventory(),i=await Be.getEquipped();ve.dispatch({type:Ce.SET_CREDITS,payload:e.balance}),ve.dispatch({type:Ce.SET_INVENTORY,payload:n}),i&&ve.dispatch({type:Ce.SET_EQUIPPED,payload:i});const r=document.getElementById("menu-credits");r&&(r.innerText=e.balance.toLocaleString());const a=document.getElementById("menu-stats");a&&(a.innerText=`High Score: ${t.highScore.toLocaleString()}`);const o=document.getElementById("market-balance");o&&(o.innerText=e.balance.toLocaleString()),await this.renderPoliticalSummary(),this.renderLevelList(t.highScore),await this.updateAccountantMessage()}catch(e){console.error("Load Data Error",e);const t=document.getElementById("menu-credits");t&&(t.innerText="0");const n=document.getElementById("menu-stats");n&&(n.innerText="High Score: 0")}}renderLevelList(e){const t=document.getElementById("level-list");if(!t)return;t.innerHTML="",this.currentSector||(this.currentSector="frontier");const n=vx.filter(i=>i.sector===this.currentSector);n.forEach((i,r)=>{const a=document.createElement("div");a.style.cssText=`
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
                `,h.onclick=()=>{document.getElementById("deployment-modal"),toggleModal("deployment-modal",!0);{const m=document.getElementById("deployment-modal");let _=m&&m.querySelector(".deployment-title");if(!_&&m){_=document.createElement("div"),_.className="deployment-title",_.style.cssText="color:#0ff; font-weight:700; font-size:14px; padding:8px 12px; border-bottom:1px solid rgba(6,249,249,0.08);";const g=m.querySelector(".sci-fi-header")||m.firstChild;g&&g.parentNode?g.parentNode.insertBefore(_,g.nextSibling):m.prepend(_)}_&&(_.innerText=`${f}: ${i.name}`)}this.fetchMissionBriefing(i.name,i.sector),this.game.startGame(i.id,this.currentMode)}}else h.innerText=`🔒 Locked - Req ${i.threshold} Pts`,h.disabled=!0,h.style.cursor="not-allowed";const u=document.createElement("div");u.appendChild(a),u.appendChild(h),t.appendChild(u)})}async renderPoliticalSummary(){const e=document.getElementById("hangar-political-list");if(e)try{const t=await Be.getFactionStandings(),{FACTIONS:n,getPoliticalStandingEffect:i}=await mn(async()=>{const{FACTIONS:r,getPoliticalStandingEffect:a}=await Promise.resolve().then(()=>el);return{FACTIONS:r,getPoliticalStandingEffect:a}},void 0,import.meta.url);e.innerHTML="",Object.values(n).slice(0,4).forEach(r=>{const a=t[r.id]||0,o=i(a),l=r.color,c=document.createElement("div");c.className="flex justify-between items-center",c.innerHTML=`
                    <span style="color: ${l}">${r.name.split(" ").pop().toUpperCase()}</span>
                    <span class="text-white">${a>0?"+":""}${a} <span style="font-size:8px; opacity:0.5">[${o.label.toUpperCase()}]</span></span>
                `,e.appendChild(c)})}catch(t){console.error("Political summary fail",t)}}async updateAccountantMessage(){try{const e=await this.accountant.generateReport(),t=document.getElementById("accountant-msg");t&&(t.innerText=`[LEDGER]: "${e}"`)}catch(e){console.error("Accountant error",e);const t=document.getElementById("accountant-msg");t&&(t.innerText="Ledger System Offline")}}}class Sx{constructor(e,t,n,i,r,a,o){this.game=e,this.world=t,this.entities=n,this.multiplayer=i,this.player=r,this.store=a,this.scene=o,this.enemySpawnTimer=0,this.powerupSpawnTimer=5,this.coinSpawnTimer=1}resetTimers(){this.enemySpawnTimer=0,this.powerupSpawnTimer=5,this.coinSpawnTimer=1}update(e,t){const n=this.store.getState(),i=this.world?this.world.levelId:1;i>=90&&n.status==="playing"&&this.handleArenaFixedSpawns(e),this.enemySpawnTimer-=e,this.enemySpawnTimer<=0&&(i===92?this.handlePvPBackfill(i):i===90||i===91||i===93||i===94?this.handleDogfightModes(i):this.handleStandardSpawns(i,n.score)),this.powerupSpawnTimer-=e,this.powerupSpawnTimer<=0&&(this.entities.spawnPowerup(),this.powerupSpawnTimer=10+Math.random()*10),this.coinSpawnTimer-=e,this.coinSpawnTimer<=0&&(this.entities.spawnCoin(),this.coinSpawnTimer=2+Math.random()*3),n.score>2e3&&Math.random()<.001&&this.handleHostileStandings(),this.handlePvPBulletHits(),this.multiplayer&&this.player&&this.multiplayer.updatePlayerPresence(this.player.mesh.position,n.status!=="gameover")}handlePvPBackfill(e){if(!this.multiplayer){this.enemySpawnTimer=1;return}(this.multiplayer.remoteShips?Object.keys(this.multiplayer.remoteShips).length:0)===0&&this.entities.enemies.length<3&&this.player?(this.entities.spawnDogfighter(this.player.mesh),this.enemySpawnTimer=2):this.enemySpawnTimer=1}handleDogfightModes(e){let t=3,n=3;e===91&&(t=5,n=2.5),e===93&&(t=8,n=2),e===94&&(t=12,n=1.5),this.entities.enemies.length<t&&this.player&&(this.entities.spawnDogfighter(this.player.mesh),this.enemySpawnTimer=n)}handleStandardSpawns(e,t){const n=e===4,i=e===5,r=e>=6,a=r?.3:i?.35:n?.4:.6,o=r?.8:i?1:n?1.5:3,l=r?.4:i?.5:n||e===2?.8:2,c=Math.random();let h=!1;if(e>=11&&c<.4?(this.entities.spawnPredator(this.player.mesh),h=!0):e===2&&c<.4?(this.entities.enemies.push(this.entities.enemyFactory.spawnReptilian()),h=!0):e===3&&c<.4?(this.entities.enemies.push(this.entities.enemyFactory.spawnMantis()),h=!0):e===4&&c<.3?(this.entities.enemies.push(this.entities.enemyFactory.spawnAnunnaki()),h=!0):e===5&&c<.4?(this.entities.enemies.push(this.entities.enemyFactory.spawnNordic()),h=!0):e===6&&c<.4?(this.entities.enemies.push(this.entities.enemyFactory.spawnSirian()),h=!0):e>=7&&c<.2?(this.entities.enemies.push(this.entities.enemyFactory.spawnTallWhite()),h=!0):e>=14&&c<.5?(Math.random()<.5?this.entities.enemies.push(this.entities.enemyFactory.spawnAnunnaki()):this.entities.enemies.push(this.entities.enemyFactory.spawnReptilian()),h=!0):c<.1&&e>=2&&(this.entities.enemies.push(this.entities.enemyFactory.spawnVenusian()),h=!0),h){this.enemySpawnTimer=o;return}const d=e>=3?.2:.05;Math.random()<d&&t>500&&this.player?(this.entities.spawnGrey(this.player.mesh),this.enemySpawnTimer=2):t>1e3&&Math.random()>a?(this.entities.spawnFighterSquad(),this.enemySpawnTimer=Math.max(.3,o-t/8e3)):(this.entities.spawnAsteroid(),this.enemySpawnTimer=Math.max(.3,l-t/5e3))}async handleHostileStandings(){const e=await Be.getFactionStandings(),t=Object.entries(e).filter(([n,i])=>i<-60).map(([n])=>n);if(t.length>0){const n=t[Math.floor(Math.random()*t.length)],i=Al[n];console.log(`POLITICAL ALERT: ${i.name} hit squad inbound!`);for(let r=0;r<3;r++){const a=this.entities.enemyFactory.spawnDogfighter(this.player.mesh);a.mesh.material.color.set(i.color),a.mesh.material.emissive.set(i.color),a.scoreValue=500,this.entities.enemies.push(a)}}}handleArenaFixedSpawns(e){this.fixedSpawnTimer||(this.fixedSpawnTimer=0),this.fixedSpawnTimer-=e,this.fixedSpawnTimer<=0&&([{x:-30,y:10,type:"spread"},{x:30,y:10,type:"rapid"},{x:0,y:-5,type:"health"}].forEach(n=>{this.entities.spawnPowerup({x:n.x,y:n.y,z:-350},n.type)}),this.fixedSpawnTimer=15)}handlePvPBulletHits(){if(!this.multiplayer||!this.multiplayer.remoteShips||this.entities.bullets.length===0)return;const e=Object.entries(this.multiplayer.remoteShips);for(let t=this.entities.bullets.length-1;t>=0;t--){const n=this.entities.bullets[t];let i=!1;for(const[r,a]of e)if(a.visible&&n.mesh.position.distanceTo(a.position)<3){this.multiplayer.inflictDamage(r,10),this.entities.createExplosion(a.position),this.store.dispatch({type:Ce.ADD_SCORE,payload:50}),i=!0;break}i&&(this.scene.remove(n.mesh),this.entities.bullets.splice(t,1))}}}class bx{constructor(e){this.camera=e,this.mode=0}setMode(e){this.mode=e}cycleMode(){return this.mode=(this.mode+1)%3,this.mode}update(e,t){if(!e)return;const n=this.camera,i=e.position,r=e.rotation;this.mode===1?(n.position.x=i.x,n.position.y=i.y,n.position.z=i.z-2,n.lookAt(i.x,i.y,i.z-100),n.rotation.z=r.z):this.mode===2?(n.position.set(i.x*.8,50,i.z+5),n.lookAt(i.x,i.y,i.z-30),n.rotation.z=0):(n.position.x+=(i.x*.3-n.position.x)*4*.16,n.position.y+=(i.y*.3+5-n.position.y)*4*.16,n.position.z=15,n.rotation.z=-(t*.15)-r.z*.5,n.lookAt(i.x*.1,i.y*.1,-50))}}class wx{constructor(){this.visibilityState="visible"}init(){document.addEventListener("visibilitychange",()=>{this.handleVisibilityChange()}),this.setupPermissionHandlers()}handleVisibilityChange(){this.visibilityState=document.visibilityState,this.visibilityState==="hidden"&&console.log("[COMPLIANCE] Suspending systems for background execution limits.")}setupPermissionHandlers(){const e=async()=>{if(typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function")try{await DeviceOrientationEvent.requestPermission()==="granted"&&ve.dispatch({type:Ce.SET_GYRO_AVAILABLE,payload:!0})}catch{console.warn("[COMPLIANCE] DeviceOrientation permission denied.")}};window.addEventListener("click",e,{once:!0}),window.addEventListener("touchstart",e,{once:!0})}}class Ex{constructor(){window.game=this,this.multiplayer=new Dy,this.multiplayer.init(),Be.init().then(()=>this.loadUserData()).catch(e=>console.error("DB Init Fail",e)),this.rendererManager=new Vy,this.rendererManager.init(document.getElementById("canvas-container")),this.scene=this.rendererManager.scene,this.multiplayer&&this.multiplayer.setScene(this.scene),this.initGameObjects(),this.spawnController=new Sx(this,this.world,this.entities,this.multiplayer,this.player,ve,this.scene),this.cameraController=new bx(this.rendererManager.camera),this.complianceController=new wx,this.complianceController.init(),this.inputManager=new ex,this.inputManager.init(),this.player&&this.inputManager.setPlayerMesh(this.player.mesh),this.uiManager=new yx(this),this.hangarManager=new Mx(this),this.cameraMode=0,this.wakeLock=null,document.addEventListener("visibilitychange",()=>{document.hidden?this.pauseGame():this.resumeGame()}),window.addEventListener("keydown",e=>{e.code==="KeyV"&&ve.getState().status==="playing"&&this.toggleCameraMode()}),this.animate=this.animate.bind(this)}toggleCameraMode(){this.cameraMode=this.cameraController?this.cameraController.cycleMode():(this.cameraMode+1)%3;const e=["TPS","FPS","TOP"],t=document.getElementById("chat-messages");if(t){const n=document.createElement("div");n.className="chat-msg system",n.innerHTML=`<span class="chat-text">Camera: ${e[this.cameraMode]}</span>`,t.appendChild(n),t.scrollTop=t.scrollHeight}}async loadUserData(){await this.hangarManager.loadUserData();const e=await Be.getSubFaction();e&&ve.dispatch({type:Ce.SET_SUBFACTION,payload:e});const t=ve.getState();if(this.player&&t.equipped){const n=Object.values(t.equipped).filter(Boolean);this.player.applyLoadout(n,t.subFaction)}}showHangar(){this.releaseWakeLock(),this.hangarManager.show();const e=document.getElementById("briefing-panel");e&&(e.style.display="none"),this.player&&(this.player.mesh.visible=!1,this.player.reset()),this.entities&&this.entities.reset(),this.world&&this.world.loadLevel(1),this.spawnController&&this.spawnController.resetTimers(),this.clock&&(this.clock=new Fa)}async startGame(e,t="missions"){this.requestWakeLock(),this.gameOverTriggered=!1,this.hangarManager.hide();const n=document.getElementById("game-hud");n&&(n.style.display="flex");const i=ve.getState();if(this.player&&i.equipped){const c=Object.values(i.equipped).filter(Boolean);this.player.applyLoadout(c,i.subFaction)}try{this.multiplayer&&this.multiplayer.room&&this.multiplayer.currentUser&&this.multiplayer.room.send({type:"mission:join",username:this.multiplayer.currentUser.username,levelId:e,echo:!0})}catch(c){console.warn("Failed to send mission join event",c)}const r=this.player?this.player.getMaxHealth():100;ve.dispatch({type:Ce.START_GAME,payload:{maxHealth:r,mode:t}}),this.player&&(this.player.mesh.visible=!0,this.player.mesh.position.set(0,0,50)),this.world&&this.world.loadLevel(e),this.entities&&this.entities.setLevel(e),this.restart();const a=performance.now(),o=1800,l=c=>{const h=c-a,d=Math.min(h/o,1);this.world&&(this.world.warpFactor=Math.sin(d*Math.PI)),this.rendererManager&&(this.rendererManager.camera.fov=60+this.world.warpFactor*40,this.rendererManager.camera.updateProjectionMatrix(),d<.8&&this.rendererManager.shake(this.world.warpFactor*.8)),this.player&&(this.player.mesh.position.z=50*(1-d)),d<1?requestAnimationFrame(l):(this.world&&(this.world.warpFactor=0),this.rendererManager&&(this.rendererManager.camera.fov=60,this.rendererManager.camera.updateProjectionMatrix()))};requestAnimationFrame(l)}initGameObjects(){this.world=new X_(this.scene),this.player=new Ty(this.scene),this.entities=new Py(this.scene),this.clock=new Fa,ve.dispatch({type:Ce.START_GAME})}animate(){requestAnimationFrame(this.animate);const e=ve.getState();if(e.status==="menu"){if(this.world&&this.clock){const a=Math.min(this.clock.getDelta(),.1);this.rendererManager.updateMenuCamera(a),this.world.update(a,0),this.rendererManager.render()}else this.rendererManager.render();return}if(e.status==="gameover"){this.gameOverTriggered||(this.gameOverTriggered=!0,this.gameOver(e.score)),this.rendererManager.render();return}if(e.status!=="playing"){this.rendererManager.render();return}const t=this.isPausedInternally?0:Math.min(this.clock.getDelta(),.1),n=this.inputManager.update(),i=this.world.update(t,e.score);this.spawnController&&this.spawnController.update(t,i),this.entities.update(t,this.world.moveSpeed,this.player.mesh.position,i);const r=this.player.update(t,n);if(r.primary||r===!0){const a=this.player.mesh.position,o=this.player.loadoutBonuses?.ammoType||"default";this.entities.spawnBullet(a,0,o);let l=1;this.player.weaponLevel>=1&&(this.entities.spawnBullet(a,-.15,o),this.entities.spawnBullet(a,.15,o),l+=2),this.player.weaponLevel>=2&&(this.entities.spawnBullet(a,-.3,o),this.entities.spawnBullet(a,.3,o),l+=2),ve.dispatch({type:Ce.RECORD_METRIC,payload:{type:"shot",count:l}})}if(r.secondary){const a=this.player.mesh.position;this.entities.spawnMissile(a),ve.dispatch({type:Ce.RECORD_METRIC,payload:{type:"shot",count:1}})}this.entities.checkCollisions(this.player,a=>{const o=this.player?.loadoutBonuses?.scoreMultiplier||1,l=Math.floor(a*o);ve.dispatch({type:Ce.ADD_SCORE,payload:l}),ve.dispatch({type:Ce.RECORD_METRIC,payload:{type:"kill"}})},a=>{ve.dispatch({type:Ce.TAKE_DAMAGE,payload:a}),this.rendererManager&&this.rendererManager.shake(a*.05);const o=document.getElementById("damage-flash");o&&(o.classList.remove("active"),o.offsetWidth,o.classList.add("active"));try{"vibrate"in navigator&&(a<=10?navigator.vibrate(40):a<=30?navigator.vibrate([60,30,60]):navigator.vibrate([120,40,90,40,120]))}catch{}},a=>this.handlePowerup(a),a=>{const o=this.player&&this.player.loadoutBonuses&&this.player.loadoutBonuses.creditsMultiplier||1,l=Math.floor(a*o);ve.dispatch({type:Ce.ADD_CREDITS,payload:l}),typeof Be<"u"&&Be.addTransaction&&(Be.addTransaction("loot",l,`Collected UNI Coin (Bonus x${o.toFixed(1)})`).catch(console.error),this.world&&this.world.levelId===1&&Be.updateFactionStanding("spaceforce",.1))}),this.cameraController&&(this.cameraController.setMode(this.cameraMode),this.cameraController.update(this.player.mesh,i)),this.rendererManager.render()}async gameOver(e){ve.getState().status!=="gameover"&&ve.dispatch({type:Ce.GAME_OVER});const n=ve.getState(),i=(Date.now()-n.metrics.startTime)/1e3,r={score:e,...n.metrics,duration:i,endTime:Date.now()};await Be.saveSession(r);const a=Math.floor(e/10);try{await Be.addTransaction("reward",a,`Mission Complete - Score: ${e}`)}catch(o){console.error("Failed to award mission credits:",o)}this.multiplayer&&this.multiplayer.submitScore(e),e>1e3&&Be.updateFactionStanding("spaceforce",2)}handlePowerup(e){ve.dispatch({type:Ce.RECORD_METRIC,payload:{type:"powerup"}}),e==="health"?ve.dispatch({type:Ce.HEAL,payload:25}):e==="rapid"?this.player.enableRapidFire():e==="spread"&&this.player.upgradeWeapon()}pauseGame(){ve.getState().status==="playing"&&(this.isPausedInternally=!0)}resumeGame(){this.isPausedInternally=!1,this.clock&&this.clock.getDelta(),document.visibilityState==="visible"&&this.requestWakeLock()}async requestWakeLock(){if("wakeLock"in navigator)try{this.wakeLock=await navigator.wakeLock.request("screen")}catch(e){console.warn(`Wake Lock request failed: ${e.name}, ${e.message}`)}}releaseWakeLock(){this.wakeLock&&this.wakeLock.release().then(()=>{this.wakeLock=null})}restart(){this.gameOverTriggered=!1,this.player&&this.player.reset(),this.entities&&this.entities.reset(),this.spawnController&&this.spawnController.resetTimers(),this.clock=new Fa}async finalizeInit(){try{try{await this.multiplayer.init()}catch(t){console.warn("Multiplayer init warning:",t)}try{await Be.init()}catch(t){console.warn("DB init warning:",t)}try{await this.uiManager.init(),console.log("UI Initialized")}catch(t){console.error("UI Initialization Failed:",t)}const e=document.getElementById("loading-overlay");e&&(e.style.display="none"),this.hangarManager.init(),this.showHangar(),requestAnimationFrame(this.animate)}catch(e){console.error("Game finalizeInit failed:",e);const t=document.getElementById("loading-overlay"),n=document.getElementById("error-log");t&&n&&(document.getElementById("loading-status").innerText="INIT FAILED",n.style.display="block",n.innerText+=`
FINALIZE INIT ERROR: ${e.message}`),requestAnimationFrame(this.animate)}}}class Tx{constructor({size:e=Math.max(1,Math.floor(navigator.hardwareConcurrency/2))}={}){this.size=e,this.workers=[],this.free=[],this.idCounter=1;for(let t=0;t<this.size;t++)try{const n=new Worker("./src/perf/worker-thread.js",{type:"module"});n._id=t,this.workers.push(n),this.free.push(n)}catch(n){console.warn("Worker creation failed",n);break}}async exec(e,t={}){if(this.free.length===0){if(this.workers.length===0)return await this._mainThreadExec(e,t);const i=this.workers[this.idCounter++%this.workers.length];return this._postToWorker(i,e,t)}const n=this.free.pop();try{return await this._postToWorker(n,e,t)}finally{this.free.push(n)}}_postToWorker(e,t,n){return new Promise((i,r)=>{const a=`${Date.now()}-${Math.random().toString(36).slice(2,9)}`,o=d=>{!d.data||d.data.id!==a||(e.removeEventListener("message",o),d.data.error?r(new Error(d.data.error)):i(d.data.result))};e.addEventListener("message",o),e.postMessage({id:a,task:t,payload:n});const l=setTimeout(()=>{e.removeEventListener("message",o),r(new Error("Worker timed out"))},12e3),c=i,h=r;i=d=>{clearTimeout(l),c(d)},r=d=>{clearTimeout(l),h(d)}})}async _mainThreadExec(e,t){if(e==="hashArrayBuffer")return await(async()=>{const n=t.buffer;if(!n)return null;const i=await crypto.subtle.digest("SHA-1",n);return Array.from(new Uint8Array(i)).map(r=>r.toString(16).padStart(2,"0")).join("")})();throw new Error("Unknown main-thread task")}dispose(){this.workers.forEach(e=>{try{e.terminate()}catch{}}),this.workers=[],this.free=[]}}function Ax(){const s={webgpu:!1,webgl2:!1,maxConcurrency:navigator.hardwareConcurrency||1,isLowPower:!1,userAgent:navigator.userAgent||""};typeof navigator.gpu<"u"&&(s.webgpu=!0);try{document.createElement("canvas").getContext("webgl2")&&(s.webgl2=!0)}catch{}const e=s.userAgent.toLowerCase();return(/mobi|android|iphone|ipad/.test(e)||s.maxConcurrency<=2)&&(s.isLowPower=!0),s.offscreen=typeof OffscreenCanvas<"u",s}async function Cx(){if(!("gpu"in navigator))return null;try{const s=await navigator.gpu.requestAdapter();if(!s)return null;const e=await s.requestDevice();return{adapter:s,device:e}}catch(s){return console.warn("WebGPU init failed",s),null}}const yh={_pool:null,caps:null,webgpu:null,async init({workerPoolSize:s}={}){try{return this.caps=Ax(),this._pool=new Tx({size:s||Math.max(1,Math.floor((navigator.hardwareConcurrency||2)/2))}),Cx().then(e=>{e?(this.webgpu=e,console.info("WebGPU device available")):console.info("WebGPU unavailable")}).catch(e=>console.warn("WebGPU detection error",e)),console.info("Perf initialized",{caps:this.caps,poolSize:this._pool.workers.length}),!0}catch(e){return console.warn("Perf init failed",e),!1}},async hashArrayBuffer(s){return this._pool?this._pool.exec("hashArrayBuffer",{buffer:s}):null},async sha1String(s){return this._pool?this._pool.exec("sha1String",{text:s}):null},async compressFloats(s,e=32767){return this._pool?this._pool.exec("simpleCompressFloats",{floats:s,scale:e}):{data:Array.from(new Int16Array(s.map(t=>Math.round(Math.max(-1,Math.min(1,t))*e)))),scale:e}},dispose(){if(this._pool&&this._pool.dispose(),this._pool=null,this.webgpu&&this.webgpu.device)try{this.webgpu.device.destroy?.()}catch{}this.webgpu=null}};(async()=>{try{try{await yh.init(),window.__Perf=yh}catch(e){console.warn("Perf init failed",e)}console.log("Bootstrapping Game...");const s=new Ex;window.gameInstance=s,typeof s.finalizeInit=="function"?await s.finalizeInit():requestAnimationFrame(s.animate)}catch(s){console.error("Critical Game Boot Error:",s);const e=document.getElementById("error-log");e&&(e.style.display="block",e.innerText+=`
CRITICAL BOOT ERROR:
${s.stack||s.message}`)}})();export{Wo as A,Ut as B,Xt as C,xt as D,Yt as F,Ie as M,In as P,Bs as R,Qh as S,Pe as a,lt as b,K as c,un as d,Wt as e,Ys as f,ln as g,Zt as h,Vt as r};
