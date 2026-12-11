(()=>{var wu=0,xc=1,Eu=2;var wr=1,Tu=2,Rs=3,Ei=0,Je=1,yn=2,Xi=0,Is=1,_c=2,yc=3,vc=4,Au=5;var Yi=100,Cu=101,Ru=102,Iu=103,Pu=104,Lu=200,Du=201,Nu=202,Ou=203,bc=204,Sc=205,Uu=206,Fu=207,Bu=208,ku=209,zu=210,Vu=211,Gu=212,Hu=213,Wu=214,Io=0,Po=1,Lo=2,bs=3,Do=4,No=5,Oo=6,Uo=7,Mc=0,Xu=1,Yu=2,Wn=0,wc=1,Ec=2,Tc=3,Ac=4,Cc=5,Rc=6,Ic=7;var Pc=300,qi=301,Ps=302,la=303,ca=304,Fo=1e3,kn=1001,Bo=1002,Ne=1003,qu=1004;var Er=1005;var Ze=1006,ha=1007;var oi=1008;var on=1009,Lc=1010,Dc=1011,Ls=1012,ua=1013,Rn=1014,In=1015,Pn=1016,da=1017,fa=1018,$i=1020,Nc=35902,Oc=35899,Uc=1021,Fc=1022,Ln=1023,si=1026,ai=1027,Bc=1028,pa=1029,Ti=1030,ma=1031;var ga=1033,Tr=33776,Ar=33777,Cr=33778,Rr=33779,xa=35840,_a=35841,ya=35842,va=35843,ba=36196,Sa=37492,Ma=37496,wa=37488,Ea=37489,Ir=37490,Ta=37491,Aa=37808,Ca=37809,Ra=37810,Ia=37811,Pa=37812,La=37813,Da=37814,Na=37815,Oa=37816,Ua=37817,Fa=37818,Ba=37819,ka=37820,za=37821,Va=36492,Ga=36494,Ha=36495,Wa=36283,Xa=36284,Pr=36285,Ya=36286;var lr=2300,ko=2301,Co=2302,uc=2303,dc=2400,fc=2401,pc=2402;var $u=3200;var kc=0,Zu=1,li="",Ge="srgb",cr="srgb-linear",hr="linear",se="srgb";var Ro=7680;var Ku=519,Ju=512,Qu=513,ju=514,zc=515,td=516,ed=517,Vc=518,Gc=519,nd=35044;var Hc="300 es",mn=2e3,ur=2001;function vm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function bm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function id(){let n=dr("canvas");return n.style.display="block",n}var iu={},Ss=null;function Wc(...n){let t="THREE."+n.shift();Ss?Ss("log",t,...n):console.log(t,...n)}function sd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ot(...n){n=sd(n);let t="THREE."+n.shift();if(Ss)Ss("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ut(...n){n=sd(n);let t="THREE."+n.shift();if(Ss)Ss("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ar(...n){let t=n.join(" ");t in iu||(iu[t]=!0,Ot(...n))}function rd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var od={[Io]:Io,[Lo]:Oo,[Do]:Do,[bs]:No,[Po]:Po,[Oo]:Lo,[Uo]:Uo,[No]:bs},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,zo=180/Math.PI;function Lr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function Sm(n,t){return(n%t+t)%t}function Xl(n,t,e){return(1-e)*n+e*t}function ad(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mm(n,t){if(t.constructor===Float32Array)return n;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function wm(n,t){if(t.constructor===Float32Array)return n;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ee=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,u=u*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,u=u*m+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new W,su=new Gn,Ft=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],y=s[1],M=s[4],v=s[7],E=s[2],T=s[5],_=s[8];return r[0]=o*x+a*y+l*E,r[3]=o*p+a*M+l*T,r[6]=o*m+a*v+l*_,r[1]=c*x+h*y+u*E,r[4]=c*p+h*M+u*T,r[7]=c*m+h*v+u*_,r[2]=d*x+f*y+g*E,r[5]=d*p+f*M+g*T,r[8]=d*m+f*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ql=new Ft,ru=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:se,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),n}var $t=Em();function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var as,Vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=dr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tm=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Am=0,Zl=new W,Ke=class n extends Vn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=kn,s=kn,r=Ze,o=oi,a=Ln,l=on,c=n.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Lr(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fo:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fo:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Pc;Ke.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,E=(m+1)/2,T=(h+d)/4,_=(u+x)/4,w=(g+p)/4;return M>v&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=_/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Vn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Go{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fr=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _e=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,p)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Rm)}lookAt(t,e,i){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),fi.crossVectors(i,en),fi.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),fi.crossVectors(i,en)),fi.normalize(),ao.crossVectors(en,fi),s[0]=fi.x,s[4]=ao.x,s[8]=en.x,s[1]=fi.y,s[5]=ao.y,s[9]=en.y,s[2]=fi.z,s[6]=ao.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],y=i[3],M=i[7],v=i[11],E=i[15],T=s[0],_=s[4],w=s[8],O=s[12],P=s[1],D=s[5],z=s[9],$=s[13],I=s[2],Y=s[6],K=s[10],H=s[14],nt=s[3],X=s[7],tt=s[11],F=s[15];return r[0]=o*T+a*P+l*I+c*nt,r[4]=o*_+a*D+l*Y+c*X,r[8]=o*w+a*z+l*K+c*tt,r[12]=o*O+a*$+l*H+c*F,r[1]=h*T+u*P+d*I+f*nt,r[5]=h*_+u*D+d*Y+f*X,r[9]=h*w+u*z+d*K+f*tt,r[13]=h*O+u*$+d*H+f*F,r[2]=g*T+x*P+p*I+m*nt,r[6]=g*_+x*D+p*Y+m*X,r[10]=g*w+x*z+p*K+m*tt,r[14]=g*O+x*$+p*H+m*F,r[3]=y*T+M*P+v*I+E*nt,r[7]=y*_+M*D+v*Y+E*X,r[11]=y*w+M*z+v*K+E*tt,r[15]=y*O+M*$+v*H+E*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],y=l*f-c*d,M=a*f-c*u,v=a*d-l*u,E=o*f-c*h,T=o*d-l*h,_=o*u-a*h;return e*(x*y-p*M+m*v)-i*(g*y-p*E+m*T)+s*(g*M-x*E+m*_)-r*(g*v-x*T+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=e*a-i*o,M=e*l-s*o,v=e*c-r*o,E=i*l-s*a,T=i*c-r*a,_=s*c-r*l,w=h*x-u*g,O=h*p-d*g,P=h*m-f*g,D=u*p-d*x,z=u*m-f*x,$=d*m-f*p,I=y*$-M*z+v*D+E*P-T*O+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/I;return t[0]=(a*$-l*z+c*D)*Y,t[1]=(s*z-i*$-r*D)*Y,t[2]=(x*_-p*T+m*E)*Y,t[3]=(d*T-u*_-f*E)*Y,t[4]=(l*P-o*$-c*O)*Y,t[5]=(e*$-s*P+r*O)*Y,t[6]=(p*v-g*_-m*M)*Y,t[7]=(h*_-d*v+f*M)*Y,t[8]=(o*z-a*P+c*w)*Y,t[9]=(i*P-e*z-r*w)*Y,t[10]=(g*T-x*v+m*y)*Y,t[11]=(u*v-h*T-f*y)*Y,t[12]=(a*O-o*D-l*w)*Y,t[13]=(e*D-i*O+s*w)*Y,t[14]=(x*M-g*E-p*y)*Y,t[15]=(h*E-u*M+d*y)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,p=o*u,m=a*u,y=l*c,M=l*h,v=l*u,E=i.x,T=i.y,_=i.z;return s[0]=(1-(x+m))*E,s[1]=(f+v)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+m))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+M)*_,s[9]=(p-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),En.copy(this);let c=1/o,h=1/a,u=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=mn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===mn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ur)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=mn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===mn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ur)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ls=new W,En=new _e,Cm=new W(0,0,0),Rm=new W(1,1,1),fi=new W,ao=new W,en=new W,au=new _e,lu=new Gn,yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,cu=new W,cs=new Gn,Qn=new _e,lo=new W,ir=new W,Pm=new W,Lm=new Gn,hu=new W(1,0,0),uu=new W(0,1,0),du=new W(0,0,1),fu={type:"added"},Dm={type:"removed"},hs={type:"childadded",child:null},Kl={type:"childremoved",child:null},xn=class n extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new yi,i=new Gn,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Ft}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?lo.copy(t):lo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ir,lo,this.up):Qn.lookAt(lo,ir,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Qn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),hs.child=t,this.dispatchEvent(hs),hs.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new W(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Vi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},co={h:0,s:0,l:0};function Jl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=$t.workingColorSpace){if(t=Sm(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Jl(o,r,t+1/3),this.g=Jl(o,r,t),this.b=Jl(o,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=ld[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return $t.workingToColorSpace(Ve.copy(this),t),Math.round(Kt(Ve.r*255,0,255))*65536+Math.round(Kt(Ve.g*255,0,255))*256+Math.round(Kt(Ve.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ge){$t.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(co);let i=Xl(pi.h,co.h,e),s=Xl(pi.s,co.s,e),r=Xl(pi.l,co.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new te;te.NAMES=ld;var mr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tn=new W,jn=new W,Ql=new W,ti=new W,us=new W,ds=new W,pu=new W,jl=new W,tc=new W,ec=new W,nc=new ge,ic=new ge,sc=new ge,_i=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),jn.subVectors(i,e),Ql.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(jn),l=Tn.dot(Ql),c=jn.dot(jn),h=jn.dot(Ql),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,i),sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nc,r.x),o.addScaledVector(ic,r.y),o.addScaledVector(sc,r.z),o}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),jn.subVectors(t,e),Tn.cross(jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Tn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,i),ds.subVectors(r,i),jl.subVectors(t,i);let l=us.dot(jl),c=ds.dot(jl);if(l<=0&&c<=0)return e.copy(i);tc.subVectors(t,s);let h=us.dot(tc),u=ds.dot(tc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(us,o);ec.subVectors(t,r);let f=us.dot(ec),g=ds.dot(ec);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ds,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return pu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(pu,a);let m=1/(p+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),uo.subVectors(this.max,sr),fs.subVectors(t.a,sr),ps.subVectors(t.b,sr),ms.subVectors(t.c,sr),mi.subVectors(ps,fs),gi.subVectors(ms,ps),Fi.subVectors(fs,ms);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Fi.z,Fi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Fi.z,0,-Fi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Fi.y,Fi.x,0];return!rc(e,fs,ps,ms,uo)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,fs,ps,ms,uo))?!1:(fo.crossVectors(mi,gi),e=[fo.x,fo.y,fo.z],rc(e,fs,ps,ms,uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new W,new W,new W,new W,new W,new W,new W,new W],An=new W,ho=new vi,fs=new W,ps=new W,ms=new W,mi=new W,gi=new W,Fi=new W,sr=new W,uo=new W,fo=new W,Bi=new W;function rc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Me=new W,po=new ee,Om=0,zn=class extends Vn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nd,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wm(t,this.array)}};var gr=class extends zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xr=class extends zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var gn=class extends zn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Um=new vi,rr=new W,oc=new W,Es=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Um.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(oc)),this.expandByPoint(rr.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fm=0,pn=new _e,ac=new xn,gs=new W,nn=new vi,or=new vi,De=new W,bi=class n extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vm(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(nn.min,or.min),nn.expandByPoint(De),De.addVectors(nn.max,or.max),nn.expandByPoint(De)):(nn.expandByPoint(or.min),nn.expandByPoint(or.max))}nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),De.add(gs)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)a[O]=new W,l[O]=new W;let h=new W,u=new W,d=new W,f=new ee,g=new ee,x=new ee,p=new W,m=new W;function y(O,P,D){c[O]=c[P]=c[D]=1,h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,O),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let z=1/(g.x*x.y-x.x*g.y);isFinite(z)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(z),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(z),a[O].add(p),a[P].add(p),a[D].add(p),l[O].add(m),l[P].add(m),l[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let O=0,P=M.length;O<P;++O){let D=M[O],z=D.start,$=D.count;for(let I=z,Y=z+$;I<Y;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new W,E=new W,T=new W,_=new W;function w(O){T.fromBufferAttribute(s,O),_.copy(T);let P=a[O];v.copy(P),v.sub(T.multiplyScalar(T.dot(P))).normalize(),E.crossVectors(_,P);let z=E.dot(l[O])<0?-1:1;o.setXYZW(O,v.x,v.y,v.z,z)}for(let O=0,P=i.count;O<P;++O)c[O]&&w(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new zn(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lc=new W,Bm=new W,km=new Ft,Cn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lc.subVectors(i,e).cross(Bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||km.getNormalMatrix(t),s=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zm=0,Gi=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Is,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new W,cc=new W,mo=new W,go=new W,Wo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cc.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),go.copy(this.origin).sub(cc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cc).addScaledVector(mo,d),f}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=i.x-o.x,y=i.y-o.y,M=i.z-o.z,v=Math.abs(l),E=Math.abs(c),T=Math.abs(h),_,w,O,P,D,z,$,I,Y,K,H,nt;if(v>=E&&v>=T?(O=l,z=u,Y=g,nt=m,l>=0?(_=c,w=h,P=d,D=f,$=x,I=p,K=y,H=M):(_=h,w=c,P=f,D=d,$=p,I=x,K=M,H=y)):E>=T?(O=c,z=d,Y=x,nt=y,c>=0?(_=h,w=l,P=f,D=u,$=p,I=g,K=M,H=m):(_=l,w=h,P=u,D=f,$=g,I=p,K=m,H=M)):(O=h,z=f,Y=p,nt=M,h>=0?(_=l,w=c,P=u,D=d,$=g,I=x,K=m,H=y):(_=c,w=l,P=d,D=u,$=x,I=g,K=y,H=m)),O===0)return null;let X=_/O,tt=w/O,F=1/O,rt=P-X*z,Mt=D-tt*z,V=$-X*Y,et=I-tt*Y,pt=K-X*nt,at=H-tt*nt,ot=pt*et-at*V,Nt=rt*at-Mt*pt,Zt=V*Mt-et*rt;if(s){if(ot<0||Nt<0||Zt<0)return null}else if((ot<0||Nt<0||Zt<0)&&(ot>0||Nt>0||Zt>0))return null;let Tt=ot+Nt+Zt;if(Tt===0)return null;let Lt=F*(ot*z+Nt*Y+Zt*nt);return(Tt>0?Lt<0:Lt>0)?null:this.at(Lt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mu=new _e,ki=new Wo,xo=new Es,gu=new W,_o=new W,yo=new W,vo=new W,hc=new W,bo=new W,xu=new W,So=new W,_n=class extends xn{constructor(t=new bi,e=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hc.fromBufferAttribute(u,t),o?bo.addScaledVector(hc,h):bo.addScaledVector(hc.sub(e),h))}e.add(bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(xo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(xo,gu)===null||ki.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),ki.copy(t.ray).applyMatrix4(mu),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,E=M;v<E;v+=3){let T=a.getX(v),_=a.getX(v+1),w=a.getX(v+2);s=Mo(this,m,t,i,c,h,u,T,_,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=Mo(this,o,t,i,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,E=M;v<E;v+=3){let T=v,_=v+1,w=v+2;s=Mo(this,m,t,i,c,h,u,T,_,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=p,M=p+1,v=p+2;s=Mo(this,o,t,i,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Vm(n,t,e,i,s,r,o,a){let l;if(t.side===Je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;So.copy(a),So.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(So);return c<e.near||c>e.far?null:{distance:c,point:So.clone(),object:n}}function Mo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,_o),n.getVertexPosition(l,yo),n.getVertexPosition(c,vo);let h=Vm(n,t,e,i,_o,yo,vo,xu);if(h){let u=new W;_i.getBarycoord(xu,_o,yo,vo,u),s&&(h.uv=_i.getInterpolatedAttribute(s,a,l,c,u,new ee)),r&&(h.uv1=_i.getInterpolatedAttribute(r,a,l,c,u,new ee)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,l,c,u,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};_i.getNormal(_o,yo,vo,d.normal),h.face=d,h.barycoord=u}return h}var Xo=class extends Ke{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ne,h=Ne,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=new Es,Gm=new ee(.5,.5),wo=new W,Hi=class{constructor(t=new Cn,e=new Cn,i=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],y=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,m-g,E-y).normalize(),s[1].setComponents(c+o,f+h,m+g,E+y).normalize(),s[2].setComponents(c+a,f+u,m+x,E+M).normalize(),s[3].setComponents(c-a,f-u,m-x,E-M).normalize(),i)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,f-d,m-p,E-v).normalize();else if(s[4].setComponents(c-l,f-d,m-p,E-v).normalize(),e===mn)s[5].setComponents(c+l,f+d,m+p,E+v).normalize();else if(e===ur)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=Gm.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new _e,Yo=class n{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hi),i[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var _r=class extends Ke{constructor(t=[],e=qi,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yr=class extends Ke{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends Ke{constructor(t,e,i=Rn,s,r,o,a=Ne,l=Ne,c,h=si,u=1){if(h!==si&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vr=class extends ri{constructor(t,e=Rn,i=qi,s,r,o=Ne,a=Ne,l,c=si){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},br=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},As=class n extends bi{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gn(c,3)),this.setAttribute("normal",new gn(h,3)),this.setAttribute("uv",new gn(u,2));function g(x,p,m,y,M,v,E,T,_,w,O){let P=v/_,D=E/w,z=v/2,$=E/2,I=T/2,Y=_+1,K=w+1,H=0,nt=0,X=new W;for(let tt=0;tt<K;tt++){let F=tt*D-$;for(let rt=0;rt<Y;rt++){let Mt=rt*P-z;X[x]=Mt*y,X[p]=F*M,X[m]=I,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(rt/_),u.push(1-tt/w),H+=1}}for(let tt=0;tt<w;tt++)for(let F=0;F<_;F++){let rt=d+F+Y*tt,Mt=d+F+Y*(tt+1),V=d+(F+1)+Y*(tt+1),et=d+(F+1)+Y*tt;l.push(rt,Mt,et),l.push(Mt,V,et),nt+=6}a.addGroup(f,nt,O),f+=nt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wi=class n extends bi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let y=m*d-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-y,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let M=y+c*m,v=y+c*(m+1),E=y+1+c*(m+1),T=y+1+c*m;f.push(M,v,T),f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new gn(g,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Zi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(yu(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=Zi(n[e]);for(let s in i)t[s]=i[s]}return t}function yu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var cd={clone:Zi,merge:He},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=Hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _e().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $o=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Eo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Si=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends Si{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:r=t,a=2*e-i;break;case pc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:o=t,l=2*i-e;break;case pc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*x+.5*g,v=f*p-f*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+y*o[c+E]+M*o[l+E]+v*o[u+E];return r}},Jo=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Qo=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jo=class extends Si{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=f*d+g*2,y=u[m],M=u[m+1],v=t*d+g*2,E=h[v],T=h[v+1],_=qm(i,e,y,E,s);r[g]=hd(_,x,M,T,p)}return r}};function hd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ym(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function qm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=hd(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ym(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Eo(t.settings)&&(i.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Eo(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Eo(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ut("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=ko;var Mi=class extends rn{constructor(t,e,i){super(t,e,i)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=lr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends rn{constructor(t,e,i,s){super(t,e,i,s)}};ta.prototype.ValueTypeName="color";var ea=class extends rn{constructor(t,e,i,s){super(t,e,i,s)}};ea.prototype.ValueTypeName="number";var na=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sr=class extends rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new na(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends rn{constructor(t,e,i){super(t,e,i)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=lr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends rn{constructor(t,e,i,s){super(t,e,i,s)}};ia.prototype.ValueTypeName="vector";var sa=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new sa,ra=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=new W,Ao=new Gn,Bn=new W,Mr=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Ao,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(To,Ao,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xi=new W,Su=new ee,Mu=new ee,$e=class extends Mr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Su,Mu),e.subVectors(Mu,Su)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oa=class extends Mr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _s=-90,ys=1,Cs=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(_s,ys,t,e);s.layers=this.layers,this.add(s);let r=new $e(_s,ys,t,e);r.layers=this.layers,this.add(r);let o=new $e(_s,ys,t,e);o.layers=this.layers,this.add(o);let a=new $e(_s,ys,t,e);a.layers=this.layers,this.add(a);let l=new $e(_s,ys,t,e);l.layers=this.layers,this.add(l);let c=new $e(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},aa=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qc="\\[\\]\\.:\\/",$m=new RegExp("["+qc+"]","g"),$c="[^"+qc+"]",Zm="[^"+qc.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",$c),Jm=/(WCOD+)?/.source.replace("WCOD",Zm),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),tg=new RegExp("^"+Km+Jm+Qm+jm+"$"),eg=["material","materials","bones","map"],mc=class{constructor(t,e,i){let s=i||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},he=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($m,"")}static parseTrackName(t){let e=tg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=mc;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bT=new Float32Array(1);var gc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Zc(n,t,e,i){let s=ng(i);switch(e){case Uc:return n*t;case Bc:return n*t/s.components*s.byteLength;case pa:return n*t/s.components*s.byteLength;case Ti:return n*t*2/s.components*s.byteLength;case ma:return n*t*2/s.components*s.byteLength;case Fc:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case ga:return n*t*4/s.components*s.byteLength;case Tr:case Ar:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _a:case va:return Math.max(n,16)*Math.max(t,8)/4;case xa:case ya:return Math.max(n,8)*Math.max(t,8)/2;case ba:case Sa:case wa:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Ir:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ga:case Ha:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pr:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(n){switch(n){case on:case Lc:return{byteLength:1,components:1};case Ls:case Dc:case Pn:return{byteLength:2,components:1};case da:case fa:return{byteLength:2,components:4};case Rn:case ua:case In:return{byteLength:4,components:1};case Nc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Dd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rx=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform float backgroundBlurriness;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ax=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Px=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:rg,alphahash_pars_fragment:og,alphamap_fragment:ag,alphamap_pars_fragment:lg,alphatest_fragment:cg,alphatest_pars_fragment:hg,aomap_fragment:ug,aomap_pars_fragment:dg,batching_pars_vertex:fg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:xg,iridescence_fragment:_g,bumpmap_pars_fragment:yg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Mg,color_fragment:wg,color_pars_fragment:Eg,color_pars_vertex:Tg,color_vertex:Ag,common:Cg,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Pg,emissivemap_fragment:Lg,emissivemap_pars_fragment:Dg,colorspace_fragment:Ng,colorspace_pars_fragment:Og,envmap_fragment:Ug,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Bg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Kg,envmap_vertex:zg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Hg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:Yg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:$g,lights_pars_begin:Zg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:jg,lights_phong_pars_fragment:t0,lights_physical_fragment:e0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:r0,lightprobes_pars_fragment:o0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:d0,map_particle_fragment:f0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:x0,morphcolor_vertex:_0,morphnormal_vertex:y0,morphtarget_pars_vertex:v0,morphtarget_vertex:b0,normal_fragment_begin:S0,normal_fragment_maps:M0,normal_pars_fragment:w0,normal_pars_vertex:E0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:P0,opaque_fragment:L0,packing:D0,premultiplied_alpha_fragment:N0,project_vertex:O0,dithering_fragment:U0,dithering_pars_fragment:F0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:V0,shadowmap_vertex:G0,shadowmask_pars_fragment:H0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:Y0,skinnormal_vertex:q0,specularmap_fragment:$0,specularmap_pars_fragment:Z0,tonemapping_fragment:K0,tonemapping_pars_fragment:J0,transmission_fragment:Q0,transmission_pars_fragment:j0,uv_pars_fragment:tx,uv_pars_vertex:ex,uv_vertex:nx,worldpos_vertex:ix,background_vert:sx,background_frag:rx,backgroundCube_vert:ox,backgroundCube_frag:ax,cube_vert:lx,cube_frag:cx,depth_vert:hx,depth_frag:ux,distance_vert:dx,distance_frag:fx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:xx,meshbasic_vert:_x,meshbasic_frag:yx,meshlambert_vert:vx,meshlambert_frag:bx,meshmatcap_vert:Sx,meshmatcap_frag:Mx,meshnormal_vert:wx,meshnormal_frag:Ex,meshphong_vert:Tx,meshphong_frag:Ax,meshphysical_vert:Cx,meshphysical_frag:Rx,meshtoon_vert:Ix,meshtoon_frag:Px,points_vert:Lx,points_frag:Dx,shadow_vert:Nx,shadow_frag:Ox,sprite_vert:Ux,sprite_frag:Fx},vt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Yn={basic:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:He([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:He([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:He([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new te(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:He([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:He([vt.points,vt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:He([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:He([vt.common,vt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:He([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:He([vt.sprite,vt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:He([vt.common,vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:He([vt.lights,vt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Yn.physical={uniforms:He([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var qa={r:0,b:0,g:0},Bx=new _e,Nd=new Ft;Nd.set(-1,0,0,0,1,0,0,0,1);function kx(n,t,e,i,s,r){let o=new te(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function g(y){let M=!1,v=f(y);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new _n(new As(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Zi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=$t.getTransfer(v.colorSpace)!==se,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _n(new Wi(2,2),new Hn({name:"BackgroundMaterial",uniforms:Zi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$t.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(qa,Yc(n)),e.buffers.color.setClear(qa.r,qa.g,qa.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:g,addToRenderList:x,dispose:m}}function zx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,z,$,I,Y){let K=!1,H=u(D,I,$,z);r!==H&&(r=H,c(r.object)),K=f(D,I,$,Y),K&&g(D,I,$,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(D,z,$,I),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,z,$,I){let Y=I.wireframe===!0,K=i[z.id];K===void 0&&(K={},i[z.id]=K);let H=D.isInstancedMesh===!0?D.id:0,nt=K[H];nt===void 0&&(nt={},K[H]=nt);let X=nt[$.id];X===void 0&&(X={},nt[$.id]=X);let tt=X[Y];return tt===void 0&&(tt=d(l()),X[Y]=tt),tt}function d(D){let z=[],$=[],I=[];for(let Y=0;Y<e;Y++)z[Y]=0,$[Y]=0,I[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,z,$,I){let Y=r.attributes,K=z.attributes,H=0,nt=$.getAttributes();for(let X in nt)if(nt[X].location>=0){let F=Y[X],rt=K[X];if(rt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),F===void 0||F.attribute!==rt||rt&&F.data!==rt.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function g(D,z,$,I){let Y={},K=z.attributes,H=0,nt=$.getAttributes();for(let X in nt)if(nt[X].location>=0){let F=K[X];F===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(F=D.instanceColor));let rt={};rt.attribute=F,F&&F.data&&(rt.data=F.data),Y[X]=rt,H++}r.attributes=Y,r.attributesNum=H,r.index=I}function x(){let D=r.newAttributes;for(let z=0,$=D.length;z<$;z++)D[z]=0}function p(D){m(D,0)}function m(D,z){let $=r.newAttributes,I=r.enabledAttributes,Y=r.attributeDivisors;$[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),Y[D]!==z&&(n.vertexAttribDivisor(D,z),Y[D]=z)}function y(){let D=r.newAttributes,z=r.enabledAttributes;for(let $=0,I=z.length;$<I;$++)z[$]!==D[$]&&(n.disableVertexAttribArray($),z[$]=0)}function M(D,z,$,I,Y,K,H){H===!0?n.vertexAttribIPointer(D,z,$,Y,K):n.vertexAttribPointer(D,z,$,I,Y,K)}function v(D,z,$,I){x();let Y=I.attributes,K=$.getAttributes(),H=z.defaultAttributeValues;for(let nt in K){let X=K[nt];if(X.location>=0){let tt=Y[nt];if(tt===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let F=tt.normalized,rt=tt.itemSize,Mt=t.get(tt);if(Mt===void 0)continue;let V=Mt.buffer,et=Mt.type,pt=Mt.bytesPerElement,at=et===n.INT||et===n.UNSIGNED_INT||tt.gpuType===ua;if(tt.isInterleavedBufferAttribute){let ot=tt.data,Nt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Zt=tt.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Tt=0;Tt<X.locationSize;Tt++)m(X.location+Tt,ot.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Tt=0;Tt<X.locationSize;Tt++)p(X.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Tt=0;Tt<X.locationSize;Tt++)M(X.location+Tt,rt/X.locationSize,et,F,Nt*pt,(Zt+rt/X.locationSize*Tt)*pt,at)}else{if(tt.isInstancedBufferAttribute){for(let ot=0;ot<X.locationSize;ot++)m(X.location+ot,tt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ot=0;ot<X.locationSize;ot++)p(X.location+ot);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ot=0;ot<X.locationSize;ot++)M(X.location+ot,rt/X.locationSize,et,F,rt*pt,rt/X.locationSize*ot*pt,at)}}else if(H!==void 0){let F=H[nt];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(X.location,F);break;case 3:n.vertexAttrib3fv(X.location,F);break;case 4:n.vertexAttrib4fv(X.location,F);break;default:n.vertexAttrib1fv(X.location,F)}}}}y()}function E(){O();for(let D in i){let z=i[D];for(let $ in z){let I=z[$];for(let Y in I){let K=I[Y];for(let H in K)h(K[H].object),delete K[H];delete I[Y]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let z=i[D.id];for(let $ in z){let I=z[$];for(let Y in I){let K=I[Y];for(let H in K)h(K[H].object),delete K[H];delete I[Y]}}delete i[D.id]}function _(D){for(let z in i){let $=i[z];for(let I in $){let Y=$[I];if(Y[D.id]===void 0)continue;let K=Y[D.id];for(let H in K)h(K[H].object),delete K[H];delete Y[D.id]}}}function w(D){for(let z in i){let $=i[z],I=D.isInstancedMesh===!0?D.id:0,Y=$[I];if(Y!==void 0){for(let K in Y){let H=Y[K];for(let nt in H)h(H[nt].object),delete H[nt];delete Y[K]}delete $[I],Object.keys($).length===0&&delete i[z]}}}function O(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Vx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ln&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==on&&_!==In&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:T}}function Hx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Cn,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,M=y*4,v=m.clippingState||null;l.value=v,v=h(g,d,M,f);for(let E=0;E!==M;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Or=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Xi});r.uniforms.tEquirect.value=e;let o=new _n(s,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=Ze),new Cs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},dd=256,Wx=3,Xx=20,Od=256,Ud=16,Yx=3,qx=new W,$x=new te,Za=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new _n(new As(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=qx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor($x));let p=new Cs(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dd,ad(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===Ps?this._setSize(t.image.length===0?dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=fd(t,!1,!1),i=Math.log2(t)-Wx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qi||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Kx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ud);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Yx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Od*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function fd(n,t,e){return new Or(n,{minFilter:oi,generateMipmaps:t,type:Pn,colorSpace:cr,depthBuffer:e})}function Ur(n,t,e){return new Hn({name:n,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:Je,blending:Xi,depthTest:!1,depthWrite:!1})}function Zx(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Od}u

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
	`)}function Kx(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ud}},`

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
	`)}function Jx(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xx}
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
	`)}function pd(){return Ur("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function md(){return Ur("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===la||f===ca)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Or(g.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===la||f===ca,x=f===qi||f===Ps;if(g||x){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Za(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Za(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===la?d.mapping=qi:f===ca&&(d.mapping=Ps),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function jx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ar("WebGLRenderer: "+i+" extension not supported."),s}}}function t_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?xr:gr,v=new M(Math.ceil(y/3)*6,1),E=v.array;if(x!==null){let _=x.array;m=x.version;for(let w=0,O=0;w<y;w+=3){let P=_[w+0],D=_[w+1],z=_[w+2];E[O++]=P,E[O++]=D,E[O++]=D,E[O++]=z,E[O++]=z,E[O++]=P}}else{m=p.version;for(let _=0,w=0;_<y;_+=3){let O=_+0,P=_+1,D=_+2;E[w++]=O,E[w++]=P,E[w++]=P,E[w++]=D,E[w++]=D,E[w++]=O}}v.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,v)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function e_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function n_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function i_(n,t,e){let i=new WeakMap,s=new ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let O=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*E*4*u),_=new fr(T,v,E,u);_.type=In,_.needsUpdate=!0;let w=M*4;for(let P=0;P<u;P++){let D=p[P],z=m[P],$=y[P],I=v*E*4*P;for(let Y=0;Y<D.count;Y++){let K=Y*w;f===!0&&(s.fromBufferAttribute(D,Y),T[I+K+0]=s.x,T[I+K+1]=s.y,T[I+K+2]=s.z,T[I+K+3]=0),g===!0&&(s.fromBufferAttribute(z,Y),T[I+K+4]=s.x,T[I+K+5]=s.y,T[I+K+6]=s.z,T[I+K+7]=0),x===!0&&(s.fromBufferAttribute($,Y),T[I+K+8]=s.x,T[I+K+9]=s.y,T[I+K+10]=s.z,T[I+K+11]=$.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ee(v,E)},i.set(a,d),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function s_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var r_={[wc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function o_(n,t,e,i,s,r){let o=new sn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new bi;h.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gn([0,2,0,0,2,0],2));let u=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _n(h,u),f=new oa(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,y=null,M=[],v=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<M.length;_++){let w=M[_];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let T=o.width,_=o.height;M.length>0&&a===null&&(a=new sn(T,_,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(T,_,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(O=>O.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ri(T,_),r===!0&&(c.format=ai,c.type=$i)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let O=0;O<M.length;O++){let P=M[O];P.setSize&&P.setSize(T,_),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,T){if(p||E.toneMapping===Wn&&M.length===0)return!1;if(y=T,T!==null){let _=T.width,w=T.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return v===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Wn,!0},this.hasRenderPass=function(){return v},this.end=function(E,T){E.toneMapping=m,p=!0;let _=o,w=a;for(let O=0;O<M.length;O++){let P=M[O];P.enabled!==!1&&(P.render(E,w,_,T),P.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,u.defines={},$t.getTransfer(g)===se&&(u.defines.SRGB_TRANSFER="");let O=r_[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(y),E.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Fd=new Ke,Bd=new ri(1,1),kd=new vr(1),zd=new fr,Vd=new Ho,Gd=new _r,gd=[],xd=[],_d=new Float32Array(16),yd=new Float32Array(9),vd=new Float32Array(4);function Ns(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ja(n,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function u_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;vd.set(i),n.uniformMatrix2fv(this.addr,!1,vd),Re(e,i)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;yd.set(i),n.uniformMatrix3fv(this.addr,!1,yd),Re(e,i)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;_d.set(i),n.uniformMatrix4fv(this.addr,!1,_d),Re(e,i)}}function p_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function __(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function Qa(n){return n.version===0&&(n.compareFunction=Gc,n.needsUpdate=!0),n}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Qa(Bd):r=Fd,e.setTexture2D(t||r,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vd,s)}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Qa(kd):r=Gd,e.setTextureCube(t||r,s)}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zd,s)}function T_(n){switch(n){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return y_;case 36295:return v_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return E_}}function A_(n,t){n.uniform1fv(this.addr,t)}function C_(n,t){let e=Ns(t,this.size,2);n.uniform2fv(this.addr,e)}function R_(n,t){let e=Ns(t,this.size,3);n.uniform3fv(this.addr,e)}function I_(n,t){let e=Ns(t,this.size,4);n.uniform4fv(this.addr,e)}function P_(n,t){let e=Ns(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L_(n,t){let e=Ns(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function D_(n,t){let e=Ns(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function N_(n,t){n.uniform1iv(this.addr,t)}function O_(n,t){n.uniform2iv(this.addr,t)}function U_(n,t){n.uniform3iv(this.addr,t)}function F_(n,t){n.uniform4iv(this.addr,t)}function B_(n,t){n.uniform1uiv(this.addr,t)}function k_(n,t){n.uniform2uiv(this.addr,t)}function z_(n,t){n.uniform3uiv(this.addr,t)}function V_(n,t){n.uniform4uiv(this.addr,t)}function G_(n,t,e){let i=this.cache,s=t.length,r=Ja(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Qa(Bd):o=Fd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function H_(n,t,e){let i=this.cache,s=t.length,r=Ja(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vd,r[o])}function W_(n,t,e){let i=this.cache,s=t.length,r=Ja(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Qa(kd):o=Gd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function X_(n,t,e){let i=this.cache,s=t.length,r=Ja(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zd,r[o])}function Y_(n){switch(n){case 5126:return A_;case 35664:return C_;case 35665:return R_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return O_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return B_;case 36294:return k_;case 36295:return z_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var Qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=T_(e.type)}},jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function bd(n,t){n.seq.push(t),n.map[t.id]=t}function q_(n,t,e){let i=n.name,s=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),o=Kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bd(e,c===void 0?new Qc(a,n,t):new jc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new th(a),bd(e,u)),e=u}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);q_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var $_=37297,Z_=0;function K_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Md=new Ft;function J_(n){$t._getMatrix(Md,$t.workingColorSpace,n);let t=`mat3( ${Md.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(n)){case hr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K_(n.getShaderSource(t),a)}else return r}function Q_(n,t){let e=J_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j_={[wc]:"Linear",[Ec]:"Reinhard",[Tc]:"Cineon",[Ac]:"ACESFilmic",[Rc]:"AgX",[Ic]:"Neutral",[Cc]:"Custom"};function ty(n,t){let e=j_[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $a=new W;function ey(){$t.getLuminanceCoefficients($a);let n=$a.x.toFixed(4),t=$a.y.toFixed(4),e=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ny(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function iy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Nr(n){return n!==""}function Ed(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(n){return n.replace(ry,oy)}function oy(n,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eh(e)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(n){return n.replace(ay,ly)}function ly(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var cy={[wr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function hy(n){return cy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uy={[Ps]:"ENVMAP_MODE_REFRACTION"};function dy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fy={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function py(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fy[n.combine]||"ENVMAP_BLENDING_NONE"}function my(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dy(e),u=py(e),d=ny(e),f=iy(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(x=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),ey(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=eh(o),o=Ed(o,e),o=Td(o,e),a=eh(a),a=Ed(a,e),a=Td(a,e),o=Ad(o),a=Ad(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+x+o,M=m+p+a,v=Sd(s,s.VERTEX_SHADER,y),E=Sd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(v)||"",$=s.getShaderInfoLog(E)||"",I=D.trim(),Y=z.trim(),K=$.trim(),H=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,E);else{let X=wd(s,v,"vertex"),tt=wd(s,E,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+X+`
`+tt)}else I!==""?Ot("WebGLProgram: Program Info Log:",I):(Y===""||K==="")&&(nt=!1);nt&&(P.diagnostics={runnable:H,programLog:I,vertexShader:{log:Y,prefix:x},fragmentShader:{log:K,prefix:p}})}s.deleteShader(v),s.deleteShader(E),_=new Ds(s,g),w=sy(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,$_)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var gy=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ih(t),e.set(t,i)),i}},ih=class{constructor(t){this.id=gy++,this.code=t,this.usedTimes=0}};function xy(n){return n===Ti||n===Ir||n===Pr}function _y(n,t,e,i,s,r){let o=new pr,a=new nh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,O,P,D,z){let $=P.fog,I=D.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||Y,K),nt=d[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Ot("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let tt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,F=tt!==void 0?tt.length:0,rt=0;I.morphAttributes.position!==void 0&&(rt=1),I.morphAttributes.normal!==void 0&&(rt=2),I.morphAttributes.color!==void 0&&(rt=3);let Mt,V,et,pt;if(nt){let yt=Yn[nt];Mt=yt.vertexShader,V=yt.fragmentShader}else{Mt=_.vertexShader,V=_.fragmentShader;let yt=a.getVertexShaderStage(_),re=a.getFragmentShaderStage(_);a.update(_,yt,re),et=yt.id,pt=re.id}let at=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,Zt=D.isBatchedMesh===!0,Tt=!!_.map,Lt=!!_.matcap,Xt=!!H,kt=Xt&&H.isPMREMTexture===!0,Qt=!!_.aoMap,oe=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,le=!!_.normalMap,Fn=!!_.displacementMap,Ie=!!_.emissiveMap,hn=!!_.metalnessMap,un=!!_.roughnessMap,dn=_.anisotropy>0,L=_.clearcoat>0,fn=_.diffuseRoughness>0,ue=_.dispersion>0,de=_.retroreflectivity>0,xt=_.iridescence>0,Ae=_.sheen>0,Dt=_.transmission>0,Bt=dn&&!!_.anisotropyMap,A=L&&!!_.clearcoatMap,b=L&&!!_.clearcoatNormalMap,B=L&&!!_.clearcoatRoughnessMap,it=fn&&!!_.diffuseRoughnessMap,j=xt&&!!_.iridescenceMap,ct=xt&&!!_.iridescenceThicknessMap,mt=Ae&&!!_.sheenColorMap,Z=Ae&&!!_.sheenRoughnessMap,J=!!_.specularMap,ut=!!_.specularColorMap,C=!!_.specularIntensityMap,Q=Dt&&!!_.transmissionMap,q=Dt&&!!_.thicknessMap,dt=!!_.gradientMap,lt=!!_.alphaMap,ht=_.alphaTest>0,It=!!_.alphaHash,Ht=!!_.extensions,st=Wn;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(st=n.toneMapping);let Pt=kt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Gt={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Mt,fragmentShader:V,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Zt,batchingColor:Zt&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:Lt,envMap:Xt,envMapMode:Xt&&H.mapping,envMapPMREM:kt,envMapMaxLod:kt?Pt.length-1:null,envMapSize:kt?Pt[0].width:null,aoMap:Qt,lightMap:oe,bumpMap:Te,normalMap:le,displacementMap:Fn,emissiveMap:Ie,normalMapObjectSpace:le&&_.normalMapType===Zu,normalMapTangentSpace:le&&_.normalMapType===kc,packedNormalMap:le&&_.normalMapType===kc&&xy(_.normalMap.format),metalnessMap:hn,roughnessMap:un,anisotropy:dn,anisotropyMap:Bt,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:fn,diffuseRoughnessMap:it,dispersion:ue,retroreflection:de,iridescence:xt,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Ae,sheenColorMap:mt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ut,specularIntensityMap:C,transmission:Dt,transmissionMap:Q,thicknessMap:q,gradientMap:dt,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:ht,alphaHash:It,combine:_.combine,mapUv:Tt&&f(_.map.channel),aoMapUv:Qt&&f(_.aoMap.channel),lightMapUv:oe&&f(_.lightMap.channel),bumpMapUv:Te&&f(_.bumpMap.channel),normalMapUv:le&&f(_.normalMap.channel),displacementMapUv:Fn&&f(_.displacementMap.channel),emissiveMapUv:Ie&&f(_.emissiveMap.channel),metalnessMapUv:hn&&f(_.metalnessMap.channel),roughnessMapUv:un&&f(_.roughnessMap.channel),anisotropyMapUv:Bt&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:ut&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:lt&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(le||dn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Tt||lt),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:rt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:z.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&$t.getTransfer(_.map.colorSpace)===se,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&$t.getTransfer(_.emissiveMap.colorSpace)===se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yn,flipSided:_.side===Je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)w.push(O),w.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(p(w,_),m(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let w=d[_.type],O;if(w){let P=Yn[w];O=cd.clone(P.uniforms)}else O=_.uniforms;return O}function M(_,w){let O=h.get(w);return O!==void 0?++O.usedTimes:(O=new my(n,w,_,s),c.push(O),h.set(w,O)),O}function v(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:T}}function yy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function vy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Rd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Id(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,x,p,m){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},n[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function l(d,f,g,x,p,m,y){y.reversedDepth===!0&&(p=-p);let M=a(d,f,g,x,p,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(d,f,g,x,p,m){let y=a(d,f,g,x,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||vy),i.length>1&&i.sort(f||Rd),s.length>1&&s.sort(f||Rd)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function by(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Id,n.set(i,[o])):s>=r.length?(o=new Id,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new te};break;case"SpotLight":e={position:new W,direction:new W,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function My(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var wy=0;function Ey(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ty(n){let t=new Sy,e=My(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new _e,o=new _e;function a(c){let h=0,u=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,y=0,M=0,v=0,E=0,T=0,_=0,w=0,O=0,P=0;c.sort(Ey);for(let z=0,$=c.length;z<$;z++){let I=c[z],Y=I.color,K=I.intensity,H=I.distance,nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ti?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*K,u+=Y.g*K,d+=Y.b*K;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],K);P++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,F=e.get(I);F.shadowIntensity=tt.intensity,F.shadowBias=tt.bias,F.shadowNormalBias=tt.normalBias,F.shadowRadius=tt.radius,F.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=F,i.sunShadowMap[g]=nt;let rt=tt.getViewportCount();for(let Mt=0;Mt<rt;Mt++)i.sunShadowMatrix[x+Mt]=tt.getMatrix(Mt),i.sunShadowCascade[x+Mt]=tt._cascadeData[Mt];x+=rt,g++}i.sun[f]=X,f++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,F=e.get(I);F.shadowIntensity=tt.intensity,F.shadowBias=tt.bias,F.shadowNormalBias=tt.normalBias,F.shadowRadius=tt.radius,F.shadowMapSize=tt.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=nt,i.directionalShadowMatrix[p]=I.shadow.matrix,E++}i.directional[p]=X,p++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(Y).multiplyScalar(K),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[y]=X;let tt=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,tt.updateMatrices(I),I.castShadow&&O++),i.spotLightMatrix[y]=tt.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=tt.intensity,F.shadowBias=tt.bias,F.shadowNormalBias=tt.normalBias,F.shadowRadius=tt.radius,F.shadowMapSize=tt.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=nt,_++}y++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(Y).multiplyScalar(K),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=X,M++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let tt=I.shadow,F=e.get(I);F.shadowIntensity=tt.intensity,F.shadowBias=tt.bias,F.shadowNormalBias=tt.normalBias,F.shadowRadius=tt.radius,F.shadowMapSize=tt.mapSize,F.shadowCameraNear=tt.camera.near,F.shadowCameraFar=tt.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=nt,i.pointShadowMatrix[m]=I.shadow.matrix,T++}i.point[m]=X,m++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(K),X.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[v]=X,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==y||D.rectAreaLength!==M||D.hemiLength!==v||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-O,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=P,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=y,D.rectAreaLength=M,D.hemiLength=v,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=P,i.version=wy++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(v.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Pd(n){let t=new Ty(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ay(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pd(n),t.set(s,[a])):r>=o.length?(a=new Pd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`,Iy=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Py=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Ld=new _e,Dr=new W,Jc=new W;function Ly(n,t,e){let i=new Hi,s=new ee,r=new ee,o=new ge,a=new $o,l=new Zo,c={},h=e.maxTextureSize,u={[Ei]:Je,[Je]:Ei,[yn]:yn},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Cy,fragmentShader:Ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new bi;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _n(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let m=this.type;this.render=function(T,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Tu&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let O=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Xi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let $=m!==this.type;$&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Y=>Y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Y=T.length;I<Y;I++){let K=T[I],H=K.shadow;if(H===void 0){Ot("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let nt=H.getFrameExtents();s.multiply(nt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||$===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Rs){if(K.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new sn(s.x,s.y,{format:Ti,type:Pn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new ri(s.x,s.y,In),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=si,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ne,H.map.depthTexture.magFilter=Ne}else K.isPointLight?(H.map=new Or(s.x),H.map.depthTexture=new vr(s.x,Rn)):(H.map=new sn(s.x,s.y),H.map.depthTexture=new ri(s.x,s.y,Rn)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=si,this.type===wr?(H.map.depthTexture.compareFunction=X?Vc:zc,H.map.depthTexture.minFilter=Ze,H.map.depthTexture.magFilter=Ze):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ne,H.map.depthTexture.magFilter=Ne);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,w);let F=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let rt=0;rt<tt;rt++){let Mt=H.getCamera(rt);if(K.isPointLight){let V=H.camera,et=H.matrix,pt=K.distance||V.far;pt!==V.far&&(V.far=pt,V.updateProjectionMatrix()),Dr.setFromMatrixPosition(K.matrixWorld),V.position.copy(Dr),Jc.copy(V.position),Jc.add(Iy[rt]),V.up.copy(Py[rt]),V.lookAt(Jc),V.updateMatrixWorld(),et.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Ld.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ld,V.coordinateSystem,V.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(H.map),n.clear());let V=H.getViewport(rt);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),z.viewport(o)}i=H.getFrustum(rt),v(_,w,Mt,K,F,this.type)}H.isPointLightShadow!==!0&&this.type===Rs&&y(H,w),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(O,P,D)};function y(T,_){let w=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new sn(s.x,s.y,{format:Ti,type:Pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,w,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,w,f,x,null)}function M(T,_,w,O){let P=null,D=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)P=D;else if(P=w.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=P.uuid,$=_.uuid,I=c[z];I===void 0&&(I={},c[z]=I);let Y=I[$];Y===void 0&&(Y=P.clone(),I[$]=Y,_.addEventListener("dispose",E)),P=Y}if(P.visible=_.visible,P.wireframe=_.wireframe,O===Rs?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=n.properties.get(P);z.light=w}return P}function v(T,_,w,O,P,D){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Rs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let I=t.update(T),Y=T.material;if(Array.isArray(Y)){let K=I.groups;for(let H=0,nt=K.length;H<nt;H++){let X=K[H],tt=Y[X.materialIndex];if(tt&&tt.visible){let F=M(T,tt,O,D);T.onBeforeShadow(n,T,_,w,I,F,X),n.renderBufferDirect(w,null,I,F,T,X),T.onAfterShadow(n,T,_,w,I,F,X)}}}else if(Y.visible){let K=M(T,Y,O,D);T.onBeforeShadow(n,T,_,w,I,K,null),n.renderBufferDirect(w,null,I,K,T,null),T.onAfterShadow(n,T,_,w,I,K,null)}}let $=T.children;for(let I=0,Y=$.length;I<Y;I++)v($[I],_,w,O,P,D)}function E(T){T.target.removeEventListener("dispose",E);for(let w in c){let O=c[w],P=T.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function Dy(n,t){function e(){let C=!1,Q=new ge,q=null,dt=new ge(0,0,0,0);return{setMask:function(lt){q!==lt&&!C&&(n.colorMask(lt,lt,lt,lt),q=lt)},setLocked:function(lt){C=lt},setClear:function(lt,ht,It,Ht,st){st===!0&&(lt*=Ht,ht*=Ht,It*=Ht),Q.set(lt,ht,It,Ht),dt.equals(Q)===!1&&(n.clearColor(lt,ht,It,Ht),dt.copy(Q))},reset:function(){C=!1,q=null,dt.set(-1,0,0,0)}}}function i(){let C=!1,Q=!1,q=null,dt=null,lt=null;return{setReversed:function(ht){if(Q!==ht){let It=t.get("EXT_clip_control");ht?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),Q=ht;let Ht=lt;lt=null,this.setClear(Ht)}},getReversed:function(){return Q},setTest:function(ht){ht?ot(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(ht){q!==ht&&!C&&(n.depthMask(ht),q=ht)},setFunc:function(ht){if(Q&&(ht=od[ht]),dt!==ht){switch(ht){case Io:n.depthFunc(n.NEVER);break;case Po:n.depthFunc(n.ALWAYS);break;case Lo:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case Do:n.depthFunc(n.EQUAL);break;case No:n.depthFunc(n.GEQUAL);break;case Oo:n.depthFunc(n.GREATER);break;case Uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=ht}},setLocked:function(ht){C=ht},setClear:function(ht){lt!==ht&&(lt=ht,Q&&(ht=1-ht),n.clearDepth(ht))},reset:function(){C=!1,q=null,dt=null,lt=null,Q=!1}}}function s(){let C=!1,Q=null,q=null,dt=null,lt=null,ht=null,It=null,Ht=null,st=null;return{setTest:function(Pt){C||(Pt?ot(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Pt){Q!==Pt&&!C&&(n.stencilMask(Pt),Q=Pt)},setFunc:function(Pt,Gt,yt){(q!==Pt||dt!==Gt||lt!==yt)&&(n.stencilFunc(Pt,Gt,yt),q=Pt,dt=Gt,lt=yt)},setOp:function(Pt,Gt,yt){(ht!==Pt||It!==Gt||Ht!==yt)&&(n.stencilOp(Pt,Gt,yt),ht=Pt,It=Gt,Ht=yt)},setLocked:function(Pt){C=Pt},setClear:function(Pt){st!==Pt&&(n.clearStencil(Pt),st=Pt)},reset:function(){C=!1,Q=null,q=null,dt=null,lt=null,ht=null,It=null,Ht=null,st=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,y=null,M=null,v=null,E=null,T=null,_=null,w=new te(0,0,0),O=0,P=!1,D=null,z=null,$=null,I=null,Y=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,nt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=nt>=2);let tt=null,F={},rt=n.getParameter(n.SCISSOR_BOX),Mt=n.getParameter(n.VIEWPORT),V=new ge().fromArray(rt),et=new ge().fromArray(Mt);function pt(C,Q,q,dt){let lt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(C,ht),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<q;It++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(Q+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ht}let at={};at[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(bs),Te(!1),le(xc),ot(n.CULL_FACE),Qt(Xi);function ot(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Nt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Zt(C,Q){return d[C]!==Q?(n.bindFramebuffer(C,Q),d[C]=Q,C===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),C===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Tt(C,Q){let q=g,dt=!1;if(C){q=f.get(Q),q===void 0&&(q=[],f.set(Q,q));let lt=C.textures;if(q.length!==lt.length||q[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,It=lt.length;ht<It;ht++)q[ht]=n.COLOR_ATTACHMENT0+ht;q.length=lt.length,dt=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,dt=!0);dt&&n.drawBuffers(q)}function Lt(C){return x!==C?(n.useProgram(C),x=C,!0):!1}let Xt={[Yi]:n.FUNC_ADD,[Cu]:n.FUNC_SUBTRACT,[Ru]:n.FUNC_REVERSE_SUBTRACT};Xt[Iu]=n.MIN,Xt[Pu]=n.MAX;let kt={[Lu]:n.ZERO,[Du]:n.ONE,[Nu]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[zu]:n.SRC_ALPHA_SATURATE,[Bu]:n.DST_COLOR,[Uu]:n.DST_ALPHA,[Ou]:n.ONE_MINUS_SRC_COLOR,[Sc]:n.ONE_MINUS_SRC_ALPHA,[ku]:n.ONE_MINUS_DST_COLOR,[Fu]:n.ONE_MINUS_DST_ALPHA,[Vu]:n.CONSTANT_COLOR,[Gu]:n.ONE_MINUS_CONSTANT_COLOR,[Hu]:n.CONSTANT_ALPHA,[Wu]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(C,Q,q,dt,lt,ht,It,Ht,st,Pt){if(C===Xi){p===!0&&(Nt(n.BLEND),p=!1);return}if(p===!1&&(ot(n.BLEND),p=!0),C!==Au){if(C!==m||Pt!==P){if((y!==Yi||E!==Yi)&&(n.blendEquation(n.FUNC_ADD),y=Yi,E=Yi),Pt)switch(C){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ut("WebGLState: Invalid blending: ",C);break}else switch(C){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",C);break}M=null,v=null,T=null,_=null,w.set(0,0,0),O=0,m=C,P=Pt}return}lt=lt||Q,ht=ht||q,It=It||dt,(Q!==y||lt!==E)&&(n.blendEquationSeparate(Xt[Q],Xt[lt]),y=Q,E=lt),(q!==M||dt!==v||ht!==T||It!==_)&&(n.blendFuncSeparate(kt[q],kt[dt],kt[ht],kt[It]),M=q,v=dt,T=ht,_=It),(Ht.equals(w)===!1||st!==O)&&(n.blendColor(Ht.r,Ht.g,Ht.b,st),w.copy(Ht),O=st),m=C,P=!1}function oe(C,Q){C.side===yn?Nt(n.CULL_FACE):ot(n.CULL_FACE);let q=C.side===Je;Q&&(q=!q),Te(q),C.blending===Is&&C.transparent===!1?Qt(Xi):Qt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;a.setTest(dt),dt&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ie(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Te(C){D!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),D=C)}function le(C){C!==wu?(ot(n.CULL_FACE),C!==z&&(C===xc?n.cullFace(n.BACK):C===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),z=C}function Fn(C){C!==$&&(H&&n.lineWidth(C),$=C)}function Ie(C,Q,q){C?(ot(n.POLYGON_OFFSET_FILL),(I!==Q||Y!==q)&&(I=Q,Y=q,o.getReversed()&&(Q=-Q,q=-q),n.polygonOffset(Q,q))):Nt(n.POLYGON_OFFSET_FILL)}function hn(C){C?ot(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function un(C){C===void 0&&(C=n.TEXTURE0+K-1),tt!==C&&(n.activeTexture(C),tt=C)}function dn(C,Q,q){q===void 0&&(tt===null?q=n.TEXTURE0+K-1:q=tt);let dt=F[q];dt===void 0&&(dt={type:void 0,texture:void 0},F[q]=dt),(dt.type!==C||dt.texture!==Q)&&(tt!==q&&(n.activeTexture(q),tt=q),n.bindTexture(C,Q||at[C]),dt.type=C,dt.texture=Q)}function L(){let C=F[tt];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function fn(){try{n.compressedTexImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function ue(){try{n.compressedTexImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function de(){try{n.texSubImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function xt(){try{n.texSubImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function Ae(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function Bt(){try{n.texStorage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function A(){try{n.texStorage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function b(){try{n.texImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function B(){try{n.texImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function it(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function j(C,Q){u[C]!==Q&&(n.pixelStorei(C,Q),u[C]=Q)}function ct(C){V.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),V.copy(C))}function mt(C){et.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),et.copy(C))}function Z(C,Q){let q=c.get(Q);q===void 0&&(q=new WeakMap,c.set(Q,q));let dt=q.get(C);dt===void 0&&(dt=n.getUniformBlockIndex(Q,C.name),n.uniformBlockBinding(Q,dt,dt),q.set(C,dt))}function J(C,Q,q){let lt=c.get(Q).get(C);l[lt]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,q),l[lt]=q)}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,F={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,y=null,M=null,v=null,E=null,T=null,_=null,w=new te(0,0,0),O=0,P=!1,D=null,z=null,$=null,I=null,Y=null,V.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Nt,bindFramebuffer:Zt,drawBuffers:Tt,useProgram:Lt,setBlending:Qt,setMaterial:oe,setFlipSided:Te,setCullFace:le,setLineWidth:Fn,setPolygonOffset:Ie,setScissorTest:hn,activeTexture:un,bindTexture:dn,unbindTexture:L,compressedTexImage2D:fn,compressedTexImage3D:ue,texImage2D:b,texImage3D:B,pixelStorei:j,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Bt,texStorage3D:A,texSubImage2D:de,texSubImage3D:xt,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Dt,scissor:ct,viewport:mt,reset:ut}}function Ny(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return p?new OffscreenCanvas(A,b):dr("canvas")}function y(A,b,B){let it=1,j=Bt(A);if((j.width>B||j.height>B)&&(it=B/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(it*j.width),mt=Math.floor(it*j.height);d===void 0&&(d=m(ct,mt));let Z=b?m(ct,mt):d;return Z.width=ct,Z.height=mt,Z.getContext("2d").drawImage(A,0,0,ct,mt),Ot("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+mt+")."),Z}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function M(A){return A.generateMipmaps}function v(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,b,B,it,j,ct=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let mt;it&&(mt=t.get("EXT_texture_norm16"),mt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8),B===n.UNSIGNED_SHORT&&mt&&(Z=mt.R16_EXT),B===n.SHORT&&mt&&(Z=mt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),b===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8),B===n.UNSIGNED_SHORT&&mt&&(Z=mt.RG16_EXT),B===n.SHORT&&mt&&(Z=mt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(B===n.UNSIGNED_SHORT&&mt&&(Z=mt.RGB16_EXT),B===n.SHORT&&mt&&(Z=mt.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){let J=ct?hr:$t.getTransfer(j);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=J===se?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&mt&&(Z=mt.RGBA16_EXT),B===n.SHORT&&mt&&(Z=mt.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(A,b){let B;return A?b===null||b===Rn||b===$i?B=n.DEPTH24_STENCIL8:b===In?B=n.DEPTH32F_STENCIL8:b===Ls&&(B=n.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Rn||b===$i?B=n.DEPTH_COMPONENT24:b===In?B=n.DEPTH_COMPONENT32F:b===Ls&&(B=n.DEPTH_COMPONENT16),B}function w(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ne&&A.minFilter!==Ze?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function O(A){let b=new WeakRef(A);i.get(A).__ref=b,g.add(b),x.register(A,b,b)}function P(A){let b=i.get(A).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function D(A){$(A.target)}function z(A){I(A.target)}function $(A){A.removeEventListener("dispose",D),P(A),K(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function I(A){A.removeEventListener("dispose",z),P(A),nt(A)}function Y(){for(let A of g){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):$(b))}g.clear(),u.clear()}function K(A){let b=i.get(A);if(b.__webglInit===void 0)return;let B=A.source,it=f.get(B);if(it){let j=it[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(A),Object.keys(it).length===0&&f.delete(B)}i.remove(A)}function H(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let B=A.source,it=f.get(B);delete it[b.__cacheKey],o.memory.textures--}function nt(A){let b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&$(B),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ct=0;ct<b.__webglFramebuffer[j].length;ct++)n.deleteFramebuffer(b.__webglFramebuffer[j][ct]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=A.textures;for(let j=0,ct=it.length;j<ct;j++){let mt=i.get(it[j]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),o.memory.textures--),i.remove(it[j])}i.remove(A)}let X=0;function tt(){X=0}function F(){return X}function rt(A){X=A}function Mt(){let A=X;return A>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function V(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function et(A,b){let B=i.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let it=A.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(B,A,b);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function pt(A,b){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){oe(B,A,b);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function at(A,b){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){oe(B,A,b);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function ot(A,b){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Te(B,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let Nt={[Fo]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[Bo]:n.MIRRORED_REPEAT},Zt={[Ne]:n.NEAREST,[qu]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[Ze]:n.LINEAR,[ha]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},Tt={[Ju]:n.NEVER,[Gc]:n.ALWAYS,[Qu]:n.LESS,[zc]:n.LEQUAL,[ju]:n.EQUAL,[Vc]:n.GEQUAL,[td]:n.GREATER,[ed]:n.NOTEQUAL};function Lt(A,b){if(b.type===In&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ze||b.magFilter===ha||b.magFilter===Er||b.magFilter===oi||b.minFilter===Ze||b.minFilter===ha||b.minFilter===Er||b.minFilter===oi)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Nt[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Nt[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Nt[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Zt[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Zt[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ne||b.minFilter!==Er&&b.minFilter!==oi||b.type===In&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",D),O(b));let it=b.source,j=f.get(it);j===void 0&&(j={},f.set(it,j));let ct=V(b);if(ct!==A.__cacheKey){j[ct]===void 0&&(j[ct]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[ct].usedTimes++;let mt=j[A.__cacheKey];mt!==void 0&&(j[A.__cacheKey].usedTimes--,mt.usedTimes===0&&H(b)),A.__cacheKey=ct,A.__webglTexture=j[ct].texture}return B}function kt(A,b,B){return Math.floor(Math.floor(A/B)/b)}function Qt(A,b,B,it){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,B,it,b.data);else{ct.sort((C,Q)=>C.start-Q.start);let mt=0;for(let C=1;C<ct.length;C++){let Q=ct[mt],q=ct[C],dt=Q.start+Q.count,lt=kt(q.start,b.width,4),ht=kt(Q.start,b.width,4);q.start<=dt+1&&lt===ht&&kt(q.start+q.count-1,b.width,4)===lt?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++mt,ct[mt]=q)}ct.length=mt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let C=0,Q=ct.length;C<Q;C++){let q=ct[C],dt=Math.floor(q.start/4),lt=Math.ceil(q.count/4),ht=dt%b.width,It=Math.floor(dt/b.width),Ht=lt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,It),e.texSubImage2D(n.TEXTURE_2D,0,ht,It,Ht,st,B,it,b.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ut)}}function oe(A,b,B){let it=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=n.TEXTURE_3D);let j=Xt(A,b),ct=b.source;e.bindTexture(it,A.__webglTexture,n.TEXTURE0+B);let mt=i.get(ct);if(ct.version!==mt.__version||j===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=$t.getPrimaries($t.workingColorSpace),Pt=b.colorSpace===li?null:$t.getPrimaries(b.colorSpace),Gt=b.colorSpace===li||st===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let J=y(b.image,!1,s.maxTextureSize);J=Dt(b,J);let ut=r.convert(b.format,b.colorSpace),C=r.convert(b.type),Q=T(b.internalFormat,ut,C,b.normalized,b.colorSpace,b.isVideoTexture);Lt(it,b);let q,dt=b.mipmaps,lt=b.isVideoTexture!==!0,ht=mt.__version===void 0||j===!0,It=ct.dataReady,Ht=w(b,J);if(b.isDepthTexture)Q=_(b.format===ai,b.type),ht&&(lt?e.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ut,C,null));else if(b.isDataTexture)if(dt.length>0){lt&&ht&&e.texStorage2D(n.TEXTURE_2D,Ht,Q,dt[0].width,dt[0].height);for(let st=0,Pt=dt.length;st<Pt;st++)q=dt[st],lt?It&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,q.width,q.height,ut,C,q.data):e.texImage2D(n.TEXTURE_2D,st,Q,q.width,q.height,0,ut,C,q.data);b.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(n.TEXTURE_2D,Ht,Q,J.width,J.height),It&&Qt(b,J,ut,C)):e.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ut,C,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,Q,dt[0].width,dt[0].height,J.depth);for(let st=0,Pt=dt.length;st<Pt;st++)if(q=dt[st],b.format!==Ln)if(ut!==null)if(lt){if(It)if(b.layerUpdates.size>0){let Gt=Zc(q.width,q.height,b.format,b.type);for(let yt of b.layerUpdates){let re=q.data.subarray(yt*Gt/q.data.BYTES_PER_ELEMENT,(yt+1)*Gt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,yt,q.width,q.height,1,ut,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,J.depth,ut,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Q,q.width,q.height,J.depth,0,q.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?It&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,J.depth,ut,C,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Q,q.width,q.height,J.depth,0,ut,C,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&ht&&e.texStorage2D(n.TEXTURE_2D,Ht,Q,dt[0].width,dt[0].height);for(let st=0,Pt=dt.length;st<Pt;st++)q=dt[st],b.format!==Ln?ut!==null?lt?It&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,q.width,q.height,ut,q.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Q,q.width,q.height,0,q.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?It&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,q.width,q.height,ut,C,q.data):e.texImage2D(n.TEXTURE_2D,st,Q,q.width,q.height,0,ut,C,q.data)}else if(b.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,Q,J.width,J.height,J.depth),It)if(b.layerUpdates.size>0){let st=Zc(J.width,J.height,b.format,b.type);for(let Pt of b.layerUpdates){let Gt=J.data.subarray(Pt*st/J.data.BYTES_PER_ELEMENT,(Pt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pt,J.width,J.height,1,ut,C,Gt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,C,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ut,C,J.data);else if(b.isData3DTexture)lt?(ht&&e.texStorage3D(n.TEXTURE_3D,Ht,Q,J.width,J.height,J.depth),It&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,C,J.data)):e.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ut,C,J.data);else if(b.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(n.TEXTURE_2D,Ht,Q,J.width,J.height);else{let st=J.width,Pt=J.height;for(let Gt=0;Gt<Ht;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,Q,st,Pt,0,ut,C,null),st>>=1,Pt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let st=n.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),J.parentNode!==st){st.appendChild(J),u.add(b),st.onpaint=Pt=>{let Gt=Pt.changedElements;for(let yt of u)Gt.includes(yt.image)&&(yt.needsUpdate=!0)},st.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let Gt=n.RGBA,yt=n.RGBA,re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Gt,yt,re,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(dt.length>0){if(lt&&ht){let st=Bt(dt[0]);e.texStorage2D(n.TEXTURE_2D,Ht,Q,st.width,st.height)}for(let st=0,Pt=dt.length;st<Pt;st++)q=dt[st],lt?It&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ut,C,q):e.texImage2D(n.TEXTURE_2D,st,Q,ut,C,q);b.generateMipmaps=!1}else if(lt){if(ht){let st=Bt(J);e.texStorage2D(n.TEXTURE_2D,Ht,Q,st.width,st.height)}It&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,C,J)}else e.texImage2D(n.TEXTURE_2D,0,Q,ut,C,J);M(b)&&b.mipmapsAutoUpdate===!0&&v(it),mt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Te(A,b,B){if(b.image.length!==6)return;let it=Xt(A,b),j=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let ct=i.get(j);if(j.version!==ct.__version||it===!0){e.activeTexture(n.TEXTURE0+B);let mt=$t.getPrimaries($t.workingColorSpace),Z=b.colorSpace===li?null:$t.getPrimaries(b.colorSpace),J=b.colorSpace===li||mt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=b.isCompressedTexture||b.image[0].isCompressedTexture,C=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let yt=0;yt<6;yt++)!ut&&!C?Q[yt]=y(b.image[yt],!0,s.maxCubemapSize):Q[yt]=C?b.image[yt].image:b.image[yt],Q[yt]=Dt(b,Q[yt]);let q=Q[0],dt=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),ht=T(b.internalFormat,dt,lt,b.normalized,b.colorSpace),It=b.isVideoTexture!==!0,Ht=ct.__version===void 0||it===!0,st=j.dataReady,Pt=w(b,q);Lt(n.TEXTURE_CUBE_MAP,b);let Gt;if(b.isDepthTexture){if(ht=_(b.format===ai,b.type),Ht)if(It)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let yt=0;yt<6;yt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,q.width,q.height,0,dt,lt,null)}else if(ut){It&&Ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,ht,q.width,q.height);for(let yt=0;yt<6;yt++){Gt=Q[yt].mipmaps;for(let re=0;re<Gt.length;re++){let Pe=Gt[re];b.format!==Ln?dt!==null?It?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,0,0,Pe.width,Pe.height,dt,Pe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,ht,Pe.width,Pe.height,0,Pe.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,0,0,Pe.width,Pe.height,dt,lt,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,ht,Pe.width,Pe.height,0,dt,lt,Pe.data)}}}else{if(Gt=b.mipmaps,It&&Ht){Gt.length>0&&Pt++;let yt=Bt(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,ht,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(C){It?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Q[yt].width,Q[yt].height,dt,lt,Q[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,Q[yt].width,Q[yt].height,0,dt,lt,Q[yt].data);for(let re=0;re<Gt.length;re++){let ui=Gt[re].image[yt].image;It?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,0,0,ui.width,ui.height,dt,lt,ui.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,ht,ui.width,ui.height,0,dt,lt,ui.data)}}else{It?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,dt,lt,Q[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,dt,lt,Q[yt]);for(let re=0;re<Gt.length;re++){let Pe=Gt[re];It?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,0,0,dt,lt,Pe.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,ht,dt,lt,Pe.image[yt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ct.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function le(A,b,B,it,j,ct){let mt=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=T(B.internalFormat,mt,Z,B.normalized,B.colorSpace),ut=i.get(b),C=i.get(B);if(C.__renderTarget=b,!ut.__hasExternalTextures){let Q=Math.max(1,b.width>>ct),q=Math.max(1,b.height>>ct);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,J,Q,q,b.depth,0,mt,Z,null):e.texImage2D(j,ct,J,Q,q,0,mt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,j,C.__webglTexture,0,de(b)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,j,C.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Fn(A,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let it=b.depthTexture,j=it&&it.isDepthTexture?it.type:null,ct=_(b.stencilBuffer,j),mt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de(b),ct,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,de(b),ct,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ct,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,A)}else{let it=b.textures;for(let j=0;j<it.length;j++){let ct=it[j],mt=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),J=T(ct.internalFormat,mt,Z,ct.normalized,ct.colorSpace);xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de(b),J,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,de(b),J,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,J,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(A,b,B){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(b.depthTexture);j.__renderTarget=b;let ct=it?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||ct.width!==b.width||ct.height!==b.height)&&(ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0),it?ot(b.depthTexture,0):et(b.depthTexture,0);let mt=j.__webglTexture,Z=de(b),J=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,ut=b.depthTexture.format===ai?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===si)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,J,mt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ut,J,mt,0);else if(b.depthTexture.format===ai)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,J,mt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ut,J,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(A){let b=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=it}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let it=0;it<6;it++)Ie(b.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?Ie(b.__webglFramebuffer[0],A,0):Ie(b.__webglFramebuffer,A,0);else if(B){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=n.createRenderbuffer(),Fn(b.__webglDepthbuffer[it],A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Fn(b.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function un(A,b,B){let it=i.get(A);b!==void 0&&le(it.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&hn(A)}function dn(A){let b=A.texture,B=i.get(A),it=i.get(b);A.addEventListener("dispose",z),O(A);let j=A.textures,ct=A.isWebGLCubeRenderTarget===!0,mt=j.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=b.version,o.memory.textures++),ct){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=n.createFramebuffer()}else B.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[Z]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(mt)for(let Z=0,J=j.length;Z<J;Z++){let ut=i.get(j[Z]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&xt(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];B.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ut=r.convert(J.format,J.colorSpace),C=r.convert(J.type),Q=T(J.internalFormat,ut,C,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),q=de(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,Q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Fn(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)le(B.__webglFramebuffer[Z][J],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else le(B.__webglFramebuffer[Z],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(b)?v(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Z=0,J=j.length;Z<J;Z++){let ut=j[Z],C=i.get(ut),Q=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,C.__webglTexture),Lt(Q,ut),le(B.__webglFramebuffer,A,ut,n.COLOR_ATTACHMENT0+Z,Q,0),M(ut)&&v(Q)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),Lt(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)le(B.__webglFramebuffer[J],A,b,n.COLOR_ATTACHMENT0,Z,J);else le(B.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,Z,0);M(b)?v(Z):b.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&hn(A)}function L(A){let b=A.textures;for(let B=0,it=b.length;B<it;B++){let j=b[B];if(M(j)&&j.mipmapsAutoUpdate===!0){let ct=E(A),mt=i.get(j).__webglTexture;e.bindTexture(ct,mt),v(ct),e.unbindTexture()}}}let fn=[];function ue(A){if(A.samples>0){if(xt(A)===!1){let b=A.textures,B=A.width,it=A.height,j=n.COLOR_BUFFER_BIT,ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(A),Z=b.length>1;if(Z)for(let ut=0;ut<b.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ut=0;ut<b.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let C=i.get(b[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,B,it,0,0,B,it,j,n.NEAREST),l===!0&&(fn.length=0,fn.push(n.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&fn.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ut=0;ut<b.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let C=i.get(b[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,C,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function de(A){return Math.min(s.maxSamples,A.samples)}function xt(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Dt(A,b){let B=A.colorSpace,it=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==cr&&B!==li&&($t.getTransfer(B)===se?(it!==Ln||j!==on)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",B)),b}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Mt,this.resetTextureUnits=tt,this.getTextureUnits=F,this.setTextureUnits=rt,this.setTexture2D=et,this.setTexture2DArray=pt,this.setTexture3D=at,this.setTextureCube=ot,this.rebindTextures=un,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=le,this.useMultisampledRTT=xt,this.dispose=Y}function Oy(n,t){function e(i,s=li){let r,o=$t.getTransfer(s);if(i===on)return n.UNSIGNED_BYTE;if(i===da)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lc)return n.BYTE;if(i===Dc)return n.SHORT;if(i===Ls)return n.UNSIGNED_SHORT;if(i===ua)return n.INT;if(i===Rn)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===Uc)return n.ALPHA;if(i===Fc)return n.RGB;if(i===Ln)return n.RGBA;if(i===si)return n.DEPTH_COMPONENT;if(i===ai)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===pa)return n.RED_INTEGER;if(i===Ti)return n.RG;if(i===ma)return n.RG_INTEGER;if(i===ga)return n.RGBA_INTEGER;if(i===Tr||i===Ar||i===Cr||i===Rr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xa||i===_a||i===ya||i===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ba||i===Sa||i===Ma||i===wa||i===Ea||i===Ir||i===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ba||i===Sa)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ma)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wa)return r.COMPRESSED_R11_EAC;if(i===Ea)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ir)return r.COMPRESSED_RG11_EAC;if(i===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Aa||i===Ca||i===Ra||i===Ia||i===Pa||i===La||i===Da||i===Na||i===Oa||i===Ua||i===Fa||i===Ba||i===ka||i===za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Aa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ra)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===La)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Da)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ua)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ba)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===za)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Ga||i===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wa||i===Xa||i===Pr||i===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$i?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fy=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Hn({vertexShader:Uy,fragmentShader:Fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends Vn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new sh,m={},y=e.getContextAttributes(),M=null,v=null,E=[],T=[],_=new ee,w=null,O=null,P=new $e;P.viewport=new ge;let D=new $e;D.viewport=new ge;let z=[P,D],$=new aa,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let et=E[V];return et===void 0&&(et=new ws,E[V]=et),et.getTargetRaySpace()},this.getControllerGrip=function(V){let et=E[V];return et===void 0&&(et=new ws,E[V]=et),et.getGripSpace()},this.getHand=function(V){let et=E[V];return et===void 0&&(et=new ws,E[V]=et),et.getHandSpace()};function K(V){let et=T.indexOf(V.inputSource);if(et===-1)return;let pt=E[et];pt!==void 0&&(pt.update(V.inputSource,V.frame,c||o),pt.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",nt);for(let V=0;V<E.length;V++){let et=T[V];et!==null&&(T[V]=null,E[V].disconnect(et))}I=null,Y=null,p.reset();for(let V in m)delete m[V];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,Mt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),O!==null){let V=O.camera;V.fov=O.fov,V.zoom=O.zoom,V.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,at=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?ai:si,at=y.stencil?$i:Rn);let Nt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new sn(d.textureWidth,d.textureHeight,{format:Ln,type:on,depthTexture:new ri(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new sn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:on,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(V){for(let et=0;et<V.removed.length;et++){let pt=V.removed[et],at=T.indexOf(pt);at>=0&&(T[at]=null,E[at].disconnect(pt))}for(let et=0;et<V.added.length;et++){let pt=V.added[et],at=T.indexOf(pt);if(at===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=T.length){T.push(pt),at=Nt;break}else if(T[Nt]===null){T[Nt]=pt,at=Nt;break}if(at===-1)break}let ot=E[at];ot&&ot.connect(pt)}}function X(V,et){et===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(et.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let et=V.near,pt=V.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),$.near=D.near=P.near=et,$.far=D.far=P.far=pt,(I!==$.near||Y!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),I=$.near,Y=$.far),$.layers.mask=V.layers.mask|6,P.layers.mask=$.layers.mask&-5,D.layers.mask=$.layers.mask&-3;let at=V.parent,ot=$.cameras;X($,at);for(let Nt=0;Nt<ot.length;Nt++)X(ot[Nt],at);$.projectionMatrix.copy(P.projectionMatrix),$.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&V.isPerspectiveCamera&&(O={camera:V,fov:V.fov,zoom:V.zoom}),tt(V,$,at)};function tt(V,et,pt){pt===null?V.matrix.copy(et.matrixWorld):(V.matrix.copy(pt.matrixWorld),V.matrix.invert(),V.matrix.multiply(et.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=zo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(V){return m[V]};let F=null;function rt(V,et){if(h=et.getViewerPose(c||o),g=et,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let at=!1;pt.length!==$.cameras.length&&($.cameras.length=0,at=!0);for(let Tt=0;Tt<pt.length;Tt++){let Lt=pt[Tt],Xt=null;if(f!==null)Xt=f.getViewport(Lt);else{let Qt=u.getViewSubImage(d,Lt);Xt=Qt.viewport,Tt===0&&(t.setRenderTargetTextures(v,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(v))}let kt=z[Tt];kt===void 0&&(kt=new $e,kt.layers.enable(Tt),kt.viewport=new ge,z[Tt]=kt),kt.matrix.fromArray(Lt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Lt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Tt===0&&($.matrix.copy(kt.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),at===!0&&$.cameras.push(kt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Tt=u.getDepthInformation(pt[0]);Tt&&Tt.isValid&&Tt.texture&&p.init(Tt,s.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Tt=0;Tt<pt.length;Tt++){let Lt=pt[Tt].camera;if(Lt){let Xt=m[Lt];Xt||(Xt=new br,m[Lt]=Xt);let kt=u.getCameraImage(Lt);Xt.sourceTexture=kt}}}}for(let pt=0;pt<E.length;pt++){let at=T[pt],ot=E[pt];at!==null&&ot!==void 0&&ot.update(at,et,c||o)}F&&F(V,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let Mt=new Dd;Mt.setAnimationLoop(rt),this.setAnimationLoop=function(V){F=V},this.dispose=function(){}}},By=new _e,Hd=new Ft;Hd.set(-1,0,0,0,1,0,0,0,1);function ky(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Yc(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zy(n,t,e,i){let s={},r={};function o(y,M){let v=M.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let E=M.program;i.updateUBOMapping(y,E);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let M=n.createBuffer(),v=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,_=v.length;T<_;T++){let w=v[T];if(Array.isArray(w))for(let O=0,P=w.length;O<P;O++)h(w[O],T,O,E);else h(w,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,v,E){if(d(y,M,v,E)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let O=0;O<_.length;O++){let P=_[O],D=x(P,!0);u(P,y.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,E){let T=y.value,_=M+"_"+v;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let w=E[_],O=!1;for(let P=0;P<T.length;P++)f(T[P],w,P)===!0&&(O=!0);return O}return f(T,E,_)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let E=M[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(y){let M=y.uniforms,v=0,E=16;for(let _=0,w=M.length;_<w;_++){let O=Array.isArray(M[_])?M[_]:[M[_]];for(let P=0,D=O.length;P<D;P++){let z=O[P],$=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(M[_])||Array.isArray(z.value),Y=v;for(let H=0,nt=$.length;H<nt;H++){let X=$[H],tt=x(X,I),F=v%E,rt=F%tt.boundary,Mt=F+rt;v+=rt,Mt!==0&&E-Mt<tt.storage&&(v+=E-Mt),H===0&&(Y=v),v+=tt.storage}let K=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new K((v-Y)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Y}}let T=v%E;return T>0&&(v+=E-T),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let M=y.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function Gy(){return Xn===null&&(Xn=new Xo(Vy,16,16,Ti,Pn),Xn.name="DFG_LUT",Xn.minFilter=Ze,Xn.magFilter=Ze,Xn.wrapS=kn,Xn.wrapT=kn,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var Ka=class{constructor(t={}){let{canvas:e=id(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,p=new Set([ga,ma,pa]),m=new Set([on,Rn,Ls,$i,da,fa]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,T=null,_=[],w=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,z=null,$=null,I=null,Y=null;this._outputColorSpace=Ge;let K=0,H=0,nt=null,X=-1,tt=null,F=new ge,rt=new ge,Mt=null,V=new te(0),et=0,pt=e.width,at=e.height,ot=1,Nt=null,Zt=null,Tt=new ge(0,0,pt,at),Lt=new ge(0,0,pt,at),Xt=!1,kt=new Hi,Qt=new Yo,oe=!1,Te=!1,le=new _e,Fn=new W,Ie=new ge,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function dn(){return nt===null?ot:1}let L=i;function fn(S,R){return e.getContext(S,R)}let ue,de,xt,Ae,Dt,Bt,A,b,B,it,j,ct,mt,Z,J,ut,C,Q,q,dt,lt,ht,It;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){let R="webgl2";if(L=fn(R,S),L===null)throw fn(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(S){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ut("WebGLRenderer: "+S.message),S}function Ht(){ue=new jx(L),ue.init(),lt=new Oy(L,ue),de=new Gx(L,ue,t,lt),xt=new Dy(L,ue),de.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),$=L.createFramebuffer(),I=L.createFramebuffer(),Y=L.createFramebuffer(),Ae=new n_(L),Dt=new yy,Bt=new Ny(L,ue,xt,Dt,de,lt,Ae),A=new Qx(P),b=new sg(L),ht=new zx(L,b),B=new t_(L,b,Ae,ht),it=new s_(L,B,b,ht,Ae),Q=new i_(L,de,Bt),J=new Hx(Dt),j=new _y(P,A,ue,de,ht,J),ct=new ky(P,Dt),mt=new by,Z=new Ay(ue),C=new kx(P,A,xt,it,g,l),ut=new Ly(P,it,de),It=new zy(L,Ae,de,xt),q=new Vx(L,ue,Ae),dt=new e_(L,ue,Ae),Ae.programs=j.programs,P.capabilities=de,P.extensions=ue,P.properties=Dt,P.renderLists=mt,P.shadowMap=ut,P.state=xt,P.info=Ae}x!==on&&(O=new o_(x,e.width,e.height,a,s,r));let st=new rh(P,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S!==void 0&&(ot=S,this.setSize(pt,at,!1))},this.getSize=function(S){return S.set(pt,at)},this.setSize=function(S,R,G=!0){if(st.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=S,at=R,e.width=Math.floor(S*ot),e.height=Math.floor(R*ot),G===!0&&(e.style.width=S+"px",e.style.height=R+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,S,R)},this.getDrawingBufferSize=function(S){return S.set(pt*ot,at*ot).floor()},this.setDrawingBufferSize=function(S,R,G){pt=S,at=R,ot=G,e.width=Math.floor(S*G),e.height=Math.floor(R*G),this.setViewport(0,0,S,R)},this.setEffects=function(S){if(x===on){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let R=0;R<S.length;R++)if(S[R].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(F)},this.getViewport=function(S){return S.copy(Tt)},this.setViewport=function(S,R,G,U){S.isVector4?Tt.set(S.x,S.y,S.z,S.w):Tt.set(S,R,G,U),xt.viewport(F.copy(Tt).multiplyScalar(dn()).round())},this.getScissor=function(S){return S.copy(Lt)},this.setScissor=function(S,R,G,U){S.isVector4?Lt.set(S.x,S.y,S.z,S.w):Lt.set(S,R,G,U),xt.scissor(rt.copy(Lt).multiplyScalar(dn()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(S){xt.setScissorTest(Xt=S)},this.setOpaqueSort=function(S){Nt=S},this.setTransparentSort=function(S){Zt=S},this.getClearColor=function(S){return S.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(S=!0,R=!0,G=!0){let U=0;if(S){let k=!1;if(nt!==null){let gt=nt.texture.format;k=p.has(gt)}if(k){let gt=nt.texture.type,Et=m.has(gt),ft=C.getClearColor(),St=C.getClearAlpha(),Rt=ft.r,zt=ft.g,Yt=ft.b;Et?(y[0]=Rt,y[1]=zt,y[2]=Yt,y[3]=St,L.clearBufferuiv(L.COLOR,0,y)):(M[0]=Rt,M[1]=zt,M[2]=Yt,M[3]=St,L.clearBufferiv(L.COLOR,0,M))}else U|=L.COLOR_BUFFER_BIT}R&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C.dispose(),mt.dispose(),Z.dispose(),Bt.dispose(),Dt.dispose(),A.dispose(),it.dispose(),B.dispose(),ht.dispose(),It.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",qh),st.removeEventListener("sessionend",$h),Ni.stop()};function Pt(S){S.preventDefault(),Wc("WebGLRenderer: Context Lost."),D=!0}function Gt(){Wc("WebGLRenderer: Context Restored."),D=!1;let S=Ae.autoReset,R=ut.enabled,G=ut.autoUpdate,U=ut.needsUpdate,k=ut.type;Ht(),Ae.autoReset=S,ut.enabled=R,ut.autoUpdate=G,ut.needsUpdate=U,ut.type=k}function yt(S){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function re(S){let R=S.target;R.removeEventListener("dispose",re),Pe(R)}function Pe(S){ui(S),Dt.remove(S)}function ui(S){let R=Dt.get(S).programs;R!==void 0&&(R.forEach(function(G){j.releaseProgram(G)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,R,G,U,k,gt){R===null&&(R=hn);let Et=k.isMesh&&k.matrixWorld.determinantAffine()<0,ft=xm(S,R,G,U,k);xt.setMaterial(U,Et);let St=G.index,Rt=1;if(U.wireframe===!0){if(St=B.getWireframeAttribute(G),St===void 0)return;Rt=2}let zt=G.drawRange,Yt=G.attributes.position,At=zt.start*Rt,qt=(zt.start+zt.count)*Rt;gt!==null&&(At=Math.max(At,gt.start*Rt),qt=Math.min(qt,(gt.start+gt.count)*Rt)),St!==null?(At=Math.max(At,0),qt=Math.min(qt,St.count)):Yt!=null&&(At=Math.max(At,0),qt=Math.min(qt,Yt.count));let Se=qt-At;if(Se<0||Se===1/0)return;ht.setup(k,U,ft,G,St);let ce,ae=q;if(St!==null&&(ce=b.get(St),ae=dt,ae.setIndex(ce)),k.isMesh)U.wireframe===!0?(xt.setLineWidth(U.wireframeLinewidth*dn()),ae.setMode(L.LINES)):ae.setMode(L.TRIANGLES);else if(k.isLine){let Be=U.linewidth;Be===void 0&&(Be=1),xt.setLineWidth(Be*dn()),k.isLineSegments?ae.setMode(L.LINES):k.isLineLoop?ae.setMode(L.LINE_LOOP):ae.setMode(L.LINE_STRIP)}else k.isPoints?ae.setMode(L.POINTS):k.isSprite&&ae.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))ae.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Be=k._multiDrawStarts,Ct=k._multiDrawCounts,qe=k._multiDrawCount,ne=St?b.get(St).bytesPerElement:1,Oi=Dt.get(U).currentProgram.getUniforms();for(let ke=0;ke<qe;ke++)Oi.setValue(L,"_gl_DrawID",ke),ae.render(Be[ke]/ne,Ct[ke])}else if(k.isInstancedMesh)ae.renderInstances(At,Se,k.count);else if(G.isInstancedBufferGeometry){let Be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ct=Math.min(G.instanceCount,Be);ae.renderInstances(At,Se,Ct)}else ae.render(At,Se)};function Yh(S,R,G,U){z!==null&&S.isNodeMaterial&&z.setObject(U,S),oe===!0&&J.setState(S,G,!1),S.transparent===!0&&S.side===yn&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,nr(S,R,U),S.side=Ei,S.needsUpdate=!0,nr(S,R,U),S.side=yn):nr(S,R,U)}this.compile=function(S,R,G=null){G===null&&(G=S),z!==null&&z.renderStart(S,R,G),T=Z.get(G),T.init(R),w.push(T),G.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),S!==G&&S.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Te),oe===!0&&J.setGlobalState(this.clippingPlanes,R),z!==null&&ut.render(T.state.shadowsArray,G,R);let U=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let gt=k.material;if(gt)if(Array.isArray(gt))for(let Et=0;Et<gt.length;Et++){let ft=gt[Et];Yh(ft,G,R,k),U.add(ft)}else Yh(gt,G,R,k),U.add(gt)}),T=w.pop(),z!==null&&z.renderEnd(),U},this.compileAsync=function(S,R,G=null){let U=this.compile(S,R,G);return new Promise(k=>{function gt(){if(U.forEach(function(Et){let St=Dt.get(Et).currentProgram;(St===void 0||St.isReady())&&U.delete(Et)}),U.size===0){k(S);return}setTimeout(gt,10)}ue.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Gl=null;function mm(S){Gl&&Gl(S)}function qh(){Ni.stop()}function $h(){Ni.start()}let Ni=new Dd;Ni.setAnimationLoop(mm),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(S){Gl=S,st.setAnimationLoop(S),S===null?Ni.stop():Ni.start()},st.addEventListener("sessionstart",qh),st.addEventListener("sessionend",$h),this.render=function(S,R){if(R!==void 0&&R.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(S,R);let G=st.enabled===!0&&st.isPresenting===!0,U=O!==null&&(nt===null||G)&&O.begin(P,nt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(R),R=st.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,R,nt),T=Z.get(S,w.length),T.init(R),T.state.textureUnits=Bt.getTextureUnits(),w.push(T),le.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Qt.setFromArrayCamera(R):kt.setFromProjectionMatrix(le,mn,R.reversedDepth),Te=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Te),E=mt.get(S,_.length),E.init(),_.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Et=P.xr.getDepthSensingMesh();Et!==null&&Hl(Et,R,-1/0,P.sortObjects)}Hl(S,R,0,P.sortObjects),E.finish(),z!==null&&z.updateLights(T.state.lightsArray),P.sortObjects===!0&&E.sort(Nt,Zt),un=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,un&&C.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),oe===!0&&J.beginShadows();let k=T.state.shadowsArray;if(ut.render(k,S,R),oe===!0&&J.endShadows(),(U&&O.hasRenderPass())===!1){let Et=E.opaque,ft=E.transmissive;if(T.setupLights(),R.isArrayCamera){let St=R.cameras;if(ft.length>0)for(let Rt=0,zt=St.length;Rt<zt;Rt++){let Yt=St[Rt];Kh(Et,ft,S,Yt)}un&&C.render(S);for(let Rt=0,zt=St.length;Rt<zt;Rt++){let Yt=St[Rt];Zh(E,S,Yt,Yt.viewport)}}else ft.length>0&&Kh(Et,ft,S,R),un&&C.render(S),Zh(E,S,R)}nt!==null&&H===0&&(Bt.updateMultisampleRenderTarget(nt),Bt.updateRenderTargetMipmap(nt)),U&&O.end(P),S.isScene===!0&&S.onAfterRender(P,S,R),ht.resetDefaultState(),X=-1,tt=null,w.pop(),w.length>0?(T=w[w.length-1],Bt.setTextureUnits(T.state.textureUnits),oe===!0&&J.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,z!==null&&z.renderEnd()};function Hl(S,R,G,U){if(S.visible===!1)return;if(S.layers.test(R.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(R);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Et=R.isArrayCamera?Qt:kt;if(!S.frustumCulled||S.intersectsFrustum(Et)){U&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(le);let ft=it.update(S),St=S.material;St.visible&&E.push(S,ft,St,G,Ie.z,null,R)}}else if(S.isMesh||S.isLine||S.isPoints){let Et=R.isArrayCamera?Qt:kt;if(!S.frustumCulled||S.intersectsFrustum(Et)){let ft=it.update(S),St=S.material;if(U&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ie.copy(ft.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(le)),Array.isArray(St)){let Rt=ft.groups;for(let zt=0,Yt=Rt.length;zt<Yt;zt++){let At=Rt[zt],qt=St[At.materialIndex];qt&&qt.visible&&E.push(S,ft,qt,G,Ie.z,At,R)}}else St.visible&&E.push(S,ft,St,G,Ie.z,null,R)}}}let gt=S.children;for(let Et=0,ft=gt.length;Et<ft;Et++)Hl(gt[Et],R,G,U)}function Zh(S,R,G,U){let{opaque:k,transmissive:gt,transparent:Et}=S;T.setupLightsView(G),oe===!0&&J.setGlobalState(P.clippingPlanes,G),U&&xt.viewport(F.copy(U)),k.length>0&&ro(k,R,G),gt.length>0&&ro(gt,R,G),Et.length>0&&ro(Et,R,G),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Kh(S,R,G,U){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[U.id]===void 0){let At=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[U.id]=new sn(1,1,{generateMipmaps:!0,type:At?Pn:on,minFilter:oi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let gt=T.state.transmissionRenderTarget[U.id],Et=U.viewport||F;gt.setSize(Et.z*P.transmissionResolutionScale,Et.w*P.transmissionResolutionScale);let ft=P.getRenderTarget(),St=P.getActiveCubeFace(),Rt=P.getActiveMipmapLevel();P.setRenderTarget(gt),P.getClearColor(V),et=P.getClearAlpha(),et<1&&P.setClearColor(16777215,.5),P.clear(),un&&C.render(G);let zt=P.toneMapping;P.toneMapping=Wn;let Yt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),T.setupLightsView(U),oe===!0&&J.setGlobalState(P.clippingPlanes,U),ro(S,G,U),Bt.updateMultisampleRenderTarget(gt),Bt.updateRenderTargetMipmap(gt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let qt=0,Se=R.length;qt<Se;qt++){let ce=R[qt],{object:ae,geometry:Be,material:Ct,group:qe}=ce;if(Ct.side===yn&&ae.layers.test(U.layers)){let ne=Ct.side;Ct.side=Je,Ct.needsUpdate=!0,Jh(ae,G,U,Be,Ct,qe),Ct.side=ne,Ct.needsUpdate=!0,At=!0}}At===!0&&(Bt.updateMultisampleRenderTarget(gt),Bt.updateRenderTargetMipmap(gt))}P.setRenderTarget(ft,St,Rt),P.setClearColor(V,et),Yt!==void 0&&(U.viewport=Yt),P.toneMapping=zt}function ro(S,R,G){let U=R.isScene===!0?R.overrideMaterial:null;for(let k=0,gt=S.length;k<gt;k++){let Et=S[k],{object:ft,geometry:St,group:Rt}=Et,zt=Et.material;zt.allowOverride===!0&&U!==null&&(zt=U),ft.layers.test(G.layers)&&Jh(ft,R,G,St,zt,Rt)}}function Jh(S,R,G,U,k,gt){z!==null&&k.isNodeMaterial&&z.setObject(S,k),S.onBeforeRender(P,R,G,U,k,gt),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(P,R,G,U,S,gt),k.transparent===!0&&k.side===yn&&k.forceSinglePass===!1?(k.side=Je,k.needsUpdate=!0,P.renderBufferDirect(G,R,U,k,S,gt),k.side=Ei,k.needsUpdate=!0,P.renderBufferDirect(G,R,U,k,S,gt),k.side=yn):P.renderBufferDirect(G,R,U,k,S,gt),S.onAfterRender(P,R,G,U,k,gt)}function Qh(S){let R=0;for(let G of S)G.texture!==null&&R++;return R}function nr(S,R,G){R.isScene!==!0&&(R=hn);let U=Dt.get(S),k=T.state.lights,gt=T.state.shadowsArray,Et=k.state.version,ft=j.getParameters(S,k.state,gt,R,G,T.state.lightProbeGridArray),St=j.getProgramCacheKey(ft),Rt=U.programs;U.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?R.environment:null,U.fog=R.fog;let zt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;U.envMap=A.get(S.envMap||U.environment,zt),U.envMapRotation=U.environment!==null&&S.envMap===null?R.environmentRotation:S.envMapRotation,Rt===void 0&&(S.addEventListener("dispose",re),Rt=new Map,U.programs=Rt,U.programVariants=new Map);let Yt=Rt.get(St);if(Yt!==void 0){if(U.currentProgram===Yt&&U.lightsStateVersion===Et)return tu(S,ft),Yt}else ft.uniforms=j.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,G,ft),S.onBeforeCompile(ft,P),Yt=j.acquireProgram(ft,St),Rt.set(St,Yt),U.uniforms=ft.uniforms;let At=U.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=J.uniform),tu(S,ft),U.needsLights=ym(S),U.lightsStateVersion=Et,U.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.lightProbe.value=k.state.probe,At.sunLights.value=k.state.sun,At.sunLightShadows.value=k.state.sunShadow,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.sunShadowMatrix.value=k.state.sunShadowMatrix,At.sunShadowCascade.value=k.state.sunShadowCascade,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),U.numLightProbeGrids=Qh(T.state.lightProbeGridArray),U.currentProgram=Yt,U.uniformsList=null,Yt}function gm(S,R,G,U,k){let gt=Dt.get(S),Et=gt.currentProgram.id+","+U+","+k,ft=gt.programVariants.get(Et);return ft===void 0?(ft=nr(S,R,G),gt.programVariants.set(Et,ft)):(gt.currentProgram=ft,gt.uniformsList=null,gt.outputColorSpace=U,gt.toneMapping=k),ft}function jh(S){if(S.uniformsList===null){let R=S.currentProgram.getUniforms();S.uniformsList=Ds.seqWithValue(R.seq,S.uniforms)}return S.uniformsList}function tu(S,R){let G=Dt.get(S);G.outputColorSpace=R.outputColorSpace,G.batching=R.batching,G.batchingColor=R.batchingColor,G.instancing=R.instancing,G.instancingColor=R.instancingColor,G.instancingMorph=R.instancingMorph,G.skinning=R.skinning,G.morphTargets=R.morphTargets,G.morphNormals=R.morphNormals,G.morphColors=R.morphColors,G.morphTargetsCount=R.morphTargetsCount,G.numClippingPlanes=R.numClippingPlanes,G.numIntersection=R.numClipIntersection,G.vertexAlphas=R.vertexAlphas,G.vertexTangents=R.vertexTangents,G.toneMapping=R.toneMapping}function xm(S,R,G,U,k){R.isScene!==!0&&(R=hn),Bt.resetTextureUnits();let gt=R.fog,Et=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?R.environment:null,ft=nt===null?P.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:$t.workingColorSpace,St=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Rt=A.get(U.envMap||Et,St),zt=U.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Yt=!!G.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),At=!!G.morphAttributes.position,qt=!!G.morphAttributes.normal,Se=!!G.morphAttributes.color,ce=Wn;U.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ce=P.toneMapping);let ae=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Be=ae!==void 0?ae.length:0,Ct=Dt.get(U),qe=T.state.lights;if(oe===!0&&(Te===!0||S!==tt)){let me=S===tt&&U.id===X;J.setState(U,S,me)}let ne=!1,Oi=!1;U.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==qe.state.version||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==Rt||U.fog===!0&&Ct.fog!==gt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==J.numPlanes||Ct.numIntersection!==J.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==Yt||Ct.morphTargets!==At||Ct.morphNormals!==qt||Ct.morphColors!==Se||Ct.morphTargetsCount!==Be||Ct.numLightProbeGrids!==Qh(T.state.lightProbeGridArray)?ne=!0:(Ct.outputColorSpace!==ft||Ct.toneMapping!==ce)&&(Oi=!0):(ne=!0,Ct.__version=U.version);let ke=Ct.currentProgram;(ne===!0||Oi===!0)&&(ke=Oi===!0?gm(U,R,k,ft,ce):nr(U,R,k),z&&U.isNodeMaterial&&z.onUpdateProgram(U,ke,Ct));let oo=!1,di=!1,Ui=!1,jt=ke.getUniforms(),Fe=Ct.uniforms;if(xt.useProgram(ke.program)&&(oo=!0,di=!0,Ui=!0),U.id!==X&&(X=U.id,di=!0),oo||tt!==S){xt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),jt.setValue(L,"projectionMatrix",S.projectionMatrix),jt.setValue(L,"viewMatrix",S.matrixWorldInverse);let Le=jt.map.cameraPosition;Le!==void 0&&Le.setValue(L,Fn.setFromMatrixPosition(S.matrixWorld)),de.logarithmicDepthBuffer&&jt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&jt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,di=!0,Ui=!0)}if(Ct.needsLights&&(qe.state.sunShadowMap.length>0&&jt.setValue(L,"sunShadowMap",qe.state.sunShadowMap,Bt),qe.state.directionalShadowMap.length>0&&jt.setValue(L,"directionalShadowMap",qe.state.directionalShadowMap,Bt),qe.state.spotShadowMap.length>0&&jt.setValue(L,"spotShadowMap",qe.state.spotShadowMap,Bt),qe.state.pointShadowMap.length>0&&jt.setValue(L,"pointShadowMap",qe.state.pointShadowMap,Bt)),k.isSkinnedMesh){jt.setOptional(L,k,"bindMatrix"),jt.setOptional(L,k,"bindMatrixInverse");let me=k.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),jt.setValue(L,"boneTexture",me.boneTexture,Bt))}k.isBatchedMesh&&(jt.setOptional(L,k,"batchingTexture"),jt.setValue(L,"batchingTexture",k._matricesTexture,Bt),jt.setOptional(L,k,"batchingIdTexture"),jt.setValue(L,"batchingIdTexture",k._indirectTexture,Bt),jt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&jt.setValue(L,"batchingColorTexture",k._colorsTexture,Bt));let wn=G.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Q.update(k,G,ke),(di||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,jt.setValue(L,"receiveShadow",k.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&R.environment!==null&&(Fe.envMapIntensity.value=R.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=Gy()),di){if(jt.setValue(L,"toneMappingExposure",P.toneMappingExposure),Ct.needsLights&&_m(Fe,Ui),gt&&U.fog===!0&&ct.refreshFogUniforms(Fe,gt),ct.refreshMaterialUniforms(Fe,U,ot,at,T.state.transmissionRenderTarget[S.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let me=v,Le=0;for(let Jn of T.state.lightProbeGridArray)Jn.texture!==null&&(me.textures[Le]=Jn.texture,me.min[Le]=Jn.boundingBox.min,me.max[Le]=Jn.boundingBox.max,me.resolution[Le]=Jn.resolution,Le++);for(let Jn in me)me[Jn].length=Le;Fe.probesSH.value=me.textures,Fe.probesMin.value=me.min,Fe.probesMax.value=me.max,Fe.probesResolution.value=me.resolution}Ds.upload(L,jh(Ct),Fe,Bt)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Ds.upload(L,jh(Ct),Fe,Bt),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&jt.setValue(L,"center",k.center),jt.setValue(L,"modelViewMatrix",k.modelViewMatrix),jt.setValue(L,"normalMatrix",k.normalMatrix),jt.setValue(L,"modelMatrix",k.matrixWorld),U.uniformsGroups!==void 0){let me=U.uniformsGroups;for(let Le=0,Jn=me.length;Le<Jn;Le++){let nu=me[Le];It.update(nu,ke),It.bind(nu,ke)}}return ke}function _m(S,R){S.ambientLightColor.needsUpdate=R,S.lightProbe.needsUpdate=R,S.sunLights.needsUpdate=R,S.sunLightShadows.needsUpdate=R,S.directionalLights.needsUpdate=R,S.directionalLightShadows.needsUpdate=R,S.pointLights.needsUpdate=R,S.pointLightShadows.needsUpdate=R,S.spotLights.needsUpdate=R,S.spotLightShadows.needsUpdate=R,S.rectAreaLights.needsUpdate=R,S.hemisphereLights.needsUpdate=R}function ym(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(S,R,G){let U=Dt.get(S);U.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Dt.get(S.texture).__webglTexture=R,Dt.get(S.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:G,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,R){let G=Dt.get(S);G.__webglFramebuffer=R,G.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(S,R=0,G=0){nt=S,K=R,H=G;let U=null,k=!1,gt=!1;if(S){let ft=Dt.get(S);if(ft.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(L.FRAMEBUFFER,ft.__webglFramebuffer),F.copy(S.viewport),rt.copy(S.scissor),Mt=S.scissorTest,xt.viewport(F),xt.scissor(rt),xt.setScissorTest(Mt),X=-1;return}else if(ft.__webglFramebuffer===void 0)Bt.setupRenderTarget(S);else if(ft.__hasExternalTextures)Bt.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let zt=S.depthTexture;if(ft.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(S.width!==zt.image.width||S.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(S)}}let St=S.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Rt=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Rt[R])?U=Rt[R][G]:U=Rt[R],k=!0):S.samples>0&&Bt.useMultisampledRTT(S)===!1?U=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Rt)?U=Rt[G]:U=Rt,F.copy(S.viewport),rt.copy(S.scissor),Mt=S.scissorTest}else F.copy(Tt).multiplyScalar(ot).floor(),rt.copy(Lt).multiplyScalar(ot).floor(),Mt=Xt;if(G!==0&&(U=$),xt.bindFramebuffer(L.FRAMEBUFFER,U)&&xt.drawBuffers(S,U),xt.viewport(F),xt.scissor(rt),xt.setScissorTest(Mt),k){let ft=Dt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+R,ft.__webglTexture,G)}else if(gt){let ft=R;for(let St=0;St<S.textures.length;St++){let Rt=Dt.get(S.textures[St]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+St,Rt.__webglTexture,G,ft)}}else if(S!==null&&G!==0){let ft=Dt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,G)}X=-1};function eu(S){let R=Dt.get(S);return(R.__readFormat!==S.format||R.__readType!==S.type)&&(R.__readFormat=S.format,R.__readType=S.type,R.__formatReadable=de.textureFormatReadable(S.format),R.__typeReadable=de.textureTypeReadable(S.type)),R}this.readRenderTargetPixels=function(S,R,G,U,k,gt,Et,ft=0){if(!(S&&S.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St){xt.bindFramebuffer(L.FRAMEBUFFER,St);try{let Rt=S.textures[ft],zt=Rt.format,Yt=Rt.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ft);let At=eu(Rt);if(At.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=S.width-U&&G>=0&&G<=S.height-k&&L.readPixels(R,G,U,k,lt.convert(zt),lt.convert(Yt),gt)}finally{let Rt=nt!==null?Dt.get(nt).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,R,G,U,k,gt,Et,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St)if(R>=0&&R<=S.width-U&&G>=0&&G<=S.height-k){xt.bindFramebuffer(L.FRAMEBUFFER,St);let Rt=S.textures[ft],zt=Rt.format,Yt=Rt.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ft);let At=eu(Rt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,qt),L.bufferData(L.PIXEL_PACK_BUFFER,gt.byteLength,L.STREAM_READ),L.readPixels(R,G,U,k,lt.convert(zt),lt.convert(Yt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Se=nt!==null?Dt.get(nt).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Se);let ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rd(L,ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,qt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,gt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(qt),L.deleteSync(ce),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,R=null,G=0){let U=Math.pow(2,-G),k=Math.floor(S.image.width*U),gt=Math.floor(S.image.height*U),Et=R!==null?R.x:0,ft=R!==null?R.y:0;Bt.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,Et,ft,k,gt),xt.unbindTexture()},this.copyTextureToTexture=function(S,R,G=null,U=null,k=0,gt=0){let Et,ft,St,Rt,zt,Yt,At,qt,Se,ce=S.isCompressedTexture?S.mipmaps[gt]:S.image;if(G!==null)Et=G.max.x-G.min.x,ft=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,Rt=G.min.x,zt=G.min.y,Yt=G.isBox3?G.min.z:0;else{let jt=Math.pow(2,-k);Et=Math.floor(ce.width*jt),ft=Math.floor(ce.height*jt),S.isDataArrayTexture?St=ce.depth:S.isData3DTexture?St=Math.floor(ce.depth*jt):St=1,Rt=0,zt=0,Yt=0}U!==null?(At=U.x,qt=U.y,Se=U.z):(At=0,qt=0,Se=0);let ae=lt.convert(R.format),Be=lt.convert(R.type),Ct;R.isData3DTexture?(Bt.setTexture3D(R,0),Ct=L.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Bt.setTexture2DArray(R,0),Ct=L.TEXTURE_2D_ARRAY):(Bt.setTexture2D(R,0),Ct=L.TEXTURE_2D),xt.activeTexture(L.TEXTURE0),xt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,R.flipY),xt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),xt.pixelStorei(L.UNPACK_ALIGNMENT,R.unpackAlignment);let qe=xt.getParameter(L.UNPACK_ROW_LENGTH),ne=xt.getParameter(L.UNPACK_IMAGE_HEIGHT),Oi=xt.getParameter(L.UNPACK_SKIP_PIXELS),ke=xt.getParameter(L.UNPACK_SKIP_ROWS),oo=xt.getParameter(L.UNPACK_SKIP_IMAGES);xt.pixelStorei(L.UNPACK_ROW_LENGTH,ce.width),xt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce.height),xt.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),xt.pixelStorei(L.UNPACK_SKIP_ROWS,zt),xt.pixelStorei(L.UNPACK_SKIP_IMAGES,Yt);let di=S.isDataArrayTexture||S.isData3DTexture,Ui=R.isDataArrayTexture||R.isData3DTexture;if(S.isDepthTexture){let jt=Dt.get(S),Fe=Dt.get(R),wn=Dt.get(jt.__renderTarget),me=Dt.get(Fe.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,wn.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Le=0;Le<St;Le++)di&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,k,Yt+Le),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(R).__webglTexture,gt,Se+Le)),L.blitFramebuffer(Rt,zt,Rt+Et,zt+ft,At,qt,At+Et,qt+ft,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Dt.has(S)){let jt=Dt.get(S),Fe=Dt.get(R);xt.bindFramebuffer(L.READ_FRAMEBUFFER,I),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Y);for(let wn=0;wn<St;wn++)di?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.__webglTexture,k,Yt+wn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jt.__webglTexture,k),Ui?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fe.__webglTexture,gt,Se+wn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,gt),k!==0?L.blitFramebuffer(Rt,zt,Rt+Et,zt+ft,At,qt,At+Et,qt+ft,L.COLOR_BUFFER_BIT,L.NEAREST):Ui?L.copyTexSubImage3D(Ct,gt,At,qt,Se+wn,Rt,zt,Et,ft):L.copyTexSubImage2D(Ct,gt,At,qt,Rt,zt,Et,ft);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ui?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Ct,gt,At,qt,Se,Et,ft,St,ae,Be,ce.data):R.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,gt,At,qt,Se,Et,ft,St,ae,ce.data):L.texSubImage3D(Ct,gt,At,qt,Se,Et,ft,St,ae,Be,ce):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,gt,At,qt,Et,ft,ae,Be,ce.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,gt,At,qt,ce.width,ce.height,ae,ce.data):L.texSubImage2D(L.TEXTURE_2D,gt,At,qt,Et,ft,ae,Be,ce);xt.pixelStorei(L.UNPACK_ROW_LENGTH,qe),xt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ne),xt.pixelStorei(L.UNPACK_SKIP_PIXELS,Oi),xt.pixelStorei(L.UNPACK_SKIP_ROWS,ke),xt.pixelStorei(L.UNPACK_SKIP_IMAGES,oo),gt===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&L.generateMipmap(Ct),xt.unbindTexture()},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&Bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Bt.setTextureCube(S,0):S.isData3DTexture?Bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Bt.setTexture2DArray(S,0):Bt.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){K=0,H=0,nt=null,xt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var Wy=class yh{window;cspNonce;cache;constructor(t={}){let e=t.window||(typeof window<"u"?window:void 0);if(!e)throw new Error("Window object is required but not available");this.window=e,this.cspNonce=t.cspNonce,this.cache=t.cache}static fromElement(t,e={}){let i=t.ownerDocument;if(!i)throw new Error("Element is not attached to a document");let s=i.defaultView;if(!s)throw new Error("Document is not attached to a window");return new yh({window:s,...e})}clone(t={}){return new yh({window:t.window||this.window,cspNonce:t.cspNonce??this.cspNonce,cache:t.cache??this.cache})}},Xy=class{config;constructor(n={}){this.config={maxImageTimeout:3e5,allowDataUrls:!0,...n}}validateUrl(n,t="general"){if(!n||typeof n!="string")return{valid:!1,error:"URL must be a non-empty string"};if(n.startsWith("data:"))return this.config.allowDataUrls?{valid:!0,sanitized:n}:{valid:!1,error:"Data URLs are not allowed"};if(n.startsWith("blob:"))return{valid:!0,sanitized:n};try{let e=new URL(n);if(!["http:","https:"].includes(e.protocol))return{valid:!1,error:`Protocol ${e.protocol} is not allowed. Only http and https are permitted.`};if(t==="proxy"&&this.config.allowedProxyDomains&&this.config.allowedProxyDomains.length>0){let i=e.hostname.toLowerCase();if(!this.config.allowedProxyDomains.some(s=>{let r=s.toLowerCase();return i===r||i.endsWith("."+r)}))return{valid:!1,error:`Proxy domain ${e.hostname} is not in the allowed list`}}if(t==="proxy"){if(!this.config.allowLocalhostProxy){let i=e.hostname.toLowerCase();if(i==="localhost"||i==="127.0.0.1"||i==="::1")return{valid:!1,error:"Localhost is not allowed for proxy URLs"};if(this.isPrivateIP(i))return{valid:!1,error:"Private IP addresses are not allowed for proxy URLs"};if(i.startsWith("169.254.")||i.startsWith("fe80:"))return{valid:!1,error:"Link-local addresses are not allowed for proxy URLs"}}return{valid:!0,sanitized:n}}return{valid:!0,sanitized:n}}catch(e){return{valid:!1,error:`Invalid URL format: ${e instanceof Error?e.message:"Unknown error"}`}}}isPrivateIP(n){return[/^0\./,/^10\./,/^100\.(6[4-9]|[7-9][0-9]|1[0-1][0-9]|12[0-7])\./,/^127\./,/^169\.254\./,/^172\.(1[6-9]|2[0-9]|3[0-1])\./,/^192\.0\.0\./,/^192\.0\.2\./,/^192\.168\./,/^198\.(1[8-9])\./,/^198\.51\.100\./,/^203\.0\.113\./,/^2(2[4-9]|3[0-9])\./,/^24[0-9]\./,/^255\.255\.255\.255$/].some(t=>t.test(n))?!0:n.includes(":")?this.isPrivateIPv6(n):!1}isPrivateIPv6(n){let t=n.toLowerCase().trim().replace(/^\[|\]$/g,""),e=t.split("%")[0]??t;if(/^(0:){7}1$/.test(e)||e==="::1"||/^(0:){7}0$/.test(e)||e==="::")return!0;let i=this.expandIPv6(e);if(!i)return this.isPrivateIPv6Prefix(e);let s=parseInt(i.substring(0,2),16);if(s>=252&&s<=253)return!0;if(s===254){let r=parseInt(i.substring(2,4),16);if(r>=128&&r<=191)return!0}return s===255}expandIPv6(n){try{if(n.includes("::")){let t=n.split("::");if(t.length>2)return null;let e=t[0]?t[0].split(":"):[],i=t[1]?t[1].split(":"):[],s=8-e.length-i.length;if(s<0)return null;let r=Array(s).fill("0000");return[...e,...r,...i].map(o=>o.padStart(4,"0")).join(":")}else{let t=n.split(":");return t.length!==8?null:t.map(e=>e.padStart(4,"0")).join(":")}}catch{return null}}isPrivateIPv6Prefix(n){return!!(/^fc[0-9a-f]{0,2}:?/i.test(n)||/^fd[0-9a-f]{0,2}:?/i.test(n)||/^fe[89ab][0-9a-f]:?/i.test(n)||/^ff[0-9a-f]{0,2}:?/i.test(n))}validateCspNonce(n){return!n||typeof n!="string"?{valid:!1,error:"CSP nonce must be a non-empty string"}:n.length<16?{valid:!1,error:"CSP nonce is too short (minimum 16 characters recommended)"}:/^[A-Za-z0-9+/=_-]+$/.test(n)?{valid:!0,sanitized:n}:{valid:!1,error:"CSP nonce contains invalid characters"}}validateBackgroundColor(n){return n===null?{valid:!0,sanitized:null}:typeof n!="string"||n.length===0?{valid:!1,error:"backgroundColor must be a CSS color string or null"}:/[^a-zA-Z0-9%(),.#\s/-]/.test(n)?{valid:!1,error:`backgroundColor contains characters that cannot appear in a CSS color: ${n}`}:{valid:!0,sanitized:n}}validateImageTimeout(n){return typeof n!="number"||isNaN(n)?{valid:!1,error:"Image timeout must be a number"}:n<0?{valid:!1,error:"Image timeout cannot be negative"}:this.config.maxImageTimeout&&n>this.config.maxImageTimeout?{valid:!1,error:`Image timeout ${n}ms exceeds maximum allowed ${this.config.maxImageTimeout}ms`}:{valid:!0,sanitized:n}}validateDimensions(n,t){if(typeof n!="number"||typeof t!="number")return{valid:!1,error:"Dimensions must be numbers"};if(isNaN(n)||isNaN(t))return{valid:!1,error:"Dimensions cannot be NaN"};if(n<=0||t<=0)return{valid:!1,error:"Dimensions must be positive"};let e=32767;return n>e||t>e?{valid:!1,error:`Dimensions exceed maximum allowed (${e}px)`}:{valid:!0,sanitized:{width:n,height:t}}}validateScale(n){return typeof n!="number"||isNaN(n)?{valid:!1,error:"Scale must be a number"}:n<=0?{valid:!1,error:"Scale must be positive"}:n>10?{valid:!1,error:"Scale factor too large (maximum 10x)"}:{valid:!0,sanitized:n}}validateElement(n){if(!n)return{valid:!1,error:"Element is required"};if(typeof n!="object")return{valid:!1,error:"Element must be an object"};let t=n;return typeof HTMLElement<"u"&&n instanceof HTMLElement?n.ownerDocument?{valid:!0}:{valid:!1,error:"Element must be attached to a document"}:t.ownerDocument?t.ownerDocument.defaultView?{valid:!0}:{valid:!1,error:"Document must be attached to a window (ownerDocument.defaultView required)"}:{valid:!1,error:"Element must be attached to a document (ownerDocument required)"}}validateOptions(n){let t=[],e=n.proxy;if(e!=null&&typeof e=="string"&&e.length>0){let i=this.validateUrl(e,"proxy");i.valid||t.push(`Proxy: ${i.error}`)}if(n.imageTimeout!==void 0){let i=this.validateImageTimeout(n.imageTimeout);i.valid||t.push(`Image timeout: ${i.error}`)}if(n.width!==void 0||n.height!==void 0){let i=n.width??800,s=n.height??600,r=this.validateDimensions(i,s);r.valid||t.push(`Dimensions: ${r.error}`)}if(n.scale!==void 0){let i=this.validateScale(n.scale);i.valid||t.push(`Scale: ${i.error}`)}if(n.cspNonce!==void 0){let i=this.validateCspNonce(n.cspNonce);i.valid||t.push(`CSP nonce: ${i.error}`)}if(n.backgroundColor!==void 0){let i=this.validateBackgroundColor(n.backgroundColor);i.valid||t.push(`backgroundColor: ${i.error}`)}if(this.config.customValidator){let i=this.config.customValidator(n,"options");i.valid||t.push(`Custom validation: ${i.error}`)}return t.length>0?{valid:!1,error:t.join("; ")}:{valid:!0}}};function Yy(n={}){return new Xy({allowDataUrls:!0,maxImageTimeout:3e5,...n})}var qy=class{logger;activeMetrics=new Map;completedMetrics=[];enabled;getTime;constructor(n,t=!0){this.logger=n,this.enabled=t,this.getTime=typeof performance<"u"&&typeof performance.now=="function"?()=>performance.now():()=>Date.now()}start(n,t){this.enabled&&(this.activeMetrics.has(n)&&this.logger?.warn(`Performance metric '${n}' already started. Overwriting.`),this.activeMetrics.set(n,{name:n,startTime:this.getTime(),metadata:t}))}end(n){if(!this.enabled)return;let t=this.activeMetrics.get(n);if(!t){this.logger?.warn(`Performance metric '${n}' not found. Was start() called?`);return}return t.endTime=this.getTime(),t.duration=t.endTime-t.startTime,this.completedMetrics.push(t),this.activeMetrics.delete(n),this.logger?.debug(`\u23F1\uFE0F  ${n}: ${t.duration.toFixed(2)}ms`,t.metadata),t}measure(n,t,e){this.start(n,e);try{let i=t();return this.end(n),i}catch(i){throw this.end(n),i}}async measureAsync(n,t,e){this.start(n,e);try{let i=await t();return this.end(n),i}catch(i){throw this.end(n),i}}getMetrics(){return[...this.completedMetrics]}getMetric(n){return this.completedMetrics.find(t=>t.name===n)}getSummary(){let n=this.completedMetrics.reduce((e,i)=>e+(i.duration||0),0),t=this.completedMetrics.map(e=>({name:e.name,duration:e.duration||0,percentage:n>0?((e.duration||0)/n*100).toFixed(1)+"%":"0%"}));return{totalDuration:n,metrics:this.getMetrics(),breakdown:t}}logSummary(){if(!this.enabled||this.completedMetrics.length===0||!this.logger)return;let n=this.logger,t=this.getSummary();n.info(`
\u{1F4CA} Performance Summary (Total: ${t.totalDuration.toFixed(2)}ms):`),t.breakdown.sort((e,i)=>i.duration-e.duration).forEach(e=>{n.info(`  ${e.name.padEnd(20)} ${e.duration.toFixed(2).padStart(8)}ms  ${e.percentage.padStart(6)}`)})}clear(){this.activeMetrics.clear(),this.completedMetrics.splice(0)}isEnabled(){return this.enabled}getActiveMetrics(){return Array.from(this.activeMetrics.keys())}},Ee=class Gs{left;top;width;height;constructor(t,e,i,s){this.left=t,this.top=e,this.width=i,this.height=s}add(t,e,i,s){return new Gs(this.left+t,this.top+e,this.width+i,this.height+s)}static fromClientRect(t,e){return new Gs(e.left+t.windowBounds.left,e.top+t.windowBounds.top,e.width,e.height)}static fromDOMRectList(t,e){let i=Array.from(e),s=i.find(r=>r.width!==0);return s||(s=i.find(r=>r.height!==0)),!s&&i.length>0&&(s=i[0]),s?new Gs(s.left+t.windowBounds.left,s.top+t.windowBounds.top,s.width,s.height):Gs.EMPTY}static EMPTY=new Gs(0,0,0,0)},Qr=(n,t)=>Ee.fromClientRect(n,t.getBoundingClientRect()),$y=n=>{let t=n.body,e=n.documentElement;if(!t||!e)throw new Error("Unable to get document size");return new Ee(0,0,Math.max(Math.max(t.scrollWidth,e.scrollWidth),Math.max(t.offsetWidth,e.offsetWidth),Math.max(t.clientWidth,e.clientWidth)),Math.max(Math.max(t.scrollHeight,e.scrollHeight),Math.max(t.offsetHeight,e.offsetHeight),Math.max(t.clientHeight,e.clientHeight)))},N=(n,t)=>{let e=n[t];if(e===void 0)throw new Error(`Missing element at index ${t}`);return e},Wd=65533,We=n=>n>=48&&n<=57,Zy=n=>n>=55296&&n<=57343,Os=n=>We(n)||n>=65&&n<=70||n>=97&&n<=102,Ky=n=>n>=97&&n<=122,Jy=n=>n>=65&&n<=90,Qy=n=>Ky(n)||Jy(n),jy=n=>n>=128,ja=n=>n===10||n===9||n===32,gl=n=>Qy(n)||jy(n)||n===95,Xd=n=>gl(n)||We(n)||n===45,tv=n=>n>=0&&n<=8||n===11||n>=14&&n<=31||n===127,Ai=(n,t)=>n!==92?!1:t!==10,tl=(n,t,e)=>n===45?gl(t)||Ai(t,e):gl(n)?!0:!!(n===92&&Ai(n,t)),oh=(n,t,e)=>n===43||n===45?We(t)?!0:t===46&&We(e):We(n===46?t:n),ev=n=>{let t=0,e=1;(n[t]===43||n[t]===45)&&(n[t]===45&&(e=-1),t++);let i=[];for(;We(n[t]??NaN);)i.push(N(n,t)),t++;let s=i.length?parseInt(String.fromCodePoint(...i),10):0;n[t]===46&&t++;let r=[];for(;We(n[t]??NaN);)r.push(N(n,t)),t++;let o=r.length,a=o?parseInt(String.fromCodePoint(...r),10):0;(n[t]===69||n[t]===101)&&t++;let l=1;(n[t]===43||n[t]===45)&&(n[t]===45&&(l=-1),t++);let c=[];for(;We(n[t]??NaN);)c.push(N(n,t)),t++;let h=c.length?parseInt(String.fromCodePoint(...c),10):0;return e*(s+a*Math.pow(10,-o))*Math.pow(10,l*h)},nv={type:2},iv={type:3},sv={type:4},rv={type:13},ov={type:8},av={type:21},lv={type:9},cv={type:10},hv={type:11},uv={type:12},dv={type:14},el={type:23},fv={type:1},pv={type:25},mv={type:24},gv={type:26},xv={type:27},_v={type:28},yv={type:29},vv={type:31},vh={type:32},bh=class Hs{static _pool=[];static MAX_POOL_SIZE=40;static get(){return Hs._pool.pop()||new Hs}static release(t){Hs._pool.length<Hs.MAX_POOL_SIZE&&(t._reset(),Hs._pool.push(t))}_value;_cursor;constructor(){this._value=[],this._cursor=0}_reset(){this._value=[],this._cursor=0}write(t){this._cursor>0&&(this._value=this._value.slice(this._cursor),this._cursor=0),this._value=this._value.concat([...t].map(e=>e.codePointAt(0)))}read(){let t=[],e=this.consumeToken();for(;e!==vh;)t.push(e),e=this.consumeToken();return t}consumeToken(){let t=this.consumeCodePoint();switch(t){case 34:return this.consumeStringToken(34);case 35:{let e=this.peekCodePoint(0),i=this.peekCodePoint(1),s=this.peekCodePoint(2);if(Xd(e)||Ai(i,s)){let r=tl(e,i,s)?2:1;return{type:5,value:this.consumeName(),flags:r}}break}case 36:if(this.peekCodePoint(0)===61)return this.consumeCodePoint(),rv;break;case 39:return this.consumeStringToken(39);case 40:return nv;case 41:return iv;case 42:if(this.peekCodePoint(0)===61)return this.consumeCodePoint(),dv;break;case 43:if(oh(t,this.peekCodePoint(0),this.peekCodePoint(1)))return this.reconsumeCodePoint(t),this.consumeNumericToken();break;case 44:return sv;case 45:{let e=t,i=this.peekCodePoint(0),s=this.peekCodePoint(1);if(oh(e,i,s))return this.reconsumeCodePoint(t),this.consumeNumericToken();if(tl(e,i,s))return this.reconsumeCodePoint(t),this.consumeIdentLikeToken();if(i===45&&s===62)return this.consumeCodePoint(),this.consumeCodePoint(),mv;break}case 46:if(oh(t,this.peekCodePoint(0),this.peekCodePoint(1)))return this.reconsumeCodePoint(t),this.consumeNumericToken();break;case 47:if(this.peekCodePoint(0)===42)for(this.consumeCodePoint();;){let e=this.consumeCodePoint();if(e===42&&(e=this.consumeCodePoint(),e===47))return this.consumeToken();if(e===-1)return this.consumeToken()}break;case 58:return gv;case 59:return xv;case 60:if(this.peekCodePoint(0)===33&&this.peekCodePoint(1)===45&&this.peekCodePoint(2)===45)return this.consumeCodePoint(),this.consumeCodePoint(),this.consumeCodePoint(),pv;break;case 64:{let e=this.peekCodePoint(0),i=this.peekCodePoint(1),s=this.peekCodePoint(2);if(tl(e,i,s))return{type:7,value:this.consumeName()};break}case 91:return _v;case 92:if(Ai(t,this.peekCodePoint(0)))return this.reconsumeCodePoint(t),this.consumeIdentLikeToken();break;case 93:return yv;case 94:if(this.peekCodePoint(0)===61)return this.consumeCodePoint(),ov;break;case 123:return hv;case 125:return uv;case 117:case 85:{let e=this.peekCodePoint(0),i=this.peekCodePoint(1);return e===43&&(Os(i)||i===63)?(this.consumeCodePoint(),this.consumeUnicodeRangeToken()):(this.reconsumeCodePoint(t),this.consumeIdentLikeToken())}case 124:if(this.peekCodePoint(0)===61)return this.consumeCodePoint(),lv;if(this.peekCodePoint(0)===124)return this.consumeCodePoint(),av;break;case 126:if(this.peekCodePoint(0)===61)return this.consumeCodePoint(),cv;break;case-1:return vh}return ja(t)?(this.consumeWhiteSpace(),vv):We(t)?(this.reconsumeCodePoint(t),this.consumeNumericToken()):gl(t)?(this.reconsumeCodePoint(t),this.consumeIdentLikeToken()):{type:6,value:String.fromCodePoint(t)}}consumeCodePoint(){let t=this._value[this._cursor];return t===void 0?-1:(this._cursor++,t)}reconsumeCodePoint(t){this._cursor>0&&this._value[this._cursor-1]===t?this._cursor--:this._value.splice(this._cursor,0,t)}peekCodePoint(t){let e=this._value[this._cursor+t];return e!==void 0?e:-1}consumeUnicodeRangeToken(){let t=[],e=this.consumeCodePoint();for(;Os(e)&&t.length<6;)t.push(e),e=this.consumeCodePoint();let i=!1;for(;e===63&&t.length<6;)t.push(e),e=this.consumeCodePoint(),i=!0;if(i)return{type:30,start:parseInt(String.fromCodePoint(...t.map(r=>r===63?48:r)),16),end:parseInt(String.fromCodePoint(...t.map(r=>r===63?70:r)),16)};let s=parseInt(String.fromCodePoint(...t),16);if(e===45&&Os(this.peekCodePoint(0))){e=this.consumeCodePoint();let r=[];for(;Os(e)&&r.length<6;)r.push(e),e=this.consumeCodePoint();return{type:30,start:s,end:parseInt(String.fromCodePoint(...r),16)}}else return{type:30,start:s,end:s}}consumeIdentLikeToken(){let t=this.consumeName();return t.toLowerCase()==="url"&&this.peekCodePoint(0)===40?(this.consumeCodePoint(),this.consumeUrlToken()):this.peekCodePoint(0)===40?(this.consumeCodePoint(),{type:19,value:t}):{type:20,value:t}}consumeUrlToken(){let t=[];if(this.consumeWhiteSpace(),this.peekCodePoint(0)===-1)return{type:22,value:""};let e=this.peekCodePoint(0);if(e===39||e===34){let i=this.consumeStringToken(this.consumeCodePoint());return i.type===0&&(this.consumeWhiteSpace(),this.peekCodePoint(0)===-1||this.peekCodePoint(0)===41)?(this.consumeCodePoint(),{type:22,value:i.value}):(this.consumeBadUrlRemnants(),el)}for(;;){let i=this.consumeCodePoint();if(i===-1||i===41)return{type:22,value:String.fromCodePoint(...t)};if(ja(i))return this.consumeWhiteSpace(),this.peekCodePoint(0)===-1||this.peekCodePoint(0)===41?(this.consumeCodePoint(),{type:22,value:String.fromCodePoint(...t)}):(this.consumeBadUrlRemnants(),el);if(i===34||i===39||i===40||tv(i))return this.consumeBadUrlRemnants(),el;if(i===92)if(Ai(i,this.peekCodePoint(0)))t.push(this.consumeEscapedCodePoint());else return this.consumeBadUrlRemnants(),el;else t.push(i)}}consumeWhiteSpace(){for(;ja(this.peekCodePoint(0));)this.consumeCodePoint()}consumeBadUrlRemnants(){for(;;){let t=this.consumeCodePoint();if(t===41||t===-1)return;Ai(t,this.peekCodePoint(0))&&this.consumeEscapedCodePoint()}}consumeStringSlice(t){let i="",s=this._cursor+t,r=this._cursor;for(;r<s;){let o=Math.min(s,r+5e4);i+=String.fromCodePoint(...this._value.slice(r,o)),r=o}return this._cursor=s+1,i}consumeStringToken(t){let e="",i=0;do{let s=this._value[this._cursor+i];if(s===-1||s===void 0||s===t)return e+=this.consumeStringSlice(i),{type:0,value:e};if(s===10)return this._cursor+=i,fv;if(s===92){let r=this._value[this._cursor+i+1];r!==-1&&r!==void 0&&(r===10?(e+=this.consumeStringSlice(i),i=-1,this._cursor++):Ai(s,r)&&(e+=this.consumeStringSlice(i),e+=String.fromCodePoint(this.consumeEscapedCodePoint()),i=-1))}i++}while(!0)}consumeNumber(){let t=[],e=4,i=this.peekCodePoint(0);for((i===43||i===45)&&t.push(this.consumeCodePoint());We(this.peekCodePoint(0));)t.push(this.consumeCodePoint());i=this.peekCodePoint(0);let s=this.peekCodePoint(1);if(i===46&&We(s))for(t.push(this.consumeCodePoint(),this.consumeCodePoint()),e=8;We(this.peekCodePoint(0));)t.push(this.consumeCodePoint());i=this.peekCodePoint(0),s=this.peekCodePoint(1);let r=this.peekCodePoint(2);if((i===69||i===101)&&((s===43||s===45)&&We(r)||We(s)))for(t.push(this.consumeCodePoint(),this.consumeCodePoint()),e=8;We(this.peekCodePoint(0));)t.push(this.consumeCodePoint());return[ev(t),e]}consumeNumericToken(){let[t,e]=this.consumeNumber(),i=this.peekCodePoint(0),s=this.peekCodePoint(1),r=this.peekCodePoint(2);return tl(i,s,r)?{type:15,number:t,flags:e,unit:this.consumeName()}:i===37?(this.consumeCodePoint(),{type:16,number:t,flags:e}):{type:17,number:t,flags:e}}consumeEscapedCodePoint(){let t=this.consumeCodePoint();if(Os(t)){let e=String.fromCodePoint(t);for(;Os(this.peekCodePoint(0))&&e.length<6;)e+=String.fromCodePoint(this.consumeCodePoint());ja(this.peekCodePoint(0))&&this.consumeCodePoint();let i=parseInt(e,16);return i===0||Zy(i)||i>1114111?Wd:i}return t===-1?Wd:t}consumeName(){let t="";for(;;){let e=this.consumeCodePoint();if(Xd(e))t+=String.fromCodePoint(e);else if(Ai(e,this.peekCodePoint(0)))t+=String.fromCodePoint(this.consumeEscapedCodePoint());else return this.reconsumeCodePoint(e),t}}},kf=class dl{_tokens;constructor(t){this._tokens=t}static create(t){let e=new bh;return e.write(t),new dl(e.read())}static parseValue(t){return dl.create(t).parseComponentValue()}static parseValues(t){return dl.create(t).parseComponentValues()}parseComponentValue(){let t=this.consumeToken();for(;t.type===31;)t=this.consumeToken();if(t.type===32)throw new SyntaxError("Error parsing CSS component value, unexpected EOF");this.reconsumeToken(t);let e=this.consumeComponentValue();do t=this.consumeToken();while(t.type===31);if(t.type===32)return e;throw new SyntaxError("Error parsing CSS component value, multiple values found when expecting only one")}parseComponentValues(){let t=[];for(;;){let e=this.consumeComponentValue();if(e.type===32)return t;t.push(e)}}consumeComponentValue(){let t=this.consumeToken();switch(t.type){case 11:case 28:case 2:return this.consumeSimpleBlock(t.type);case 19:return this.consumeFunction(t)}return t}consumeSimpleBlock(t){let e={type:t,values:[]},i=this.consumeToken();for(;;){if(i.type===32||Sv(i,t))return e;this.reconsumeToken(i),e.values.push(this.consumeComponentValue()),i=this.consumeToken()}}consumeFunction(t){let e={name:t.value,values:[],type:18};for(;;){let i=this.consumeToken();if(i.type===32||i.type===3)return e;this.reconsumeToken(i),e.values.push(this.consumeComponentValue())}}consumeToken(){let t=this._tokens.shift();return typeof t>"u"?vh:t}reconsumeToken(t){this._tokens.unshift(t)}},tn=n=>n.type===15,xe=n=>n.type===17,wt=n=>n.type===20,bv=n=>n.type===0,$s=(n,t)=>wt(n)&&n.value===t,js=n=>n.type!==31,we=n=>n.type!==31&&n.type!==4,cn=n=>{let t=[],e=[];return n.forEach(i=>{if(i.type===4){e.length&&(t.push(e),e=[]);return}i.type!==31&&e.push(i)}),e.length&&t.push(e),t},Sv=(n,t)=>t===11&&n.type===12||t===28&&n.type===29?!0:t===2&&n.type===3,Mv=/(\d+(?:\.\d+)?|[+\-*/()])/g,zf=n=>{let t=n.match(Mv);if(!t)return NaN;let e=[],i=[],s={"+":1,"-":1,"*":2,"/":2};for(let o of t)if(/^\d+(?:\.\d+)?$/.test(o))e.push(parseFloat(o));else if(o==="(")i.push(o);else if(o===")"){for(;i.length&&i[i.length-1]!=="(";)e.push(i.pop());if(!i.length)return NaN;i.pop()}else{for(;i.length&&(s[N(i,i.length-1)]??0)>=(s[o]??0);)e.push(i.pop());i.push(o)}for(;i.length;){let o=i.pop();if(o==="(")return NaN;e.push(o)}let r=[];for(let o of e)if(typeof o=="number")r.push(o);else{let a=r.pop(),l=r.pop();if(l===void 0||a===void 0)return NaN;switch(o){case"+":r.push(l+a);break;case"-":r.push(l-a);break;case"*":r.push(l*a);break;case"/":r.push(a===0?NaN:l/a);break;default:return NaN}}return r.length===1?r[0]??NaN:NaN},ye=(n,t,e)=>Math.min(Math.max(n,t),e),Ye=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2],n[3]*t[0]+n[4]*t[1]+n[5]*t[2],n[6]*t[0]+n[7]*t[1]+n[8]*t[2]],hi=n=>Ye([3.2409699419045226,-1.537383177570094,-.4986107602930034,-.9692436362808796,1.8759675015077202,.04155505740717559,.05563007969699366,-.20397695888897652,1.0569715142428786],n),Fh=n=>Ye([.41239079926595934,.357584339383878,.1804807884018343,.21263900587151027,.715168678767756,.07219231536073371,.01933081871559182,.11919477979462598,.9505321522496607],n),Di=n=>{let[t,e,i]=n,s=r=>{let o=r<0?-1:1,a=Math.abs(r);return a>.0031308?o*(1.055*a**(1/2.4)-.055):12.92*r};return[s(t),s(e),s(i)]},Bh=n=>{let[t,e,i]=n,s=r=>{let o=r<0?-1:1,a=Math.abs(r);return a<=.04045?r/12.92:o*((a+.055)/1.055)**2.4};return[s(t),s(e),s(i)]},wv=n=>{let[t,e,i]=Di(hi([n[0],n[1],n[2]]));return[t,e,i,n[3]]},Ev=n=>{let[t,e,i]=hi([n[0],n[1],n[2]]);return[ye(Math.round(t*255),0,255),ye(Math.round(e*255),0,255),ye(Math.round(i*255),0,255),n[3]]},Pi=n=>n.type===17||n.type===15,Jt=n=>n.type===16||Pi(n)||Vf(n),Vf=n=>n.type===17&&n._calcPercentage!==void 0,Tv=n=>n.type===18&&n.name==="calc",Av=n=>{let t=Yd(n,0);if(!t)return null;let e=Yd(n,100);if(!e)return null;let i=t.number,s=e.number-i;return s===0?t:{type:17,number:i,flags:4,_calcPercentage:s,_calcPixelOffset:i}},Gf=n=>Tv(n)?Av(n):Jt(n)?n:null,Yd=(n,t=0)=>{let e=i=>{let s="";for(let r of i)if(r.type!==31){if(r.type===18)if(r.name==="calc"){let o=e(r.values);if(o===null)return null;s+=`(${o})`}else return null;else if(r.type===17)s+=r.number.toString();else if(r.type===15)r.unit==="px"?s+=r.number.toString():r.unit==="rem"||r.unit==="em"?s+=(r.number*16).toString():s+=r.number.toString();else if(r.type===16)s+=(r.number/100*t).toString();else if(r.type===6){let o=r.value;o==="+"||o==="-"||o==="*"||o==="/"?s+=` ${o} `:o==="("?s+="(":o===")"&&(s+=")")}}return s};try{let i=e(n.values);if(i===null||i.trim()==="")return null;let s=zf(i);if(typeof s=="number"&&!isNaN(s))return{type:17,number:s,flags:4}}catch{return null}return null},Hf=n=>n.length>1?[N(n,0),N(n,1)]:[N(n,0)],pe={type:17,number:0,flags:4},Qe={type:16,number:50,flags:4},an={type:16,number:100,flags:4},Vr=(n,t,e)=>{let[i,s]=n;return[_t(i,t),_t(typeof s<"u"?s:i,e)]},_t=(n,t)=>{if(Vf(n))return n._calcPercentage/100*t+n._calcPixelOffset;if(n.type===16)return n.number/100*t;if(tn(n))switch(n.unit){case"rem":case"em":return 16*n.number;case"px":return n.number;default:return n.number}return n.number},Wf="deg",Xf="grad",Yf="rad",qf="turn",rs={name:"angle",parse:(n,t)=>{if(t.type===15)switch(t.unit){case Wf:return Math.PI*t.number/180;case Xf:return Math.PI/200*t.number;case Yf:return t.number;case qf:return Math.PI*2*t.number}throw new Error("Unsupported angle type")}},$f=n=>n.type===15&&(n.unit===Wf||n.unit===Xf||n.unit===Yf||n.unit===qf),Zf=n=>{switch(n.filter(wt).map(t=>t.value).join(" ")){case"to bottom right":case"to right bottom":case"left top":case"top left":return[pe,pe];case"to top":case"bottom":return bn(0);case"to bottom left":case"to left bottom":case"right top":case"top right":return[pe,an];case"to right":case"left":return bn(90);case"to top left":case"to left top":case"right bottom":case"bottom right":return[an,an];case"to bottom":case"top":return bn(180);case"to top right":case"to right top":case"left bottom":case"bottom left":return[an,pe];case"to left":case"right":return bn(270)}return 0},bn=n=>Math.PI*n/180,On=n=>(255&n)===0,Vt=n=>{let t=255&n,e=255&n>>8,i=255&n>>16,s=255&n>>24;return t<255?`rgba(${s},${i},${e},${t/255})`:`rgb(${s},${i},${e})`},Zn=(n,t,e,i)=>(n<<24|t<<16|e<<8|Math.round(i*255)<<0)>>>0,vn=(n,t)=>{if(n.type===17)return n.number;if(n.type===16){let e=t===3?1:255;return t===3?n.number/100*e:Math.round(n.number/100*e)}return 0},os=n=>{let t=n[0];return(t&&t.type===20?t.value:"unknown")==="from"},xl=n=>Zn(ye(Math.round(n[0]*255),0,255),ye(Math.round(n[1]*255),0,255),ye(Math.round(n[2]*255),0,255),ye(n[3],0,1)),Cl=n=>{let[t,e,i,s]=n,r=Di([t,e,i]);return Zn(ye(Math.round(r[0]*255),0,255),ye(Math.round(r[1]*255),0,255),ye(Math.round(r[2]*255),0,255),s)},ss=n=>{let t=hi([n[0],n[1],n[2]]);return Cl([t[0],t[1],t[2],n[3]])},Cv=(n,t)=>{if(os(t.filter(we)))throw new Error("Relative color not supported for lab()");let[e,i,s,r]=Rl(t),o=Rv(t)?e*100:e,a=Di(hi(Js([o,i,s])));return Zn(ye(Math.round(a[0]*255),0,255),ye(Math.round(a[1]*255),0,255),ye(Math.round(a[2]*255),0,255),r)},Rv=n=>{let t=n.filter(we)[0];return t!==void 0&&t.type===16},Iv=(n,t)=>{if(os(t.filter(we)))throw new Error("Relative color not supported for oklab()");let[e,i,s,r]=Rl(t),o=Di(hi(Ks([e,i,s])));return Zn(ye(Math.round(o[0]*255),0,255),ye(Math.round(o[1]*255),0,255),ye(Math.round(o[2]*255),0,255),r)},Pv=(n,t)=>{if(os(t.filter(we)))throw new Error("Relative color not supported for oklch()");let[e,i,s,r]=Qf(t),o=Di(hi(Ks(Zs([e,i,s]))));return Zn(ye(Math.round(o[0]*255),0,255),ye(Math.round(o[1]*255),0,255),ye(Math.round(o[2]*255),0,255),r)},Lv=(n,t)=>{if(os(t.filter(we)))throw new Error("Relative color not supported for lch()");let[e,i,s,r]=Jf(t),o=Di(hi(Js(Zs([e,i,s]))));return Zn(ye(Math.round(o[0]*255),0,255),ye(Math.round(o[1]*255),0,255),ye(Math.round(o[2]*255),0,255),r)},Kf=(n,t)=>{let e=t.filter(we),i=e[0],s=e[1],r=e[2],o=e[3],a=o!==void 0&&o.type===6&&o.value==="/"?e[4]:e[3];return[i&&!$s(i,"none")?(i.type===17?bn(i.number):rs.parse(n,i))/(Math.PI*2):0,s!==void 0&&Jt(s)?s.number/100:0,r!==void 0&&Jt(r)?r.number/100:0,a!==void 0&&Jt(a)?_t(a,1):1]},qd=(n,t)=>{if(os(t))throw new Error("Relative color not supported for hsl()");let[e,i,s,r]=Kf(n,t),o=kh([e,i,s]);return Zn(o[0]*255,o[1]*255,o[2]*255,r)},Jf=n=>{let t=n.filter(we),e=t[0],i=t[1],s=t[2],r=t[4];return[e!==void 0&&Jt(e)?e.number:0,i!==void 0&&Jt(i)?i.number:0,s!==void 0&&(xe(s)||tn(s))?s.number:0,r!==void 0&&Jt(r)?_t(r,1):1]},Rl=n=>{let t=n.filter(we),e=t[0],i=t[1],s=t[2],r=t[4];return[e!==void 0?e.type===16?e.number/100:xe(e)?e.number:0:0,i!==void 0?i.type===16?i.number/100:xe(i)?i.number:0:0,s!==void 0&&(xe(s)||tn(s))?s.number:0,r!==void 0&&Jt(r)?_t(r,1):1]},Qf=n=>{let t=n.filter(we),e=t[0],i=t[1],s=t[2],r=t[4];return[e!==void 0?e.type===16?e.number/100:xe(e)?e.number:0:0,i!==void 0?i.type===16?i.number/100:xe(i)?i.number:0:0,s!==void 0&&(xe(s)||tn(s))?s.number:0,r!==void 0&&Jt(r)?_t(r,1):1]},Il=n=>Ye([1.0479297925449969,.022946870601609652,-.05019226628920524,.02962780877005599,.9904344267538799,-.017073799063418826,-.009243040646204504,.015055191490298152,.7518742814281371],n),Pl=n=>Ye([.955473421488075,-.02309845494876471,.06325924320057072,-.0283697093338637,1.0099953980813041,.021041441191917323,.012314014864481998,-.020507649298898964,1.330365926242124],n),ah=(n,t,e)=>(e<0&&(e+=1),e>=1&&(e-=1),e<1/6?(t-n)*e*6+n:e<1/2?t:e<2/3?(t-n)*6*(2/3-e)+n:n),kh=([n,t,e])=>{if(t===0)return[e,e,e];let i=e<=.5?e*(t+1):e+t-e*t,s=e*2-i;return[ah(s,i,n+1/3),ah(s,i,n),ah(s,i,n-1/3)]},Zs=([n,t,e])=>(t<0&&(t=0),isNaN(e)&&(e=0),[n,t*Math.cos(e*Math.PI/180),t*Math.sin(e*Math.PI/180)]),Ks=n=>{let t=Ye([1,.3963377773761749,.2158037573099136,1,-.1055613458156586,-.0638541728258133,1,-.0894841775298119,-1.2914855480194092],n),e=[t[0]**3,t[1]**3,t[2]**3];return Ye([1.2268798758459243,-.5578149944602171,.2813910456659647,-.0405757452148008,1.112286803280317,-.0717110580655164,-.0763729366746601,-.4214933324022432,1.5869240198367816],e)},Js=n=>{let t=(n[0]+16)/116,e=n[1]/500+t,i=t-n[2]/200,s=24389/27,r=24/116,o=[(e>r?e**3:(116*e-16)/s)*.3457/.3585,n[0]>8?t**3:n[0]/s,(i>r?i**3:(116*i-16)/s)*.2958/.3585];return Pl([o[0],o[1],o[2]])},Dv=(n,t)=>{let e=t.filter(we);if(e.length===3||e.length===4){let i=vn(N(e,0),0),s=vn(N(e,1),1),r=vn(N(e,2),2),o=e.length===4?vn(N(e,3),3):1,a=Bh([i/255,s/255,r/255]),[l,c,h]=Fh([a[0],a[1],a[2]]);return[l,c,h,o]}return[0,0,0,1]},Nv=(n,t)=>{let[e,i,s,r]=Kf(n,t),o=Bh(kh([e,i,s])),[a,l,c]=Fh([o[0],o[1],o[2]]);return[a,l,c,r]},Ov=(n,t)=>{let[e,i,s,r]=Rl(t),[o,a,l]=Js([e,i,s]);return[o,a,l,r]},Uv=(n,t)=>{let[e,i,s,r]=Jf(t),[o,a,l]=Js(Zs([e,i,s]));return[o,a,l,r]},Fv=(n,t)=>{let[e,i,s,r]=Qf(t),[o,a,l]=Ks(Zs([e,i,s]));return[o,a,l,r]},Bv=(n,t)=>{let[e,i,s,r]=Rl(t),[o,a,l]=Ks([e,i,s]);return[o,a,l,r]},kv=n=>Pl([n[0],n[1],n[2]]),$d=n=>n,zv=n=>{let[t,e,i]=Il([n[0],n[2],n[3]]);return[t,e,i,n[3]]},Zd=n=>ss([n[0],n[1],n[2],n[3]]),Vv=n=>{let t=kv([n[0],n[1],n[2]]);return ss([t[0],t[1],t[2],n[3]])},Gv=n=>Ye([.4865709486482162,.26566769316909306,.1982172852343625,.2289745640697488,.6917385218365064,.079286914093745,0,.04511338185890264,1.043944368900976],n),Hv=n=>Ye([2.493496911941425,-.9313836179191239,-.40271078445071684,-.8294889695615747,1.7626640603183463,.023624685841943577,.03584583024378447,-.07617238926804182,.9568845240076872],n),Wv=n=>{let t=e=>{let i=e<0?-1:1;return e*i<=.04045?e/12.92:i*((e+.055)/1.055)**2.4||0};return[t(n[0]),t(n[1]),t(n[2])]},Xv=n=>Di(n),Yv=n=>{let t=Wv([n[0],n[1],n[2]]);return Gv([t[0],t[1],t[2]])},qv=n=>{let[t,e,i]=Xv(Hv([n[0],n[1],n[2]]));return[t,e,i,n[3]]},$v=n=>{let t=Yv([n[0],n[1],n[2]]);return ss([t[0],t[1],t[2],n[3]])},Zv=n=>Ye([2.0415879038107465,-.5650069742788596,-.34473135077832956,-.9692436362808795,1.8759675015077202,.04155505740717557,.013444280632031142,-.11836239223101838,1.0151749943912054],n),Kv=n=>Ye([.5766690429101305,.1855582379065463,.1882286462349947,.29734497525053605,.6273635662554661,.0752914584939978,.02703136138641234,.07068885253582723,.9913375368376388],n),Jv=n=>{let t=n.map(e=>(e<0?-1:1)*Math.abs(e)**2.19921875);return[t[0]??0,t[1]??0,t[2]??0]},Qv=n=>{let t=n.map(e=>(e<0?-1:1)*Math.abs(e)**.4547069271758437);return[t[0]??0,t[1]??0,t[2]??0]},jv=n=>{let[t,e,i]=Qv(Zv([n[0],n[1],n[2]]));return[t,e,i,n[3]]},tb=n=>{let t=hi(Kv(Jv([n[0],n[1],n[2]])));return Cl([t[0],t[1],t[2],n[3]])},eb=n=>Ye([.7977666449006423,.13518129740053308,.0313477341283922,.2880748288194013,.711835234241873,8993693872564e-17,0,0,.8251046025104602],n),nb=n=>Ye([1.3457868816471583,-.25557208737979464,-.05110186497554526,-.5446307051249019,1.5082477428451468,.02052744743642139,0,0,1.2119675456389452],n),ib=n=>{let[t,e,i]=n,s=r=>r<16/512?r/16:r**1.8;return[s(t),s(e),s(i)]},sb=n=>{let[t,e,i]=n,s=r=>r>1/512?r**(1/1.8):r*16;return[s(t),s(e),s(i)]},rb=n=>{let t=ib([n[0],n[1],n[2]]);return Pl(eb([t[0],t[1],t[2]]))},ob=n=>{let[t,e,i]=sb(nb(Il([n[0],n[1],n[2]])));return[t,e,i,n[3]]},ab=n=>{let t=rb([n[0],n[1],n[2]]);return ss([t[0],t[1],t[2],n[3]])},Sh=1.09929682680944,jf=.018053968510807,lb=n=>{let t=e=>e<jf*4.5?e/4.5:Math.pow((e+Sh-1)/Sh,2.2222222222222223);return[t(n[0]),t(n[1]),t(n[2])]},cb=n=>{let t=e=>e>=jf?Sh*Math.pow(e,.45)-.09929682680944008:4.5*e;return[t(n[0]),t(n[1]),t(n[2])]},hb=n=>Ye([.6369580483012914,.14461690358620832,.1688809751641721,.2627002120112671,.6779980715188708,.05930171646986196,0,.028072693049087428,1.060985057710791],n),ub=n=>Ye([1.716651187971268,-.355670783776392,-.25336628137366,-.666684351832489,1.616481236634939,.0157685458139111,.017639857445311,-.042770613257809,.942103121235474],n),db=n=>{let t=lb([n[0],n[1],n[2]]);return hb([t[0],t[1],t[2]])},fb=n=>{let[t,e,i]=cb(ub([n[0],n[1],n[2]]));return[t,e,i,n[3]]},pb=n=>{let t=db([n[0],n[1],n[2]]);return ss([t[0],t[1],t[2],n[3]])},mb={lch:2,oklch:2,hsl:0},gb=[1.2268798758459243,-.5578149944602171,.2813910456659647,-.0405757452148008,1.112286803280317,-.0717110580655164,-.0763729366746601,-.4214933324022432,1.5869240198367816],xb=[1,.3963377773761749,.2158037573099136,1,-.1055613458156586,-.0638541728258133,1,-.0894841775298119,-1.2914855480194092],tp=n=>{let t=n[0],e=n[1],i=n[2],s=n[3],r=n[4],o=n[5],a=n[6],l=n[7],c=n[8],h=t*(r*c-o*l)-e*(s*c-o*a)+i*(s*l-r*a);return[(r*c-o*l)/h,(i*l-e*c)/h,(e*o-i*r)/h,(o*a-s*c)/h,(t*c-i*a)/h,(i*s-t*o)/h,(s*l-r*a)/h,(e*a-t*l)/h,(t*r-e*s)/h]},_b=tp(gb),yb=tp(xb),lh=24389/27,ch=24/116,hh=ch*ch*ch,vb=.3457/.3585,bb=.2958/.3585,Sb=n=>[(255&n>>24)/255,(255&n>>16)/255,(255&n>>8)/255],Kd=n=>{let[t,e,i]=Il([n[0],n[1],n[2]]),s=t/vb,r=e,o=i/bb,a=s>hh?Math.cbrt(s):(lh*s+16)/116,l=r>hh?Math.cbrt(r):(lh*r+16)/116,c=o>hh?Math.cbrt(o):(lh*o+16)/116;return[116*l-16,500*(a-l),200*(l-c)]},Jd=n=>{let t=Ye(_b,n),e=[Math.cbrt(t[0]),Math.cbrt(t[1]),Math.cbrt(t[2])];return Ye(yb,e)},Qd=n=>{let t=Math.hypot(n[1],n[2]),e=Math.atan2(n[2],n[1])*180/Math.PI;return[n[0],t,(e+360)%360]},uh=n=>{let t=n[0],e=n[1],i=n[2],s=Math.max(t,e,i),r=Math.min(t,e,i),o=(s+r)/2;if(s===r)return[0,0,o];let a=s-r,l=o>.5?a/(2-s-r):a/(s+r),c;return s===t?c=((e-i)/a+(e<i?6:0))/6:s===e?c=((i-t)/a+2)/6:c=((t-e)/a+4)/6,[c,l,o]},jd=(n,t)=>{let e=(255&n)/255,i=Sb(n),s=Bh(i),r=Fh(s),o;switch(t){case"srgb":o=i;break;case"srgb-linear":o=s;break;case"xyz":case"xyz-d65":o=r;break;case"xyz-d50":o=Il(r);break;case"lab":o=Kd(r);break;case"oklab":o=Jd(r);break;case"lch":o=Qd(Kd(r));break;case"oklch":o=Qd(Jd(r));break;case"hsl":o=[uh(i)[0]*360,uh(i)[1],uh(i)[2]]}return[o[0],o[1],o[2],e]},Mb=(n,t)=>{let e=n[0],i=n[1],s=n[2],r=n[3];switch(t){case"srgb":return xl([e,i,s,r]);case"srgb-linear":return Cl([e,i,s,r]);case"xyz":case"xyz-d65":return ss([e,i,s,r]);case"xyz-d50":return ss([...Pl([e,i,s]),r]);case"lab":return nl(Js([e,i,s]),r);case"oklab":return nl(Ks([e,i,s]),r);case"lch":return nl(Js(Zs([e,i,s])),r);case"oklch":return nl(Ks(Zs([e,i,s])),r);case"hsl":{let o=kh([e/360,i,s]);return xl([o[0],o[1],o[2],r])}}},nl=(n,t)=>{let e=Di(hi(n));return xl([e[0],e[1],e[2],t])},wb=(n,t,e,i,s="shorter")=>{let r=e+i;if(r===0)return n;let o=((t-n)%360+360)%360;switch(s){case"shorter":o>180&&(o-=360);break;case"longer":o<180&&(o-=360);break;case"increasing":break;case"decreasing":o>0&&(o-=360)}return n+o*(i/r)},tf=(n,t)=>{let e,i=null;for(let r of t)if(!(r.type===31||r.type===4))if(r.type===16)i=r.number;else if(wt(r)&&r.value==="none")i===null&&(i=0);else if(e===void 0)e=r;else throw new Error("Unexpected token in color-mix() component");if(e===void 0)throw new Error("color-mix() component is missing a color");let s=e;return{color:ln.parse(n,s),percentage:i}},Eb=["srgb","srgb-linear","lab","oklab","lch","oklch","hsl","xyz","xyz-d50","xyz-d65"],Tb=(n,t,e,i,s,r)=>{let o=mb[s],a=[n[0]*n[3],n[1]*n[3],n[2]*n[3],n[3]],l=[t[0]*t[3],t[1]*t[3],t[2]*t[3],t[3]],c=e*a[3]+i*l[3];if(c<=0)return[0,0,0,0];let h=[0,0,0,c];for(let u=0;u<3;u++)u!==o&&(h[u]=(e*N(a,u)+i*N(l,u))/c);if(o!==void 0){let u=N(n,o),d=N(t,o);n[1]===0&&(u=d),t[1]===0&&(d=u),h[o]=wb(u,d,e,i,r)}return h},Ab=(n,t)=>{let e=[[]];for(let v of t)v.type===4?e.push([]):e[e.length-1].push(v);let i=e.map(v=>v.filter(E=>E.type!==31));if(i.length!==3)throw new Error("color-mix() requires exactly two color components");let s=i[0],r=s?s[0]:void 0,o=r!==void 0&&wt(r)&&r.value==="in";if(!s||s.length<2||!o)throw new Error("color-mix() requires an interpolation space after `in`");let a=s[1];if(!a||!wt(a))throw new Error("color-mix() space must be an identifier");let l=a.value;if(Eb.indexOf(l)===-1)throw new Error(`Unsupported color-mix() interpolation space "${l}"`);let c="shorter",h=s.slice(2);if(h.length>0){let v=h[0],E=h[1];if(!v||!E||!wt(v)||!wt(E)||E.value!=="hue")throw new Error("Unsupported color-mix() hue method syntax");if(["shorter","longer","increasing","decreasing"].indexOf(v.value)===-1)throw new Error(`Unsupported color-mix() hue method "${v.value}"`);c=v.value}let u=i[1],d=i[2];if(!u||!d)throw new Error("color-mix() requires exactly two color components");let f=tf(n,u),g=tf(n,d),x=f.percentage,p=g.percentage;if(x===null&&p===null)x=50,p=50;else if(x===null)x=100-(p??0);else if(p===null)p=100-x;else{let v=x+p;v>0&&(x=x/v*100,p=p/v*100)}let m=(x??0)/100,y=(p??0)/100,M=Tb(jd(f.color,l),jd(g.color,l),m,y,l,c);return Mb(M,l)},Cb=(n,t)=>{try{return Ab(n,t)}catch(e){return n.logger.warn(`Unsupported color-mix() value: ${e instanceof Error?e.message:e}`),0}},ln={name:"color",parse:(n,t)=>{if(t.type===18){let e=Lb[t.name];if(typeof e>"u")throw new Error(`Attempting to parse an unsupported color function "${t.name}"`);return e(n,t.values)}if(t.type===5){let[e,i,s,r]=ep(t);return Zn(e,i,s,r)}if(t.type===20){let e=np[t.value.toUpperCase()];if(typeof e<"u")return e}return 0}},ep=n=>{if(n.value.length===3){let t=n.value.substring(0,1),e=n.value.substring(1,2),i=n.value.substring(2,3);return[parseInt(t+t,16),parseInt(e+e,16),parseInt(i+i,16),1]}if(n.value.length===4){let t=n.value.substring(0,1),e=n.value.substring(1,2),i=n.value.substring(2,3),s=n.value.substring(3,4);return[parseInt(t+t,16),parseInt(e+e,16),parseInt(i+i,16),parseInt(s+s,16)/255]}if(n.value.length===6){let t=n.value.substring(0,2),e=n.value.substring(2,4),i=n.value.substring(4,6);return[parseInt(t,16),parseInt(e,16),parseInt(i,16),1]}if(n.value.length===8){let t=n.value.substring(0,2),e=n.value.substring(2,4),i=n.value.substring(4,6),s=n.value.substring(6,8);return[parseInt(t,16),parseInt(e,16),parseInt(i,16),parseInt(s,16)/255]}return[0,0,0,1]},ef=(n,t)=>{let e=t.filter(we);if(os(e))throw new Error("Relative color not supported for rgb()");if(e.length===3||e.length===4){let i=vn(N(e,0),0),s=vn(N(e,1),1),r=vn(N(e,2),2),o=e.length===4?vn(N(e,3),3):1;return Zn(i,s,r,o)}if(e.length===5){let i=N(e,3);if(i.type===6&&i.value==="/"){let s=vn(N(e,0),0),r=vn(N(e,1),1),o=vn(N(e,2),2),a=vn(N(e,4),3);return Zn(s,r,o,a)}}return 0},Rb=(n,t)=>{let e=t.filter(we),i=e[0],s=i&&i.type===20?i.value:"unknown";if(os(e)){let r=(E,T)=>{if(xe(T))return T.number;let _=O=>O==="r"||O==="x"?0:O==="g"||O==="y"?1:2;if(wt(T)){let O=_(T.value);return N(E,O)}let w=O=>{let P=O.filter(we),D="(";for(let z of P)D+=z.type===18&&z.name==="calc"?w(z.values):xe(z)?z.number:z.type===6||wt(z)?z.value:"";return D+=")",D};if(T.type===18){let O=T.values.filter(we);if(T.name==="calc"){let P=w(O).replace(/r|x/,E[0].toString()).replace(/g|y/,E[1].toString()).replace(/b|z/,E[2].toString());return zf(P)}}return null},o=N(e,1),a=o.type===18?o.name:wt(o)||o.type===5?"rgb":"unknown",l=N(e,2),c=wt(l)?l.value:"unknown",h=o.type===18?o.values:wt(o)?[o]:[];if(wt(o)){if(typeof np[o.value.toUpperCase()]>"u")throw new Error("Attempting to use unknown color in relative color 'from'");{let E=Ys(n,o.value),T=255&E,_=255&E>>8,w=255&E>>16;h=[{type:17,number:255&E>>24,flags:1},{type:17,number:w,flags:1},{type:17,number:_,flags:1},{type:17,number:T>1?T/255:T,flags:1}]}}else if(o.type===5){let[E,T,_,w]=ep(o);h=[{type:17,number:E,flags:1},{type:17,number:T,flags:1},{type:17,number:_,flags:1},{type:17,number:w>1?w/255:w,flags:1}]}if(h.length===0)throw new Error("Attempting to use unknown color in relative color 'from'");if(c==="unknown")throw new Error("Attempting to use unknown colorspace in relative color 'to'");let u=Ib[a],d=Pb[c],f=nf[c];if(typeof u>"u")throw new Error(`Attempting to parse an unsupported color space "${a}" for color() function`);if(typeof d>"u")throw new Error(`Attempting to parse an unsupported color space "${c}" for color() function`);let g=d(u(n,h)),x=r(g,N(e,3)),p=r(g,N(e,4)),m=r(g,N(e,5)),y=e[6],M=e[7],v=y!==void 0&&y.type===6&&y.value==="/"&&M!==void 0&&xe(M)?M.number:1;if(x===null||p===null||m===null)throw new Error("Invalid relative color in color() function");if(typeof f>"u")throw new Error(`Attempting to parse an unsupported color space "${c}" for color() function`);return f([x,p,m,v])}else{let r=s,o=nf[r];if(typeof o>"u")throw new Error(`Attempting to parse an unsupported color space "${r}" for color() function`);let a=N(e,1),l=N(e,2),c=N(e,3),h=e[4],u=e[5];return o([xe(a)?a.number:0,xe(l)?l.number:0,xe(c)?c.number:0,h!==void 0&&h.type===6&&h.value==="/"&&u!==void 0&&xe(u)?u.number:1])}},nf={srgb:xl,"srgb-linear":Cl,"display-p3":$v,"a98-rgb":tb,"prophoto-rgb":ab,xyz:Zd,"xyz-d50":Vv,"xyz-d65":Zd,rec2020:pb},Ib={rgb:Dv,hsl:Nv,lab:Ov,lch:Uv,oklab:Bv,oklch:Fv},Pb={srgb:wv,"srgb-linear":Ev,"display-p3":qv,"a98-rgb":jv,"prophoto-rgb":ob,xyz:$d,"xyz-d50":zv,"xyz-d65":$d,rec2020:fb},Lb={hsl:qd,hsla:qd,rgb:ef,rgba:ef,lch:Lv,oklch:Pv,oklab:Iv,lab:Cv,color:Rb,"color-mix":Cb},Ys=(n,t)=>ln.parse(n,kf.create(t).parseComponentValue()),np={ALICEBLUE:4042850303,ANTIQUEWHITE:4209760255,AQUA:16777215,AQUAMARINE:2147472639,AZURE:4043309055,BEIGE:4126530815,BISQUE:4293182719,BLACK:255,BLANCHEDALMOND:4293643775,BLUE:65535,BLUEVIOLET:2318131967,BROWN:2771004159,BURLYWOOD:3736635391,CADETBLUE:1604231423,CHARTREUSE:2147418367,CHOCOLATE:3530104575,CORAL:4286533887,CORNFLOWERBLUE:1687547391,CORNSILK:4294499583,CRIMSON:3692313855,CYAN:16777215,DARKBLUE:35839,DARKCYAN:9145343,DARKGOLDENROD:3095837695,DARKGRAY:2846468607,DARKGREEN:6553855,DARKGREY:2846468607,DARKKHAKI:3182914559,DARKMAGENTA:2332068863,DARKOLIVEGREEN:1433087999,DARKORANGE:4287365375,DARKORCHID:2570243327,DARKRED:2332033279,DARKSALMON:3918953215,DARKSEAGREEN:2411499519,DARKSLATEBLUE:1211993087,DARKSLATEGRAY:793726975,DARKSLATEGREY:793726975,DARKTURQUOISE:13554175,DARKVIOLET:2483082239,DEEPPINK:4279538687,DEEPSKYBLUE:12582911,DIMGRAY:1768516095,DIMGREY:1768516095,DODGERBLUE:512819199,FIREBRICK:2988581631,FLORALWHITE:4294635775,FORESTGREEN:579543807,FUCHSIA:4278255615,GAINSBORO:3705462015,GHOSTWHITE:4177068031,GOLD:4292280575,GOLDENROD:3668254975,GRAY:2155905279,GREEN:8388863,GREENYELLOW:2919182335,GREY:2155905279,HONEYDEW:4043305215,HOTPINK:4285117695,INDIANRED:3445382399,INDIGO:1258324735,IVORY:4294963455,KHAKI:4041641215,LAVENDER:3873897215,LAVENDERBLUSH:4293981695,LAWNGREEN:2096890111,LEMONCHIFFON:4294626815,LIGHTBLUE:2916673279,LIGHTCORAL:4034953471,LIGHTCYAN:3774873599,LIGHTGOLDENRODYELLOW:4210742015,LIGHTGRAY:3553874943,LIGHTGREEN:2431553791,LIGHTGREY:3553874943,LIGHTPINK:4290167295,LIGHTSALMON:4288707327,LIGHTSEAGREEN:548580095,LIGHTSKYBLUE:2278488831,LIGHTSLATEGRAY:2005441023,LIGHTSLATEGREY:2005441023,LIGHTSTEELBLUE:2965692159,LIGHTYELLOW:4294959359,LIME:16711935,LIMEGREEN:852308735,LINEN:4210091775,MAGENTA:4278255615,MAROON:2147483903,MEDIUMAQUAMARINE:1724754687,MEDIUMBLUE:52735,MEDIUMORCHID:3126187007,MEDIUMPURPLE:2473647103,MEDIUMSEAGREEN:1018393087,MEDIUMSLATEBLUE:2070474495,MEDIUMSPRINGGREEN:16423679,MEDIUMTURQUOISE:1221709055,MEDIUMVIOLETRED:3340076543,MIDNIGHTBLUE:421097727,MINTCREAM:4127193855,MISTYROSE:4293190143,MOCCASIN:4293178879,NAVAJOWHITE:4292783615,NAVY:33023,OLDLACE:4260751103,OLIVE:2155872511,OLIVEDRAB:1804477439,ORANGE:4289003775,ORANGERED:4282712319,ORCHID:3664828159,PALEGOLDENROD:4008225535,PALEGREEN:2566625535,PALETURQUOISE:2951671551,PALEVIOLETRED:3681588223,PAPAYAWHIP:4293907967,PEACHPUFF:4292524543,PERU:3448061951,PINK:4290825215,PLUM:3718307327,POWDERBLUE:2967529215,PURPLE:2147516671,REBECCAPURPLE:1714657791,RED:4278190335,ROSYBROWN:3163525119,ROYALBLUE:1097458175,SADDLEBROWN:2336560127,SALMON:4202722047,SANDYBROWN:4104413439,SEAGREEN:780883967,SEASHELL:4294307583,SIENNA:2689740287,SILVER:3233857791,SKYBLUE:2278484991,SLATEBLUE:1784335871,SLATEGRAY:1887473919,SLATEGREY:1887473919,SNOW:4294638335,SPRINGGREEN:16744447,STEELBLUE:1182971135,TAN:3535047935,TEAL:8421631,THISTLE:3636451583,TOMATO:4284696575,TRANSPARENT:0,TURQUOISE:1088475391,VIOLET:4001558271,WHEAT:4125012991,WHITE:4294967295,WHITESMOKE:4126537215,YELLOW:4294902015,YELLOWGREEN:2597139199},es=n=>n.nodeType===Node.ELEMENT_NODE,ip=n=>n.nodeType===Node.TEXT_NODE,Un=n=>typeof n.className=="object",jr=n=>es(n)&&typeof n.style<"u"&&!Un(n),Db=n=>n.tagName==="INPUT",Nb=n=>n.tagName==="HTML",sp=n=>n.tagName==="svg",rp=n=>n.tagName==="BODY",op=n=>n.tagName==="CANVAS",sf=n=>n.tagName==="VIDEO",Mh=n=>n.tagName==="IMG",ap=n=>n.tagName==="IFRAME",lp=n=>n.tagName==="STYLE",Ob=n=>n.tagName==="SCRIPT",_l=n=>n.tagName==="TEXTAREA",yl=n=>n.tagName==="SELECT",Gr=n=>n.tagName==="SLOT",Ub=n=>n.tagName==="LI",Fb=n=>n.tagName==="OL",rf=n=>!Un(n)&&n.tagName.indexOf("-")>0,Bb=new Set(["IMG","VIDEO","AUDIO","CANVAS","IFRAME","INPUT","TEXTAREA","SELECT","BR","HR","META","LINK","BASE","COL","SOURCE","TRACK","WBR","AREA","PARAM","EMBED","OBJECT"]),kb=n=>!Un(n)&&!Bb.has(n.tagName),wh={name:"list-style-type",initialValue:"none",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"disc":return 0;case"circle":return 1;case"square":return 2;case"decimal":return 3;case"cjk-decimal":return 4;case"decimal-leading-zero":return 5;case"lower-roman":return 6;case"upper-roman":return 7;case"lower-greek":return 8;case"lower-alpha":return 9;case"upper-alpha":return 10;case"arabic-indic":return 11;case"armenian":return 12;case"bengali":return 13;case"cambodian":return 14;case"cjk-earthly-branch":return 15;case"cjk-heavenly-stem":return 16;case"cjk-ideographic":return 17;case"devanagari":return 18;case"ethiopic-numeric":return 19;case"georgian":return 20;case"gujarati":return 21;case"gurmukhi":return 22;case"hebrew":return 52;case"hiragana":return 23;case"hiragana-iroha":return 24;case"japanese-formal":return 25;case"japanese-informal":return 26;case"kannada":return 27;case"katakana":return 28;case"katakana-iroha":return 29;case"khmer":return 30;case"korean-hangul-formal":return 31;case"korean-hanja-formal":return 32;case"korean-hanja-informal":return 33;case"lao":return 34;case"lower-armenian":return 35;case"malayalam":return 36;case"mongolian":return 37;case"myanmar":return 38;case"oriya":return 39;case"persian":return 40;case"simp-chinese-formal":return 41;case"simp-chinese-informal":return 42;case"tamil":return 43;case"telugu":return 44;case"thai":return 45;case"tibetan":return 46;case"trad-chinese-formal":return 47;case"trad-chinese-informal":return 48;case"upper-armenian":return 49;case"disclosure-open":return 50;case"disclosure-closed":return 51;default:return-1}}},Oe=(n,t)=>(n&t)!==0,zb=class{counters={};getCounterValue(n){let t=this.counters[n];return t&&t.length?N(t,t.length-1):1}getCounterValues(n){let t=this.counters[n];return t||[]}pop(n){n.forEach(t=>this.counters[t]?.pop())}parse(n){let t=n.counterIncrement,e=n.counterReset,i=!0;t!==null&&t.forEach(r=>{let o=this.counters[r.counter];if(o&&r.increment!==0){i=!1,o.length||o.push(1);let a=Math.max(0,o.length-1);o[a]=(o[a]??0)+r.increment}});let s=[];return i&&e.forEach(r=>{let o=this.counters[r.counter];s.push(r.counter),o||(o=this.counters[r.counter]=[]),o.push(r.reset)}),s}},of={integers:[1e3,900,500,400,100,90,50,40,10,9,5,4,1],values:["M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"]},af={integers:[9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,900,800,700,600,500,400,300,200,100,90,80,70,60,50,40,30,20,10,9,8,7,6,5,4,3,2,1],values:["\u0554","\u0553","\u0552","\u0551","\u0550","\u054F","\u054E","\u054D","\u054C","\u054B","\u054A","\u0549","\u0548","\u0547","\u0546","\u0545","\u0544","\u0543","\u0542","\u0541","\u0540","\u053F","\u053E","\u053D","\u053C","\u053B","\u053A","\u0539","\u0538","\u0537","\u0536","\u0535","\u0534","\u0533","\u0532","\u0531"]},Vb={integers:[1e4,9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,400,300,200,100,90,80,70,60,50,40,30,20,19,18,17,16,15,10,9,8,7,6,5,4,3,2,1],values:["\u05D9\u05F3","\u05D8\u05F3","\u05D7\u05F3","\u05D6\u05F3","\u05D5\u05F3","\u05D4\u05F3","\u05D3\u05F3","\u05D2\u05F3","\u05D1\u05F3","\u05D0\u05F3","\u05EA","\u05E9","\u05E8","\u05E7","\u05E6","\u05E4","\u05E2","\u05E1","\u05E0","\u05DE","\u05DC","\u05DB","\u05D9\u05D8","\u05D9\u05D7","\u05D9\u05D6","\u05D8\u05D6","\u05D8\u05D5","\u05D9","\u05D8","\u05D7","\u05D6","\u05D5","\u05D4","\u05D3","\u05D2","\u05D1","\u05D0"]},Gb={integers:[1e4,9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,900,800,700,600,500,400,300,200,100,90,80,70,60,50,40,30,20,10,9,8,7,6,5,4,3,2,1],values:["\u10F5","\u10F0","\u10EF","\u10F4","\u10EE","\u10ED","\u10EC","\u10EB","\u10EA","\u10E9","\u10E8","\u10E7","\u10E6","\u10E5","\u10E4","\u10F3","\u10E2","\u10E1","\u10E0","\u10DF","\u10DE","\u10DD","\u10F2","\u10DC","\u10DB","\u10DA","\u10D9","\u10D8","\u10D7","\u10F1","\u10D6","\u10D5","\u10D4","\u10D3","\u10D2","\u10D1","\u10D0"]},Us=(n,t,e,i,s,r)=>n<t||n>e?to(n,s,r.length>0):i.integers.reduce((o,a,l)=>{for(;n>=a;)n-=a,o+=i.values[l];return o},"")+r,cp=(n,t,e,i)=>{let s="";do e||n--,s=i(n)+s,n/=t;while(n*t>=t);return s},ve=(n,t,e,i,s)=>{let r=e-t+1;return(n<0?"-":"")+(cp(Math.abs(n),r,i,o=>String.fromCodePoint(Math.floor(o%r)+t))+s)},Ki=(n,t,e=". ")=>{let i=t.length;return cp(Math.abs(n),i,!1,s=>String(t[Math.floor(s%i)]))+e},Hb=1,Wb=2,Xb=4,Yb=8,ci=(n,t,e,i,s,r)=>{if(n<-9999||n>9999)return to(n,4,s.length>0);let o=Math.abs(n),a=s;if(o===0)return t[0]+a;for(let l=0;o>0&&l<=4;l++){let c=o%10;c===0&&Oe(r,Hb)&&a!==""?a=t[c]+a:c>1||c===1&&l===0||c===1&&l===1&&Oe(r,Wb)||c===1&&l===1&&Oe(r,Xb)&&n>100||c===1&&l>1&&Oe(r,Yb)?a=(t[c]??"")+(l>0?e[l-1]??"":"")+a:c===1&&l>0&&(a=(e[l-1]??"")+a),o=Math.floor(o/10)}return(n<0?i:"")+a},lf="\u5341\u767E\u5343\u842C",cf="\u62FE\u4F70\u4EDF\u842C",hf="\u30DE\u30A4\u30CA\u30B9",dh="\uB9C8\uC774\uB108\uC2A4",to=(n,t,e)=>{let i=e?". ":"",s=e?"\u3001":"",r=e?", ":"",o=e?" ":"";switch(t){case 0:return"\u2022"+o;case 1:return"\u25E6"+o;case 2:return"\u25FE"+o;case 5:let a=ve(n,48,57,!0,i);return a.length<4?`0${a}`:a;case 4:return Ki(n,"\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D",s);case 6:return Us(n,1,3999,of,3,i).toLowerCase();case 7:return Us(n,1,3999,of,3,i);case 8:return ve(n,945,969,!1,i);case 9:return ve(n,97,122,!1,i);case 10:return ve(n,65,90,!1,i);case 11:return ve(n,1632,1641,!0,i);case 12:case 49:return Us(n,1,9999,af,3,i);case 35:return Us(n,1,9999,af,3,i).toLowerCase();case 13:return ve(n,2534,2543,!0,i);case 14:case 30:return ve(n,6112,6121,!0,i);case 15:return Ki(n,"\u5B50\u4E11\u5BC5\u536F\u8FB0\u5DF3\u5348\u672A\u7533\u9149\u620C\u4EA5",s);case 16:return Ki(n,"\u7532\u4E59\u4E19\u4E01\u620A\u5DF1\u5E9A\u8F9B\u58EC\u7678",s);case 17:case 48:return ci(n,"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D",lf,"\u8CA0",s,14);case 47:return ci(n,"\u96F6\u58F9\u8CB3\u53C3\u8086\u4F0D\u9678\u67D2\u634C\u7396",cf,"\u8CA0",s,15);case 42:return ci(n,"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D",lf,"\u8D1F",s,14);case 41:return ci(n,"\u96F6\u58F9\u8D30\u53C1\u8086\u4F0D\u9646\u67D2\u634C\u7396",cf,"\u8D1F",s,15);case 26:return ci(n,"\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D","\u5341\u767E\u5343\u4E07",hf,s,0);case 25:return ci(n,"\u96F6\u58F1\u5F10\u53C2\u56DB\u4F0D\u516D\u4E03\u516B\u4E5D","\u62FE\u767E\u5343\u4E07",hf,s,7);case 31:return ci(n,"\uC601\uC77C\uC774\uC0BC\uC0AC\uC624\uC721\uCE60\uD314\uAD6C","\uC2ED\uBC31\uCC9C\uB9CC",dh,r,7);case 33:return ci(n,"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D","\u5341\u767E\u5343\u842C",dh,r,0);case 32:return ci(n,"\u96F6\u58F9\u8CB3\u53C3\u56DB\u4E94\u516D\u4E03\u516B\u4E5D","\u62FE\u767E\u5343",dh,r,7);case 18:return ve(n,2406,2415,!0,i);case 20:return Us(n,1,19999,Gb,3,i);case 21:return ve(n,2790,2799,!0,i);case 22:return ve(n,2662,2671,!0,i);case 52:return Us(n,1,10999,Vb,3,i);case 23:return Ki(n,"\u3042\u3044\u3046\u3048\u304A\u304B\u304D\u304F\u3051\u3053\u3055\u3057\u3059\u305B\u305D\u305F\u3061\u3064\u3066\u3068\u306A\u306B\u306C\u306D\u306E\u306F\u3072\u3075\u3078\u307B\u307E\u307F\u3080\u3081\u3082\u3084\u3086\u3088\u3089\u308A\u308B\u308C\u308D\u308F\u3090\u3091\u3092\u3093");case 24:return Ki(n,"\u3044\u308D\u306F\u306B\u307B\u3078\u3068\u3061\u308A\u306C\u308B\u3092\u308F\u304B\u3088\u305F\u308C\u305D\u3064\u306D\u306A\u3089\u3080\u3046\u3090\u306E\u304A\u304F\u3084\u307E\u3051\u3075\u3053\u3048\u3066\u3042\u3055\u304D\u3086\u3081\u307F\u3057\u3091\u3072\u3082\u305B\u3059");case 27:return ve(n,3302,3311,!0,i);case 28:return Ki(n,"\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F0\u30F1\u30F2\u30F3",s);case 29:return Ki(n,"\u30A4\u30ED\u30CF\u30CB\u30DB\u30D8\u30C8\u30C1\u30EA\u30CC\u30EB\u30F2\u30EF\u30AB\u30E8\u30BF\u30EC\u30BD\u30C4\u30CD\u30CA\u30E9\u30E0\u30A6\u30F0\u30CE\u30AA\u30AF\u30E4\u30DE\u30B1\u30D5\u30B3\u30A8\u30C6\u30A2\u30B5\u30AD\u30E6\u30E1\u30DF\u30B7\u30F1\u30D2\u30E2\u30BB\u30B9",s);case 34:return ve(n,3792,3801,!0,i);case 37:return ve(n,6160,6169,!0,i);case 38:return ve(n,4160,4169,!0,i);case 39:return ve(n,2918,2927,!0,i);case 40:return ve(n,1776,1785,!0,i);case 43:return ve(n,3046,3055,!0,i);case 44:return ve(n,3174,3183,!0,i);case 45:return ve(n,3664,3673,!0,i);case 46:return ve(n,3872,3881,!0,i);default:return ve(n,48,57,!0,i)}},qb={name:"display",initialValue:"inline-block",prefix:!1,type:1,parse:(n,t)=>t.filter(wt).reduce((e,i)=>e|$b(i.value),0)},$b=n=>{switch(n){case"block":case"-webkit-box":return 2;case"inline":return 4;case"run-in":return 8;case"flow":return 16;case"flow-root":return 32;case"table":return 64;case"flex":case"-webkit-flex":return 128;case"grid":case"-ms-grid":return 256;case"ruby":return 512;case"subgrid":return 1024;case"list-item":return 2048;case"table-row-group":return 4096;case"table-header-group":return 8192;case"table-footer-group":return 16384;case"table-row":return 32768;case"table-cell":return 65536;case"table-column-group":return 131072;case"table-column":return 262144;case"table-caption":return 524288;case"ruby-base":return 1048576;case"ruby-text":return 2097152;case"ruby-base-container":return 4194304;case"ruby-text-container":return 8388608;case"contents":return 16777216;case"inline-block":return 33554432;case"inline-list-item":return 67108864;case"inline-table":return 134217728;case"inline-flex":return 268435456;case"inline-grid":return 536870912}return 0},Zb={name:"float",initialValue:"none",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"left":return 1;case"right":return 2;case"inline-start":return 3;case"inline-end":return 4}return 0}},Kb={name:"overflow",initialValue:"visible",prefix:!1,type:1,parse:(n,t)=>t.filter(wt).map(e=>{switch(e.value){case"hidden":return 1;case"scroll":return 2;case"clip":return 3;case"auto":return 4;default:return 0}})},Jb={name:"text-decoration-color",initialValue:"transparent",prefix:!1,type:3,format:"color"},Qb={name:"text-decoration-line",initialValue:"none",prefix:!1,type:1,parse:(n,t)=>t.filter(wt).map(e=>{switch(e.value){case"underline":return 1;case"overline":return 2;case"line-through":return 3;case"none":return 4}return 0}).filter(e=>e!==0)},jb={name:"content",initialValue:"none",type:1,prefix:!1,parse:(n,t)=>{if(t.length===0)return[];let e=t[0];return e&&e.type===20&&e.value==="none"?[]:t}},tS={name:"quotes",initialValue:"none",prefix:!0,type:1,parse:(n,t)=>{if(t.length===0)return null;let e=t[0];if(e&&e.type===20&&e.value==="none")return null;let i=[],s=t.filter(bv);if(s.length%2!==0)return null;for(let r=0;r<s.length;r+=2){let o=N(s,r).value,a=N(s,r+1).value;i.push({open:o,close:a})}return i}},uf=(n,t,e)=>{if(!n)return"";let i=n[Math.min(t,n.length-1)];return i?e?i.open:i.close:""},hp=(n,t)=>{let e=[],i=n.filter(js);for(let s=0;s<i.length;s++){let r=i[s],o=i[s+1];if(r&&r.type===20){let a=o&&xe(o)?o.number:t;e.push([r.value,a])}}return e},eS={name:"counter-increment",initialValue:"none",prefix:!0,type:1,parse:(n,t)=>{if(t.length===0)return null;let e=t[0];return e&&e.type===20&&e.value==="none"?null:hp(t,1).map(([i,s])=>({counter:i,increment:s}))}},nS={name:"counter-reset",initialValue:"none",prefix:!0,type:1,parse:(n,t)=>t.length===0?[]:hp(t,0).filter(([e])=>e!=="none").map(([e,i])=>({counter:e,reset:i}))},iS={name:"background-clip",initialValue:"border-box",prefix:!1,type:1,parse:(n,t)=>t.map(e=>{if(wt(e))switch(e.value){case"padding-box":return 1;case"content-box":return 2;case"text":return 3}return 0})},sS={name:"background-color",initialValue:"transparent",prefix:!1,type:3,format:"color"},no=(n,t)=>{let e=ln.parse(n,N(t,0)),i=t[1];return i&&Jt(i)?{color:e,stop:i}:{color:e,stop:null}},Nn=(n,t)=>{let e=n.map(l=>({color:l.color,stop:l.stop})),i=N(e,0),s=N(e,e.length-1);i.stop===null&&(i.stop=pe),s.stop===null&&(s.stop=an);let r=[],o=0;for(let l=0;l<e.length;l++){let c=N(e,l).stop;if(c!==null){let h=_t(c,t);h>o?r.push(h):r.push(o),o=h}else r.push(null)}let a=null;for(let l=0;l<r.length;l++){let c=N(r,l);if(c===null)a===null&&(a=l);else if(a!==null){let h=l-a,u=(c-r[a-1])/(h+1);for(let d=1;d<=h;d++)r[a+d-1]=u*d;a=null}}return e.map(({color:l},c)=>({color:l,stop:Math.max(Math.min(1,r[c]/t),0)}))},rS=(n,t,e)=>{let i=t/2,s=e/2,r=_t(n[0],t)-i,o=s-_t(n[1],e);return(Math.atan2(o,r)+Math.PI*2)%(Math.PI*2)},vl=(n,t,e)=>{let i=typeof n=="number"?n:rS(n,t,e),s=Math.abs(t*Math.sin(i))+Math.abs(e*Math.cos(i)),r=t/2,o=e/2,a=s/2,l=Math.sin(i-Math.PI/2)*a,c=Math.cos(i-Math.PI/2)*a;return[s,r-c,r+c,o-l,o+l]},Dn=(n,t)=>Math.sqrt(n*n+t*t),df=(n,t,e,i,s)=>[[0,0],[0,t],[n,0],[n,t]].reduce((r,o)=>{let[a,l]=o,c=Dn(e-a,i-l);return(s?c<r.optimumDistance:c>r.optimumDistance)?{optimumCorner:o,optimumDistance:c}:r},{optimumDistance:s?1/0:-1/0,optimumCorner:null}).optimumCorner,bl=(n,t,e,i,s)=>{let r=0,o=0;switch(n.size){case 0:n.shape===0?r=o=Math.min(Math.abs(t),Math.abs(t-i),Math.abs(e),Math.abs(e-s)):n.shape===1&&(r=Math.min(Math.abs(t),Math.abs(t-i)),o=Math.min(Math.abs(e),Math.abs(e-s)));break;case 2:if(n.shape===0)r=o=Math.min(Dn(t,e),Dn(t,e-s),Dn(t-i,e),Dn(t-i,e-s));else if(n.shape===1){let a=Math.min(Math.abs(e),Math.abs(e-s))/Math.min(Math.abs(t),Math.abs(t-i)),[l,c]=df(i,s,t,e,!0);r=Dn(l-t,(c-e)/a),o=a*r}break;case 1:n.shape===0?r=o=Math.max(Math.abs(t),Math.abs(t-i),Math.abs(e),Math.abs(e-s)):n.shape===1&&(r=Math.max(Math.abs(t),Math.abs(t-i)),o=Math.max(Math.abs(e),Math.abs(e-s)));break;case 3:if(n.shape===0)r=o=Math.max(Dn(t,e),Dn(t,e-s),Dn(t-i,e),Dn(t-i,e-s));else if(n.shape===1){let a=Math.max(Math.abs(e),Math.abs(e-s))/Math.max(Math.abs(t),Math.abs(t-i)),[l,c]=df(i,s,t,e,!1);r=Dn(l-t,(c-e)/a),o=a*r}}if(Array.isArray(n.size)){let a=n.size;r=_t(N(a,0),i),o=a.length===2?_t(N(a,1),s):r}return[r,o]},up=(n,t)=>{let e=bn(180),i=[];return cn(t).forEach((s,r)=>{if(r===0){let a=s[0];if(a&&a.type===20&&a.value==="to"){e=Zf(s);return}else if(a&&$f(a)){e=rs.parse(n,a);return}}let o=no(n,s);i.push(o)}),{angle:e,stops:i,type:1}},il=(n,t)=>{let e=bn(180),i=[];return cn(t).forEach((s,r)=>{if(r===0){let a=s[0];if(a&&a.type===20&&["top","left","right","bottom"].indexOf(a.value)!==-1){e=Zf(s);return}else if(a&&$f(a)){e=(rs.parse(n,a)+bn(270))%bn(360);return}}let o=no(n,s);i.push(o)}),{angle:e,stops:i,type:1}},oS=(n,t)=>{let e=bn(180),i=[],s=1,r=0,o=3,a=[];return cn(t).forEach((l,c)=>{let h=l[0];if(h){if(c===0){if(wt(h)&&h.value==="linear"){s=1;return}else if(wt(h)&&h.value==="radial"){s=2;return}}if(h.type===18){if(h.name==="from"){let u=ln.parse(n,N(h.values,0));i.push({stop:pe,color:u})}else if(h.name==="to"){let u=ln.parse(n,N(h.values,0));i.push({stop:an,color:u})}else if(h.name==="color-stop"){let u=h.values.filter(we);if(u.length===2){let d=ln.parse(n,N(u,1)),f=N(u,0);xe(f)&&i.push({stop:{type:16,number:f.number*100,flags:f.flags},color:d})}}}}}),s===1?{angle:(e+bn(180))%bn(360),stops:i,type:s}:{size:o,shape:r,stops:i,position:a,type:s}},dp="closest-side",fp="farthest-side",pp="closest-corner",mp="farthest-corner",gp="circle",xp="ellipse",_p="cover",yp="contain",vp=(n,t)=>{let e=1,i=3,s=[],r=[];return cn(t).forEach((o,a)=>{let l=!0;if(a===0){let c=!1;l=o.reduce((h,u)=>{if(c)if(wt(u))switch(u.value){case"center":return r.push(Qe),h;case"top":case"left":return r.push(pe),h;case"right":case"bottom":return r.push(an),h}else(Jt(u)||Pi(u))&&r.push(u);else if(wt(u))switch(u.value){case gp:return e=0,!1;case xp:return e=1,!1;case"at":return c=!0,!1;case dp:return i=0,!1;case _p:case fp:return i=1,!1;case yp:case pp:return i=2,!1;case mp:return i=3,!1}else if(Pi(u)||Jt(u))return Array.isArray(i)||(i=[]),i.push(u),!1;return h},l)}if(l){let c=no(n,o);s.push(c)}}),{size:i,shape:e,stops:s,position:r,type:2}},sl=(n,t)=>{let e=1,i=3,s=[],r=[];return cn(t).forEach((o,a)=>{let l=!0;if(a===0?l=o.reduce((c,h)=>{if(wt(h))switch(h.value){case"center":return r.push(Qe),!1;case"top":case"left":return r.push(pe),!1;case"right":case"bottom":return r.push(an),!1}else if(Jt(h)||Pi(h))return r.push(h),!1;return c},l):a===1&&(l=o.reduce((c,h)=>{if(wt(h))switch(h.value){case gp:return e=0,!1;case xp:return e=1,!1;case yp:case dp:return i=0,!1;case fp:return i=1,!1;case pp:return i=2,!1;case _p:case mp:return i=3,!1}else if(Pi(h)||Jt(h))return Array.isArray(i)||(i=[]),i.push(h),!1;return c},l)),l){let c=no(n,o);s.push(c)}}),{size:i,shape:e,stops:s,position:r,type:2}},Fr=(n,t)=>({...up(n,t),type:3}),fh=(n,t)=>({...vp(n,t),type:4}),fl=(n,t)=>{let e=0,i=[],s=[];return cn(t).forEach((r,o)=>{let a=!0;if(o===0){let l=!1,c=!1;a=r.reduce((h,u)=>{if(wt(u))switch(u.value){case"from":return l=!0,c=!1,!1;case"at":return l=!1,c=!0,!1;case"center":return i.push(Qe),h;case"top":case"left":return i.push(pe),h;case"right":case"bottom":return i.push(an),h}return l?(e=rs.parse(n,u),!1):(c&&Jt(u)&&i.push(u),h)},!0)}a&&r.length>0&&s.push(no(n,r))}),{type:5,angle:e,position:i,stops:s}},ph=(n,t)=>({...fl(n,t),type:6}),aS=n=>n&&(tn(n)&&(n.unit==="dppx"||n.unit==="x")||xe(n))?n.number:1,ff=(n,t)=>{let e=cn(t),i=n.config.window.devicePixelRatio||1,s=[];for(let a of e){let l=a.find(h=>h.type===22||h.type===18);if(!l)continue;let c=a.find(h=>tn(h)||xe(h));s.push({imageToken:l,resolution:aS(c)})}if(s.length===0)throw new Error("image-set() requires at least one image candidate");let r=s.filter(a=>a.resolution>=i).sort((a,l)=>a.resolution-l.resolution),o=N(r.length>0?r:s.slice().sort((a,l)=>l.resolution-a.resolution),0);return tr.parse(n,o.imageToken)},lS=n=>n.type===1,bp=n=>n.type===2,cS=n=>n.type===3,zh=n=>n.type===4,hS=n=>n.type===5,uS=n=>n.type===6,tr={name:"image",parse:(n,t)=>{if(t.type===22){let e={url:t.value,type:0};return n.cache.addImage(t.value),e}if(t.type===18){let e=Sp[t.name];if(typeof e>"u")throw new Error(`Attempting to parse an unsupported image function "${t.name}"`);return e(n,t.values)}throw new Error(`Unsupported image type ${t.type}`)}};function Ll(n){return!(n.type===20&&n.value==="none")&&(n.type!==18||!!Sp[n.name])}var Sp={"linear-gradient":up,"-moz-linear-gradient":il,"-ms-linear-gradient":il,"-o-linear-gradient":il,"-webkit-linear-gradient":il,"radial-gradient":vp,"-moz-radial-gradient":sl,"-ms-radial-gradient":sl,"-o-radial-gradient":sl,"-webkit-radial-gradient":sl,"-webkit-gradient":oS,"repeating-linear-gradient":Fr,"-webkit-repeating-linear-gradient":Fr,"-moz-repeating-linear-gradient":Fr,"-ms-repeating-linear-gradient":Fr,"-o-repeating-linear-gradient":Fr,"repeating-radial-gradient":fh,"-webkit-repeating-radial-gradient":fh,"-moz-repeating-radial-gradient":fh,"conic-gradient":fl,"-webkit-conic-gradient":fl,"-moz-conic-gradient":fl,"repeating-conic-gradient":ph,"-webkit-repeating-conic-gradient":ph,"-moz-repeating-conic-gradient":ph,"image-set":ff,"-webkit-image-set":ff},Mp={name:"background-image",initialValue:"none",type:1,prefix:!1,skipCache:!0,parse:(n,t)=>{if(t.length===0)return[];let e=t[0];return e&&e.type===20&&e.value==="none"?[]:t.filter(i=>we(i)&&Ll(i)).map(i=>tr.parse(n,i))}},dS={name:"background-origin",initialValue:"border-box",prefix:!1,type:1,parse:(n,t)=>t.map(e=>{if(wt(e))switch(e.value){case"padding-box":return 1;case"content-box":return 2}return 0})},wp={name:"background-position",initialValue:"0% 0%",type:1,prefix:!1,parse:(n,t)=>cn(t).map(e=>e.map(Gf).filter(i=>i!==null)).map(Hf)},Ep={name:"background-repeat",initialValue:"repeat",prefix:!1,type:1,parse:(n,t)=>cn(t).map(e=>e.filter(wt).map(i=>i.value).join(" ")).map(fS)},fS=n=>{switch(n){case"no-repeat":return 1;case"repeat-x":case"repeat no-repeat":return 2;case"repeat-y":case"no-repeat repeat":return 3;default:return 0}},Tp={name:"background-size",initialValue:"0",prefix:!1,type:1,parse:(n,t)=>cn(t).map(e=>e.map(i=>pS(i)?i:Gf(i)).filter(i=>i!==null))},pS=n=>wt(n)||Jt(n),Dl=n=>({name:`border-${n}-color`,initialValue:"transparent",prefix:!1,type:3,format:"color"}),mS=Dl("top"),gS=Dl("right"),xS=Dl("bottom"),_S=Dl("left"),Nl=n=>({name:`border-${n}-radius`,initialValue:"0 0",prefix:!1,type:1,parse:(t,e)=>Hf(e.filter(Jt))}),yS=Nl("top-left"),vS=Nl("top-right"),bS=Nl("bottom-right"),SS=Nl("bottom-left"),Ol=n=>({name:`border-${n}-style`,initialValue:"solid",prefix:!1,type:2,parse:(t,e)=>{switch(e){case"none":return 0;case"dashed":return 2;case"dotted":return 3;case"double":return 4}return 1}}),MS=Ol("top"),wS=Ol("right"),ES=Ol("bottom"),TS=Ol("left"),Ul=n=>({name:`border-${n}-width`,initialValue:"0",type:0,prefix:!1,parse:(t,e)=>tn(e)?e.number:0}),Ap=Ul("top"),AS=Ul("right"),CS=Ul("bottom"),RS=Ul("left"),Qs={type:0},Eh=n=>{let[t]=n;return t?wt(t)?t.value==="farthest-side"?"farthest-side":"closest-side":Jt(t)?t:"closest-side":"closest-side"},Cp=n=>{let t=null,e=null;for(let i of n)if(wt(i))switch(i.value){case"left":t=pe;break;case"right":t=an;break;case"top":e=pe;break;case"bottom":e=an;break;case"center":t===null?t=Qe:e===null&&(e=Qe)}else Jt(i)&&(t===null?t=i:e===null&&(e=i));return{cx:t??Qe,cy:e??Qe}},IS=n=>{let t=[];for(let s of n)if(s.type!==31){if(wt(s)&&s.value==="round")break;Jt(s)&&t.push(s)}let e=t[0]??pe,i=t[1]??e;return{type:1,top:e,right:i,bottom:t[2]??e,left:t[3]??i}},PS=n=>{let t=n.filter(js),e=t.findIndex(r=>$s(r,"at")),i=e===-1?t:t.slice(0,e),s=e===-1?[]:t.slice(e+1);return{type:2,radius:Eh(i),...Cp(s)}},LS=n=>{let t=n.filter(js),e=t.findIndex(r=>$s(r,"at")),i=e===-1?t:t.slice(0,e),s=e===-1?[]:t.slice(e+1);return{type:3,rx:Eh(i.slice(0,1)),ry:Eh(i.slice(1,2)),...Cp(s)}},DS=n=>{let t=cn(n),e=[];for(let i of t){if(i.length===1&&i[0]&&wt(i[0]))continue;let s=i.filter(Jt);s.length>=2&&e.push([N(s,0),N(s,1)])}return{type:4,points:e}},NS=n=>{let t=n.find(e=>e.type===0);return t?{type:5,d:t.value}:Qs},OS=n=>{let t=[];for(let e of n)if(e.type!==31){if(wt(e)&&e.value==="round")break;Jt(e)&&t.push(e)}return t.length<4?Qs:{type:6,x:N(t,0),y:N(t,1),width:N(t,2),height:N(t,3)}},US=n=>{let t=[];for(let i of n)if(i.type!==31){if(wt(i)){if(i.value==="round")break;if(i.value==="auto"){t.push("auto");continue}return Qs}Jt(i)&&t.push(i)}if(t.length!==4)return Qs;let e=(i,s)=>i!=="auto"?i:s==="top"||s==="left"?pe:an;return{type:1,top:e(N(t,0),"top"),right:e(N(t,1),"right"),bottom:e(N(t,2),"bottom"),left:e(N(t,3),"left")}},FS={name:"clip-path",initialValue:"none",prefix:!1,type:0,parse:(n,t)=>{if(wt(t)&&t.value==="none")return Qs;if(t.type===18)switch(t.name){case"inset":return IS(t.values);case"circle":return PS(t.values);case"ellipse":return LS(t.values);case"polygon":return DS(t.values);case"path":return NS(t.values);case"xywh":return OS(t.values);case"rect":return US(t.values)}return Qs}},BS={name:"color",initialValue:"transparent",prefix:!1,type:3,format:"color"},kS={name:"direction",initialValue:"ltr",prefix:!1,type:2,parse:(n,t)=>t==="rtl"?1:0},zS={name:"font-family",initialValue:"",prefix:!1,type:1,parse:(n,t)=>{let e=[],i=[],s=[],r=!1;return t.forEach(o=>{switch(o.type){case 20:e.push(o.value);break;case 0:r=!0,e.push(o.value);break;case 17:e.push(o.number.toString());break;case 4:i.push(e.join(" ")),s.push(r),r=!1,e.length=0}}),e.length&&(i.push(e.join(" ")),s.push(r)),i.map((o,a)=>s[a]||o.indexOf(" ")!==-1?`'${o.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\a ").replace(/\r/g,"\\d ").replace(/\f/g,"\\c ")}'`:o)}},VS={name:"font-size",initialValue:"0",prefix:!1,type:3,format:"length"},GS={name:"letter-spacing",initialValue:"0",prefix:!1,type:0,parse:(n,t)=>t.type===20&&t.value==="normal"?0:t.type===17||t.type===15?t.number:0},HS={name:"line-break",initialValue:"normal",prefix:!1,type:2,parse:(n,t)=>t==="strict"?"strict":"normal"},WS={name:"line-height",initialValue:"normal",prefix:!1,type:4},ns=(n,t)=>wt(n)&&n.value==="normal"?1.2*t:n.type===17?t*n.number:Jt(n)?_t(n,t):t,XS={name:"list-style-image",initialValue:"none",type:0,prefix:!1,skipCache:!0,parse:(n,t)=>t.type===20&&t.value==="none"||!Ll(t)?null:tr.parse(n,t)},YS={name:"list-style-position",initialValue:"outside",prefix:!1,type:2,parse:(n,t)=>t==="inside"?0:1},Fl=n=>({name:`margin-${n}`,initialValue:"0",prefix:!1,type:4}),qS=Fl("top"),$S=Fl("right"),ZS=Fl("bottom"),KS=Fl("left"),JS={name:"overflow-wrap",initialValue:"normal",prefix:!1,type:2,parse:(n,t)=>t==="break-word"?"break-word":"normal"},Bl=n=>({name:`padding-${n}`,initialValue:"0",prefix:!1,type:3,format:"length-percentage"}),QS=Bl("top"),jS=Bl("right"),tM=Bl("bottom"),eM=Bl("left"),nM={name:"text-align",initialValue:"left",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"right":return 2;case"center":case"justify":return 1;default:return 0}}},iM={name:"position",initialValue:"static",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"relative":return 1;case"absolute":return 2;case"fixed":return 3;case"sticky":return 4}return 0}},sM={name:"text-shadow",initialValue:"none",type:1,prefix:!1,parse:(n,t)=>t.length===1&&$s(N(t,0),"none")?[]:cn(t).map(e=>{let i={color:0,offsetX:pe,offsetY:pe,blur:pe},s=0;for(let r=0;r<e.length;r++){let o=e[r];o&&(Pi(o)?(s===0?i.offsetX=o:s===1?i.offsetY=o:i.blur=o,s++):i.color=ln.parse(n,o))}return i})},rM={name:"text-transform",initialValue:"none",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"uppercase":return 2;case"lowercase":return 1;case"capitalize":return 3}return 0}},oM={name:"transform",initialValue:"none",prefix:!0,type:0,parse:(n,t)=>{if(t.type===20&&t.value==="none")return null;if(t.type===18){let e=hM[t.name];if(typeof e>"u")throw new Error(`Attempting to parse an unsupported transform function "${t.name}"`);return e(n,t.values)}return null}},aM=(n,t)=>{let e=t.filter(i=>i.type===17).map(i=>i.number);return e.length===6?e:null},lM=(n,t)=>{let e=t.filter(i=>i.type===17).map(i=>i.number);return e.length!==16?null:[N(e,0),N(e,1),N(e,4),N(e,5),N(e,12),N(e,13)]},cM=(n,t)=>{if(t.length!==1)return null;let e=N(t,0),i=0;if(e.type===17&&e.number===0)i=0;else if(e.type===15)i=rs.parse(n,e);else return null;let s=Math.cos(i),r=Math.sin(i);return[s,r,-r,s,0,0]},hM={matrix:aM,matrix3d:lM,rotate:cM},pf={type:16,number:50,flags:4},uM=[pf,pf],dM={name:"transform-origin",initialValue:"50% 50%",prefix:!0,type:1,parse:(n,t)=>{let e=t.filter(Jt);return e.length!==2?uM:[N(e,0),N(e,1)]}},fM={name:"rotate",initialValue:"none",prefix:!1,type:0,parse:(n,t)=>t.type===20&&t.value==="none"?null:t.type===17&&t.number===0?0:t.type===15?rs.parse(n,t)*180/Math.PI:null},pM={name:"visibility",initialValue:"none",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"hidden":return 1;case"collapse":return 2;default:return 0}}},mM={name:"word-break",initialValue:"normal",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"break-all":return"break-all";case"keep-all":return"keep-all";default:return"normal"}}},gM={name:"white-space",initialValue:"normal",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"pre":return"pre";case"nowrap":return"nowrap";case"pre-wrap":return"pre-wrap";case"pre-line":return"pre-line";default:return"normal"}}},$r=n=>n!==0,mh=n=>n===3||n===4,xM={name:"writing-mode",initialValue:"horizontal-tb",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"vertical-rl":return 1;case"vertical-lr":return 2;case"sideways-rl":return 3;case"sideways-lr":return 4;default:return 0}}},_M={name:"z-index",initialValue:"auto",prefix:!1,type:0,parse:(n,t)=>{if(t.type===20)return{auto:!0,order:0};if(xe(t))return{auto:!1,order:t.number};throw new Error("Invalid z-index number parsed")}},Rp={name:"time",parse:(n,t)=>{if(t.type===15)switch(t.unit.toLowerCase()){case"s":return 1e3*t.number;case"ms":return t.number}throw new Error("Unsupported time type")}},yM={name:"opacity",initialValue:"1",type:0,prefix:!1,parse:(n,t)=>xe(t)?t.number:1},vM={name:"text-decoration-style",initialValue:"solid",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"double":return 1;case"dotted":return 2;case"dashed":return 3;case"wavy":return 4;default:return 0}}},bM={name:"text-decoration-thickness",initialValue:"auto",prefix:!1,type:0,parse:(n,t)=>{if(wt(t))switch(t.value){case"auto":return"auto";case"from-font":return"from-font"}return tn(t)?t.number:"auto"}},SM={name:"text-underline-offset",initialValue:"auto",prefix:!1,type:0,parse:(n,t)=>wt(t)&&t.value==="auto"?"auto":tn(t)?t.number:"auto"},MM={name:"font-weight",initialValue:"normal",type:0,prefix:!1,parse:(n,t)=>xe(t)?t.number:wt(t)&&t.value==="bold"?700:400},wM={name:"font-variant",initialValue:"none",type:1,prefix:!1,parse:(n,t)=>t.filter(wt).map(e=>e.value)},EM={name:"font-style",initialValue:"normal",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"oblique":return"oblique";case"italic":return"italic";default:return"normal"}}},TM={name:"animationDuration",initialValue:"0s",prefix:!1,type:1,parse:(n,t)=>t.filter(tn).map(e=>Rp.parse(n,e))},AM={name:"box-shadow",initialValue:"none",type:1,prefix:!1,parse:(n,t)=>t.length===1&&$s(N(t,0),"none")?[]:cn(t).map(e=>{let i={color:255,offsetX:pe,offsetY:pe,blur:pe,spread:pe,inset:!1},s=0;for(let r=0;r<e.length;r++){let o=e[r];o&&($s(o,"inset")?i.inset=!0:Pi(o)?(s===0?i.offsetX=o:s===1?i.offsetY=o:s===2?i.blur=o:i.spread=o,s++):i.color=ln.parse(n,o))}return i})},CM={name:"paint-order",initialValue:"normal",prefix:!1,type:1,parse:(n,t)=>{let e=[0,1,2],i=[];return t.filter(wt).forEach(s=>{switch(s.value){case"stroke":i.push(1);break;case"fill":i.push(0);break;case"markers":i.push(2)}}),e.forEach(s=>{i.indexOf(s)===-1&&i.push(s)}),i}},RM={name:"-webkit-text-stroke-color",initialValue:"currentcolor",prefix:!1,type:3,format:"color"},IM={name:"-webkit-text-stroke-width",initialValue:"0",type:0,prefix:!1,parse:(n,t)=>tn(t)?t.number:0},PM={name:"-webkit-line-clamp",initialValue:"none",prefix:!0,type:0,parse:(n,t)=>t.type===20&&t.value==="none"?0:t.type===17?Math.max(0,Math.floor(t.number)):0},LM={name:"object-fit",initialValue:"fill",prefix:!1,type:1,parse:(n,t)=>t.filter(wt).reduce((e,i)=>e|DM(i.value),0)},DM=n=>{switch(n){case"contain":return 2;case"cover":return 4;case"none":return 8;case"scale-down":return 16}return 0},NM={name:"text-overflow",initialValue:"clip",prefix:!1,type:2,parse:(n,t)=>t==="ellipsis"?1:0},OM={name:"image-rendering",initialValue:"auto",prefix:!1,type:2,parse:(n,t)=>{switch(t.toLowerCase()){case"crisp-edges":case"-webkit-crisp-edges":case"-moz-crisp-edges":return 1;case"pixelated":case"-webkit-optimize-contrast":return 2;case"smooth":case"high-quality":return 3;default:return 0}}},be={NORMAL:"normal",MULTIPLY:"multiply",SCREEN:"screen",OVERLAY:"overlay",DARKEN:"darken",LIGHTEN:"lighten",COLOR_DODGE:"color-dodge",COLOR_BURN:"color-burn",HARD_LIGHT:"hard-light",SOFT_LIGHT:"soft-light",DIFFERENCE:"difference",EXCLUSION:"exclusion",HUE:"hue",SATURATION:"saturation",COLOR:"color",LUMINOSITY:"luminosity"},UM=new Set(Object.values(be)),FM={name:"mix-blend-mode",initialValue:"normal",type:2,prefix:!1,parse:(n,t)=>UM.has(t)?t:be.NORMAL},Ip={name:"filter",initialValue:"none",prefix:!1,type:1,parse:(n,t)=>{if(t.length===1){let i=N(t,0);if(i.type===20&&i.value==="none")return null}let e=[];for(let i of t){if(i.type===22){e.push(`url("${i.value}")`);continue}if(i.type===18){let s=i,r=Pp(s.values);switch(s.name){case"blur":e.push(`blur(${r})`);break;case"brightness":case"contrast":case"invert":case"opacity":case"saturate":case"sepia":e.push(`${s.name}(${r})`);break;case"grayscale":e.push(`grayscale(${r})`);break;case"hue-rotate":e.push(`hue-rotate(${r})`);break;case"drop-shadow":e.push(`drop-shadow(${r})`);break;default:e.push(`${s.name}(${r})`)}}}return e.length>0?e.join(" "):null}},Pp=n=>{let t=[];for(let e of n){if(e.type===31){t.push(" ");continue}e.type===18?t.push(`${e.name}(${Pp(e.values)})`):e.type===4?t.push(","):e.type===6?t.push(e.value):e.type===15?t.push(`${e.number}${e.unit}`):e.type===17?t.push(`${e.number}`):e.type===16?t.push(`${e.number}%`):e.type===20?t.push(e.value):e.type===5&&t.push(`#${e.value}`)}return t.join("").trim()},BM={name:"font-variant-ligatures",initialValue:"normal",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"none":return 1;case"common-ligatures":return 2;case"no-common-ligatures":return 3;case"discretionary-ligatures":return 4;case"no-discretionary-ligatures":return 5;case"historical-ligatures":return 6;case"no-historical-ligatures":return 7;case"contextual":return 8;case"no-contextual":return 9;default:return 0}}},kM={name:"zoom",initialValue:"1",type:0,prefix:!1,parse:(n,t)=>t.type===16?Math.max(0,t.number/100):t.type===17?Math.max(0,t.number):1},zM={name:"object-position",initialValue:"50% 50%",prefix:!1,type:1,parse:(n,t)=>{let e=[],i=0;for(;i<t.length&&e.length<2;){let s=t[i];if(!s)break;if(wt(s))switch(s.value){case"left":case"top":e.push(pe);break;case"center":e.push(Qe);break;case"right":case"bottom":e.push(an)}else Jt(s)&&e.push(s);i++}for(;e.length<2;)e.push(Qe);return[N(e,0),N(e,1)]}},VM=new Set(Object.values({NORMAL:"normal",MULTIPLY:"multiply",SCREEN:"screen",OVERLAY:"overlay",DARKEN:"darken",LIGHTEN:"lighten",COLOR_DODGE:"color-dodge",COLOR_BURN:"color-burn",HARD_LIGHT:"hard-light",SOFT_LIGHT:"soft-light",DIFFERENCE:"difference",EXCLUSION:"exclusion",HUE:"hue",SATURATION:"saturation",COLOR:"color",LUMINOSITY:"luminosity"})),GM={name:"background-blend-mode",initialValue:"normal",prefix:!1,type:1,parse:(n,t)=>{let e=[],i=t.filter(we);for(let s of i)wt(s)&&VM.has(s.value)&&e.push(s.value);return e.length>0?e:["normal"]}},HM={name:"border-image-source",initialValue:"none",prefix:!1,type:1,skipCache:!0,parse:(n,t)=>{if(t.length===0)return null;let e=t.filter(i=>we(i)&&Ll(i));return e.length===0?null:tr.parse(n,N(e,0))}},WM=n=>{let t=[...n];if(t.length===1){let e=N(t,0);t.push(e,e,e)}else t.length===2?t.push(N(t,0),N(t,1)):t.length===3&&t.push(N(t,1));return[N(t,0),N(t,1),N(t,2),N(t,3)]},XM={name:"border-image-slice",initialValue:"100%",prefix:!1,type:1,parse:(n,t)=>{let e=t.filter(js),i=[],s=!1,r="percent";for(let h of e){if(wt(h)&&h.value==="fill"){s=!0;continue}h.type===17?(i.push(h.number),r="number"):h.type===16&&(i.push(h.number),r="percent")}let[o,a,l,c]=WM(i.length>0?i:[100]);return{top:o,right:a,bottom:l,left:c,fill:s,unit:r}}},YM=n=>{switch(n){case"repeat":return 1;case"round":return 2;case"space":return 3;default:return 0}},qM={name:"border-image-repeat",initialValue:"stretch",prefix:!1,type:1,parse:(n,t)=>{let e=t.filter(js),i=[];for(let r of e)wt(r)&&i.push(YM(r.value));let s=i[0]??0;return{horizontal:s,vertical:i[1]??s}}},$M={name:"box-decoration-break",initialValue:"slice",prefix:!1,type:2,parse:(n,t)=>t==="clone"?1:0},ZM={name:"accent-color",initialValue:"auto",prefix:!1,type:0,parse:(n,t)=>wt(t)&&t.value==="auto"?null:ln.parse(n,t)},KM={name:"-webkit-text-fill-color",initialValue:"currentcolor",prefix:!0,type:0,parse:(n,t)=>wt(t)&&t.value==="currentcolor"?null:ln.parse(n,t)},JM={name:"isolation",initialValue:"auto",prefix:!1,type:2,parse:(n,t)=>t==="isolate"?1:0},QM=new Set(["transform","translate","rotate","scale","opacity","filter","backdrop-filter","mix-blend-mode","isolation","clip-path","mask","mask-image","mask-border","perspective","contain","offset-path","offset-distance","offset-rotate","top","left","bottom","right","z-index"]),jM={name:"will-change",initialValue:"auto",prefix:!1,type:1,parse:(n,t)=>t.some(e=>wt(e)&&QM.has(e.value))?1:0},tw={name:"contain",initialValue:"none",prefix:!1,type:2,parse:(n,t)=>/\b(paint|strict|content)\b/.test(t)?1:0},ew={name:"outline-style",initialValue:"none",prefix:!1,type:2,parse:(n,t)=>{switch(t){case"solid":return 2;case"dashed":return 3;case"dotted":return 4;case"double":return 5;case"auto":return 1;default:return 0}}},nw={name:"outline-color",initialValue:"currentcolor",prefix:!1,type:0,parse:(n,t)=>wt(t)&&(t.value==="currentcolor"||t.value==="invert")?null:ln.parse(n,t)},iw={name:"outline-width",initialValue:"medium",prefix:!1,type:0,parse:Ap.parse},sw={name:"outline-offset",initialValue:"0px",prefix:!1,type:0,parse:(n,t)=>tn(t)||xe(t)?t.number:0},rw={name:"backdrop-filter",initialValue:"none",prefix:!1,type:1,parse:(n,t)=>Ip.parse(n,t)},ow={name:"mask-image",initialValue:"none",prefix:!1,type:1,skipCache:!0,parse:Mp.parse},aw={name:"mask-position",initialValue:"0%",prefix:!1,type:1,parse:wp.parse},lw={name:"mask-repeat",initialValue:"repeat",prefix:!1,type:1,parse:Ep.parse},cw={name:"mask-size",initialValue:"auto",prefix:!1,type:1,parse:Tp.parse},mf=["dot","circle","double-circle","triangle","sesame"],hw={name:"text-emphasis-style",initialValue:"none",prefix:!1,type:1,parse:(n,t)=>{let e=t.filter(js);if(e.length===0)return null;let i=N(e,0);if(i.type===0)return i.value;if(wt(i)){if(i.value==="none")return null;if(i.value!=="filled"&&i.value!=="open"&&mf.indexOf(i.value)===-1)return i.value}let s=!0,r="circle";for(let o of e)wt(o)&&(o.value==="filled"?s=!0:o.value==="open"?s=!1:mf.indexOf(o.value)!==-1&&(r=o.value));return{fill:s,shape:r}}},uw={name:"text-emphasis-color",initialValue:"currentcolor",prefix:!1,type:0,parse:(n,t)=>wt(t)&&t.value==="currentcolor"?null:ln.parse(n,t)},dw={name:"text-emphasis-position",initialValue:"over right",prefix:!1,type:1,parse:(n,t)=>{let e=!0,i=!0;for(let s of t)if(wt(s))switch(s.value){case"over":e=!0;break;case"under":e=!1;break;case"right":i=!0;break;case"left":i=!1}return{over:e,right:i}}},fw=n=>{let t=[...n];if(t.length===1){let e=N(t,0);t.push(e,e,e)}else t.length===2?t.push(N(t,0),N(t,1)):t.length===3&&t.push(N(t,1));return[N(t,0),N(t,1),N(t,2),N(t,3)]},pw=n=>wt(n)&&n.value==="auto"?{kind:"auto"}:n.type===17?{kind:"number",value:n.number}:n.type===15&&n.unit==="px"?{kind:"length",value:n.number}:n.type===16?{kind:"percentage",value:n.number}:null,Lp=n=>{let t=[];for(let e of n){if(e.type===31)continue;let i=pw(e);if(!i)return null;t.push(i)}return t.length===0||t.length>4?null:fw(t)},mw={name:"border-image-width",initialValue:"auto",prefix:!1,type:1,parse:(n,t)=>{let e=Lp(t),i={kind:"auto"};return e?{top:e[0],right:e[1],bottom:e[2],left:e[3]}:{top:i,right:i,bottom:i,left:i}}},gw={name:"border-image-outset",initialValue:"0px",prefix:!1,type:1,parse:(n,t)=>{let e=Lp(t),i={kind:"length",value:0};return e?{top:e[0],right:e[1],bottom:e[2],left:e[3]}:{top:i,right:i,bottom:i,left:i}}},xw={name:"-webkit-box-reflect",initialValue:"none",prefix:!0,type:1,skipCache:!0,parse:(n,t)=>{let e=null,i=0,s=null;for(let r of t)if(r.type!==31){if(e===null&&wt(r)){if(r.value==="below"||r.value==="above"||r.value==="left"||r.value==="right"){e=r.value;continue}if(r.value==="none")return null}if(i===0&&tn(r)&&r.unit==="px"){i=r.number;continue}if(s===null&&Ll(r)){s=tr.parse(n,r);continue}}return e===null?null:{direction:e,offset:i,mask:s}}},_w={name:"translate",initialValue:"none",prefix:!1,type:1,parse:(n,t)=>{let e=[];for(let i of t)Jt(i)&&e.push(i);return e.length===0?null:[N(e,0),e.length>1?N(e,1):pe]}},yw={name:"scale",initialValue:"none",prefix:!1,type:1,parse:(n,t)=>{let e=[];for(let i of t)xe(i)&&e.push(i.number);return e.length===0?null:[N(e,0),e.length>1?N(e,1):N(e,0)]}},vw=1e4,gf=3e4,bw=1e4,xf=6e4,_f=[["animationDuration",TM,"animationDuration"],["backgroundClip",iS,"backgroundClip"],["backgroundColor",sS,"backgroundColor"],["backgroundImage",Mp,"backgroundImage"],["backgroundOrigin",dS,"backgroundOrigin"],["backgroundPosition",wp,"backgroundPosition"],["backgroundRepeat",Ep,"backgroundRepeat"],["backgroundSize",Tp,"backgroundSize"],["borderTopColor",mS,"borderTopColor"],["borderRightColor",gS,"borderRightColor"],["borderBottomColor",xS,"borderBottomColor"],["borderLeftColor",_S,"borderLeftColor"],["borderTopLeftRadius",yS,"borderTopLeftRadius"],["borderTopRightRadius",vS,"borderTopRightRadius"],["borderBottomRightRadius",bS,"borderBottomRightRadius"],["borderBottomLeftRadius",SS,"borderBottomLeftRadius"],["borderTopStyle",MS,"borderTopStyle"],["borderRightStyle",wS,"borderRightStyle"],["borderBottomStyle",ES,"borderBottomStyle"],["borderLeftStyle",TS,"borderLeftStyle"],["borderTopWidth",Ap,"borderTopWidth"],["borderRightWidth",AS,"borderRightWidth"],["borderBottomWidth",CS,"borderBottomWidth"],["borderLeftWidth",RS,"borderLeftWidth"],["boxShadow",AM,"boxShadow"],["clipPath",FS,"clipPath"],["color",BS,"color"],["direction",kS,"direction"],["display",qb,"display"],["fontFamily",zS,"fontFamily"],["fontSize",VS,"fontSize"],["fontStyle",EM,"fontStyle"],["fontVariant",wM,"fontVariant"],["fontWeight",MM,"fontWeight"],["letterSpacing",GS,"letterSpacing"],["lineBreak",HS,"lineBreak"],["lineHeight",WS,"lineHeight"],["listStyleImage",XS,"listStyleImage"],["listStylePosition",YS,"listStylePosition"],["listStyleType",wh,"listStyleType"],["marginTop",qS,"marginTop"],["marginRight",$S,"marginRight"],["marginBottom",ZS,"marginBottom"],["marginLeft",KS,"marginLeft"],["opacity",yM,"opacity"],["overflowWrap",JS,"overflowWrap"],["paddingTop",QS,"paddingTop"],["paddingRight",jS,"paddingRight"],["paddingBottom",tM,"paddingBottom"],["paddingLeft",eM,"paddingLeft"],["paintOrder",CM,"paintOrder"],["position",iM,"position"],["textAlign",nM,"textAlign"],["textDecorationStyle",vM,"textDecorationStyle"],["textDecorationThickness",bM,"textDecorationThickness"],["textUnderlineOffset",SM,"textUnderlineOffset"],["textShadow",sM,"textShadow"],["textTransform",rM,"textTransform"],["textOverflow",NM,"textOverflow"],["transform",oM,"transform"],["transformOrigin",dM,"transformOrigin"],["rotate",fM,"rotate"],["translate",_w,"translate"],["scale",yw,"scale"],["visibility",pM,"visibility"],["webkitTextStrokeColor",RM,"webkitTextStrokeColor"],["webkitTextStrokeWidth",IM,"webkitTextStrokeWidth"],["webkitLineClamp",PM,"webkitLineClamp"],["wordBreak",mM,"wordBreak"],["whiteSpace",gM,"whiteSpace"],["writingMode",xM,"writingMode"],["zIndex",_M,"zIndex"],["objectFit",LM,"objectFit"],["imageRendering",OM,"imageRendering"],["mixBlendMode",FM,"mixBlendMode"],["filter",Ip,"filter"],["fontVariantLigatures",BM,"fontVariantLigatures"],["zoom",kM,"zoom"],["objectPosition",zM,"objectPosition"],["backgroundBlendMode",GM,"backgroundBlendMode"],["borderImageSource",HM,"borderImageSource"],["borderImageSlice",XM,"borderImageSlice"],["borderImageRepeat",qM,"borderImageRepeat"],["boxDecorationBreak",$M,"boxDecorationBreak"],["accentColor",ZM,"accentColor"],["webkitTextFillColor",KM,"webkitTextFillColor"],["isolation",JM,"isolation"],["willChange",jM,"will-change"],["contain",tw,"contain"],["outlineColor",nw,"outlineColor"],["outlineStyle",ew,"outlineStyle"],["outlineWidth",iw,"outlineWidth"],["outlineOffset",sw,"outlineOffset"],["backdropFilter",rw,"backdropFilter"],["maskImage",ow,"maskImage"],["maskPosition",aw,"maskPosition"],["maskRepeat",lw,"maskRepeat"],["maskSize",cw,"maskSize"],["textEmphasisStyle",hw,"textEmphasisStyle"],["textEmphasisColor",uw,"textEmphasisColor"],["textEmphasisPosition",dw,"textEmphasisPosition"],["borderImageWidth",mw,"borderImageWidth"],["borderImageOutset",gw,"borderImageOutset"],["webkitBoxReflect",xw,"webkitBoxReflect"]],yf=new Map,qn=(n,t,e)=>{let i=e!==null&&typeof e<"u"?e.toString():t.initialValue;i.trim()===""&&(i=t.initialValue);let s=yf.get(t);if(s){let l=s.get(i);if(l!==void 0)return s.delete(i),s.set(i,l),l}let r=bh.get();r.write(i);let o=new kf(r.read());bh.release(r);let a=(()=>{switch(t.type){case 2:{let l=o.parseComponentValue();return t.parse(n,wt(l)?l.value:t.initialValue)}case 0:return t.parse(n,o.parseComponentValue());case 1:return t.parse(n,o.parseComponentValues());case 4:return o.parseComponentValue();case 3:switch(t.format){case"angle":return rs.parse(n,o.parseComponentValue());case"color":return ln.parse(n,o.parseComponentValue());case"image":return tr.parse(n,o.parseComponentValue());case"length":{let l=o.parseComponentValue();return Pi(l)?l:pe}case"length-percentage":{let l=o.parseComponentValue();return Jt(l)?l:pe}case"time":return Rp.parse(n,o.parseComponentValue())}}})();if(s||(s=new Map,yf.set(t,s)),!(t.skipCache||t.type===3&&t.format==="image")){if(s.size>=200){let l=s.keys().next().value;l!==void 0&&s.delete(l)}s.set(i,a)}return a},Sw=class{styles;constructor(n){this.styles=n}get topColor(){return this.styles.borderTopColor}get rightColor(){return this.styles.borderRightColor}get bottomColor(){return this.styles.borderBottomColor}get leftColor(){return this.styles.borderLeftColor}get topStyle(){return this.styles.borderTopStyle}get rightStyle(){return this.styles.borderRightStyle}get bottomStyle(){return this.styles.borderBottomStyle}get leftStyle(){return this.styles.borderLeftStyle}get topWidth(){return this.styles.borderTopWidth}get rightWidth(){return this.styles.borderRightWidth}get bottomWidth(){return this.styles.borderBottomWidth}get leftWidth(){return this.styles.borderLeftWidth}get topLeftRadius(){return this.styles.borderTopLeftRadius}get topRightRadius(){return this.styles.borderTopRightRadius}get bottomRightRadius(){return this.styles.borderBottomRightRadius}get bottomLeftRadius(){return this.styles.borderBottomLeftRadius}get imageSource(){return this.styles.borderImageSource}get imageSlice(){return this.styles.borderImageSlice}get imageRepeat(){return this.styles.borderImageRepeat}get boxShadow(){return this.styles.boxShadow}},Mw=class{styles;constructor(n){this.styles=n}get color(){return this.styles.backgroundColor}get image(){return this.styles.backgroundImage}get clip(){return this.styles.backgroundClip}get origin(){return this.styles.backgroundOrigin}get position(){return this.styles.backgroundPosition}get repeat(){return this.styles.backgroundRepeat}get size(){return this.styles.backgroundSize}get blendMode(){return this.styles.backgroundBlendMode}},ww=class{styles;constructor(n){this.styles=n}get family(){return this.styles.fontFamily}get size(){return this.styles.fontSize}get style(){return this.styles.fontStyle}get variant(){return this.styles.fontVariant}get weight(){return this.styles.fontWeight}get ligatures(){return this.styles.fontVariantLigatures}get color(){return this.styles.color}get letterSpacing(){return this.styles.letterSpacing}get lineHeight(){return this.styles.lineHeight}get textAlign(){return this.styles.textAlign}get textTransform(){return this.styles.textTransform}get textOverflow(){return this.styles.textOverflow}get textShadow(){return this.styles.textShadow}get textDecorationColor(){return this.styles.textDecorationColor}get textDecorationLine(){return this.styles.textDecorationLine}get textDecorationStyle(){return this.styles.textDecorationStyle}get textDecorationThickness(){return this.styles.textDecorationThickness}get textUnderlineOffset(){return this.styles.textUnderlineOffset}get wordBreak(){return this.styles.wordBreak}get lineBreak(){return this.styles.lineBreak}get overflowWrap(){return this.styles.overflowWrap}get writingMode(){return this.styles.writingMode}get direction(){return this.styles.direction}get webkitTextStrokeColor(){return this.styles.webkitTextStrokeColor}get webkitTextStrokeWidth(){return this.styles.webkitTextStrokeWidth}get webkitLineClamp(){return this.styles.webkitLineClamp}get paintOrder(){return this.styles.paintOrder}},Ew=class{styles;constructor(n){this.styles=n}get display(){return this.styles.display}get position(){return this.styles.position}get float(){return this.styles.float}get zIndex(){return this.styles.zIndex}get marginTop(){return this.styles.marginTop}get marginRight(){return this.styles.marginRight}get marginBottom(){return this.styles.marginBottom}get marginLeft(){return this.styles.marginLeft}get paddingTop(){return this.styles.paddingTop}get paddingRight(){return this.styles.paddingRight}get paddingBottom(){return this.styles.paddingBottom}get paddingLeft(){return this.styles.paddingLeft}get overflowX(){return this.styles.overflowX}get overflowY(){return this.styles.overflowY}get opacity(){return this.styles.opacity}get visibility(){return this.styles.visibility}get transform(){return this.styles.transform}get transformOrigin(){return this.styles.transformOrigin}get rotate(){return this.styles.rotate}get zoom(){return this.styles.zoom}get clipPath(){return this.styles.clipPath}get mixBlendMode(){return this.styles.mixBlendMode}get filter(){return this.styles.filter}get imageRendering(){return this.styles.imageRendering}get objectFit(){return this.styles.objectFit}get objectPosition(){return this.styles.objectPosition}get boxDecorationBreak(){return this.styles.boxDecorationBreak}get listStyleImage(){return this.styles.listStyleImage}get listStylePosition(){return this.styles.listStylePosition}get listStyleType(){return this.styles.listStyleType}get animationDuration(){return this.styles.animationDuration}isVisible(){return this.styles.isVisible()}isTransparent(){return this.styles.isTransparent()}isTransformed(){return this.styles.isTransformed()}isPositioned(){return this.styles.isPositioned()}isPositionedWithZIndex(){return this.styles.isPositionedWithZIndex()}isFloating(){return this.styles.isFloating()}isInlineLevel(){return this.styles.isInlineLevel()}},Tw=class{animationDuration;backgroundClip;backgroundColor;backgroundImage;backgroundOrigin;backgroundPosition;backgroundRepeat;backgroundSize;borderTopColor;borderRightColor;borderBottomColor;borderLeftColor;borderTopLeftRadius;borderTopRightRadius;borderBottomRightRadius;borderBottomLeftRadius;borderTopStyle;borderRightStyle;borderBottomStyle;borderLeftStyle;borderTopWidth;borderRightWidth;borderBottomWidth;borderLeftWidth;boxShadow;clipPath;color;direction;display;float;fontFamily;fontSize;fontStyle;fontVariant;fontWeight;letterSpacing;lineBreak;lineHeight;listStyleImage;listStylePosition;listStyleType;marginTop;marginRight;marginBottom;marginLeft;opacity;overflowX;overflowY;overflowWrap;paddingTop;paddingRight;paddingBottom;paddingLeft;paintOrder;position;textAlign;textDecorationColor;textDecorationLine;textDecorationStyle;textDecorationThickness;textUnderlineOffset;textShadow;textTransform;textOverflow;transform;transformOrigin;rotate;translate;scale;visibility;webkitTextStrokeColor;webkitTextStrokeWidth;webkitLineClamp;wordBreak;whiteSpace;writingMode;zIndex;objectFit;imageRendering;mixBlendMode;filter;fontVariantLigatures;zoom;objectPosition;backgroundBlendMode;borderImageSource;borderImageSlice;borderImageRepeat;boxDecorationBreak;accentColor;webkitTextFillColor;isolation;willChange;contain;outlineColor;outlineStyle;outlineWidth;outlineOffset;backdropFilter;maskImage;maskPosition;maskRepeat;maskSize;textEmphasisStyle;textEmphasisColor;textEmphasisPosition;borderImageWidth;borderImageOutset;webkitBoxReflect;_border;_background;_font;_layout;get border(){return this._border??(this._border=new Sw(this))}get background(){return this._background??(this._background=new Mw(this))}get font(){return this._font??(this._font=new ww(this))}get layout(){return this._layout??(this._layout=new Ew(this))}constructor(n,t){if(t.display==="none"){this.display=0;for(let[e,i]of _f)e!=="display"&&(this[e]=qn(n,i,void 0));Object.assign(this,vf(n,null));return}for(let[e,i,s]of _f)this[e]=qn(n,i,t[s]);Object.assign(this,vf(n,t))}isVisible(){return this.display>0&&this.opacity>0&&this.visibility===0}isTransparent(){return On(this.backgroundColor)}isTransformed(){return this.transform!==null||this.rotate!==null||this.translate!==null||this.scale!==null}isPositioned(){return this.position!==0}isPositionedWithZIndex(){return this.isPositioned()&&!this.zIndex.auto}isFloating(){return this.float!==0}isInlineLevel(){return Oe(this.display,4)||Oe(this.display,33554432)||Oe(this.display,268435456)||Oe(this.display,536870912)||Oe(this.display,67108864)||Oe(this.display,134217728)}},vf=(n,t)=>{let e=(s,r)=>{if(t)return t[s]??r},i=qn(n,Kb,e("overflow"));return{float:qn(n,Zb,e("cssFloat")),textDecorationColor:qn(n,Jb,e("textDecorationColor",e("color"))),textDecorationLine:qn(n,Qb,e("textDecorationLine",e("textDecoration"))),overflowX:i[0],overflowY:i[i.length>1?1:0]}},Aw=class{content;quotes;constructor(n,t){this.content=qn(n,jb,t.content),this.quotes=qn(n,tS,t.quotes)}},Dp=class{counterIncrement;counterReset;constructor(n,t){this.counterIncrement=qn(n,eS,t.counterIncrement),this.counterReset=qn(n,nS,t.counterReset)}},Cw="data-html2canvas-debug",Rw=n=>{if(typeof n.getAttribute!="function")return 0;switch(n.getAttribute(Cw)){case"all":return 1;case"clone":return 2;case"parse":return 3;case"render":return 4;default:return 0}},Th=(n,t)=>{let e=Rw(n);return e===1||t===e},Iw=n=>{let t="";for(let e of n)try{let i=e.cssRules;for(let s=0;s<i.length;s++){let r=i[s];r&&typeof r.cssText=="string"&&(t+=r.cssText)}}catch{}return t},Np=(n,t,e)=>{let i=Iw(t);if(!i)return null;let s=n.createElement("style");return s.textContent=i,e&&(s.nonce=e),s},Pw="data-html2canvas-ignore",Lw=class{cloneNodeFn;options;context;constructor(n,t,e){this.cloneNodeFn=n,this.options=t,this.context=e}appendChildNode(n,t,e){this.safeAppendClonedChild(n,t,e)}cloneChildNodes(n,t,e){n.shadowRoot&&t.shadowRoot?(this.cloneShadowDOMChildren(n.shadowRoot,t.shadowRoot,e),this.cloneLightDOMChildren(n,t,e)):n.shadowRoot&&!t.shadowRoot?this.cloneShadowDOMAsLightDOM(n.shadowRoot,t,e):this.cloneLightDOMChildren(n,t,e)}shouldCloneChild(n){return!es(n)||!Ob(n)&&!n.hasAttribute("data-html2canvas-ignore")&&(typeof this.options.ignoreElements!="function"||!this.options.ignoreElements(n))}shouldCloneStyleElement(n){return!this.options.copyStyles||!es(n)||!lp(n)}safeAppendClonedChild(n,t,e){this.shouldCloneChild(t)&&this.shouldCloneStyleElement(t)&&n.appendChild(this.cloneNodeFn(t,e))}cloneAssignedNodes(n,t,e){n.forEach(i=>{this.safeAppendClonedChild(t,i,e)})}cloneSlotFallbackContent(n,t,e){for(let i=n.firstChild;i;i=i.nextSibling)this.safeAppendClonedChild(t,i,e)}cloneSlotElement(n,t,e){if(!Gr(n))return;let i=n;if(typeof i.assignedNodes!="function"){this.context.logger.warn("HTMLSlotElement.assignedNodes is not available",n),this.cloneSlotFallbackContent(n,t,e);return}let s=i.assignedNodes();if(!s||!Array.isArray(s)){this.context.logger.warn("assignedNodes() did not return a valid array",n),this.cloneSlotFallbackContent(n,t,e);return}s.length>0?this.cloneAssignedNodes(s,t,e):this.cloneSlotFallbackContent(n,t,e)}cloneShadowDOMChildren(n,t,e){for(let i=n.firstChild;i;i=i.nextSibling)es(i)&&Gr(i)?this.cloneSlotElement(i,t,e):this.safeAppendClonedChild(t,i,e);this.appendAdoptedStyleSheets(n,t,e)}cloneLightDOMChildren(n,t,e){for(let i=n.firstChild;i;i=i.nextSibling)this.appendChildNode(t,i,e)}cloneSlotElementAsLightDOM(n,t,e){if(!Gr(n))return;let i=n;if(typeof i.assignedNodes!="function"){for(let r=n.firstChild;r;r=r.nextSibling)this.appendChildNode(t,r,e);return}let s=i.assignedNodes();if(s&&Array.isArray(s)&&s.length>0)s.forEach(r=>this.appendChildNode(t,r,e));else for(let r=n.firstChild;r;r=r.nextSibling)this.appendChildNode(t,r,e)}cloneShadowDOMAsLightDOM(n,t,e){for(let i=n.firstChild;i;i=i.nextSibling)es(i)&&Gr(i)?this.cloneSlotElementAsLightDOM(i,t,e):this.appendChildNode(t,i,e);this.appendAdoptedStyleSheets(n,t,e)}appendAdoptedStyleSheets(n,t,e){if(e)return;let i=n.adoptedStyleSheets;if(!i||i.length===0)return;let s="host"in t?t.host.ownerDocument:t.ownerDocument;if(!s)return;let r=Np(s,i,this.options.cspNonce);r&&t.appendChild(r)}},Dw=["all","d","content"],Ah=(n,t)=>{let e=[];for(let i=n.length-1;i>=0;i--){let s=n.item(i);if(Dw.indexOf(s)===-1&&!s.startsWith("--")){let r=n.getPropertyValue(s);if(r){let o=n.getPropertyPriority(s);e.push(o?`${s}:${r} !${o}`:`${s}:${r}`)}}}return e.length>0&&(t.style.cssText=e.join(";")+";"),t},Nw=["color","fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-dasharray","stroke-dashoffset","paint-order","vector-effect","marker-start","marker-mid","marker-end","stop-color","stop-opacity","flood-color","flood-opacity","lighting-color","color-interpolation","color-interpolation-filters","shape-rendering","text-rendering","image-rendering","display","visibility","opacity","overflow-x","overflow-y","clip-path","clip-rule","mask-image","mask-mode","mask-repeat","mask-position","mask-clip","mask-origin","mask-size","mask-composite","mask-type","filter","mix-blend-mode","isolation","transform","transform-origin","transform-box","translate","rotate","scale","x","y","cx","cy","r","rx","ry","width","height","font-family","font-size","font-size-adjust","font-style","font-weight","font-stretch","font-variant-caps","font-variant-ligatures","font-variant-numeric","font-variant-east-asian","font-variant-position","font-variant-alternates","font-kerning","font-feature-settings","font-variation-settings","font-optical-sizing","letter-spacing","word-spacing","text-anchor","dominant-baseline","alignment-baseline","baseline-shift","text-decoration-line","text-decoration-color","text-decoration-style","text-decoration-thickness","text-transform","white-space","writing-mode","text-orientation","direction","unicode-bidi"],Ow=(n,t)=>{let e=[];for(let i of Nw){let s=n.getPropertyValue(i);s&&e.push(`${i}:${s}`)}if(e.length>0){let i=t.style.cssText.trim(),s=i===""||i.endsWith(";")?"":";";t.style.cssText=`${i}${s}${e.join(";")};`}return t},Uw=":before",Fw=":after",Ch="___html2canvas___pseudoelement_before",Rh="___html2canvas___pseudoelement_after",bf=`{
    content: "" !important;
    display: none !important;
}`,Bw=(n,t)=>{kw(n,`.${Ch}${Uw}${bf}
         .${Rh}${Fw}${bf}`,t)},kw=(n,t,e)=>{let i=n.ownerDocument;if(i){let s=i.createElement("style");s.textContent=t,e&&(s.nonce=e),n.appendChild(s)}},zw=class{context;counters;quoteDepth=0;constructor(n,t){this.context=n,this.counters=t}resolvePseudoContent(n,t,e,i){if(!e)return;let s=e.content,r=t.ownerDocument;if(!r||!s||s==="none"||s==="-moz-alt-content"||e.display==="none")return;this.counters.parse(new Dp(this.context,e));let o=new Aw(this.context,e),a=r.createElement("html2canvaspseudoelement");Ah(e,a),o.content.forEach(c=>{if(c.type===0)a.appendChild(r.createTextNode(c.value));else if(c.type===22){let h=r.createElement("img");h.src=c.value,h.style.opacity="1",a.appendChild(h)}else if(c.type===18){if(c.name==="attr"){let h=c.values.filter(wt);h.length&&h[0]&&a.appendChild(r.createTextNode(n.getAttribute(h[0].value)||""))}else if(c.name==="counter"){let[h,u]=c.values.filter(we);if(h&&wt(h)){let d=this.counters.getCounterValue(h.value),f=u&&wt(u)?wh.parse(this.context,u.value):3;a.appendChild(r.createTextNode(to(d,f,!1)))}}else if(c.name==="counters"){let[h,u,d]=c.values.filter(we);if(h&&wt(h)){let f=this.counters.getCounterValues(h.value),g=d&&wt(d)?wh.parse(this.context,d.value):3,x=u&&u.type===0?u.value:"",p=f.map(m=>to(m,g,!1)).join(x);a.appendChild(r.createTextNode(p))}}}else if(c.type===20)switch(c.value){case"open-quote":a.appendChild(r.createTextNode(uf(o.quotes,this.quoteDepth++,!0)));break;case"close-quote":{let h=this.quoteDepth>0;this.quoteDepth=Math.max(0,this.quoteDepth-1),h&&a.appendChild(r.createTextNode(uf(o.quotes,this.quoteDepth,!1)));break}default:a.appendChild(r.createTextNode(c.value))}}),a.className=`${Ch} ${Rh}`;let l=i===0?` ${Ch}`:` ${Rh}`;return Un(t)?t.className.baseValue+=l:t.className+=l,a}},Ue=n=>{if(n?.aborted)throw new DOMException("The operation was aborted.","AbortError")},gh=new WeakMap,Vw=n=>{let t=n&&n.trustedTypes;if(!t)return null;if(gh.has(t))return gh.get(t)??null;let e=null;try{e=t.getPolicy?.("html2canvas-pro")??t.createPolicy("html2canvas-pro",{createHTML:i=>i})}catch{e=null}return gh.set(t,e),e},Gw=(n,t,e)=>{let i=n.createElement("iframe");i.className="html2canvas-container",i.style.visibility="hidden",i.style.position="fixed",i.style.left="-10000px",i.style.top="0px",i.width=t.width.toString(),i.height=t.height.toString();let s=[["width",`${t.width}px`],["height",`${t.height}px`],["min-width","0px"],["max-width","none"],["min-height","0px"],["max-height","none"],["box-sizing","content-box"],["padding","0px"],["border","0"]];for(let[r,o]of s)i.style.setProperty(r,o,"important");return i.scrolling="no",i.setAttribute(Pw,"true"),(e||n.body).appendChild(i),i},Hw=n=>new Promise(t=>{if(n.complete){t();return}if(!n.src){t();return}n.onload=t,n.onerror=t}),Ww=n=>Promise.all([].slice.call(n.images,0).map(Hw)),pl=(n,t=0)=>{if(!n||t>Xw)return!0;let e;try{e=n.cssRules}catch{return!0}if(!e)return!0;for(let i=0;i<e.length;i++){let s=e[i];if(!s||!("styleSheet"in s))continue;let r=s.styleSheet;if(!r||!pl(r,t+1))return!1}return!0},Xw=32,Op=(n,t)=>{let e=n.querySelectorAll("link");for(let r=0;r<e.length;r++){let o=e[r];o&&t.push(o)}let i=(n.ownerDocument??n).createTreeWalker(n,NodeFilter.SHOW_ELEMENT),s=i.nextNode();for(;s;){let r=s.shadowRoot;r&&Op(r,t),s=i.nextNode()}},Yw=(n,t,e,i=bw)=>{if(e?.aborted)return Promise.resolve();let s=[],r=[];Op(n,r);for(let a of r){if(a.sheet)continue;let l=(a.getAttribute("rel")??"").trim().toLowerCase().split(/\s+/);!l.includes("stylesheet")||l.includes("alternate")||a.disabled||!a.getAttribute("href")||s.push(new Promise(c=>{let h=a.href,u=()=>{a.removeEventListener("load",u),a.removeEventListener("error",u),e?.removeEventListener("abort",d),clearInterval(g),c()},d=()=>u();if(a.sheet){c();return}a.addEventListener("load",u),a.addEventListener("error",u),e?.addEventListener("abort",d,{once:!0});let f=0,g=setInterval(()=>{f+=50,a.sheet?u():f>=i&&(t?.warn(`Stylesheet ${h} did not finish loading within ${i/1e3}s; continuing with a possibly unstyled clone`),u())},50)}))}let o=n.getElementsByTagName("style");for(let a=0;a<o.length;a++){let l=o[a],c=l?.sheet;!c||!l?.textContent?.includes("@import")||pl(c)||s.push(new Promise(h=>{let u=0,d=setInterval(()=>{if(e?.aborted){clearInterval(d),h();return}u+=50;let f=l.sheet;(f&&pl(f)||u>=i)&&(u>=i&&!pl(f??null)&&t?.warn(`@import chain in an inline <style> did not finish loading within ${i/1e3}s; continuing with a possibly unstyled clone`),clearInterval(d),h())},50)}))}return s.length===0?Promise.resolve():Promise.all(s).then(()=>{})},qw=(n,t,e)=>new Promise((i,s)=>{let r=n.contentWindow;if(!r)return s("No window assigned for iframe");let o=r.document,a,l=setTimeout(()=>{a&&clearInterval(a),s(new Error(`Cloned iframe did not fire its load event within ${xf}ms`))},xf),c=()=>{a&&clearInterval(a),clearTimeout(l),s(new DOMException("The operation was aborted.","AbortError"))};r.onload=n.onload=()=>{r.onload=n.onload=null;let h=Math.ceil(gf/50),u=0;a=setInterval(()=>{u++,e?.aborted?c():o.documentElement.childNodes.length>0&&o.readyState==="complete"?(clearInterval(a),a=void 0,clearTimeout(l),i(n)):u>=h&&(clearInterval(a),a=void 0,clearTimeout(l),t?.warn(`Cloned iframe did not become ready within ${gf/1e3} seconds; continuing with a possibly incomplete document`),i(n))},50)},e&&(e.aborted?c():e.addEventListener("abort",c,{once:!0}))}),Br=n=>n.replace(/[<>&"'`\\]|[\u0000-\u001f\u007f]/g,""),$w=n=>{let t="";return n&&(t+="<!DOCTYPE ",n.name&&(t+=Br(n.name)),n.internalSubset&&(t+=" "+Br(n.internalSubset)),n.publicId?(t+=' PUBLIC "'+Br(n.publicId)+'"',n.systemId&&(t+=' "'+Br(n.systemId)+'"')):n.systemId&&(t+=' SYSTEM "'+Br(n.systemId)+'"'),t+=">"),t},Zw=(n,t,e)=>{n&&n.defaultView&&(t!==n.defaultView.pageXOffset||e!==n.defaultView.pageYOffset)&&n.defaultView.scrollTo(t,e)},Kw=([n,t,e])=>{n.scrollLeft=t,n.scrollTop=e},Jw=(n,t)=>{let e=n.ownerDocument.createElement("base");e.href=t;let i=n.getElementsByTagName("head").item(0);i?.insertBefore(e,i?.firstChild??null)},Qw=(n,t,e,i)=>{let s=Gw(t,e,i.container);if(!s.contentWindow)throw new Error("Unable to find iframe window");let r=t.defaultView.pageXOffset,o=t.defaultView.pageYOffset,a=s.contentWindow,l=a.document,c=qw(s,n.logger,i.signal).then(async()=>{i.scrolledElements.forEach(Kw),a&&a.scrollTo(e.left,e.top);let g=i.onclone,x=i.clonedReferenceElement;if(typeof x>"u")throw new Error(`Error finding the ${i.referenceElementName} in the cloned document`);return Ue(i.signal),await f,Ue(i.signal),l.fonts&&l.fonts.ready&&await l.fonts.ready,Ue(i.signal),/(AppleWebKit)/g.test(navigator.userAgent)&&(await Ww(l),Ue(i.signal)),typeof g=="function"&&await Promise.resolve().then(()=>g(l,x)),a.scrollTo(e.left,e.top),/AppleWebKit/g.test(navigator.userAgent)&&(a.scrollY!==e.top||a.scrollX!==e.left)&&(n.logger.warn("Unable to restore scroll position for cloned document"),n.adjustWindowBounds(a.scrollX-e.left,a.scrollY-e.top)),s}),h=t.baseURI;l.open();let u=$w(t.doctype)+"<html></html>";try{let g=Vw(t.defaultView),x=g?g.createHTML(u):u;l.write(x)}catch{l.write(u)}Zw(t,r,o),l.close();let d=l.adoptNode(i.documentElement);Jw(d,h),l.replaceChild(d,l.documentElement);let f=Yw(l,n.logger,i.signal);return c.catch(g=>{throw s.parentNode?.removeChild(s),g})},jw=n=>{let t=n;for(;t;){if(t.parentNode&&t.parentNode.host)return t.parentNode;let e=t.getRootNode();if(e&&e!==t.ownerDocument&&e.host)return e;t=t.parentNode}return null},Sf=class{context;options;scrolledElements;referenceElement;clonedReferenceElement;documentElement;counters;pseudoContents;slotCloner;constructor(n,t,e){if(this.context=n,this.options=e,this.scrolledElements=[],this.referenceElement=t,this.counters=new zb,this.pseudoContents=new zw(n,this.counters),this.slotCloner=new Lw((i,s)=>this.cloneNode(i,s),{ignoreElements:e.ignoreElements,copyStyles:e.copyStyles??!0,cspNonce:e.cspNonce},n),!t.ownerDocument)throw new Error("Cloned element does not have an owner document");if(!this.options.iframeContainer){let i=jw(t);i&&(this.options.iframeContainer=i)}this.documentElement=this.cloneNode(t.ownerDocument.documentElement,!1),this.appendDocumentAdoptedStyles(t.ownerDocument),this.appendPseudoHideStyles()}appendDocumentAdoptedStyles(n){if(this.options.copyStyles)return;let t=n.adoptedStyleSheets;if(!t||t.length===0)return;let e=this.documentElement.getElementsByTagName("head").item(0);if(!e)return;let i=Np(this.documentElement.ownerDocument??n,t,this.options.cspNonce);i&&e.appendChild(i)}appendPseudoHideStyles(){let n=this.documentElement.getElementsByTagName("head").item(0);Bw(n??this.documentElement,this.options.cspNonce)}toIFrame(n,t){return Qw(this.context,n,t,{documentElement:this.documentElement,clonedReferenceElement:this.clonedReferenceElement,referenceElementName:this.referenceElement.nodeName,scrolledElements:this.scrolledElements,onclone:this.options.onclone,container:this.options.iframeContainer,signal:this.options.signal})}createElementClone(n){if(Th(n,2))debugger;if(op(n))return this.createCanvasClone(n);if(sf(n))return this.createVideoClone(n);if(lp(n))return this.createStyleClone(n);let t=n.cloneNode(!1);return Mh(t)&&(Mh(n)&&n.currentSrc&&n.currentSrc!==n.src&&(t.src=n.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager")),rf(t)&&!Un(t)?this.createCustomElementClone(n,t):t}createCustomElementClone(n,t){let e=document.createElement("div");e.className=t.className,Ah(t.style,e);let i=t.attributes;for(let s=0;s<i.length;s++){let r=i.item(s);r&&r.name!=="class"&&r.name!=="style"&&e.setAttribute(r.name,r.value)}if(n.shadowRoot)try{e.attachShadow({mode:"open"})}catch(s){this.context.logger.error("Failed to attach shadow root to custom element clone:",s)}return e}createStyleClone(n){try{let e=n.sheet;if(e&&e.cssRules){let i=[].slice.call(e.cssRules,0).reduce((r,o)=>o&&typeof o.cssText=="string"?r+o.cssText:r,""),s=n.cloneNode(!1);return s.textContent=i,this.options.cspNonce&&(s.nonce=this.options.cspNonce),s}}catch(e){if(this.context.logger.error("Unable to access cssRules property",e),e.name!=="SecurityError")throw e}let t=n.cloneNode(!1);return this.options.cspNonce&&(t.nonce=this.options.cspNonce),t}createCanvasClone(n){if(this.options.inlineImages&&n.ownerDocument){let e=n.ownerDocument.createElement("img");try{return e.src=n.toDataURL(),e}catch{this.context.logger.info("Unable to inline canvas contents, canvas is tainted",n)}}let t=n.cloneNode(!1);try{t.width=n.width,t.height=n.height;let e=n.getContext("2d"),i=t.getContext("2d",{willReadFrequently:!0});if(i)if(!this.options.allowTaint&&e)i.putImageData(e.getImageData(0,0,n.width,n.height),0,0);else{let s=n.getContext("webgl2")??n.getContext("webgl");s&&s.getContextAttributes()?.preserveDrawingBuffer===!1&&this.context.logger.warn("Unable to clone WebGL context as it has preserveDrawingBuffer=false",n),i.drawImage(n,0,0)}return t}catch{this.context.logger.info("Unable to clone canvas as it is tainted",n)}return t}createVideoClone(n){let t=n.ownerDocument.createElement("canvas");t.width=n.offsetWidth,t.height=n.offsetHeight;let e=t.getContext("2d");try{return e&&(e.drawImage(n,0,0,t.width,t.height),this.options.allowTaint||e.getImageData(0,0,t.width,t.height)),t}catch{this.context.logger.info("Unable to clone video as it is tainted",n)}let i=n.ownerDocument.createElement("canvas");return i.width=n.offsetWidth,i.height=n.offsetHeight,i}appendChildNode(n,t,e){this.slotCloner.appendChildNode(n,t,e)}cloneChildNodes(n,t,e){this.slotCloner.cloneChildNodes(n,t,e)}cloneNode(n,t){if(ip(n))return(n.ownerDocument??document).createTextNode(n.data);if(!n.ownerDocument)return n.cloneNode(!1);let e=n.ownerDocument.defaultView;if(e&&es(n)&&(jr(n)||Un(n))){let i=this.createElementClone(n);i.style.transitionProperty="none";let s=e.getComputedStyle(n),r=kb(n);this.referenceElement===n&&jr(i)&&(this.clonedReferenceElement=i);let o=this.counters.parse(new Dp(this.context,s));if(r){let a=e.getComputedStyle(n,":before"),l=this.pseudoContents.resolvePseudoContent(n,i,a,0);l&&i.insertBefore(l,i.firstChild)}if(rf(n)&&(t=!0),sf(n)||this.cloneChildNodes(n,i,t),r){let a=e.getComputedStyle(n,":after"),l=this.pseudoContents.resolvePseudoContent(n,i,a,1);l&&i.appendChild(l)}return this.counters.pop(o),s&&this.options.copyStyles&&!ap(n)||t?Ah(s,i):s&&Un(n)&&Un(i)&&Ow(s,i),(n.scrollTop!==0||n.scrollLeft!==0)&&this.scrolledElements.push([i,n.scrollLeft,n.scrollTop]),(_l(n)||yl(n))&&(_l(i)||yl(i))&&(i.value=n.value),i}return n.cloneNode(!1)}static destroy(n){return n.parentNode?(n.parentNode.removeChild(n),!0):!1}},Mf=class{static normalizeElement(n,t){let e={};if(!jr(n)&&!Un(n))return e;t.animationDuration.some(s=>s>0)&&(e.animationDuration=n.style.animationDuration,n.style.animationDuration="0s"),t.transform!==null&&(e.transform=n.style.transform,n.style.transform="translate(0, 0)");let i=!1;return t.rotate!==null&&(e.rotate=n.style.rotate,n.style.rotate="0deg",i=!0),t.translate!==null&&(e.translate=n.style.translate,n.style.translate="0px",i=!0),t.scale!==null&&(e.scale=n.style.scale,n.style.scale="1",i=!0),i&&e.transform===void 0&&(e.transform=n.style.transform,n.style.transform="translate(0, 0)"),e}static restoreElement(n,t){!jr(n)&&!Un(n)||(t.animationDuration!==void 0&&(n.style.animationDuration=t.animationDuration),t.transform!==void 0&&(n.style.transform=t.transform),t.rotate!==void 0&&(n.style.rotate=t.rotate),t.translate!==void 0&&(n.style.translate=t.translate),t.scale!==void 0&&(n.style.scale=t.scale))}},t1="http://www.w3.org/2000/svg",e1="http://www.w3.org/1999/xlink",n1={x:"-10%",y:"-10%",width:"120%",height:"120%"},i1=["color-interpolation-filters","flood-color","flood-opacity","lighting-color"],s1=/^(["']?)(#[^"'\s()]+)\1$/,r1=/url\(\s*([^)]*?)\s*\)/g,Up=n=>{let t=s1.exec(n.trim());return t?t[2]:null};function o1(n,t,e){if(!t||t.indexOf("url(")===-1)return;let i=new Map,s=new Set;for(let r of t.matchAll(r1)){let o=Up(r[1]);if(!o||s.has(o))continue;s.add(o);let a=a1(n.ownerDocument,o,e);a&&i.set(o,a)}return i}function a1(n,t,e){let i=n.getElementById(t.slice(1));if(!i||i.namespaceURI!==t1||i.localName!=="filter"||!l1(i))return null;let s=c1(i,e);if(!s)return null;let r=i.cloneNode(!0);h1(i,r),r.removeAttribute("id"),r.setAttribute("filterUnits","userSpaceOnUse"),Object.keys(s).forEach(a=>r.setAttribute(a,String(s[a])));let o=Math.max(0,-s.x,-s.y,s.x+s.width-e.width,s.y+s.height-e.height);return{element:r,region:s,outset:Math.ceil(o)}}var wf=n=>n.hasAttribute("href")||n.hasAttributeNS(e1,"href");function l1(n){if(n.getAttribute("primitiveUnits")==="objectBoundingBox"||wf(n))return!1;for(let t of Array.from(n.querySelectorAll("*"))){if(t.localName==="feImage"||wf(t))return!1;for(let e of["x","y","width","height"])if((t.getAttribute(e)??"").indexOf("%")!==-1)return!1}return!0}function c1(n,t){let e=n.getAttribute("filterUnits")!=="userSpaceOnUse",i=(l,c)=>{let h=(n.getAttribute(l)??(e?n1[l]:"")).trim();if(h==="")return null;let u=h.endsWith("%"),d=Number(u?h.slice(0,-1):h.replace(/px$/,""));return Number.isFinite(d)?e?(u?d/100:d)*c:u?null:d:null},s=i("x",t.width),r=i("y",t.height),o=i("width",t.width),a=i("height",t.height);return s===null||r===null||o===null||a===null||o<=0||a<=0?null:{x:s,y:r,width:o,height:a}}function h1(n,t){let e=n.ownerDocument.defaultView;if(!e)return;let i=[n,...Array.from(n.querySelectorAll("*"))],s=[t,...Array.from(t.querySelectorAll("*"))];i.forEach((r,o)=>{let a=e.getComputedStyle(r);for(let l of i1){let c=a.getPropertyValue(l);c&&s[o]?.setAttribute(l,c)}})}var Kn=class{context;styles;textNodes=[];elements=[];bounds;legendBounds;filterReferences;createsStackingContext=!1;createsRealStackingContext=!1;isListOwner=!1;debugRender=!1;originalStyles;originalElement;constructor(n,t,e={}){if(this.context=n,Th(t,3))debugger;if(this.styles=new Tw(n,n.config.window.getComputedStyle(t,null)),e.normalizeDom!==!1&&(jr(t)||Un(t))&&(this.originalStyles=Mf.normalizeElement(t,this.styles),this.originalElement=t),this.bounds=Qr(this.context,t),t.tagName==="FIELDSET"){let i=t.querySelector(":scope > legend");if(i){let s=Qr(this.context,i);this.legendBounds=s;let r=s.top+s.height/2-this.styles.borderTopWidth/2;this.bounds=new Ee(this.bounds.left,r,this.bounds.width,this.bounds.height-(r-this.bounds.top))}}this.filterReferences=o1(t,this.styles.filter,this.bounds),Th(t,4)&&(this.debugRender=!0)}restore(){this.originalStyles&&this.originalElement&&(Mf.restoreElement(this.originalElement,this.originalStyles),this.originalStyles=void 0,this.originalElement=void 0)}restoreTree(){this.restore();for(let n of this.elements)n.restoreTree()}},u1=n=>{if(n.createRange){let e=n.createRange();if(e.getBoundingClientRect){let i=n.createElement("boundtest");i.style.height="123px",i.style.display="block",n.body.appendChild(i),e.selectNode(i);let s=e.getBoundingClientRect(),r=Math.round(s.height);if(n.body.removeChild(i),r===123)return!0}}return!1},d1=()=>typeof new Image().crossOrigin<"u",f1=n=>{let t=new Image,e=n.createElement("canvas"),i=e.getContext("2d");if(!i)return!1;t.src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>";try{i.drawImage(t,0,0),e.toDataURL()}catch{return!1}return!0},p1=(n,t,e,i,s)=>{let r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg"),a=document.createElementNS(r,"foreignObject");return o.setAttributeNS(null,"width",n.toString()),o.setAttributeNS(null,"height",t.toString()),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.setAttributeNS(null,"x",e.toString()),a.setAttributeNS(null,"y",i.toString()),a.setAttributeNS(null,"externalResourcesRequired","true"),o.appendChild(a),a.appendChild(s),o},m1=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(n))}`}),is={get SUPPORT_RANGE_BOUNDS(){"use strict";let n=u1(document);return Object.defineProperty(is,"SUPPORT_RANGE_BOUNDS",{value:n}),n},get SUPPORT_SVG_DRAWING(){"use strict";let n=f1(document);return Object.defineProperty(is,"SUPPORT_SVG_DRAWING",{value:n}),n},get SUPPORT_CORS_IMAGES(){"use strict";let n=d1();return Object.defineProperty(is,"SUPPORT_CORS_IMAGES",{value:n}),n}},Ri=class{text;bounds;constructor(n,t){this.text=n,this.bounds=t}},g1=(n,t,e,i)=>{let s=y1(t,e),r=[],o=0;return s.forEach(a=>{if(e.textDecorationLine.length||a.trim().length>0)if(is.SUPPORT_RANGE_BOUNDS){let l=Ef(i,o,a.length).getClientRects();if(l.length>1){let c=Ci(a),h=0;c.forEach(u=>{r.push(new Ri(u,Ee.fromDOMRectList(n,Ef(i,h+o,u.length).getClientRects()))),h+=u.length})}else r.push(new Ri(a,Ee.fromDOMRectList(n,l)))}else{let l=i.splitText(a.length);r.push(new Ri(a,x1(n,i))),i=l}else is.SUPPORT_RANGE_BOUNDS||(i=i.splitText(a.length));o+=a.length}),r},x1=(n,t)=>{let e=t.ownerDocument;if(e){let i=e.createElement("html2canvaswrapper");i.appendChild(t.cloneNode(!0));let s=t.parentNode;if(s){s.replaceChild(i,t);let r=Qr(n,i);return i.firstChild&&s.replaceChild(i.firstChild,i),r}}return Ee.EMPTY},Ef=(n,t,e)=>{let i=n.ownerDocument;if(!i)throw new Error("Node has no owner document");let s=i.createRange();return s.setStart(n,t),s.setEnd(n,t+e),s},Tf=new Map,Fp=n=>{let t=Tf.get(n);return t||(t=new Intl.Segmenter(void 0,{granularity:n}),Tf.set(n,t)),t},Ci=n=>Array.from(Fp("grapheme").segment(n),t=>t.segment),_1=n=>Array.from(Fp("word").segment(n),t=>t.segment),y1=(n,t)=>$r(t.writingMode)||t.letterSpacing!==0?Ci(n):_1(n),v1=class{text;textBounds;constructor(n,t,e){this.text=b1(t.data,e.textTransform),this.text.length!==t.data.length&&(t.data=this.text),this.textBounds=g1(n,this.text,e,t)}},b1=(n,t)=>{switch(t){case 1:return n.toLowerCase();case 3:return n.replace(S1,M1);case 2:return n.toUpperCase();default:return n}},S1=/(^|\s|:|-|\(|\))([a-z])/g,M1=(n,t,e)=>n.length>0?t+e.toUpperCase():n,Bp=class extends Kn{src;intrinsicWidth;intrinsicHeight;constructor(n,t,e={}){super(n,t,e),this.src=t.currentSrc||t.src,this.intrinsicWidth=t.naturalWidth,this.intrinsicHeight=t.naturalHeight,this.context.cache.addImage(this.src)}},kp=class extends Kn{canvas;intrinsicWidth;intrinsicHeight;constructor(n,t,e={}){super(n,t,e),this.canvas=t,this.intrinsicWidth=t.width,this.intrinsicHeight=t.height}},w1=["position","inset","top","right","bottom","left","inset-inline","inset-inline-start","inset-inline-end","inset-block","inset-block-start","inset-block-end","margin","margin-top","margin-right","margin-bottom","margin-left","margin-inline","margin-inline-start","margin-inline-end","margin-block","margin-block-start","margin-block-end"],E1=(n,t)=>{let e=t.getAttribute("style");w1.forEach(s=>t.style.removeProperty(s));let i=n.serializeToString(t);return e===null?t.removeAttribute("style"):t.setAttribute("style",e),i},zp=class extends Kn{svg;intrinsicWidth;intrinsicHeight;constructor(n,t,e={}){super(n,t,e);let i=new XMLSerializer,s=Qr(n,t);t.setAttribute("width",`${s.width}px`),t.setAttribute("height",`${s.height}px`),this.svg=`data:image/svg+xml,${encodeURIComponent(E1(i,t))}`,this.intrinsicWidth=t.width.baseVal.value,this.intrinsicHeight=t.height.baseVal.value,this.context.cache.addImage(this.svg)}},Vp=class extends Kn{value;constructor(n,t,e={}){super(n,t,e),this.value=t.value}},Ih=class extends Kn{start;reversed;constructor(n,t,e={}){super(n,t,e),this.start=t.start,this.reversed=typeof t.reversed=="boolean"&&t.reversed===!0}},T1=[{type:15,flags:0,unit:"px",number:3}],A1=[{type:16,flags:0,number:50}],C1=n=>n.width>n.height?new Ee(n.left+(n.width-n.height)/2,n.top,n.height,n.height):n.width<n.height?new Ee(n.left,n.top+(n.height-n.width)/2,n.width,n.width):n,R1=n=>{let t=n.type==="password"?new Array(n.value.length+1).join("\u2022"):n.value;return t.length===0?n.placeholder||"":t},I1=n=>n.value.length===0&&!!n.placeholder,P1="checkbox",L1="radio",D1=1970632191,Xs=class extends Kn{type;checked;value;isPlaceholder;constructor(n,t,e={}){switch(super(n,t,e),this.type=t.type.toLowerCase(),this.checked=t.checked,this.value=R1(t),this.isPlaceholder=I1(t),(this.type==="checkbox"||this.type==="radio")&&(this.styles.backgroundColor=3739148031,this.styles.borderTopColor=this.styles.borderRightColor=this.styles.borderBottomColor=this.styles.borderLeftColor=2779096575,this.styles.borderTopWidth=this.styles.borderRightWidth=this.styles.borderBottomWidth=this.styles.borderLeftWidth=1,this.styles.borderTopStyle=this.styles.borderRightStyle=this.styles.borderBottomStyle=this.styles.borderLeftStyle=1,this.styles.backgroundClip=[0],this.styles.backgroundOrigin=[0],this.bounds=C1(this.bounds)),this.type){case P1:this.styles.borderTopRightRadius=this.styles.borderTopLeftRadius=this.styles.borderBottomRightRadius=this.styles.borderBottomLeftRadius=T1;break;case L1:this.styles.borderTopRightRadius=this.styles.borderTopLeftRadius=this.styles.borderBottomRightRadius=this.styles.borderBottomLeftRadius=A1}}},Gp=class extends Kn{value;constructor(n,t,e={}){super(n,t,e);let i=t.options[t.selectedIndex||0];this.value=i&&i.text||""}},Hp=class extends Kn{value;constructor(n,t,e={}){super(n,t,e),this.value=t.value}},Wp=class extends Kn{src;width;height;tree;backgroundColor;parseTreeFn;constructor(n,t,e,i={}){super(n,t,i),this.src=t.src,this.width=parseInt(t.width,10)||0,this.height=parseInt(t.height,10)||0,this.backgroundColor=this.styles.backgroundColor,this.parseTreeFn=e;try{let s=t.contentWindow,r=s?.document;if(s&&r&&r.documentElement&&this.parseTreeFn){this.tree=this.parseTreeFn(n,r.documentElement);let o=Ys(n,s.getComputedStyle(r.documentElement).backgroundColor),a=r.body?Ys(n,s.getComputedStyle(r.body).backgroundColor):0;this.backgroundColor=On(o)?On(a)?this.styles.backgroundColor:a:o}}catch(s){let r=s instanceof Error?s:new Error(String(s));this.context.logger.warn(`Unable to render iframe content${this.src?` from ${this.src}`:""}: ${r.message}`),this.context.onError?.(r)}}},N1=["OL","UL","MENU"],Ph=(n,t,e,i,s=1,r={})=>{for(let o=t.firstChild,a;o;o=a)a=o.nextSibling,Xp(n,o,e,i,s,r)},Xp=(n,t,e,i,s=1,r={})=>{if(ip(t)&&t.data.length>0){let o=new v1(n,t,e.styles);if(s!==1){let a=e.bounds.left,l=e.bounds.top;o.textBounds=o.textBounds.map(c=>new Ri(c.text,new Ee(a+(c.bounds.left-a)/s,l+(c.bounds.top-l)/s,c.bounds.width/s,c.bounds.height/s)))}e.textNodes.push(o)}else if(es(t))if(Gr(t)&&t.assignedNodes)t.assignedNodes().forEach(o=>Xp(n,o,e,i,s,r));else{let o=Yp(n,t,r),a=o.styles.zoom||1;if(a!==1&&(o.bounds=new Ee(o.bounds.left,o.bounds.top,o.bounds.width/a,o.bounds.height/a)),o.styles.isVisible()){O1(t,o,i)?o.createsRealStackingContext=!0:U1(o.styles)&&(o.createsStackingContext=!0),N1.indexOf(t.tagName)!==-1&&(o.isListOwner=!0),e.elements.push(o);let l=s*(o.styles.zoom||1);t.shadowRoot?Ph(n,t.shadowRoot,o,i,l,r):!_l(t)&&!sp(t)&&!yl(t)&&Ph(n,t,o,i,l,r)}}},Yp=(n,t,e={})=>Mh(t)?new Bp(n,t,e):op(t)?new kp(n,t,e):sp(t)?new zp(n,t,e):Ub(t)?new Vp(n,t,e):Fb(t)?new Ih(n,t,e):Db(t)?new Xs(n,t,e):yl(t)?new Gp(n,t,e):_l(t)?new Hp(n,t,e):ap(t)?new Wp(n,t,(i,s)=>qp(i,s,e),e):new Kn(n,t,e),qp=(n,t,e={})=>{let i=Yp(n,t,e);return i.createsRealStackingContext=!0,Ph(n,t,i,i,1,e),i},O1=(n,t,e)=>t.styles.isPositionedWithZIndex()||t.styles.opacity<1||!!t.styles.filter||!!t.styles.backdropFilter||t.styles.maskImage.length>0||!!t.styles.webkitBoxReflect||t.styles.isolation===1||t.styles.willChange===1||t.styles.contain===1||t.styles.isTransformed()||rp(n)&&e.styles.isTransparent(),U1=n=>n.isPositioned()||n.isFloating()||n.mixBlendMode!==be.NORMAL?!0:Oe(n.display,268435456)||Oe(n.display,33554432)||Oe(n.display,536870912)||Oe(n.display,134217728),Af=(n,t)=>n.length===t.length?n.some((e,i)=>e===t[i]):!1,Sl=(n,t,e,i,s)=>n.map((r,o)=>{switch(o){case 0:return r.add(t,e);case 1:return r.add(t+i,e);case 2:return r.add(t+i,e+s);case 3:return r.add(t,e+s)}return r}),bt=class $p{type;x;y;constructor(t,e){this.type=0,this.x=t,this.y=e}add(t,e){return new $p(this.x+t,this.y+e)}},Fs=(n,t,e)=>new bt(n.x+(t.x-n.x)*e,n.y+(t.y-n.y)*e),Hr=class Wr{type;start;startControl;endControl;end;constructor(t,e,i,s){this.type=1,this.start=t,this.startControl=e,this.endControl=i,this.end=s}subdivide(t,e){let i=Fs(this.start,this.startControl,t),s=Fs(this.startControl,this.endControl,t),r=Fs(this.endControl,this.end,t),o=Fs(i,s,t),a=Fs(s,r,t),l=Fs(o,a,t);return e?new Wr(this.start,i,o,l):new Wr(l,a,r,this.end)}add(t,e){return new Wr(this.start.add(t,e),this.startControl.add(t,e),this.endControl.add(t,e),this.end.add(t,e))}reverse(){return new Wr(this.end,this.endControl,this.startControl,this.start)}},je=n=>n.type===1,F1=class{topLeftBorderDoubleOuterBox;topRightBorderDoubleOuterBox;bottomRightBorderDoubleOuterBox;bottomLeftBorderDoubleOuterBox;topLeftBorderDoubleInnerBox;topRightBorderDoubleInnerBox;bottomRightBorderDoubleInnerBox;bottomLeftBorderDoubleInnerBox;topLeftBorderStroke;topRightBorderStroke;bottomRightBorderStroke;bottomLeftBorderStroke;topLeftBorderBox;topRightBorderBox;bottomRightBorderBox;bottomLeftBorderBox;topLeftPaddingBox;topRightPaddingBox;bottomRightPaddingBox;bottomLeftPaddingBox;topLeftContentBox;topRightContentBox;bottomRightContentBox;bottomLeftContentBox;constructor(n){let t=n.styles,e=n.bounds,[i,s]=Vr(t.borderTopLeftRadius,e.width,e.height),[r,o]=Vr(t.borderTopRightRadius,e.width,e.height),[a,l]=Vr(t.borderBottomRightRadius,e.width,e.height),[c,h]=Vr(t.borderBottomLeftRadius,e.width,e.height),u=[];u.push((i+r)/e.width),u.push((c+a)/e.width),u.push((s+h)/e.height),u.push((o+l)/e.height);let d=Math.max(...u);d>1&&(i/=d,s/=d,r/=d,o/=d,a/=d,l/=d,c/=d,h/=d);let f=e.width-r,g=e.height-l,x=e.width-a,p=e.height-h,m=t.borderTopWidth,y=t.borderRightWidth,M=t.borderBottomWidth,v=t.borderLeftWidth,E=_t(t.paddingTop,n.bounds.width),T=_t(t.paddingRight,n.bounds.width),_=_t(t.paddingBottom,n.bounds.width),w=_t(t.paddingLeft,n.bounds.width);this.topLeftBorderDoubleOuterBox=i>0||s>0?fe(e.left+v/3,e.top+m/3,i-v/3,s-m/3,0):new bt(e.left+v/3,e.top+m/3),this.topRightBorderDoubleOuterBox=r>0||o>0?fe(e.left+f,e.top+m/3,r-y/3,o-m/3,1):new bt(e.left+e.width-y/3,e.top+m/3),this.bottomRightBorderDoubleOuterBox=a>0||l>0?fe(e.left+x,e.top+g,a-y/3,l-M/3,2):new bt(e.left+e.width-y/3,e.top+e.height-M/3),this.bottomLeftBorderDoubleOuterBox=c>0||h>0?fe(e.left+v/3,e.top+p,c-v/3,h-M/3,3):new bt(e.left+v/3,e.top+e.height-M/3),this.topLeftBorderDoubleInnerBox=i>0||s>0?fe(e.left+v*2/3,e.top+m*2/3,i-v*2/3,s-m*2/3,0):new bt(e.left+v*2/3,e.top+m*2/3),this.topRightBorderDoubleInnerBox=r>0||o>0?fe(e.left+f,e.top+m*2/3,r-y*2/3,o-m*2/3,1):new bt(e.left+e.width-y*2/3,e.top+m*2/3),this.bottomRightBorderDoubleInnerBox=a>0||l>0?fe(e.left+x,e.top+g,a-y*2/3,l-M*2/3,2):new bt(e.left+e.width-y*2/3,e.top+e.height-M*2/3),this.bottomLeftBorderDoubleInnerBox=c>0||h>0?fe(e.left+v*2/3,e.top+p,c-v*2/3,h-M*2/3,3):new bt(e.left+v*2/3,e.top+e.height-M*2/3),this.topLeftBorderStroke=i>0||s>0?fe(e.left+v/2,e.top+m/2,i-v/2,s-m/2,0):new bt(e.left+v/2,e.top+m/2),this.topRightBorderStroke=r>0||o>0?fe(e.left+f,e.top+m/2,r-y/2,o-m/2,1):new bt(e.left+e.width-y/2,e.top+m/2),this.bottomRightBorderStroke=a>0||l>0?fe(e.left+x,e.top+g,a-y/2,l-M/2,2):new bt(e.left+e.width-y/2,e.top+e.height-M/2),this.bottomLeftBorderStroke=c>0||h>0?fe(e.left+v/2,e.top+p,c-v/2,h-M/2,3):new bt(e.left+v/2,e.top+e.height-M/2),this.topLeftBorderBox=i>0||s>0?fe(e.left,e.top,i,s,0):new bt(e.left,e.top),this.topRightBorderBox=r>0||o>0?fe(e.left+f,e.top,r,o,1):new bt(e.left+e.width,e.top),this.bottomRightBorderBox=a>0||l>0?fe(e.left+x,e.top+g,a,l,2):new bt(e.left+e.width,e.top+e.height),this.bottomLeftBorderBox=c>0||h>0?fe(e.left,e.top+p,c,h,3):new bt(e.left,e.top+e.height),this.topLeftPaddingBox=i>0||s>0?fe(e.left+v,e.top+m,Math.max(0,i-v),Math.max(0,s-m),0):new bt(e.left+v,e.top+m),this.topRightPaddingBox=r>0||o>0?fe(e.left+Math.min(f,e.width-y),e.top+m,f>e.width+y?0:Math.max(0,r-y),Math.max(0,o-m),1):new bt(e.left+e.width-y,e.top+m),this.bottomRightPaddingBox=a>0||l>0?fe(e.left+Math.min(x,e.width-v),e.top+Math.min(g,e.height-M),Math.max(0,a-y),Math.max(0,l-M),2):new bt(e.left+e.width-y,e.top+e.height-M),this.bottomLeftPaddingBox=c>0||h>0?fe(e.left+v,e.top+Math.min(p,e.height-M),Math.max(0,c-v),Math.max(0,h-M),3):new bt(e.left+v,e.top+e.height-M),this.topLeftContentBox=i>0||s>0?fe(e.left+v+w,e.top+m+E,Math.max(0,i-(v+w)),Math.max(0,s-(m+E)),0):new bt(e.left+v+w,e.top+m+E),this.topRightContentBox=r>0||o>0?fe(e.left+Math.min(f,e.width+v+w),e.top+m+E,f>e.width+v+w?0:r-v+w,o-(m+E),1):new bt(e.left+e.width-(y+T),e.top+m+E),this.bottomRightContentBox=a>0||l>0?fe(e.left+Math.min(x,e.width-(v+w)),e.top+Math.min(g,e.height+m+E),Math.max(0,a-(y+T)),l-(M+_),2):new bt(e.left+e.width-(y+T),e.top+e.height-(M+_)),this.bottomLeftContentBox=c>0||h>0?fe(e.left+v+w,e.top+p,Math.max(0,c-(v+w)),h-(M+_),3):new bt(e.left+v+w,e.top+e.height-(M+_))}},fe=(n,t,e,i,s)=>{let r=4*((Math.sqrt(2)-1)/3),o=e*r,a=i*r,l=n+e,c=t+i;switch(s){case 0:return new Hr(new bt(n,c),new bt(n,c-a),new bt(l-o,t),new bt(l,t));case 1:return new Hr(new bt(n,t),new bt(n+o,t),new bt(l,c-a),new bt(l,c));case 2:return new Hr(new bt(l,t),new bt(l,t+a),new bt(n+o,c),new bt(n,c));default:return new Hr(new bt(l,c),new bt(l-o,c),new bt(n,t+a),new bt(n,t))}},$n=n=>[n.topLeftBorderBox,n.topRightBorderBox,n.bottomRightBorderBox,n.bottomLeftBorderBox],B1=n=>[n.topLeftContentBox,n.topRightContentBox,n.bottomRightContentBox,n.bottomLeftContentBox],Li=n=>[n.topLeftPaddingBox,n.topRightPaddingBox,n.bottomRightPaddingBox,n.bottomLeftPaddingBox],kr=class{offsetX;offsetY;matrix;type=0;target=6;constructor(n,t,e){this.offsetX=n,this.offsetY=t,this.matrix=e}},rl=class{path;target;type=1;constructor(n,t){this.path=n,this.target=t}},k1=class{opacity;type=2;target=6;constructor(n){this.opacity=n}},Bs=class{applyClip;type=3;target=6;constructor(n){this.applyClip=n}},z1={[be.NORMAL]:"source-over",[be.MULTIPLY]:"multiply",[be.SCREEN]:"screen",[be.OVERLAY]:"overlay",[be.DARKEN]:"darken",[be.LIGHTEN]:"lighten",[be.COLOR_DODGE]:"color-dodge",[be.COLOR_BURN]:"color-burn",[be.HARD_LIGHT]:"hard-light",[be.SOFT_LIGHT]:"soft-light",[be.DIFFERENCE]:"difference",[be.EXCLUSION]:"exclusion",[be.HUE]:"hue",[be.SATURATION]:"saturation",[be.COLOR]:"color",[be.LUMINOSITY]:"luminosity"},V1=class{mixBlendMode;type=4;target=6;compositeOperation;constructor(n){this.mixBlendMode=n,this.compositeOperation=z1[n]}},G1=class Ws{type=5;target=6;safeFilterString;shadow;constructor(t){let e=Ws.parseDropShadow(t);this.shadow=e.shadow,this.safeFilterString=e.safeFilterString}static parseDropShadow(t){if(!t)return{safeFilterString:""};let e=Ws.findDropShadows(t);if(e.length===0)return{safeFilterString:t};let i=Ws.parseDropShadowBody(N(e,0).body),s="",r=0;for(let o of e)s+=t.slice(r,o.start),r=o.end;return s+=t.slice(r),{shadow:i,safeFilterString:s.replace(/\s+/g," ").trim()}}static findDropShadows(t){let e=[],i=/drop-shadow\(/gi,s;for(;(s=i.exec(t))!==null;){let r=s.index+12-1,o=s.index,a=1,l=r+1;for(;l<t.length&&a>0;){let h=t[l]??"";h==="("?a++:h===")"&&a--,l++}if(a!==0)break;let c=t.slice(r+1,l-1);e.push({body:c,start:o,end:l})}return e}static parseDropShadowBody(t){let e=Ws.tokenizeFilterArgs(t.trim()),i=[],s;for(let r of e)Ws.isCSSLength(r)?i.push(parseFloat(r)):r&&(s=r);if(!(i.length<2||i.length>3))return{offsetX:N(i,0),offsetY:N(i,1),blur:i.length>2?N(i,2):0,color:s??"rgba(0,0,0,1)"}}static tokenizeFilterArgs(t){let e=[],i="",s=0;for(let r=0;r<t.length;r++){let o=t[r]??"";o==="("?(s++,i+=o):o===")"?(s--,i+=o):/\s/.test(o)?s>0?i+=o:i&&(e.push(i),i=""):i+=o}return i&&e.push(i),e}static isCSSLength(t){return/^-?[\d.]+(px|em|rem|pt|cm|mm|in|pc|ex|ch|vw|vh|vmin|vmax|%)?$/i.test(t)}},Zr=n=>n.type===0,Ml=n=>n.type===1,Vh=n=>n.type===2,Cf=n=>n.type===3,Gh=n=>n.type===4,Hh=n=>n.type===5,Zp=class{element;negativeZIndex;zeroOrAutoZIndexOrTransformedOrOpacity;positiveZIndex;nonPositionedFloats;nonPositionedInlineLevel;inlineLevel;nonInlineLevel;constructor(n){this.element=n,this.inlineLevel=[],this.nonInlineLevel=[],this.negativeZIndex=[],this.zeroOrAutoZIndexOrTransformedOrOpacity=[],this.positiveZIndex=[],this.nonPositionedFloats=[],this.nonPositionedInlineLevel=[]}},Kp=class{container;parent;effects=[];curves;listValue;plainEffectsCache=null;constructor(n,t){if(this.container=n,this.parent=t,this.curves=new F1(this.container),this.container.styles.opacity<1&&this.effects.push(new k1(this.container.styles.opacity)),this.container.styles.translate!==null){let e=this.container.styles.transformOrigin,i=this.container.bounds.left+_t(e[0],this.container.bounds.width),s=this.container.bounds.top+_t(e[1],this.container.bounds.height),[r,o]=this.container.styles.translate,a=_t(r,this.container.bounds.width),l=_t(o,this.container.bounds.height);this.effects.push(new kr(i,s,[1,0,0,1,a,l]))}if(this.container.styles.rotate!==null){let e=this.container.styles.transformOrigin,i=this.container.bounds.left+_t(e[0],this.container.bounds.width),s=this.container.bounds.top+_t(e[1],this.container.bounds.height),r=this.container.styles.rotate*Math.PI/180,o=Math.cos(r),a=Math.sin(r),l=[o,a,-a,o,0,0];this.effects.push(new kr(i,s,l))}if(this.container.styles.scale!==null){let e=this.container.styles.transformOrigin,i=this.container.bounds.left+_t(e[0],this.container.bounds.width),s=this.container.bounds.top+_t(e[1],this.container.bounds.height),[r,o]=this.container.styles.scale;this.effects.push(new kr(i,s,[r,0,0,o,0,0]))}if(this.container.styles.transform!==null){let e=this.container.styles.transformOrigin,i=this.container.bounds.left+_t(e[0],this.container.bounds.width),s=this.container.bounds.top+_t(e[1],this.container.bounds.height),r=this.container.styles.transform;this.effects.push(new kr(i,s,r))}if(Rf(this.container.styles)){let e=$n(this.curves),i=Li(this.curves);Af(e,i)?this.effects.push(new rl(e,6)):(this.effects.push(new rl(e,2)),this.effects.push(new rl(i,4)))}if(this.container.styles.clipPath.type!==0){let e=H1(this.container.styles.clipPath,this.container.bounds);e&&this.effects.push(e)}if(this.container.styles.mixBlendMode!==be.NORMAL&&this.effects.push(new V1(this.container.styles.mixBlendMode)),this.container.styles.filter!==null&&this.effects.push(new G1(this.container.styles.filter)),this.container.styles.zoom!==1){let e=this.container.bounds.left,i=this.container.bounds.top,s=this.container.styles.zoom,r=[s,0,0,s,0,0];this.effects.push(new kr(e,i,r))}}getEffects(n,t){if(!t){let e=this.plainEffectsCache;e||(e=new Map,this.plainEffectsCache=e);let i=e.get(n);return i||(i=this.computeEffects(n),e.set(n,i)),i}return this.computeEffects(n,t)}computeEffects(n,t){let e=[2,3].indexOf(this.container.styles.position)===-1,i=this===t?null:this.parent,s=o=>o.effects.filter(a=>o!==t||!Hh(a)&&!Vh(a)&&!Gh(a)),r=s(this);for(;i;){let o=s(i).filter(a=>!Ml(a));if(e||i.container.styles.position!==0||!i.parent){if(e=[2,3].indexOf(i.container.styles.position)===-1,Rf(i.container.styles)){let a=$n(i.curves),l=Li(i.curves);Af(a,l)||r.unshift(new rl(l,6))}r.unshift(...o)}else r.unshift(...o);i=i===t?null:i.parent}return r.filter(o=>Oe(o.target,n))}},Rf=n=>n.overflowX!==0||n.overflowY!==0,If=(n,t,e,i,s)=>n==="closest-side"?Math.min(t-e,i-t):n==="farthest-side"?Math.max(t-e,i-t):_t(n,s),H1=(n,t)=>{let{left:e,top:i,width:s,height:r}=t;switch(n.type){case 1:{let o=_t(n.left,s),a=_t(n.top,r),l=e+o,c=i+a,h=Math.max(0,s-o-_t(n.right,s)),u=Math.max(0,r-a-_t(n.bottom,r));return new Bs(d=>{d.beginPath(),d.rect(l,c,h,u),d.clip()})}case 2:{let o=e+_t(n.cx,s),a=i+_t(n.cy,r),l;return n.radius==="closest-side"?l=Math.min(o-e,a-i,e+s-o,i+r-a):n.radius==="farthest-side"?l=Math.max(o-e,a-i,e+s-o,i+r-a):l=_t(n.radius,Math.sqrt(s*s+r*r)/Math.SQRT2),new Bs(c=>{c.beginPath(),c.arc(o,a,Math.max(0,l),0,Math.PI*2),c.clip()})}case 3:{let o=e+_t(n.cx,s),a=i+_t(n.cy,r),l=If(n.rx,o,e,e+s,s),c=If(n.ry,a,i,i+r,r);return new Bs(h=>{h.beginPath(),h.ellipse(o,a,Math.max(0,l),Math.max(0,c),0,0,Math.PI*2),h.clip()})}case 4:{let o=n.points.map(([a,l])=>[e+_t(a,s),i+_t(l,r)]);return new Bs(a=>{if(a.beginPath(),o.length>0){a.moveTo(N(N(o,0),0),N(N(o,0),1));for(let l=1;l<o.length;l++)a.lineTo(N(N(o,l),0),N(N(o,l),1));a.closePath()}a.clip()})}case 5:{let{d:o}=n,a=null;return new Bs(l=>{try{a||(a=new Path2D(o));let c=l.getTransform();l.translate(e,i),l.clip(a),l.setTransform(c)}catch{}})}case 6:{let o=e+_t(n.x,s),a=i+_t(n.y,r),l=Math.max(0,_t(n.width,s)),c=Math.max(0,_t(n.height,r));return new Bs(h=>{h.beginPath(),h.rect(o,a,l,c),h.clip()})}case 0:return null;default:return null}},Lh=(n,t,e,i)=>{n.container.elements.forEach(s=>{let r=s.createsRealStackingContext,o=s.createsStackingContext,a=new Kp(s,n);Oe(s.styles.display,2048)&&i.push(a);let l=s.isListOwner?[]:i;if(r||o){let c=r||s.styles.isPositioned()?e:t,h=new Zp(a);if(r||s.styles.isPositioned()||s.styles.opacity<1||s.styles.isTransformed()){let u=s.styles.zIndex.order;if(u<0){let d=0;c.negativeZIndex.some((f,g)=>u>=f.element.container.styles.zIndex.order?(d=g+1,!1):d>0),c.negativeZIndex.splice(d,0,h)}else if(u>0){let d=0;c.positiveZIndex.some((f,g)=>u>=f.element.container.styles.zIndex.order?(d=g+1,!1):d>0),c.positiveZIndex.splice(d,0,h)}else c.zeroOrAutoZIndexOrTransformedOrOpacity.push(h)}else s.styles.isFloating()?c.nonPositionedFloats.push(h):c.nonPositionedInlineLevel.push(h);Lh(a,h,r?h:e,l)}else s.styles.isInlineLevel()?t.inlineLevel.push(a):t.nonInlineLevel.push(a),Lh(a,t,e,l);s.isListOwner&&Jp(s,l)})},Jp=(n,t)=>{let e=n instanceof Ih?n.start:1,i=n instanceof Ih?n.reversed:!1;for(let s=0;s<t.length;s++){let r=N(t,s);r.container instanceof Vp&&typeof r.container.value=="number"&&r.container.value!==0&&(e=r.container.value),r.listValue=to(e,r.container.styles.listStyleType,!0),e+=i?-1:1}},W1=n=>{let t=new Kp(n,null),e=new Zp(t),i=[];return Lh(t,e,e,i),Jp(t.container,i),e},Qp=n=>Math.min(1,Math.max(0,n)),qs=n=>{let t=N(n,0),e=N(n,n.length-1);if(e.stop-t.stop<1e-6)return null;let i=Math.max(e.stop-t.stop,.01),s=[],r=Math.ceil(1/i);for(let a=0;a<r;a++)for(let l of n){let c=a*i+(l.stop-t.stop);if(c>1)break;s.push({stop:c,color:Vt(l.color)})}let o=s[s.length-1];return(!o||o.stop<1)&&s.push({stop:1,color:Vt(e.color)}),s},wl=n=>n.map(t=>({stop:Qp(t.stop),color:Vt(t.color)})),El=(n,t,e,i,s=!1)=>{let r=Nn(i,t),o=N(r,r.length-1),a=Vt(o.color),l=n.createElement("canvas");l.width=Math.max(1,Math.ceil(t*2)),l.height=Math.max(1,Math.ceil(e*2));let c=l.getContext("2d");if(!c)return null;let h;if(s){let d=qs(r);if(!d)return c.fillStyle=a,c.fillRect(0,0,l.width,l.height),{canvas:l,lastColor:a,rx:t,ry:e};h=d}else h=wl(r);let u=c.createRadialGradient(t,t,0,t,t,t);return h.forEach(d=>u.addColorStop(Qp(d.stop),d.color)),c.fillStyle=u,t!==e&&c.scale(1,e/t),c.fillRect(0,0,t*2,t*2),{canvas:l,lastColor:a,rx:t,ry:e}},er=n=>{let t=n.bounds,e=n.styles;return t.add(e.borderLeftWidth,e.borderTopWidth,-(e.borderRightWidth+e.borderLeftWidth),-(e.borderTopWidth+e.borderBottomWidth))},eo=n=>{let t=n.styles,e=n.bounds,i=_t(t.paddingLeft,e.width),s=_t(t.paddingRight,e.width),r=_t(t.paddingTop,e.width),o=_t(t.paddingBottom,e.width);return e.add(i+t.borderLeftWidth,r+t.borderTopWidth,-(t.borderRightWidth+t.borderLeftWidth+i+s),-(t.borderTopWidth+t.borderBottomWidth+r+o))},X1=(n,t)=>n===0?t.bounds:n===2?eo(t):er(t),Y1=(n,t)=>n===0?t.bounds:n===2?eo(t):er(t),Ji=(n,t,e)=>{let i=X1(ts(n.styles.backgroundOrigin,t),n),s=Y1(ts(n.styles.backgroundClip,t),n),r=q1(ts(n.styles.backgroundSize,t),e,i),[o,a]=r,l=Vr(ts(n.styles.backgroundPosition,t),i.width-o,i.height-a),c=$1(ts(n.styles.backgroundRepeat,t),l,r,i,s),h=Math.round(i.left+l[0]),u=Math.round(i.top+l[1]);return o=Math.max(1,o),a=Math.max(1,a),[c,h,u,o,a]},ks=n=>wt(n)&&n.value==="auto",ol=n=>typeof n=="number",q1=(n,[t,e,i],s)=>{let[r,o]=n;if(!r)return[0,0];if(Jt(r)&&o&&Jt(o))return[_t(r,s.width),_t(o,s.height)];let a=ol(i);if(wt(r)&&(r.value==="contain"||r.value==="cover"))return ol(i)?s.width/s.height<i!=(r.value==="cover")?[s.width,s.width/i]:[s.height*i,s.height]:[s.width,s.height];let l=ol(t),c=ol(e),h=l||c;if(ks(r)&&(!o||ks(o)))return l&&c?[t,e]:!a&&!h?[s.width,s.height]:h&&a?[l?t:e*i,c?e:t/i]:[l?t:s.width,c?e:s.height];if(a){let f=0,g=0;return Jt(r)?f=_t(r,s.width):o&&Jt(o)&&(g=_t(o,s.height)),ks(r)?f=g*i:(!o||ks(o))&&(g=f/i),[f,g]}let u=null,d=null;if(Jt(r)?u=_t(r,s.width):o&&Jt(o)&&(d=_t(o,s.height)),u!==null&&(!o||ks(o))&&(d=l&&c?u/t*e:s.height),d!==null&&ks(r)&&(u=l&&c?d/e*t:s.width),u!==null&&d!==null)return[u,d];throw new Error("Unable to calculate background-size for element")},ts=(n,t)=>{let e=n[t];return typeof e>"u"?N(n,0):e},$1=(n,[t,e],[i,s],r,o)=>{switch(n){case 2:return[new bt(Math.round(r.left),Math.round(r.top+e)),new bt(Math.round(r.left+r.width),Math.round(r.top+e)),new bt(Math.round(r.left+r.width),Math.round(s+r.top+e)),new bt(Math.round(r.left),Math.round(s+r.top+e))];case 3:return[new bt(Math.round(r.left+t),Math.round(r.top)),new bt(Math.round(r.left+t+i),Math.round(r.top)),new bt(Math.round(r.left+t+i),Math.round(r.height+r.top)),new bt(Math.round(r.left+t),Math.round(r.height+r.top))];case 1:return[new bt(Math.round(r.left+t),Math.round(r.top+e)),new bt(Math.round(r.left+t+i),Math.round(r.top+e)),new bt(Math.round(r.left+t+i),Math.round(r.top+e+s)),new bt(Math.round(r.left+t),Math.round(r.top+e+s))];default:return[new bt(Math.round(o.left),Math.round(o.top)),new bt(Math.round(o.left+o.width),Math.round(o.top)),new bt(Math.round(o.left+o.width),Math.round(o.height+o.top)),new bt(Math.round(o.left),Math.round(o.height+o.top))]}},Xe=class extends Error{},ie=n=>{n.width=n.height=0},Z1=["brightness","contrast","grayscale","hue-rotate","invert","opacity","saturate","sepia"],K1=256,Qi=new Map,J1={functions:[]};function ml(n){if(!n||n==="none")return J1;let t=Qi.get(n);if(t!==void 0)return Qi.delete(n),Qi.set(n,t),t;let e=Q1(n);if(Qi.size>=K1){let i=Qi.keys().next().value;i!==void 0&&Qi.delete(i)}return Qi.set(n,e),e}var Q1=n=>{let t=[],e=0;for(;e<n.length;){let i=n[e];if(i===" "||i===`
`||i==="	"){e++;continue}let s=n.indexOf("(",e);if(s===-1)return null;let r=n.slice(e,s).trim();if(!/^[a-zA-Z-]+$/.test(r))return null;let o=j1(n,s);if(o===-1)return null;let a=tE(r,n.slice(s+1,o).trim());if(!a)return null;t.push(a),e=o+1}return{functions:t}},j1=(n,t)=>{let e=1;for(let i=t+1;i<n.length;i++){let s=n[i];if(s==="(")e++;else if(s===")"&&(e--,e===0))return i}return-1},Dh=/^-?\d+(?:\.\d+)?px$/,tE=(n,t)=>{if(n==="blur"){if(t==="0")return{kind:"blur",value:0};if(!Dh.test(t))return null;let e=Number.parseFloat(t);return e<0?null:{kind:"blur",value:e}}if(n==="drop-shadow")return nE(t);if(Z1.indexOf(n)!==-1){let e=n;if(e==="hue-rotate"){let o=iE(t);return o===null?null:{kind:"unitless",name:e,value:o}}let i=t.trim(),s=i.endsWith("%"),r=s?i.slice(0,-1):i;return/^-?\d+(?:\.\d+)?$/.test(r)?{kind:"unitless",name:e,value:Number.parseFloat(r)*(s?1/100:1)}:null}if(n==="url"){let e=Up(t);return e?{kind:"url",ref:e}:null}return null},eE=n=>{let t=[],e=0,i="";for(let s of n){if(s==="("?e++:s===")"&&e--,s===" "&&e===0){i&&t.push(i),i="";continue}i+=s}return i&&t.push(i),t},nE=n=>{let t=eE(n),e=t.filter(s=>Dh.test(s)).map(s=>Number.parseFloat(s));if(e.length<2||e.length>3)return null;let i=t.filter(s=>!Dh.test(s));return t.length-i.length!==e.length?null:{kind:"drop-shadow",x:e[0],y:e[1],blur:e[2]??0,color:i.join(" ")||"rgba(0, 0, 0, 0)"}},iE=n=>{let t=n.trim();if(t==="0")return 0;let e=Number.parseFloat(t);return Number.isNaN(e)?null:t.endsWith("deg")?e:t.endsWith("grad")?e*.9:t.endsWith("rad")?e*180/Math.PI:t.endsWith("turn")?e*360:null},sE=(n,t)=>n.functions.map(e=>{switch(e.kind){case"blur":return`blur(${e.value*t}px)`;case"drop-shadow":return`drop-shadow(${e.x*t}px ${e.y*t}px ${e.blur*t}px ${e.color})`;case"unitless":return e.name==="hue-rotate"?`hue-rotate(${e.value}deg)`:`${e.name}(${e.value})`;case"url":return`url("${e.ref}")`}}).join(" ");function jp(n,t){let e=0,i=0,s=0;for(let r of n.functions)r.kind==="blur"?e+=r.value:r.kind==="drop-shadow"?(e+=r.blur,i=Math.max(i,Math.abs(r.x),Math.abs(r.y))):r.kind==="url"&&(s+=t?.get(r.ref)?.outset??0);return Math.ceil(3*e+i+s)}function Tl(n){let t=(n.ownerDocument??document).createElement("canvas");return t.width=n.width,t.height=n.height,t}var rE=(n,t)=>new Promise((e,i)=>{let s=a=>{clearTimeout(o),t?.removeEventListener("abort",r),a?i(a):e()},r=()=>s(new DOMException("The operation was aborted.","AbortError")),o=setTimeout(()=>s(new Xe("Filter surface image decode timed out")),1e4);t?.addEventListener("abort",r,{once:!0}),t?.aborted?r():n.decode().then(()=>s(),()=>s(new Xe("Filter surface image decode failed")))}),Pf=new WeakMap;function oE(n=document){let t=Pf.get(n);if(t!==void 0)return t;let e=n.createElement("canvas"),i=n.createElement("canvas"),s=!1;try{e.width=e.height=i.width=i.height=32;let r=e.getContext("2d"),o=i.getContext("2d");if(r&&o&&"filter"in o){r.fillStyle="#fff",r.fillRect(8,8,8,8),o.filter="blur(2px)",o.drawImage(e,0,0);let a=(o.getImageData(6,12,1,1).data[3]??0)>0;o.clearRect(0,0,32,32),o.filter="drop-shadow(12px 0px 0px rgba(255, 0, 0, 0.5))",o.drawImage(e,0,0);let l=o.getImageData(24,12,1,1).data;s=a&&(l[0]??0)>240&&(l[1]??0)<10&&(l[3]??0)>=126&&(l[3]??0)<=129}}catch{}finally{ie(e),ie(i)}return Pf.set(n,s),s}function aE(n,t,e,i,s){let r,o,a=!1;try{Ue(s),r=Tl(n);let l=r.getContext("2d");if(!l||!("filter"in l)||(l.filter=sE(t,i),l.filter==="none"||l.filter===""))return null;l.drawImage(n,0,0),Ue(s),o=Tl(n);let c=o.getContext("2d");return c?(c.globalAlpha=e,c.drawImage(r,0,0),Ue(s),a=!0,o):null}catch{return Ue(s),null}finally{r&&ie(r),o&&!a&&ie(o)}}var lE=n=>{let t=0,e=0;for(let i of n.functions)if(i.kind==="blur")t++;else if(i.kind==="drop-shadow")e++;else return!1;return t>1||e>1?!1:t>0&&e>0?n.functions.findIndex(i=>i.kind==="blur")<n.functions.findIndex(i=>i.kind==="drop-shadow"):!0};async function Kr(n,t,e,i,s,r){if(Ue(s),t.functions.some(o=>o.kind==="url"))return cE(n,t,e,i,s,r);if(t.functions.length>0&&oE(n.ownerDocument??document)){let o=aE(n,t,e,i,s);if(o)return o}if(!lE(t))throw new Xe("Filter chain requires native canvas filters");return dE(n,t,e,i,s)}async function cE(n,t,e,i,s,r){let o=[];for(let u of t.functions){if(u.kind==="url"){let f=r?.references?.get(u.ref);if(!f)throw new Xe(`Filter reference ${u.ref} cannot be resolved`);o.push(f);continue}let d=o[o.length-1];Array.isArray(d)?d.push(u):o.push([u])}let a=r?.origin??{x:0,y:0},l=o[o.length-1],c=Array.isArray(l),h=n;try{for(let u of o){let d=Array.isArray(u)?await Kr(h,{functions:u},u===l?e:1,i,s):await uE(h,u,a,i,s);h!==n&&ie(h),h=d}if(c||e===1){let u=h;return h=n,u}return tm(h,e)}finally{h!==n&&ie(h)}}function tm(n,t){let e=Tl(n),i=e.getContext("2d");if(!i)throw ie(e),new Xe("Filter surface canvas is unavailable");i.globalAlpha=t;try{return i.drawImage(n,0,0),e}catch{throw ie(e),new Xe("Filter surface image cannot be drawn")}}var hE="http://www.w3.org/2000/svg";function Xr(n,t,e={}){let i=n.createElementNS(hE,t);return Object.entries(e).forEach(([s,r])=>i.setAttribute(s,String(r))),i}function em(n){try{let t=n.toDataURL("image/png");if(t==="data:,")throw new Error("Canvas size is unsupported");return t}catch{throw new Xe("Filter surface pixels cannot be serialized")}}async function nm(n,t,e,i){let s=(t.ownerDocument??document).defaultView,r=s?.Image?new s.Image:new Image,o;try{r.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(n))}`,await rE(r,i),Ue(i),o=Tl(t);let a=o.getContext("2d");if(!a)throw new Xe("Filter surface canvas is unavailable");return a.globalAlpha=e,a.drawImage(r,0,0),o}catch(a){throw o&&ie(o),i?.aborted&&Ue(i),a instanceof Xe?a:new Xe("Filter surface image cannot be drawn")}finally{r.removeAttribute("src")}}async function uE(n,t,e,i,s){Ue(s);let r=n.ownerDocument??document,o=n.width/i,a=n.height/i,l=Xr(r,"svg",{width:n.width,height:n.height,viewBox:`0 0 ${o} ${a}`}),c=Xr(r,"defs"),h=r.importNode(t.element,!0);h.setAttribute("id","composited-reference"),c.appendChild(h),l.appendChild(c);let u=Xr(r,"g",{transform:`translate(${e.x} ${e.y})`});return u.appendChild(Xr(r,"image",{x:-e.x,y:-e.y,width:o,height:a,href:em(n),filter:"url(#composited-reference)"})),l.appendChild(u),nm(l,n,1,s)}async function dE(n,t,e,i,s){Ue(s);let r=t.functions.find(g=>g.kind==="blur"),o=t.functions.find(g=>g.kind==="drop-shadow"),a=r&&r.kind==="blur"?r.value:0,l=o&&o.kind==="drop-shadow"?{x:o.x,y:o.y,blur:o.blur,color:o.color}:void 0;if(!a&&!l)return tm(n,e);let c=n.ownerDocument??document,h=(g,x={})=>Xr(c,g,x),u=h("svg",{width:n.width,height:n.height,viewBox:`0 0 ${n.width} ${n.height}`}),d=h("defs"),f=h("filter",{id:"composited-filter",filterUnits:"userSpaceOnUse",x:0,y:0,width:n.width,height:n.height,"color-interpolation-filters":"sRGB"});if(a&&f.appendChild(h("feGaussianBlur",{stdDeviation:a*i,result:"blurred-source"})),l){f.appendChild(h("feGaussianBlur",{in:a?"blurred-source":"SourceAlpha",stdDeviation:l.blur*i})),f.appendChild(h("feOffset",{dx:l.x*i,dy:l.y*i,result:"offset-shadow"})),f.appendChild(h("feFlood",{"flood-color":l.color})),f.appendChild(h("feComposite",{in2:"offset-shadow",operator:"in"}));let g=h("feMerge");g.appendChild(h("feMergeNode")),g.appendChild(h("feMergeNode",{in:a?"blurred-source":"SourceGraphic"})),f.appendChild(g)}return d.appendChild(f),u.appendChild(d),u.appendChild(h("image",{width:n.width,height:n.height,href:em(n),filter:"url(#composited-filter)"})),nm(u,n,e,s)}function Yr(n,t,e){let i=t*e*4;return!Number.isFinite(i)||t<=0||e<=0||t>8192||e>8192||n.pixels+i>16777216?0:(n.pixels+=i,i)}var qr=(n,t)=>n.add(-t,-t,t*2,t*2),al=(n,t)=>new Ee(Math.min(n.left,t.left),Math.min(n.top,t.top),Math.max(n.left+n.width,t.left+t.width)-Math.min(n.left,t.left),Math.max(n.top+n.height,t.top+t.height)-Math.min(n.top,t.top));function im(n){let t=n.styles,e=n.bounds;for(let s of t.boxShadow)if(!s.inset){let r=Math.max(0,s.spread.number)+3*s.blur.number;e=al(e,qr(n.bounds.add(s.offsetX.number,s.offsetY.number,0,0),r))}for(let s of n.textNodes)for(let r of s.textBounds){let o=qr(r.bounds,2*_t(t.fontSize,n.bounds.height)+t.webkitTextStrokeWidth);e=al(e,o);for(let a of t.textShadow)e=al(e,qr(o.add(a.offsetX.number,a.offsetY.number,0,0),3*a.blur.number))}for(let s of n.elements)s.styles.isVisible()&&(e=al(e,im(s)));let i=ml(t.filter);return qr(e,i?jp(i,n.filterReferences):0)}function Nh(n,t,e,i){let s=qr(t,e),r=Math.floor(Math.max(n.left,s.left)*i)/i,o=Math.floor(Math.max(n.top,s.top)*i)/i,a=Math.ceil(Math.min(n.left+n.width,s.left+s.width)*i)/i,l=Math.ceil(Math.min(n.top+n.height,s.top+s.height)*i)/i;return new Ee(r,o,Math.max(0,a-r),Math.max(0,l-o))}var Lf=[1,0,0,1,0,0],xh=n=>n[0]===1&&n[1]===0&&n[2]===0&&n[3]===1&&n[4]===0&&n[5]===0,zs=(n,t)=>[n[0]*t[0]+n[2]*t[1],n[1]*t[0]+n[3]*t[1],n[0]*t[2]+n[2]*t[3],n[1]*t[2]+n[3]*t[3],n[0]*t[4]+n[2]*t[5]+n[4],n[1]*t[4]+n[3]*t[5]+n[5]],ll=(n,t,e)=>[n[0]*t+n[2]*e+n[4],n[1]*t+n[3]*e+n[5]],sm=(n,t)=>{let e=[ll(n,t.left,t.top),ll(n,t.left+t.width,t.top),ll(n,t.left,t.top+t.height),ll(n,t.left+t.width,t.top+t.height)],i=Math.min(...e.map(a=>a[0])),s=Math.max(...e.map(a=>a[0])),r=Math.min(...e.map(a=>a[1])),o=Math.max(...e.map(a=>a[1]));return new Ee(i,r,s-i,o-r)},fE=n=>{let t=n[0]*n[3]-n[1]*n[2];if(!Number.isFinite(t)||t===0)return null;let e=1/t;return[n[3]*e,-n[1]*e,-n[2]*e,n[0]*e,(n[2]*n[5]-n[3]*n[4])*e,(n[1]*n[4]-n[0]*n[5])*e]},pE=(n,t)=>{let e=fE(n);return e?sm(e,t):null},mE=class{ctx;constructor(n){this.ctx=n}render(n,t){this.ctx.fillStyle=Vt(t.textDecorationColor??t.color);let e=1;typeof t.textDecorationThickness=="number"?e=t.textDecorationThickness:t.textDecorationThickness==="from-font"&&(e=Math.max(1,Math.floor(t.fontSize.number*.05)));let i=0;typeof t.textUnderlineOffset=="number"&&(i=t.textUnderlineOffset);let s=t.textDecorationStyle;t.textDecorationLine.forEach(r=>{let o=0;switch(r){case 1:o=n.top+n.height-e+i;break;case 2:o=n.top;break;case 3:o=n.top+(n.height/2-e/2);break;default:return}this.draw(n.left,o,n.width,e,s)})}draw(n,t,e,i,s){switch(s){case 0:this.ctx.fillRect(n,t,e,i);break;case 1:{let r=Math.max(1,i);this.ctx.fillRect(n,t,e,i),this.ctx.fillRect(n,t+i+r,e,i);break}case 2:this.drawPattern(n,t,e,i,[i,i*2]);break;case 3:this.drawPattern(n,t,e,i,[i*3,i*2]);break;case 4:this.drawWavy(n,t,e,i);break;default:this.ctx.fillRect(n,t,e,i)}}drawPattern(n,t,e,i,s){this.ctx.save(),this.ctx.beginPath(),this.ctx.setLineDash(s),this.ctx.lineWidth=i,this.ctx.strokeStyle=this.ctx.fillStyle,this.ctx.moveTo(n,t+i/2),this.ctx.lineTo(n+e,t+i/2),this.ctx.stroke(),this.ctx.restore()}drawWavy(n,t,e,i){this.ctx.save(),this.ctx.beginPath(),this.ctx.lineWidth=i,this.ctx.strokeStyle=this.ctx.fillStyle;let s=i*2,r=i*4,o=n;for(this.ctx.moveTo(o,t+i/2);o<n+e;){let a=Math.min(o+r/2,n+e);if(this.ctx.quadraticCurveTo(o+r/4,t+i/2-s,a,t+i/2),o=a,o<n+e){let l=Math.min(o+r/2,n+e);this.ctx.quadraticCurveTo(o+r/4,t+i/2+s,l,t+i/2),o=l}}this.ctx.stroke(),this.ctx.restore()}},gE="Mg",Vs=n=>n!==void 0&&!Number.isNaN(n),rm=(n,t)=>{let e=n.measureText(gE),i=e;return{baseline:Vs(i.fontBoundingBoxAscent)?i.fontBoundingBoxAscent:Vs(e.actualBoundingBoxAscent)?e.actualBoundingBoxAscent:t,height:Vs(i.fontBoundingBoxAscent)&&Vs(i.fontBoundingBoxDescent)?i.fontBoundingBoxAscent+i.fontBoundingBoxDescent:Vs(e.actualBoundingBoxAscent)&&Vs(e.actualBoundingBoxDescent)?e.actualBoundingBoxAscent+e.actualBoundingBoxDescent:t}},om=(n,t)=>rm(n,t).baseline,xE=1,_E=/[\u2E80-\u2FFF\u3000-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF01-\uFFEF]/,cl=n=>_E.test(n),yE=()=>typeof navigator>"u"?!1:navigator.userAgentData!==void 0?!0:(typeof window<"u"?window:void 0)?.chrome!==void 0,am=()=>yE()?"miter":"round",vE=class{ctx;options;decorationRenderer;baselineCache=new Map;glyphWidthCache=null;constructor(n){this.ctx=n.ctx,this.options=n.options,this.decorationRenderer=new mE(n.ctx)}cachedMeasureText(n,t){let e=this.glyphWidthCache;e||(e=new Map,this.glyphWidthCache=e);let i=n+t,s=e.get(i);return s===void 0&&(s=this.ctx.measureText(n).width,e.set(i,s)),s}iterateLettersWithLetterSpacing(n,t,e,i,s){if($r(i)){this.iterateVerticalGlyphs(n,t,e,i,s);return}let r=Ci(n.text),o=n.bounds.top+e,a=this.ctx.font,l=n.bounds.left;for(let c of r)s(c,l,o),l+=this.cachedMeasureText(c,a)+t}iterateVerticalGlyphs(n,t,e,i,s){let r=Ci(n.text),o=this.ctx.font,a=i===4?-Math.PI/2:Math.PI/2,l=n.bounds.top;for(let c=0;c<r.length;){let h=r[c];if(!(mh(i)||!cl(h)&&h.trim().length>0)){let f=this.ctx.textBaseline;cl(h)&&(this.ctx.textBaseline="ideographic"),s(h,n.bounds.left,l+e),this.ctx.textBaseline=f,l+=this.cachedMeasureText(h,o)+t,c++;continue}let u=c;for(;c<r.length;){let f=r[c];if(!mh(i)&&!cl(f)&&f.trim().length===0)break;if(mh(i)||!cl(f)&&f.trim().length>0)c++;else break}this.ctx.save(),this.ctx.translate(n.bounds.left+e,l),this.ctx.rotate(a);let d=0;for(let f=u;f<c;f++){let g=r[f];s(g,0,d),d+=this.cachedMeasureText(g,o)+t}this.ctx.restore(),l+=d}}renderTextWithLetterSpacing(n,t,e,i=0){this.renderFillText(n,t,e,i)}canRenderWholeText(n,t){return n===0&&!$r(t)}renderFillText(n,t,e,i){this.canRenderWholeText(t,i)?this.ctx.fillText(n.text,n.bounds.left,n.bounds.top+e):this.iterateLettersWithLetterSpacing(n,t,e,i,(s,r,o)=>{this.ctx.fillText(s,r,o)})}renderStrokeText(n,t,e,i){this.canRenderWholeText(t,i)?this.ctx.strokeText(n.text,n.bounds.left,n.bounds.top+e):this.iterateLettersWithLetterSpacing(n,t,e,i,(s,r,o)=>{this.ctx.strokeText(s,r,o)})}renderTextStrokeWithStyle(n,t,e){!t.webkitTextStrokeWidth||!n.text.trim().length||(this.ctx.strokeStyle=Vt(t.webkitTextStrokeColor),this.ctx.lineWidth=t.webkitTextStrokeWidth,this.ctx.lineJoin=am(),this.renderStrokeText(n,t.letterSpacing,e,t.writingMode),this.ctx.strokeStyle="",this.ctx.lineWidth=0,this.ctx.lineJoin="miter")}renderTextFillWithShadows(n,t,e){this.ctx.fillStyle=this.resolveFillColor(t),this.renderTextWithLetterSpacing(n,t.letterSpacing,e,t.writingMode);let i=t.textShadow;i.length&&n.text.trim().length&&(i.slice(0).reverse().forEach(s=>{this.ctx.shadowColor=Vt(s.color),this.ctx.shadowOffsetX=s.offsetX.number*this.options.scale,this.ctx.shadowOffsetY=s.offsetY.number*this.options.scale,this.ctx.shadowBlur=s.blur.number*this.options.scale,this.renderTextWithLetterSpacing(n,t.letterSpacing,e,t.writingMode)}),this.ctx.shadowColor="",this.ctx.shadowOffsetX=0,this.ctx.shadowOffsetY=0,this.ctx.shadowBlur=0)}renderTextBoundWithPaintOrder(n,t,e,i){e.forEach(s=>{switch(s){case 0:this.ctx.fillStyle=this.resolveFillColor(t),this.renderTextWithLetterSpacing(n,t.letterSpacing,i,t.writingMode);break;case 1:this.renderTextStrokeWithStyle(n,t,i)}})}renderTextDecoration(n,t){this.decorationRenderer.render(n,t)}truncateTextWithEllipsis(n,t,e){let s=this.ctx.measureText("\u2026").width,r=Ci(n);if(e===0){let o=c=>this.ctx.measureText(r.slice(0,c).join("")).width+s<=t,a=0,l=r.length;for(;a<l;){let c=a+l+1>>1;o(c)?a=c:l=c-1}return r.slice(0,a).join("")+"\u2026"}else{let o=this.ctx.font,a=s,l=[];for(let c of r){let h=this.cachedMeasureText(c,o);if(a+h>t)break;l.push(c),a+=h+e}return l.join("")+"\u2026"}}createFontStyle(n){let t=n.fontVariant.filter(s=>s==="normal"||s==="small-caps").join(""),e=n.fontFamily.join(", "),i=tn(n.fontSize)?`${n.fontSize.number}${n.fontSize.unit}`:`${n.fontSize.number}px`;return[[n.fontStyle,t,n.fontWeight,i,e].join(" "),e,i]}resolveFillColor(n){return Vt(n.webkitTextFillColor??n.color)}renderLineClampedText(n,t,e,i,s){let r=ns(t.lineHeight,t.fontSize.number),o=[],a=[],l=N(n.textBounds,0).bounds.top;n.textBounds.forEach(u=>{Math.abs(u.bounds.top-l)>=r*.5?(a.length>0&&o.push(a),a=[u],l=u.bounds.top):a.push(u)}),a.length>0&&o.push(a);let c=t.webkitLineClamp;if(o.length<=c)return!1;for(let u=0;u<c-1;u++)N(o,u).forEach(d=>this.renderTextBoundWithPaintOrder(d,t,e,i));let h=o[c-1];if(h?.length&&s){let u=h.map(x=>x.text).join(""),d=N(h,0),f=s.width-(d.bounds.left-s.left),g=new Ri(this.truncateTextWithEllipsis(u,f,t.letterSpacing),d.bounds);for(let x of e)x===0?(this.ctx.fillStyle=this.resolveFillColor(t),this.renderTextWithLetterSpacing(g,t.letterSpacing,i,t.writingMode)):x===1&&this.renderTextStrokeWithStyle(g,t,i)}return!0}renderEllipsisText(n,t,e,i,s){let r=ns(t.lineHeight,t.fontSize.number),o=N(n.textBounds,0).bounds.top;if(!n.textBounds.every(c=>Math.abs(c.bounds.top-o)<r*.5))return!1;let a=n.textBounds.map(c=>c.text).join("").replace(/\s+/g," ").trim();if(this.ctx.measureText(a).width<=s.width+xE)return!1;let l=new Ri(this.truncateTextWithEllipsis(a,s.width,t.letterSpacing),N(n.textBounds,0).bounds);for(let c of e)c===0?this.renderTextFillWithShadows(l,t,i):c===1&&this.renderTextStrokeWithStyle(l,t,i);return!0}measureBaselineCached(n,t){let e=this.baselineCache.get(n);return e===void 0&&(e=om(this.ctx,t),this.baselineCache.size>=64&&this.baselineCache.clear(),this.baselineCache.set(n,e)),e}async renderTextNode(n,t,e){this.glyphWidthCache=null;let[i]=this.createFontStyle(t);this.ctx.font=i??"",this.ctx.direction=t.direction===1?"rtl":"ltr",this.ctx.textAlign="left",this.ctx.textBaseline="alphabetic";let s=t.paintOrder,r=this.measureBaselineCached(i??"",t.fontSize.number);t.webkitLineClamp>0&&(t.display&34)!==0&&t.overflowY===1&&n.textBounds.length>0&&this.renderLineClampedText(n,t,s,r,e)||t.textOverflow===1&&e&&t.overflowX===1&&n.textBounds.length>0&&this.renderEllipsisText(n,t,s,r,e)||(n.textBounds.forEach(o=>{s.forEach(a=>{a===0?(this.renderTextFillWithShadows(o,t,r),t.textDecorationLine.length&&this.renderTextDecoration(o.bounds,t)):a===1&&this.renderTextStrokeWithStyle(o,t,r)})}),t.textEmphasisStyle&&this.renderTextEmphasis(n,t,r))}renderTextEmphasis(n,t,e){if($r(t.writingMode))return;let i=t.textEmphasisStyle;if(!i)return;let s=t.fontSize.number,r=s*.5,o=Vt(t.textEmphasisColor??t.color),a=t.textEmphasisPosition,l=(h,u)=>{if(typeof i=="string"){let x=this.ctx.font;this.ctx.font=x.replace(/^\S+/,`${r}px`),this.ctx.textAlign="center",this.ctx.fillText(i,h,u+r/3),this.ctx.font=x,this.ctx.textAlign="left";return}let{fill:d,shape:f}=i,g=r*(f==="dot"?.3:f==="sesame"?.26:.34);this.ctx.beginPath(),f==="sesame"?this.ctx.ellipse(h,u,g*1.3,g*.8,Math.PI/4,0,Math.PI*2):f==="triangle"?(this.ctx.moveTo(h,u-g),this.ctx.lineTo(h+g*1.1,u+g*.8),this.ctx.lineTo(h-g*1.1,u+g*.8),this.ctx.closePath()):this.ctx.arc(h,u,g,0,Math.PI*2),d?f==="double-circle"?(this.ctx.lineWidth=g*.7,this.ctx.stroke(),this.ctx.beginPath(),this.ctx.arc(h,u,g*.4,0,Math.PI*2),this.ctx.lineWidth=g*.35,this.ctx.stroke()):this.ctx.fill():(this.ctx.lineWidth=Math.max(1,g*.35),this.ctx.stroke(),f==="double-circle"&&(this.ctx.beginPath(),this.ctx.arc(h,u,g*.5,0,Math.PI*2),this.ctx.stroke()))},c=this.ctx.font;for(let h of n.textBounds){let u=h.bounds.top+e,d=a.over?u-s-r*.4:u+r*.9,f=h.bounds.left;for(let g of Ci(h.text)){let x=this.cachedMeasureText(g,c);this.ctx.save();try{this.ctx.fillStyle=o,this.ctx.strokeStyle=o,this.ctx.lineWidth=1,l(f+x/2+t.letterSpacing/2,d)}finally{this.ctx.restore()}f+=x+t.letterSpacing}}}},Al=(n,t)=>{t.forEach((e,i)=>{let s=je(e)?e.start:e;i===0?n.moveTo(s.x,s.y):n.lineTo(s.x,s.y),je(e)&&n.bezierCurveTo(e.startControl.x,e.startControl.y,e.endControl.x,e.endControl.y,e.end.x,e.end.y)})},Ii=(n,t)=>{n.beginPath(),Al(n,t),n.closePath()},bE=class{maxSize;_map;constructor(n){this.maxSize=n,this._map=new Map}get(n){if(!this._map.has(n))return;let t=this._map.get(n);return this._map.delete(n),this._map.set(n,t),t}set(n,t){if(this._map.has(n))this._map.delete(n);else if(this._map.size>=this.maxSize){let e=this._map.keys().next().value;e!==void 0&&this._map.delete(e)}this._map.set(n,t)}get size(){return this._map.size}clear(){this._map.clear()}},lm=class{ctx;context;canvas;patternCache=new bE(50);constructor(n){this.ctx=n.ctx,this.context=n.context,this.canvas=n.canvas}async renderBackgroundImage(n){let t=n.styles.backgroundImage.length-1,e=n.styles.backgroundBlendMode,i=0;for(let s of n.styles.backgroundImage.slice(0).reverse()){if(i>0){let r=e[i]??e[0]??"normal";r!=="normal"&&(this.ctx.save(),this.ctx.globalCompositeOperation=r)}s.type===0?await this.renderBackgroundURLImage(n,s,t):lS(s)?this.renderLinearGradient(n,s,t):cS(s)?this.renderRepeatingLinearGradient(n,s,t):bp(s)?this.renderRadialGradient(n,s,t):zh(s)?this.renderRepeatingRadialGradient(n,s,t):hS(s)?this.renderConicGradient(n,s,t):uS(s)&&this.renderRepeatingConicGradient(n,s,t),i>0&&(e[i]??e[0]??"normal")!=="normal"&&this.ctx.restore(),t--,i++}}async renderBackgroundURLImage(n,t,e){let i,s=t.url;try{i=await this.context.cache.match(s)}catch{this.context.logger.error(`Error loading background-image ${s}`)}if(i){let r=isNaN(i.width)||i.width===0?1:i.width,o=isNaN(i.height)||i.height===0?1:i.height,[a,l,c,h,u]=Ji(n,e,[r,o,r/o]),d=ts(n.styles.backgroundRepeat,e),f=d===1?"no-repeat":d===2?"repeat-x":d===3?"repeat-y":"repeat",g=`${s}|${Math.round(h)}x${Math.round(u)}|${n.styles.imageRendering}|${f}`,x=this.patternCache.get(g);if(!x){let p=this.resizeImage(i,h,u,n.styles.imageRendering);x=this.ctx.createPattern(p,f),this.patternCache.set(g,x)}this.renderRepeat(a,x,l,c)}}renderRepeatingLinearGradient(n,t,e){let[i,s,r,o,a]=Ji(n,e,[null,null,null]),[l,c,h,u,d]=vl(t.angle,o,a),f=s+c,g=s+h,x=r+u,p=r+d,m=Nn(t.stops,l||1),y=qs(m),M=this.ctx.createLinearGradient(f,x,g,p);if(y)y.forEach(v=>M.addColorStop(Math.min(1,Math.max(0,v.stop)),v.color));else{let v=Vt(N(m,m.length-1).color);M.addColorStop(0,v),M.addColorStop(1,v)}this.path(i),this.ctx.fillStyle=M,this.ctx.fill()}renderLinearGradient(n,t,e){let[i,s,r,o,a]=Ji(n,e,[null,null,null]),[l,c,h,u,d]=vl(t.angle,o,a),f=`lg|${t.angle}|${Math.round(o)}x${Math.round(a)}|${JSON.stringify(t.stops)}`,g=this.patternCache.get(f);if(!g){let x=(this.canvas.ownerDocument??document).createElement("canvas");x.width=o,x.height=a;let p=x.getContext("2d");if(!p)return;let m=p.createLinearGradient(c,u,h,d);Nn(t.stops,l||1).forEach(y=>m.addColorStop(y.stop,Vt(y.color))),p.fillStyle=m,p.fillRect(0,0,o,a),o>0&&a>0&&(g=this.ctx.createPattern(x,"repeat"),this.patternCache.set(f,g))}g&&this.renderRepeat(i,g,s,r)}renderRadialGradient(n,t,e){let[i,s,r,o,a]=Ji(n,e,[null,null,null]),l=t.position.length===0?[Qe]:t.position,c=_t(N(l,0),o),h=_t(N(l,l.length-1),a),[u,d]=bl(t,c,h,o,a);if((u===0||d===0)&&(u=Math.max(u,.01),d=Math.max(d,.01)),u>0&&d>0){let f=`rg|${Math.round(c)}x${Math.round(h)}|${Math.round(u)}x${Math.round(d)}|${JSON.stringify(t.stops)}`,g=Nn(t.stops,u),x=Vt(N(g,g.length-1).color),p=this.patternCache.get(f);if(!p){let m=this.canvas.ownerDocument??document,y=El(m,u,d,t.stops,!1);if(!y)return;p=this.ctx.createPattern(y.canvas,"no-repeat"),this.patternCache.set(f,p)}this.path(i),this.ctx.save(),this.ctx.clip(),this.ctx.fillStyle=x,this.ctx.fill(),this.ctx.translate(s+c-u,r+h-d),this.ctx.fillStyle=p,this.ctx.fillRect(0,0,u*2,d*2),this.ctx.restore()}}renderRepeatingRadialGradient(n,t,e){let[i,s,r,o,a]=Ji(n,e,[null,null,null]),l=t.position.length===0?[Qe]:t.position,c=_t(N(l,0),o),h=_t(N(l,l.length-1),a),[u,d]=bl(t,c,h,o,a);if((u===0||d===0)&&(u=Math.max(u,.01),d=Math.max(d,.01)),!(u>0&&d>0))return;let f=`rrg|${Math.round(c)}x${Math.round(h)}|${Math.round(u)}x${Math.round(d)}|${JSON.stringify(t.stops)}`,g=this.patternCache.get(f);if(!g){let x=this.canvas.ownerDocument??document,p=El(x,u,d,t.stops,!0);if(!p)return;g=this.ctx.createPattern(p.canvas,"no-repeat"),this.patternCache.set(f,g)}g&&(this.path(i),this.ctx.save(),this.ctx.clip(),this.ctx.translate(s+c-u,r+h-d),this.ctx.fillStyle=g,this.ctx.fillRect(0,0,u*2,d*2),this.ctx.restore())}renderConicGradient(n,t,e){let[i,s,r,o,a]=Ji(n,e,[null,null,null]),l=t.position.length===0?[Qe]:t.position,c=s+_t(N(l,0),o),h=r+_t(N(l,l.length-1),a),u=this.ctx.createConicGradient(t.angle-Math.PI/2,c,h);Nn(t.stops,1).forEach(d=>{u.addColorStop(Math.min(1,Math.max(0,d.stop)),Vt(d.color))}),this.path(i),this.ctx.save(),this.ctx.clip(),this.ctx.fillStyle=u,this.ctx.fill(),this.ctx.restore()}renderRepeatingConicGradient(n,t,e){let[i,s,r,o,a]=Ji(n,e,[null,null,null]),l=t.position.length===0?[Qe]:t.position,c=s+_t(N(l,0),o),h=r+_t(N(l,l.length-1),a),u=Nn(t.stops,1),d=N(u,0),f=N(u,u.length-1),g=Math.max(f.stop-d.stop,.01);if(f.stop-d.stop<1e-6){let M=this.ctx.createConicGradient(t.angle-Math.PI/2,c,h);M.addColorStop(0,Vt(f.color)),M.addColorStop(1,Vt(f.color)),this.path(i),this.ctx.save(),this.ctx.clip(),this.ctx.fillStyle=M,this.ctx.fill(),this.ctx.restore();return}let x=[],p=Math.ceil(1/g);for(let M=0;M<p;M++)for(let v of u){let E=M*g+(v.stop-d.stop);if(E>1)break;x.push({stop:E,color:Vt(v.color)})}let m=N(x,x.length-1);m&&m.stop<1&&x.push({stop:1,color:m.color});let y=this.ctx.createConicGradient(t.angle-Math.PI/2,c,h);x.forEach(M=>{y.addColorStop(Math.min(1,Math.max(0,M.stop)),M.color)}),this.path(i),this.ctx.save(),this.ctx.clip(),this.ctx.fillStyle=y,this.ctx.fill(),this.ctx.restore()}renderRepeat(n,t,e,i){this.path(n),this.ctx.fillStyle=t,this.ctx.translate(e,i),this.ctx.fill(),this.ctx.translate(-e,-i)}resizeImage(n,t,e,i){let s=(this.canvas.ownerDocument??document).createElement("canvas");s.width=Math.max(1,t),s.height=Math.max(1,e);let r=s.getContext("2d");return r?(i===2||i===1?(this.context.logger.debug("Disabling image smoothing for background image due to CSS image-rendering"),r.imageSmoothingEnabled=!1):i===3?(this.context.logger.debug("Enabling image smoothing for background image due to CSS image-rendering: smooth"),r.imageSmoothingEnabled=!0):r.imageSmoothingEnabled=this.ctx.imageSmoothingEnabled,this.ctx.imageSmoothingQuality&&(r.imageSmoothingQuality=this.ctx.imageSmoothingQuality),r.drawImage(n,0,0,n.width,n.height,0,0,t,e),s):n}path(n){Ii(this.ctx,n)}},Df=(n,t)=>{switch(t){case 0:return Sn(n.topLeftBorderBox,n.topLeftPaddingBox,n.topRightBorderBox,n.topRightPaddingBox);case 1:return Sn(n.topRightBorderBox,n.topRightPaddingBox,n.bottomRightBorderBox,n.bottomRightPaddingBox);case 2:return Sn(n.bottomRightBorderBox,n.bottomRightPaddingBox,n.bottomLeftBorderBox,n.bottomLeftPaddingBox);default:return Sn(n.bottomLeftBorderBox,n.bottomLeftPaddingBox,n.topLeftBorderBox,n.topLeftPaddingBox)}},SE=(n,t)=>{switch(t){case 0:return Sn(n.topLeftBorderBox,n.topLeftBorderDoubleOuterBox,n.topRightBorderBox,n.topRightBorderDoubleOuterBox);case 1:return Sn(n.topRightBorderBox,n.topRightBorderDoubleOuterBox,n.bottomRightBorderBox,n.bottomRightBorderDoubleOuterBox);case 2:return Sn(n.bottomRightBorderBox,n.bottomRightBorderDoubleOuterBox,n.bottomLeftBorderBox,n.bottomLeftBorderDoubleOuterBox);default:return Sn(n.bottomLeftBorderBox,n.bottomLeftBorderDoubleOuterBox,n.topLeftBorderBox,n.topLeftBorderDoubleOuterBox)}},ME=(n,t)=>{switch(t){case 0:return Sn(n.topLeftBorderDoubleInnerBox,n.topLeftPaddingBox,n.topRightBorderDoubleInnerBox,n.topRightPaddingBox);case 1:return Sn(n.topRightBorderDoubleInnerBox,n.topRightPaddingBox,n.bottomRightBorderDoubleInnerBox,n.bottomRightPaddingBox);case 2:return Sn(n.bottomRightBorderDoubleInnerBox,n.bottomRightPaddingBox,n.bottomLeftBorderDoubleInnerBox,n.bottomLeftPaddingBox);default:return Sn(n.bottomLeftBorderDoubleInnerBox,n.bottomLeftPaddingBox,n.topLeftBorderDoubleInnerBox,n.topLeftPaddingBox)}},wE=(n,t)=>{switch(t){case 0:return hl(n.topLeftBorderStroke,n.topRightBorderStroke);case 1:return hl(n.topRightBorderStroke,n.bottomRightBorderStroke);case 2:return hl(n.bottomRightBorderStroke,n.bottomLeftBorderStroke);default:return hl(n.bottomLeftBorderStroke,n.topLeftBorderStroke)}},hl=(n,t)=>{let e=[];return je(n)?e.push(n.subdivide(.5,!1)):e.push(n),je(t)?e.push(t.subdivide(.5,!0)):e.push(t),e},Sn=(n,t,e,i)=>{let s=[];return je(n)?s.push(n.subdivide(.5,!1)):s.push(n),je(e)?s.push(e.subdivide(.5,!0)):s.push(e),je(i)?s.push(i.subdivide(.5,!0).reverse()):s.push(i),je(t)?s.push(t.subdivide(.5,!1).reverse()):s.push(t),s},EE=class{ctx;pathCallbacks;constructor(n,t){this.ctx=n.ctx,this.pathCallbacks=t}async renderSolidBorder(n,t,e){this.pathCallbacks.path(Df(e,t)),this.ctx.fillStyle=Vt(n),this.ctx.fill()}async renderDoubleBorder(n,t,e,i){if(t<3){await this.renderSolidBorder(n,e,i);return}let s=SE(i,e);this.pathCallbacks.path(s),this.ctx.fillStyle=Vt(n),this.ctx.fill();let r=ME(i,e);this.pathCallbacks.path(r),this.ctx.fill()}async renderDashedDottedBorder(n,t,e,i,s){this.ctx.save();let r=wE(i,e),o=Df(i,e);s===2&&(this.pathCallbacks.path(o),this.ctx.clip());let a,l,c,h;je(N(o,0))?(a=N(o,0).start.x,l=N(o,0).start.y):(a=N(o,0).x,l=N(o,0).y),je(N(o,1))?(c=N(o,1).end.x,h=N(o,1).end.y):(c=N(o,1).x,h=N(o,1).y);let u;e===0||e===2?u=Math.abs(a-c):u=Math.abs(l-h),this.ctx.beginPath(),s===3?this.pathCallbacks.formatPath(r):this.pathCallbacks.formatPath(o.slice(0,2));let d=t<3?t*3:t*2,f=t<3?t*2:t;s===3&&(d=t,f=t);let g=!0;if(u<=d*2)g=!1;else if(u<=d*2+f){let x=u/(2*d+f);d*=x,f*=x}else{let x=Math.floor((u+f)/(d+f)),p=(u-x*d)/(x-1),m=(u-(x+1)*d)/x;f=m<=0||Math.abs(f-p)<Math.abs(f-m)?p:m}if(g&&(s===3?this.ctx.setLineDash([0,d+f]):this.ctx.setLineDash([d,f])),s===3?(this.ctx.lineCap="round",this.ctx.lineWidth=t):this.ctx.lineWidth=t*2+1.1,this.ctx.strokeStyle=Vt(n),this.ctx.stroke(),this.ctx.setLineDash([]),s===2){if(je(N(o,0))){let x=N(o,3),p=N(o,0);this.ctx.beginPath(),this.pathCallbacks.formatPath([new bt(x.end.x,x.end.y),new bt(p.start.x,p.start.y)]),this.ctx.stroke()}if(je(N(o,1))){let x=N(o,1),p=N(o,2);this.ctx.beginPath(),this.pathCallbacks.formatPath([new bt(x.end.x,x.end.y),new bt(p.start.x,p.start.y)]),this.ctx.stroke()}}this.ctx.restore()}},TE=(n,t,e)=>{let i=n?[n.top,n.right,n.bottom,n.left]:null;return[0,1,2,3].map(s=>{let r=i?i[s]:null,o=t[s]??0;return!r||r.kind==="auto"?o:r.kind==="number"?o*(r.value??1):r.kind==="length"?r.value??0:(r.value??0)/100*(s===0||s===2?e.height:e.width)})},AE=(n,t)=>{let e=n?[n.top,n.right,n.bottom,n.left]:null,i=s=>{let r=e?e[s]:null;return r?r.kind==="number"?(t[s]??0)*(r.value??0):r.value??0:0};return{top:i(0),right:i(1),bottom:i(2),left:i(3)}},CE=class{ctx;constructor(n){this.ctx=n}renderBorderImage(n,t,e,i,s,r,o,a,l={top:0,right:0,bottom:0,left:0}){n=n.add(-l.left,-l.top,l.left+l.right,l.top+l.bottom);let c=t.naturalWidth||t.width,h=t.naturalHeight||t.height;if(c<=0||h<=0)return;let u=Math.min(e.unit==="percent"?e.top/100*h:Math.min(e.top,h),h),d=Math.min(e.unit==="percent"?e.right/100*c:Math.min(e.right,c),c),f=Math.min(e.unit==="percent"?e.bottom/100*h:Math.min(e.bottom,h),h),g=Math.min(e.unit==="percent"?e.left/100*c:Math.min(e.left,c),c),{left:x,top:p,width:m,height:y}=n;if(m<=0||y<=0)return;let M=Math.min(s,y),v=Math.min(r,m),E=Math.min(o,y-M),T=Math.min(a,m-v);this.drawRegion(t,0,0,g,u,x,p,T,M),this.drawRegion(t,c-d,0,d,u,x+m-v,p,v,M),this.drawRegion(t,c-d,h-f,d,f,x+m-v,p+y-E,v,E),this.drawRegion(t,0,h-f,g,f,x,p+y-E,T,E);let _=[{sx:g,sy:0,sw:c-g-d,sh:u,dx:x+T,dy:p,dw:m-T-v,dh:M,repeat:i.horizontal,horizontal:!0},{sx:c-d,sy:u,sw:d,sh:h-u-f,dx:x+m-v,dy:p+M,dw:v,dh:y-M-E,repeat:i.vertical,horizontal:!1},{sx:g,sy:h-f,sw:c-g-d,sh:f,dx:x+T,dy:p+y-E,dw:m-T-v,dh:E,repeat:i.horizontal,horizontal:!0},{sx:0,sy:u,sw:g,sh:h-u-f,dx:x,dy:p+M,dw:T,dh:y-M-E,repeat:i.vertical,horizontal:!1}];for(let w of _)w.sw<=0||w.sh<=0||w.dw<=0||w.dh<=0||(w.repeat===0?this.ctx.drawImage(t,w.sx,w.sy,w.sw,w.sh,w.dx,w.dy,w.dw,w.dh):(w.repeat===1||w.repeat===2)&&this.drawRepeatedEdge(t,w,w.horizontal,w.repeat===2));e.fill&&this.drawCenterRegion(t,{sx:g,sy:u,sw:c-g-d,sh:h-u-f},{dx:x+T,dy:p+M,dw:m-T-v,dh:y-M-E},i)}drawRegion(n,t,e,i,s,r,o,a,l){i>0&&s>0&&a>0&&l>0&&this.ctx.drawImage(n,t,e,i,s,r,o,a,l)}drawRepeatedEdge(n,t,e,i){let s=e?t.sw:t.sh,r=e?t.dw:t.dh;if(s<=0||r<=0)return;let o,a;i?(a=Math.max(1,Math.round(r/s)),o=r/a):(o=s,a=Math.ceil(r/o)),this.ctx.save(),this.ctx.beginPath(),this.ctx.rect(t.dx,t.dy,t.dw,t.dh),this.ctx.clip();for(let l=0;l<a;l++){let c=l*o;e?this.ctx.drawImage(n,t.sx,t.sy,t.sw,t.sh,t.dx+c,t.dy,o,t.dh):this.ctx.drawImage(n,t.sx,t.sy,t.sw,t.sh,t.dx,t.dy+c,t.dw,o)}this.ctx.restore()}drawCenterRegion(n,t,e,i){if(t.sw<=0||t.sh<=0||e.dw<=0||e.dh<=0)return;let s=(a,l,c)=>{if(a===0)return{size:c,count:1};if(a===2){let h=Math.max(1,Math.round(c/l));return{size:c/h,count:h}}return{size:l,count:Math.max(1,Math.ceil(c/l))}},r=s(i.horizontal,t.sw,e.dw),o=s(i.vertical,t.sh,e.dh);this.ctx.save(),this.ctx.beginPath(),this.ctx.rect(e.dx,e.dy,e.dw,e.dh),this.ctx.clip();for(let a=0;a<o.count;a++)for(let l=0;l<r.count;l++)this.ctx.drawImage(n,t.sx,t.sy,t.sw,t.sh,e.dx+l*r.size,e.dy+a*o.size,r.size,o.size);this.ctx.restore()}},RE=/blur\((\d+(?:\.\d+)?)px\)/gi,IE=(n,t)=>t===1?n:n.replace(RE,(e,i)=>`blur(${parseFloat(i)*t}px)`),PE=class{ctx;pathCallback;scale;activeEffects=[];didSave=!1;saveAtDepth=-1;constructor(n,t){this.ctx=n.ctx,this.pathCallback=t,this.scale=n.scale??1}applyEffects(n){for(;this.activeEffects.length;)this.popEffect();this.didSave=!1,this.saveAtDepth=-1;let t=i=>Zr(i)||Ml(i)||Cf(i),e=n.reduceRight((i,s,r)=>i!==-1?i:t(s)?r:-1,-1);for(let i=0;i<n.length;i++){let s=N(n,i);t(s)&&(this.didSave||(this.ctx.save(),this.didSave=!0),i===e&&(this.saveAtDepth=this.activeEffects.length)),this.applyEffect(s)}}applyEffect(n){Zr(n)?(this.ctx.translate(n.offsetX,n.offsetY),this.ctx.transform(n.matrix[0],n.matrix[1],n.matrix[2],n.matrix[3],n.matrix[4],n.matrix[5]),this.ctx.translate(-n.offsetX,-n.offsetY)):Ml(n)?(this.pathCallback.path(n.path),this.ctx.clip()):Cf(n)?n.applyClip(this.ctx):Vh(n)?this.ctx.globalAlpha*=n.opacity:Gh(n)?this.ctx.globalCompositeOperation=n.compositeOperation:Hh(n)&&(this.ctx.filter=IE(n.safeFilterString,this.scale)||"none",n.shadow&&(this.ctx.shadowOffsetX=n.shadow.offsetX*this.scale,this.ctx.shadowOffsetY=n.shadow.offsetY*this.scale,this.ctx.shadowBlur=n.shadow.blur*this.scale,this.ctx.shadowColor=n.shadow.color)),this.activeEffects.push(n)}popEffect(){this.activeEffects.length!==0&&(this.didSave&&this.activeEffects.length-1===this.saveAtDepth&&(this.ctx.restore(),this.didSave=!1,this.saveAtDepth=-1),this.activeEffects.pop(),!this.didSave&&this.activeEffects.length===0&&(this.ctx.globalAlpha=1,this.ctx.globalCompositeOperation="source-over",this.ctx.filter="none",this.ctx.shadowOffsetX=0,this.ctx.shadowOffsetY=0,this.ctx.shadowBlur=0,this.ctx.shadowColor="rgba(0, 0, 0, 0)"))}getActiveEffectCount(){return this.activeEffects.length}hasActiveEffects(){return this.activeEffects.length>0}},_h=(n,t)=>n.length===0?void 0:n[t%n.length]??n[0],LE=(n,t,e,i)=>{let s=n?n[0]:void 0,r=n&&n.length>1?N(n,1):void 0,o=u=>u!==void 0&&wt(u)?u.value:null,a=(u,d,f)=>u===void 0||wt(u)?null:Jt(u)?_t(u,d):f,l=o(s);if(l==="contain"||l==="cover"){let u=l==="contain"?Math.min(t.width/e,t.height/i):Math.max(t.width/e,t.height/i);return{width:e*u,height:i*u}}let c=a(s,t.width,e),h=a(r,t.height,i);return c===null&&h===null?(c=e,h=i):c===null?c=e/i*h:h===null&&(h=i/e*c),{width:c,height:h}},DE=(n,t,e,i,s)=>{let r=t.naturalWidth||t.width||s.width,o=t.naturalHeight||t.height||s.height,{width:a,height:l}=LE(_h(e.maskSize,i),s,r,o),c=_h(e.maskPosition,i)??[],h=s.left+_t(N(c,0),s.width-a),u=s.top+_t(N(c,c.length-1),s.height-l),d=_h(e.maskRepeat,i)??0,f=d===0||d===2,g=d===0||d===3,x=f?Math.ceil((h-s.left)/a):0,p=g?Math.ceil((u-s.top)/l):0,m=f?Math.ceil((s.left+s.width-h)/a):0,y=g?Math.ceil((s.top+s.height-u)/l):0;for(let M=-p;M<=y;M++)for(let v=-x;v<=m;v++)n.drawImage(t,h+v*a,u+M*l,a,l)},NE=(n,t,e)=>{let{width:i,height:s}=e,r=t.position.length===0?[Qe]:t.position,o=_t(N(r,0),i),a=_t(N(r,r.length-1),s),[l,c]=bl(t,o,a,i,s);l=Math.max(l,.01),c=Math.max(c,.01);let h=n.canvas.ownerDocument??document,u=El(h,l,c,t.stops,zh(t));u&&(n.fillStyle=u.lastColor,n.fillRect(e.left,e.top,e.width,e.height),n.drawImage(u.canvas,e.left+o-l,e.top+a-c,l*2,c*2),ie(u.canvas))},OE=(n,t,e)=>{let{width:i,height:s}=e;if(i<=0||s<=0)return;if(bp(t)||zh(t)){NE(n,t,e);return}let r=null;if(t.type===1||t.type===3){let o=t,[a,l,c,h,u]=vl(o.angle||0,i,s),d=Nn(o.stops,a||1);if(t.type===3){let f=qs(d);if(!f){n.fillStyle=Vt(N(d,d.length-1).color),n.fillRect(e.left,e.top,i,s);return}r=n.createLinearGradient(e.left+l,e.top+h,e.left+c,e.top+u),f.forEach(g=>r.addColorStop(Math.min(1,Math.max(0,g.stop)),g.color))}else r=n.createLinearGradient(e.left+l,e.top+h,e.left+c,e.top+u),wl(d).forEach(f=>r.addColorStop(f.stop,f.color))}else if(t.type===5||t.type===6){let o=t,a=Nn(o.stops,1),l=t.type===6;if(l&&!qs(a)){n.fillStyle=Vt(N(a,a.length-1).color),n.fillRect(e.left,e.top,i,s);return}r=n.createConicGradient(o.angle-Math.PI/2,e.left+i/2,e.top+s/2),((l?qs(a):null)??wl(a)).forEach(c=>r.addColorStop(Math.min(1,Math.max(0,c.stop)),c.color))}r&&(n.fillStyle=r,n.fillRect(e.left,e.top,i,s))},Nf=async(n,t,e,i,s)=>{for(let r=0;r<t.length;r++){let o=N(t,r);if(o.type===0){let a=await s(o.url);a&&DE(n,a,e,r,i)}else OE(n,o,i)}},UE=(n,t,e,i,s)=>{let r=0,o=0,a=n,l=t,c=e.left,h=e.top,u=e.width,d=e.height,f=u/d,g=a/l,x=s?_t(s[0],1):.5,p=s?_t(s[1],1):.5;if(i===2)g>f?(d=u/g,h+=(e.height-d)*p):(u=d*g,c+=(e.width-u)*x);else if(i===4)g>f?(a=l*f,r+=(n-a)*x):(l=a/f,o+=(t-l)*p);else if(i===8)a>u?(r+=(a-u)*x,a=u):(c+=(u-a)*x,u=a),l>d?(o+=(l-d)*p,l=d):(h+=(d-l)*p,d=l);else if(i===16){let m=g>f?u:d*g,y=g>f?u/g:d,M=Math.min(a,u),v=Math.min(l,d);m*y<M*v?g>f?(d=u/g,h+=(e.height-d)*p):(u=d*g,c+=(e.width-u)*x):(a>u?(r+=(a-u)*x,a=u):(c+=(u-a)*x,u=a),l>d?(o+=(l-d)*p,l=d):(h+=(d-l)*p,d=l))}return{sx:r,sy:o,sw:a,sh:l,dx:c,dy:h,dw:u,dh:d}};async function FE(n,t,e,i,s,r,o,a){if(s instanceof Bp)try{let l=await t.cache.match(s.src),c=n.imageSmoothingEnabled;o.imageRendering===2||o.imageRendering===1?n.imageSmoothingEnabled=!1:o.imageRendering===3&&(n.imageSmoothingEnabled=!0),a(s,r,l),n.imageSmoothingEnabled=c}catch{t.logger.error(`Error loading image ${s.src}`)}if(s instanceof kp&&a(s,r,s.canvas),s instanceof zp)try{a(s,r,await t.cache.match(s.svg))}catch{t.logger.error(`Error loading svg ${s.svg.substring(0,255)}`)}if(s instanceof Wp&&s.tree){let l=await i(t,{scale:e.scale,backgroundColor:s.backgroundColor,x:0,y:0,width:s.width,height:s.height}).render(s.tree);s.width&&s.height&&n.drawImage(l,0,0,s.width,s.height,s.bounds.left,s.bounds.top,s.bounds.width,s.bounds.height)}}function BE(n,t,e,i,s){if(i instanceof Xs){let r=Math.min(i.bounds.width,i.bounds.height);i.type==="checkbox"&&i.checked?(n.save(),e([new bt(i.bounds.left+r*.39363,i.bounds.top+r*.79),new bt(i.bounds.left+r*.16,i.bounds.top+r*.5549),new bt(i.bounds.left+r*.27347,i.bounds.top+r*.44071),new bt(i.bounds.left+r*.39694,i.bounds.top+r*.5649),new bt(i.bounds.left+r*.72983,i.bounds.top+r*.23),new bt(i.bounds.left+r*.84,i.bounds.top+r*.34085),new bt(i.bounds.left+r*.39363,i.bounds.top+r*.79)]),n.fillStyle=Vt(i.styles.accentColor??7733247),n.fill(),n.restore()):i.type==="radio"&&i.checked&&(n.save(),n.beginPath(),n.arc(i.bounds.left+r/2,i.bounds.top+r/2,r/4,0,Math.PI*2,!0),n.fillStyle=Vt(i.styles.accentColor??7733247),n.fill(),n.restore())}if(GE(i)&&i.value.length){let[r]=t.createFontStyle(s);n.font=r??"";let o=_t(s.fontSize,0),{baseline:a,height:l}=rm(n,o);n.fillStyle=i instanceof Xs&&i.isPlaceholder?Vt(D1):Vt(s.color),n.textBaseline="alphabetic",n.textAlign="left";let c=eo(i),h=i instanceof Xs?kE(c,er(i),l):c,u=0;i instanceof Xs&&(u=(c.height-l)/2);let d=c.add(0,u,0,0);n.save(),e([new bt(h.left,h.top),new bt(h.left+h.width,h.top),new bt(h.left+h.width,h.top+h.height),new bt(h.left,h.top+h.height)]),n.clip();let f=zE(n,i.value,c.width,s.whiteSpace==="pre"||s.whiteSpace==="nowrap"),g=ns(s.lineHeight,o);f.forEach((x,p)=>{let m=d.left,y=n.measureText(x).width;switch(s.textAlign){case 1:m+=(c.width-y)/2;break;case 2:m+=c.width-y}let M=new Ee(m,d.top+p*g,0,0);t.renderTextWithLetterSpacing(new Ri(x,M),s.letterSpacing,a,s.writingMode)}),n.restore(),n.textBaseline="alphabetic",n.textAlign="left"}}var kE=(n,t,e)=>n.height<e?new Ee(n.left,t.top,n.width,t.height):n,zE=(n,t,e,i)=>{let s=[],r=t.split(`
`);for(let o of r){if(i){s.push(o);continue}let a=o.split(/(\s+)/),l="";for(let c of a){let h=l+c;n.measureText(h).width<=e||l===""?l=h:(s.push(l),l=c)}s.push(l)}return s};async function VE(n,t,e,i,s,r){if(Oe(s.styles.display,2048)){if(s.styles.listStyleImage!==null){let o=s.styles.listStyleImage;if(o.type===0){let a=o.url;try{let l=await t.cache.match(a),c=_t(r.fontSize,0),h=l?.naturalWidth||l.width,u=l?.naturalHeight||l.height;if(h<=0||u<=0)return;let d=Math.min(c/h,c/u),f=h*d,g=u*d,x=s.bounds.top+_t(s.styles.paddingTop,s.bounds.width)+ns(r.lineHeight,r.fontSize.number)/2;n.drawImage(l,s.bounds.left-(f+10),x-g/2,f,g)}catch{t.logger.error(`Error loading list-style-image ${a}`)}}}else if(i.listValue&&s.styles.listStyleType!==-1){let o=s.styles.listStyleType;if(o===0||o===1||o===2){let a=r.fontSize.number*.45,l=s.bounds.left-a*.9,c=s.bounds.top+_t(s.styles.paddingTop,s.bounds.width)+ns(r.lineHeight,r.fontSize.number)/2;n.save(),n.fillStyle=Vt(r.color),n.beginPath(),o===2?n.rect(l-a/2,c-a/2,a,a):(n.arc(l,c,a/2,0,Math.PI*2),o===1&&(n.strokeStyle=Vt(r.color),n.lineWidth=a*.18)),o===1?n.stroke():n.fill(),n.restore()}else{let[a]=e.createFontStyle(r);n.font=a??"",n.fillStyle=Vt(r.color),n.textBaseline="middle",n.textAlign="right";let l=new Ee(s.bounds.left,s.bounds.top+_t(s.styles.paddingTop,s.bounds.width),s.bounds.width,ns(r.lineHeight,r.fontSize.number)/2+1);e.renderTextWithLetterSpacing(new Ri(i.listValue,l),r.letterSpacing,ns(r.lineHeight,r.fontSize.number)/2+2,r.writingMode),n.textBaseline="bottom",n.textAlign="left"}}}}var GE=n=>n instanceof Hp||n instanceof Gp?!0:n instanceof Xs&&n.type!=="radio"&&n.type!=="checkbox",Of=(n,t)=>{let e=t>n?t*(1+Math.pow(n/t-1,3)):t;return Math.max(0,n+e)},Wh=(n,t)=>{if(t===0)return n;let e=n.map((l,c)=>je(l)?{x:c%2===0?l.start.x:l.end.x,y:c%2===0?l.end.y:l.start.y,rx:Math.abs(l.end.x-l.start.x),ry:Math.abs(l.end.y-l.start.y)}:{x:l.x,y:l.y,rx:0,ry:0}),i=N(e,1).x-N(e,0).x+2*t,s=N(e,3).y-N(e,0).y+2*t;if(i<=0||s<=0)return[];let r=e.map(l=>({x:Of(l.rx,t),y:Of(l.ry,t)})),o=(l,c)=>c>0?l/c:1,a=Math.min(1,o(i,N(r,0).x+N(r,1).x),o(i,N(r,3).x+N(r,2).x),o(s,N(r,0).y+N(r,3).y),o(s,N(r,1).y+N(r,2).y));return n.map((l,c)=>{let h=N(e,c),u=h.x+(c===1||c===2?t:-t),d=h.y+(c>=2?t:-t);if(!je(l))return new bt(u,d);let f=N(r,c).x*a,g=N(r,c).y*a;if(!f||!g)return new bt(u,d);let x=f/h.rx,p=g/h.ry,m=y=>new bt(u+(y.x-h.x)*x,d+(y.y-h.y)*p);return new Hr(m(l.start),m(l.startControl),m(l.endControl),m(l.end))})},HE=(n,t,e)=>{let{a:i,b:s,c:r,d:o,e:a,f:l}=n;if(![i,s,r,o,a,l,t,e].every(Number.isFinite))return null;let c=i*o-s*r;if(!Number.isFinite(c)||c===0)return null;let h=(E,T)=>({x:(o*(E-a)-r*(T-l))/c,y:(-s*(E-a)+i*(T-l))/c}),u=[h(0,0),h(t,0),h(t,e),h(0,e)];if(!u.every(E=>Number.isFinite(E.x)&&Number.isFinite(E.y)))return null;let d=Math.min(...u.map(E=>E.x)),f=Math.min(...u.map(E=>E.y)),g=Math.max(...u.map(E=>E.x)),x=Math.max(...u.map(E=>E.y)),p=i*i+s*s,m=r*r+o*o,y=i*r+s*o,M=Math.sqrt((p+m+Math.hypot(p-m,2*y))/2);if(!Number.isFinite(M)||M<=0)return null;let v=1e-10*Math.max(p,m);return{matrix:n,viewport:new Ee(d,f,g-d,x-f),scale:M,uniform:Math.abs(p-m)<=v&&Math.abs(y)<=v}},Jr=(n,t,e)=>{n.beginPath(),n.rect(t.left,t.top,t.width,t.height),e.length&&(Al(n,e),n.closePath())},Oh=(n,t)=>{let e=t.spread.number,i=er(n.container);return i.width-2*e<=0||i.height-2*e<=0?[]:Wh(Li(n.curves),-e)},WE=async(n,t,e,i,s,r)=>{let o=er(t.container),a=e.blur.number/2,l=Math.ceil(3*a)+2,c=e.spread.number,h=Nh((e.inset?o:t.container.bounds.add(e.offsetX.number-c,e.offsetY.number-c,2*c,2*c)).add(-l,-l,2*l,2*l),r.viewport,l,r.scale);if(!h.width||!h.height)return!0;let u=Math.ceil(h.width*r.scale),d=Math.ceil(h.height*r.scale),f=Yr(s,u,d);if(!f)return!1;let g,x;try{g=n.canvas.ownerDocument.createElement("canvas"),g.width=u,g.height=d;let p=g.getContext("2d");if(!p)return!1;p.scale(r.scale,r.scale),p.translate(-h.left,-h.top);let m=e.inset?Oh(t,e):Wh($n(t.curves),c),y=Sl(m,e.offsetX.number,e.offsetY.number,0,0);e.inset?Jr(p,h,y):Ii(p,y),p.fillStyle=Vt(e.color),p.fill(e.inset?"evenodd":"nonzero"),x=await Kr(g,{functions:[{kind:"blur",value:a}]},1,r.scale,i.signal),n.save();try{e.inset?(Ii(n,Li(t.curves)),n.clip()):(Jr(n,r.viewport,$n(t.curves)),n.clip("evenodd")),n.drawImage(x,h.left,h.top,x.width/r.scale,x.height/r.scale)}finally{n.restore()}return!0}catch(p){if(!(p instanceof Xe))throw p;return!1}finally{x&&x!==g&&ie(x),g&&ie(g),s.pixels-=f}},XE=async(n,t,e,i,s)=>{if(i.signal?.aborted)throw new DOMException("The operation was aborted.","AbortError");if(On(e.color))return;let r=e.spread.number;if(!e.inset&&(t.container.bounds.width+2*r<=0||t.container.bounds.height+2*r<=0))return;let o=typeof n.getTransform=="function",a=o?n.getTransform():{a:i.scale,b:0,c:0,d:i.scale,e:-i.x*i.scale,f:-i.y*i.scale},l=HE(a,n.canvas.width,n.canvas.height);if(!l)return;let{viewport:c}=l;if(e.blur.number>0&&(e.inset||!l.uniform)&&await WE(n,t,e,i,s,l))return;let h=er(t.container);n.save();try{if(e.inset&&e.blur.number===0){Ii(n,Li(t.curves)),n.clip(),Jr(n,h,Sl(Oh(t,e),e.offsetX.number,e.offsetY.number,0,0)),n.fillStyle=Vt(e.color),n.fill("evenodd");return}let u=Math.ceil(e.blur.number*2+Math.abs(r)+Math.abs(e.offsetX.number)+Math.abs(e.offsetY.number))+2,d=e.inset?h.add(-u,-u,2*u,2*u):t.container.bounds.add(-r,-r,2*r,2*r),{a:f,b:g,c:x,d:p,e:m,f:y}=a,M=d.left+d.width,v=d.top+d.height,E=Math.max(f*d.left+x*d.top+m,f*M+x*d.top+m,f*M+x*v+m,f*d.left+x*v+m),T=Math.max(vw,E+u*l.scale+2);e.inset?(Ii(n,Li(t.curves)),n.clip()):(Jr(n,c,$n(t.curves)),n.clip("evenodd")),o?n.setTransform(f,g,x,p,m-T,y):n.translate(-T/f,0),e.inset?Jr(n,d,Oh(t,e)):Ii(n,Wh($n(t.curves),r)),o?n.setTransform(f,g,x,p,m,y):n.translate(T/f,0),n.shadowOffsetX=T+f*e.offsetX.number+x*e.offsetY.number,n.shadowOffsetY=g*e.offsetX.number+p*e.offsetY.number,n.shadowBlur=e.blur.number*l.scale,n.shadowColor=Vt(e.color),n.fillStyle="rgb(0, 0, 0)",n.fill(e.inset?"evenodd":"nonzero")}finally{n.restore()}},YE=class{ctx;context;scale;createFontStyle;constructor(n){this.ctx=n.ctx,this.context=n.context,this.scale=n.scale,this.createFontStyle=n.createFontStyle}async render(n){let t=n.container,e=t.styles,i=t.bounds,s=this.scale;if(i.width<=0||i.height<=0)return;let r=this.ctx.canvas.ownerDocument??document,o=Math.ceil(i.width),a=Math.ceil(i.height),l=Math.ceil(i.width*s),c=Math.ceil(i.height*s),h=this.createLayer(r,l,c);if(!h)return;let u=null,d=null,f=null;try{h.ctx.scale(s,s);let[g]=this.createFontStyle(e);h.ctx.font=g??"",h.ctx.textBaseline="alphabetic",h.ctx.textAlign="left",h.ctx.direction=e.direction===1?"rtl":"ltr";let x=om(h.ctx,e.fontSize.number),p=new lm({ctx:h.ctx,context:this.context,canvas:h.canvas,options:{width:o,height:a,scale:1}});On(e.backgroundColor)||(h.ctx.fillStyle=Vt(e.backgroundColor),h.ctx.fillRect(0,0,o,a)),h.ctx.save(),h.ctx.translate(-i.left,-i.top),await p.renderBackgroundImage(t),h.ctx.restore();let m={bounds:i,baseline:x,letterSpacing:e.letterSpacing,writingMode:e.writingMode};if(u=this.createGlyphLayer(r,l,c,h.ctx),!u)return;let y=!!e.webkitTextStrokeWidth;y&&(u.ctx.strokeStyle=Vt(e.webkitTextStrokeColor),u.ctx.lineWidth=e.webkitTextStrokeWidth,u.ctx.lineJoin=am());for(let M of t.textNodes)for(let v of M.textBounds)this.drawGlyphs(u,v,m,(E,T,_,w)=>{E.fillText(T,_,w),y&&E.strokeText(T,_,w)});if(h.ctx.globalCompositeOperation="destination-in",h.ctx.drawImage(u.canvas,0,0,o,a),f=this.renderShadowSilhouettes(n,r,l,c,h.ctx,e,m),f){if(d=this.createLayer(r,l,c),!d)return;for(let M of f)d.ctx.drawImage(M,0,0);d.ctx.drawImage(h.canvas,0,0),this.ctx.drawImage(d.canvas,i.left,i.top,i.width,i.height)}else this.ctx.drawImage(h.canvas,i.left,i.top,i.width,i.height)}finally{ie(h.canvas),u&&ie(u.canvas),d&&ie(d.canvas),f&&f.forEach(ie)}}createLayer(n,t,e){let i=n.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d");return s?{canvas:i,ctx:s}:null}createGlyphLayer(n,t,e,i){let s=this.createLayer(n,t,e);return s?(s.ctx.scale(this.scale,this.scale),s.ctx.font=i.font,s.ctx.textBaseline=i.textBaseline,s.ctx.textAlign=i.textAlign,s.ctx.direction=i.direction,s.ctx.fillStyle="#000",s):null}drawGlyphs(n,t,e,i){let s=t.bounds.left-e.bounds.left,r=t.bounds.top-e.bounds.top+e.baseline,{letterSpacing:o,writingMode:a}=e;if(o<=0){i(n.ctx,t.text,s,r);return}if($r(a)){i(n.ctx,t.text,s,r);return}let l=s;for(let c of Ci(t.text))i(n.ctx,c,l,r),l+=n.ctx.measureText(c).width+o}renderShadowSilhouettes(n,t,e,i,s,r,o){let a=r.textShadow;if(!a.length)return null;let l=[];for(let c=a.length-1;c>=0;c--){let h=N(a,c),u=this.createGlyphLayer(t,e,i,s);if(u){u.ctx.shadowColor=Vt(h.color),u.ctx.shadowOffsetX=h.offsetX.number*this.scale,u.ctx.shadowOffsetY=h.offsetY.number*this.scale,u.ctx.shadowBlur=h.blur.number*this.scale,u.ctx.fillStyle=Vt(h.color);for(let d of n.container.textNodes)for(let f of d.textBounds)this.drawGlyphs(u,f,o,(g,x,p,m)=>{g.fillText(x,p,m)});l.push(u.canvas)}}return l.length?l:null}},qE=class Uh{surfaceRoot;surfaceBudget;canvas;ctx;context;options;backgroundRenderer;borderRenderer;borderImageRenderer;effectsRenderer;textRenderer;textClipRenderer;legacySubtree=!1;constructor(t,e,i,s={pixels:0}){this.surfaceRoot=i,this.surfaceBudget=s,this.context=t,this.options=e,this.canvas=e.canvas?e.canvas:t.resourceDocument.createElement("canvas");let r=this.canvas.getContext("2d");if(!r)throw e.canvas||ie(this.canvas),i?new Xe("Filter surface canvas is unavailable"):new Error("Failed to get 2D rendering context from canvas");this.ctx=r,e.canvas||(this.canvas.width=Math.floor(e.width*e.scale),this.canvas.height=Math.floor(e.height*e.scale),this.canvas.style.width=`${e.width}px`,this.canvas.style.height=`${e.height}px`),this.ctx.scale(this.options.scale,this.options.scale),this.ctx.translate(-e.x,-e.y),this.ctx.textBaseline="bottom",e.imageSmoothing!==void 0&&(this.ctx.imageSmoothingEnabled=e.imageSmoothing),e.imageSmoothingQuality&&(this.ctx.imageSmoothingQuality=e.imageSmoothingQuality),this.backgroundRenderer=new lm({ctx:this.ctx,context:this.context,canvas:this.canvas,options:{width:e.width,height:e.height,scale:e.scale}}),this.borderRenderer=new EE({ctx:this.ctx},{path:o=>this.path(o),formatPath:o=>this.formatPath(o)}),this.borderImageRenderer=new CE(this.ctx),this.effectsRenderer=new PE({ctx:this.ctx,scale:e.scale},{path:o=>this.path(o)}),this.textRenderer=new vE({ctx:this.ctx,options:{scale:e.scale}}),this.textClipRenderer=new YE({ctx:this.ctx,context:this.context,scale:e.scale,createFontStyle:o=>this.textRenderer.createFontStyle(o)}),this.context.logger.debug(`Canvas renderer initialized (${e.width}x${e.height}) with scale ${e.scale}`)}async renderStack(t){let e=t.element.container.styles;if(e.isVisible()){let i=ml(e.filter),s=i!==null&&i.functions.length>0,r=e.maskImage.length>0,o=e.webkitBoxReflect,a=e.mixBlendMode!==be.NORMAL,l=o&&!xh(this.ancestorTransform(t.element));if(l&&this.context.logger.warn("-webkit-box-reflect under an ancestor transform is not supported; the reflection is skipped for this subtree"),t.element!==this.surfaceRoot&&!this.legacySubtree&&!l&&(r||o||a||i!==null&&(s||e.opacity<1))&&this.canComposite(t.element)){if(!await this.renderCompositedStack(t,i,r,o,a)){this.legacySubtree=!0;try{await this.renderStackContent(t)}finally{this.legacySubtree=!1}}return}await this.renderStackContent(t)}}canComposite(t){let e=r=>{let o=r.styles;return o.clipPath.type===0&&!Oe(o.display,2048)&&ml(o.filter)!==null},i=r=>e(r)&&r.elements.every(i),s=t.parent;for(;s&&s!==this.surfaceRoot;){if(!e(s.container))return!1;s=s.parent}return i(t.container)}ancestorTransform(t){let e=[],i=t;for(;i&&i!==this.surfaceRoot;){for(let r of i.effects)Zr(r)&&e.push(r);i=i.parent}if(e.length===0)return Lf;let s=Lf;for(let r=e.length-1;r>=0;r--){let o=N(e,r),a=zs(zs([1,0,0,1,o.offsetX,o.offsetY],o.matrix),[1,0,0,1,-o.offsetX,-o.offsetY]);s=zs(s,a)}return s}async renderCompositedStack(t,e,i,s,r=!1){let o=this.options.signal;if(o?.aborted)throw new DOMException("The operation was aborted.","AbortError");let a=t.element.container,l=this.ancestorTransform(t.element),c=t.element.effects.filter(Zr),h=l;for(let y of c)h=zs(h,zs(zs([1,0,0,1,y.offsetX,y.offsetY],y.matrix),[1,0,0,1,-y.offsetX,-y.offsetY]));let u=im(a),d=Nh(xh(h)?u:sm(h,u),new Ee(this.options.x,this.options.y,this.options.width,this.options.height),e?jp(e,a.filterReferences):0,this.options.scale);if(!d.width||!d.height)return!0;let f=Yr(this.surfaceBudget,Math.ceil(d.width*this.options.scale),Math.ceil(d.height*this.options.scale));if(!f)return this.context.logger.warn("Filter surface budget exceeded; mask/filter/blend effects are dropped for this subtree"),!1;let g=xh(l)||!i?d:pE(l,d)??d,x={...this.options,canvas:void 0,backgroundColor:null,x:g.left,y:g.top,width:g.width,height:g.height},p,m;try{p=new Uh(this.context,x,t.element,this.surfaceBudget),await p.renderStackContent(t),p.effectsRenderer.applyEffects([]),e&&(m=await Kr(p.canvas,e,a.styles.opacity,x.scale,o,{references:a.filterReferences,origin:{x:a.bounds.left-g.left,y:a.bounds.top-g.top}}));let y=m??p.canvas;if(i&&await this.applyMask(y,t.element.container.styles,g,a.bounds,c),o?.aborted)throw new DOMException("The operation was aborted.","AbortError");let M=t.element.effects,v=t.element.getEffects(4,this.surfaceRoot).filter(E=>!M.includes(E)||!Hh(E)&&!Vh(E)&&!Gh(E)&&!Ml(E)&&!Zr(E));return this.effectsRenderer.applyEffects(v),r?(this.ctx.save(),this.ctx.globalCompositeOperation=t.element.container.styles.mixBlendMode,this.ctx.drawImage(y,x.x,x.y,y.width/x.scale,y.height/x.scale),this.ctx.restore()):this.ctx.drawImage(y,x.x,x.y,y.width/x.scale,y.height/x.scale),s&&await this.drawReflection(y,t.element.container.bounds,d,s),!0}catch(y){if(!(y instanceof Xe))throw y;return this.context.logger.info(`${y.message}; using the existing renderer`),!1}finally{p&&ie(p.canvas),m&&ie(m),this.surfaceBudget.pixels-=f}}async applyMask(t,e,i,s,r){let o=t.getContext("2d");if(!o)return;let a=this.context.resourceDocument.createElement("canvas");a.width=t.width,a.height=t.height;let l=a.getContext("2d");if(!l){ie(a);return}l.scale(this.options.scale,this.options.scale),l.translate(-i.left,-i.top);for(let h=r.length-1;h>=0;h--){let u=N(r,h);l.translate(u.offsetX,u.offsetY),l.transform(...u.matrix),l.translate(-u.offsetX,-u.offsetY)}let c={left:s.left,top:s.top,width:s.width,height:s.height};try{await Nf(l,e.maskImage,e,c,async h=>await this.context.cache.match(h))}catch(h){this.context.logger.error(`Error rendering mask-image: ${h instanceof Error?h.message:h}`),ie(a);return}o.save();try{o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="destination-in",o.drawImage(a,0,0)}finally{o.restore(),ie(a)}}async drawReflection(t,e,i,s){let r=this.options.scale,o=Math.ceil(e.width*r),a=Math.ceil(e.height*r);if(o<=0||a<=0)return;let l=Yr(this.surfaceBudget,o,a);if(!l)return;let c,h;try{c=this.context.resourceDocument.createElement("canvas"),c.width=o,c.height=a;let u=c.getContext("2d");if(!u)return;let d=Math.round((e.left-i.left)*r),f=Math.round((e.top-i.top)*r),g=s.direction==="left"||s.direction==="right";u.save();try{g?(u.translate(o,0),u.scale(-1,1)):(u.translate(0,a),u.scale(1,-1)),u.drawImage(t,-d,-f)}finally{u.restore()}if(s.mask){h=this.context.resourceDocument.createElement("canvas"),h.width=o,h.height=a;let y=h.getContext("2d");if(y){y.scale(r,r),await Nf(y,[s.mask],{maskPosition:[],maskRepeat:[],maskSize:[]},{left:0,top:0,width:e.width,height:e.height},async M=>await this.context.cache.match(M)),u.save();try{g?(u.translate(o,0),u.scale(-1,1)):(u.translate(0,a),u.scale(1,-1)),u.globalCompositeOperation="destination-in",u.drawImage(h,0,0,o,a)}finally{u.restore()}}}let x=s.offset,p=e.left,m=e.top;s.direction==="below"?m=e.top+e.height+x:s.direction==="above"?m=e.top-e.height-x:s.direction==="right"?p=e.left+e.width+x:p=e.left-e.width-x,this.ctx.save();try{this.ctx.filter="none",this.ctx.drawImage(c,p,m,e.width,e.height)}finally{this.ctx.restore()}}finally{c&&ie(c),h&&ie(h),this.surfaceBudget.pixels-=l}}async renderNode(t){if(t.container.debugRender)debugger;t.container.styles.isVisible()&&(await this.renderNodeBackgroundAndBorders(t),await this.renderNodeContent(t))}renderReplacedElement(t,e,i){let s=i.naturalWidth||t.intrinsicWidth,r=i.naturalHeight||t.intrinsicHeight;if(i&&s>0&&r>0){let o=eo(t),a=Li(e);this.path(a),this.ctx.save(),this.ctx.clip();let{sx:l,sy:c,sw:h,sh:u,dx:d,dy:f,dw:g,dh:x}=UE(s,r,o,t.styles.objectFit,t.styles.objectPosition);this.ctx.drawImage(i,l,c,h,u,d,f,g,x),this.ctx.restore()}}async renderNodeContent(t){this.effectsRenderer.applyEffects(t.getEffects(4,this.surfaceRoot));let e=t.container,i=t.curves,s=e.styles,r=eo(e);for(let o of e.textNodes)await this.textRenderer.renderTextNode(o,s,r);await FE(this.ctx,this.context,{scale:this.options.scale,backgroundColor:this.options.backgroundColor,x:this.options.x,y:this.options.y,width:this.options.width,height:this.options.height},(o,a)=>new Uh(o,a,void 0,this.surfaceBudget),e,i,s,(o,a,l)=>this.renderReplacedElement(o,a,l)),BE(this.ctx,this.textRenderer,this.path.bind(this),e,s),await VE(this.ctx,this.context,this.textRenderer,t,e,s)}async renderStackContent(t){if(t.element.container.debugRender)debugger;let e=this.options.signal;await this.renderNodeBackgroundAndBorders(t.element);for(let i of t.negativeZIndex){if(e?.aborted)throw new DOMException("The operation was aborted.","AbortError");await this.renderStack(i)}if(e?.aborted)throw new DOMException("The operation was aborted.","AbortError");await this.renderNodeContent(t.element);for(let i of t.nonInlineLevel)await this.renderNode(i);for(let i of t.nonPositionedFloats){if(e?.aborted)throw new DOMException("The operation was aborted.","AbortError");await this.renderStack(i)}for(let i of t.nonPositionedInlineLevel){if(e?.aborted)throw new DOMException("The operation was aborted.","AbortError");await this.renderStack(i)}for(let i of t.inlineLevel)await this.renderNode(i);for(let i of t.zeroOrAutoZIndexOrTransformedOrOpacity){if(e?.aborted)throw new DOMException("The operation was aborted.","AbortError");await this.renderStack(i)}for(let i of t.positiveZIndex){if(e?.aborted)throw new DOMException("The operation was aborted.","AbortError");await this.renderStack(i)}}path(t){Ii(this.ctx,t)}formatPath(t){Al(this.ctx,t)}async renderSurfaceBoxShadow(t,e){let i=e.spread.number,s=e.blur.number/2,r=Math.ceil(3*s)+1,o=t.container.bounds.add(-i,-i,2*i,2*i);if(o.width<=0||o.height<=0)return;let a=this.options.scale,l=Nh(o.add(-r,-r,2*r,2*r),new Ee(this.options.x-e.offsetX.number,this.options.y-e.offsetY.number,this.options.width,this.options.height),r,a);if(!l.width||!l.height)return;let c=Math.ceil(l.width*a),h=Math.ceil(l.height*a),u=Yr(this.surfaceBudget,c,h);if(!u)throw new Xe("Box shadow surface budget exceeded");let d,f;try{d=this.context.resourceDocument.createElement("canvas"),d.width=c,d.height=h;let g=d.getContext("2d");if(!g)throw new Xe("Box shadow surface canvas is unavailable");g.scale(a,a),g.translate(-l.left,-l.top),Ii(g,Sl($n(t.curves),-i,-i,2*i,2*i)),g.fillStyle=Vt(e.color),g.fill(),f=await Kr(d,{functions:[{kind:"blur",value:s}]},1,a,this.options.signal),this.ctx.save();try{this.ctx.beginPath(),this.ctx.rect(this.options.x,this.options.y,this.options.width,this.options.height),Al(this.ctx,$n(t.curves)),this.ctx.closePath(),this.ctx.clip("evenodd"),this.ctx.drawImage(f,l.left+e.offsetX.number,l.top+e.offsetY.number,f.width/a,f.height/a)}finally{this.ctx.restore()}}finally{d&&ie(d),f&&ie(f),this.surfaceBudget.pixels-=u}}async renderNodeBackgroundAndBorders(t){this.effectsRenderer.applyEffects(t.getEffects(2,this.surfaceRoot)),!this.surfaceRoot&&t.container.styles.backdropFilter&&await this.renderBackdropFilter(t);let e=t.container.styles,i=!On(e.backgroundColor)||e.backgroundImage.length,s=ZE(e),r=[{style:e.borderTopStyle,color:e.borderTopColor,width:e.borderTopWidth},{style:e.borderRightStyle,color:e.borderRightColor,width:e.borderRightWidth},{style:e.borderBottomStyle,color:e.borderBottomColor,width:e.borderBottomWidth},{style:e.borderLeftStyle,color:e.borderLeftColor,width:e.borderLeftWidth}],o=ts(e.backgroundClip,0),a=$E(o,t.curves);if(i||e.boxShadow.length){s&&t.container.textNodes.length>0?await this.textClipRenderer.render(t):(this.ctx.save(),this.path(a),this.ctx.clip(),On(e.backgroundColor)||(this.ctx.fillStyle=Vt(e.backgroundColor),this.ctx.fill()),await this.backgroundRenderer.renderBackgroundImage(t.container),this.ctx.restore());for(let c of e.boxShadow.slice(0).reverse()){if(this.surfaceRoot&&!c.inset){await this.renderSurfaceBoxShadow(t,c);continue}await XE(this.ctx,t,c,this.options,this.surfaceBudget)}}if(e.borderImageSource){let c=e.borderImageSource,h=t.container.bounds,u=[Math.max(0,e.borderTopWidth),Math.max(0,e.borderRightWidth),Math.max(0,e.borderBottomWidth),Math.max(0,e.borderLeftWidth)],d=null;if(c.type===0){let f=c.url;try{d=await this.context.cache.match(f)??null}catch{this.context.logger.error(`Error loading border-image ${f}`)}}else d=this.rasterizeGradientSource(c,h);if(d){let f=AE(e.borderImageOutset,u),g=h.add(-f.left,-f.top,f.left+f.right,f.top+f.bottom),x=TE(e.borderImageWidth,u,g);this.borderImageRenderer.renderBorderImage(h,d,e.borderImageSlice,e.borderImageRepeat,x[0],x[1],x[2],x[3],f)}return}let l=0;for(let c of r){if(c.style!==0&&!On(c.color)&&c.width>0){let h=async()=>{c.style===2?await this.borderRenderer.renderDashedDottedBorder(c.color,c.width,l,t.curves,2):c.style===3?await this.borderRenderer.renderDashedDottedBorder(c.color,c.width,l,t.curves,3):c.style===4?await this.borderRenderer.renderDoubleBorder(c.color,c.width,l,t.curves):await this.borderRenderer.renderSolidBorder(c.color,l,t.curves)},u=t.container.legendBounds;if(l===0&&u){let d=t.container.bounds,f=u.left-d.left,g=u.left+u.width-d.left;f>0&&(this.ctx.save(),this.ctx.beginPath(),this.ctx.rect(d.left,d.top,f,d.height),this.ctx.clip(),await h(),this.ctx.restore());let x=d.left+g,p=d.width-g;p>0&&(this.ctx.save(),this.ctx.beginPath(),this.ctx.rect(x,d.top,p,d.height),this.ctx.clip(),await h(),this.ctx.restore())}else await h()}l++}this.renderOutline(t)}renderOutline(t){let e=t.container.styles;if(e.outlineStyle===0||e.outlineStyle===1)return;let i=Math.max(0,e.outlineWidth);if(i<=0)return;let s=e.outlineColor??e.color;if(On(s))return;let r=Math.max(0,e.outlineOffset)+i/2,o=Sl($n(t.curves),-r,-r,2*r,2*r);this.ctx.save();try{this.ctx.strokeStyle=Vt(s),this.ctx.lineWidth=i,e.outlineStyle===3?this.ctx.setLineDash([i*3,i*3]):e.outlineStyle===4&&this.ctx.setLineDash([i,i*2]),this.path(o),this.ctx.stroke()}finally{this.ctx.restore()}}rasterizeGradientSource(t,e){let i=Math.max(1,Math.ceil(e.width)),s=Math.max(1,Math.ceil(e.height)),r=(this.ctx.canvas.ownerDocument??document).createElement("canvas");r.width=i,r.height=s;let o=r.getContext("2d");if(!o)return null;if(t.type===1||t.type===3){let a=t,[l,c,h,u,d]=vl(a.angle,i,s),f=Nn(a.stops,l||i),g=t.type===3,x=g?qs(f):null,p=o.createLinearGradient(c,h,u,d);if(x)x.forEach(m=>{p.addColorStop(Math.min(1,Math.max(0,m.stop)),m.color)});else if(g){let m=Vt(N(f,f.length-1).color);p.addColorStop(0,m),p.addColorStop(1,m)}else wl(f).forEach(m=>{p.addColorStop(m.stop,m.color)});return o.fillStyle=p,o.fillRect(0,0,i,s),r}if(t.type===2||t.type===4){let a=t,l=a.position.length===0?[Qe]:a.position,c=_t(N(l,0),i),h=_t(N(l,l.length-1),s),[u,d]=bl(a,c,h,i,s);if(u<=0||d<=0)return null;let f=this.ctx.canvas.ownerDocument??document,g=El(f,u,d,a.stops,t.type===4);return g?(o.fillStyle=g.lastColor,o.fillRect(0,0,i,s),o.drawImage(g.canvas,c-u,h-d,u*2,d*2),ie(g.canvas),r):null}if(t.type===5||t.type===6){let a=t,l=_t(N(a.position,0),i),c=_t(N(a.position,1),s),h=o.createConicGradient(a.angle-Math.PI/2,l,c),u;if(t.type===6){let d=Nn(a.stops,1),f=N(d,0),g=N(d,d.length-1),x=Math.max(g.stop-f.stop,.01);u=[];let p=Math.ceil(1/x);for(let y=0;y<p;y++)for(let M of d){let v=y*x+(M.stop-f.stop);if(v>1)break;u.push({stop:v,color:Vt(M.color)})}let m=N(u,u.length-1);m&&m.stop<1&&u.push({stop:1,color:m.color})}else u=Nn(a.stops,Math.max(i,s)).map(d=>({stop:d.stop,color:Vt(d.color)}));return u.forEach(d=>{h.addColorStop(Math.min(1,Math.max(0,d.stop)),d.color)}),o.fillStyle=h,o.fillRect(0,0,i,s),r}return this.context.logger.warn("Unsupported border-image source; only URL and gradient images are supported"),null}async renderBackdropFilter(t){let e=ml(t.container.styles.backdropFilter);if(!e||e.functions.length===0)return;let i=t.container.bounds;if(i.width<=0||i.height<=0)return;let s=this.options.scale,r=Math.ceil(i.width*s),o=Math.ceil(i.height*s);if(r<=0||o<=0)return;let a=Yr(this.surfaceBudget,r,o);if(!a)return;let l,c;try{l=this.context.resourceDocument.createElement("canvas"),l.width=r,l.height=o;let h=l.getContext("2d");if(!h)return;let u=Math.round((i.left-this.options.x)*s),d=Math.round((i.top-this.options.y)*s);h.drawImage(this.canvas,u,d,r,o,0,0,r,o);try{c=await Kr(l,e,1,s,this.options.signal)}catch(f){if(f instanceof Xe){this.context.logger.info(`${f.message}; rendering without the backdrop effect`);return}throw f}if(this.options.signal?.aborted)throw new DOMException("The operation was aborted.","AbortError");this.ctx.save();try{this.ctx.filter="none",this.ctx.drawImage(c,i.left,i.top,i.width,i.height)}finally{this.ctx.restore()}}finally{l&&ie(l),c&&ie(c),this.surfaceBudget.pixels-=a}}async render(t){try{this.options.backgroundColor&&(this.ctx.fillStyle=Vt(this.options.backgroundColor),this.ctx.fillRect(this.options.x,this.options.y,this.options.width,this.options.height));let e=W1(t);return await this.renderStack(e),this.effectsRenderer.applyEffects([]),this.canvas}catch(e){throw this.options.canvas||ie(this.canvas),e}}},$E=(n,t)=>{switch(n){case 0:return $n(t);case 2:return B1(t);default:return Li(t)}},ZE=n=>n.backgroundClip.some(t=>t===3),KE=class{canvas;ctx;options;context;constructor(n,t){this.context=n,this.options=t,this.canvas=t.canvas?t.canvas:n.resourceDocument.createElement("canvas");let e=this.canvas.getContext("2d");if(!e)throw new Error("Failed to get 2D rendering context from canvas");this.ctx=e,this.canvas.width=Math.floor(t.width*t.scale),this.canvas.height=Math.floor(t.height*t.scale),this.canvas.style.width=`${t.width}px`,this.canvas.style.height=`${t.height}px`,this.ctx.scale(this.options.scale,this.options.scale),this.ctx.translate(-t.x,-t.y),this.context.logger.debug(`EXPERIMENTAL ForeignObject renderer initialized (${t.width}x${t.height} at ${t.x},${t.y}) with scale ${t.scale}`)}async render(n){if(this.options.signal?.aborted)throw new DOMException("The operation was aborted.","AbortError");let t=JE(n),e=p1(this.options.width,this.options.height,0,0,n),i=m1(e);t();try{let s=await i;if(this.options.signal?.aborted)throw new DOMException("The operation was aborted.","AbortError");return this.options.backgroundColor&&(this.ctx.fillStyle=Vt(this.options.backgroundColor),this.ctx.fillRect(this.options.x,this.options.y,this.options.width,this.options.height)),this.ctx.drawImage(s,this.options.x,this.options.y,this.options.width,this.options.height),this.canvas}catch(s){throw this.options.canvas||ie(this.canvas),s}}},Uf=["marginTop","marginRight","marginBottom","marginLeft","top","right","bottom","left"],JE=n=>{let t=n.style,e=Uf.map(i=>[i,t[i]]);for(let i of Uf)t[i]=i.startsWith("margin")?"0px":"auto";return()=>{for(let[i,s]of e)t[i]=s}},QE=class{id;enabled;start;constructor({id:n,enabled:t}){this.id=n,this.enabled=t,this.start=Date.now()}debug(...n){this.enabled&&(typeof window<"u"&&window.console&&typeof console.debug=="function"?console.debug(this.id,`${this.getTime()}ms`,...n):this.info(...n))}getTime(){return Date.now()-this.start}info(...n){this.enabled&&typeof window<"u"&&window.console&&typeof console.info=="function"&&console.info(this.id,`${this.getTime()}ms`,...n)}warn(...n){this.enabled&&(typeof window<"u"&&window.console&&typeof console.warn=="function"?console.warn(this.id,`${this.getTime()}ms`,...n):this.info(...n))}error(...n){this.enabled&&(typeof window<"u"&&window.console&&typeof console.error=="function"?console.error(this.id,`${this.getTime()}ms`,...n):this.info(...n))}},jE=class{context;_options;_cache=new Map;maxSize;_pendingOperations=new Map;_deferMode=!1;_collectedUrls=new Set;_evictionSuspendCount=0;get _evictionEnabled(){return this._evictionSuspendCount===0}constructor(n,t){if(this.context=n,this._options=t,this.maxSize=t.maxCacheSize??100,this.maxSize<1)throw new Error("Cache maxSize must be at least 1");this.maxSize>1e4&&this.context.logger.warn(`Cache maxSize ${this.maxSize} is very large and may cause memory issues. Consider using a smaller value (recommended: 100-1000).`)}startDefer(){this._deferMode=!0,this._evictionSuspendCount++}async preloadAll(n=10,t,e){this._deferMode=!1;let i=Array.from(this._collectedUrls);this._collectedUrls.clear();try{if(i.length===0)return;let s=Math.max(1,Math.min(n,100));this.context.logger.debug(`Preloading ${i.length} image(s) with concurrency ${s}`);let r=0,o=e?new Promise((a,l)=>{let c=()=>l(new DOMException("The operation was aborted.","AbortError"));e.aborted?c():e.addEventListener("abort",c,{once:!0})}):null;o?.catch(()=>{}),t?.(0,i.length);for(let a=0;a<i.length;a+=s){Ue(e);let l=i.slice(a,a+s);l.map(h=>this._addImageWithPending(h));let c=Promise.allSettled(l.map(h=>this._cache.get(h)?.value??Promise.resolve()));await(o?Promise.race([c,o]):c),r+=l.length,t?.(r,i.length)}}finally{this._evictionSuspendCount=Math.max(0,this._evictionSuspendCount-1)}}addImage(n){if(this._deferMode)return!this.has(n)&&(zr(n)||Ff(n))&&this._collectedUrls.add(n),Promise.resolve();let t=this._pendingOperations.get(n);if(t)return t;if(this.has(n)){let e=this._cache.get(n);return this._cache.delete(n),this._cache.set(n,e),Promise.resolve()}return zr(n)||Ff(n)?this._addImageWithPending(n):Promise.resolve()}_addImageWithPending(n){let t=this._pendingOperations.get(n);if(t)return t;let e=this._addImageInternal(n);return this._pendingOperations.set(n,e),e.finally(()=>{this._pendingOperations.delete(n)}),e}async _addImageInternal(n){let t=this._options.imageTimeout??15e3,e=this.withTimeout(this.loadImage(n),t,`Timed out (${t}ms) loading image`);e.catch(i=>{let s=i instanceof Error?i.message:String(i),r=`Failed to load image ${n.substring(0,256)}: ${s}`;this.context.logger.error(r),this.context.onError?.(new Error(r))}),this.set(n,e)}withTimeout(n,t,e){if(t<=0)return n;let i,s=new Promise((r,o)=>{i=setTimeout(()=>o(new Error(e)),t)});return Promise.race([n,s]).finally(()=>{i!==void 0&&clearTimeout(i)})}match(n){let t=this._cache.get(n);if(t)return this._cache.delete(n),this._cache.set(n,t),t.value}set(n,t){if(this._cache.has(n))this._cache.delete(n);else if(this._evictionEnabled&&this._cache.size>=this.maxSize){let e=this._cache.keys().next().value;e!==void 0&&(this._cache.delete(e),this.context.logger.debug(`Cache: Evicted LRU entry: ${e}`))}this._cache.set(n,{value:t})}size(){return this._cache.size}getMaxSize(){return this.maxSize}clear(){this._cache.clear()}async loadImage(n){let t=this.context.originChecker,e=c=>t.isSameOrigin(c),i=typeof this._options.customIsSameOrigin=="function"?await this._options.customIsSameOrigin(n,e):e(n),s=!i&&this._options.allowTaint===!1&&!ul(n)&&!zr(n)&&typeof this._options.proxy!="string",r=!ul(n)&&(this._options.useCORS===!0||s)&&is.SUPPORT_CORS_IMAGES&&!i,o=!ul(n)&&!i&&!zr(n)&&typeof this._options.proxy=="string"&&!r;if(!i&&this._options.allowTaint===!1&&!ul(n)&&!zr(n)&&!o&&!r)return;let a=n;o&&(a=await this.proxy(a)),this.context.logger.debug(`Added image ${n.substring(0,256)}`);let l=this.context.config.window.Image??Image;return await new Promise((c,h)=>{let u=new l;u.onload=()=>c(u),u.onerror=h,(iT(a)||r)&&(u.crossOrigin="anonymous"),u.src=a,u.complete===!0&&(typeof u.decode=="function"?u.decode().then(()=>c(u),()=>h(new Error(`Failed to decode image ${a.substring(0,256)}`))):setTimeout(()=>c(u),500))})}has(n){return this._cache.has(n)}keys(){return Promise.resolve(Array.from(this._cache.keys()))}proxy(n){let t=this._options.proxy;if(!t)throw new Error("No proxy defined");let e=n.substring(0,256);return new Promise((i,s)=>{let r=new XMLHttpRequest;r.onload=()=>{if(r.status===200){let a=new FileReader;a.addEventListener("load",()=>i(a.result),!1),a.addEventListener("error",l=>s(l),!1),a.readAsDataURL(r.response)}else s(`Failed to proxy resource ${e} with status code ${r.status}`)},r.onerror=s;let o=t.indexOf("?")>-1?"&":"?";if(r.open("GET",`${t}${o}url=${encodeURIComponent(n)}&responseType=blob`),r.responseType="blob",this._options.imageTimeout){let a=this._options.imageTimeout;r.timeout=a,r.ontimeout=()=>s(`Timed out (${a}ms) proxying ${e}`)}r.send()})}},tT=/^data:image\/svg\+xml/i,eT=/^data:image\/.*;base64,/i,nT=/^data:image\/.*/i,Ff=n=>is.SUPPORT_SVG_DRAWING||!sT(n),ul=n=>nT.test(n),iT=n=>eT.test(n),zr=n=>n.substring(0,4)==="blob",sT=n=>n.slice(-3).toLowerCase()==="svg"||tT.test(n),rT=class{baseUri;origin;constructor(n){if(!n||!n.document)throw new Error("Valid window object required for OriginChecker");if(!n.location||!n.location.href)throw new Error("Window object must have valid location");this.baseUri=n.location.href,this.origin=this.getOrigin(n.location.href)}getOrigin(n){try{return new URL(n,this.baseUri).origin}catch{return""}}isSameOrigin(n){return this.getOrigin(n)===this.origin}getContextOrigin(){return this.origin}},oT=class cm{static instanceCount=1;instanceName=`#${cm.instanceCount++}`;logger;cache;originChecker;config;onError;_windowBounds;constructor(t,e,i){this.config=i,this.logger=new QE({id:this.instanceName,enabled:t.logging}),this.originChecker=new rT(i.window),this.cache=t.cache??i.cache??new jE(this,t),this.onError=t.onError,this._windowBounds=e}get windowBounds(){return this._windowBounds}get resourceDocument(){let t=this.config.window.document;return t||(typeof document<"u"?document:void 0)}adjustWindowBounds(t,e){this._windowBounds=this._windowBounds.add(t,e,0,0)}},aT=n=>{["scale","width","height","imageTimeout","x","y","windowWidth","windowHeight","scrollX","scrollY"].forEach(t=>{let e=n[t];if(e!=null&&typeof e!="number"){let i=Number(e);Number.isNaN(i)||(n[t]=i)}})},lT=n=>({allowTaint:n.allowTaint??!1,imageTimeout:n.imageTimeout??15e3,proxy:n.proxy,useCORS:n.useCORS??!1,customIsSameOrigin:n.customIsSameOrigin,maxCacheSize:n.maxCacheSize}),cT=(n,t,e)=>({logging:n.logging??!0,cache:n.cache??t.cache,...e}),hT=800,uT=600,Bf=0,dT=(n,t)=>{let e=t;return{windowWidth:n.windowWidth??e.innerWidth??hT,windowHeight:n.windowHeight??e.innerHeight??uT,scrollX:n.scrollX??e.pageXOffset??Bf,scrollY:n.scrollY??e.pageYOffset??Bf}},fT=(n,t,e)=>({allowTaint:n.allowTaint??!1,onclone:n.onclone,ignoreElements:n.ignoreElements,iframeContainer:n.iframeContainer,inlineImages:e,copyStyles:e,cspNonce:n.cspNonce??t.cspNonce,signal:n.signal}),pT=(n,t,e,i,s,r,o)=>({canvas:n.canvas,backgroundColor:t,signal:n.signal,scale:n.scale??o??1,x:(n.x??0)+e,y:(n.y??0)+i,width:n.width??Math.ceil(s),height:n.height??Math.ceil(r),imageSmoothing:n.imageSmoothing,imageSmoothingQuality:n.imageSmoothingQuality}),mT=(n,t,e)=>{let i=t.ownerDocument,s=i.documentElement?Ys(n,getComputedStyle(i.documentElement).backgroundColor):0,r=i.body?Ys(n,getComputedStyle(i.body).backgroundColor):0,o=typeof e=="string"?Ys(n,e):e===null?0:4294967295;return t===i.documentElement?On(s)?On(r)?o:r:s:o},ji=(n,t,e,i)=>{if(n)try{n(e,i)}catch(s){t.logger.error(`onProgress callback failed: ${s instanceof Error?s.message:String(s)}`)}},gT=async(n,t,e)=>{if(aT(t),!t.skipValidation){let v=t.validator||Yy(),E=v.validateElement(n);if(!E.valid)throw new Error(E.error);let T=v.validateOptions(t);if(!T.valid)throw new Error(`Invalid options: ${T.error}`)}if(!n||typeof n!="object")throw new Error("Invalid element provided as first argument");let i=n.ownerDocument;if(!i)throw new Error("Element is not attached to a Document");let s=i.defaultView;if(!s)throw new Error("Document is not attached to a Window");let r=lT(t),o=cT(t,e,r),a=dT(t,s),l=new Ee(a.scrollX,a.scrollY,a.windowWidth,a.windowHeight),c=new oT(o,l,e),h=t.enablePerformanceMonitoring??t.logging??!1,u=new qy(c.logger,h);u.start("total",{width:a.windowWidth,height:a.windowHeight});let d=t.signal;Ue(d);let f=t.foreignObjectRendering??!1,g=fT(t,e,f);c.logger.debug(`Starting document clone with size ${l.width}x${l.height} scrolled to ${-l.left},${-l.top}`),ji(t.onProgress,c,"clone",10),u.start("clone");let x=new Sf(c,n,g),p=x.clonedReferenceElement;if(!p)throw new Error("Unable to find element in cloned iframe");let m,y,M;try{m=await x.toIFrame(i,l),u.end("clone"),ji(t.onProgress,c,"clone",30),Ue(d);let{width:v,height:E,left:T,top:_}=rp(p)||Nb(p)?$y(p.ownerDocument):Qr(c,p),w=mT(c,p,t.backgroundColor),O=pT(t,w,T,_,v,E,s.devicePixelRatio??1);f?(c.logger.debug("Document cloned, using foreign object rendering"),u.start("render-foreignobject"),y=await new KE(c,O).render(p),u.end("render-foreignobject")):(c.logger.debug(`Document cloned, element located at ${T},${_} with size ${v}x${E} using computed rendering`),c.logger.debug("Starting DOM parsing"),u.start("parse"),Ue(d),c.cache.startDefer(),M=qp(c,p,{normalizeDom:t.normalizeDom}),u.end("parse"),ji(t.onProgress,c,"parse",50),u.start("preload"),await c.cache.preloadAll(10,(P,D)=>{ji(t.onProgress,c,"preload",50+Math.round(P/D*10))},d),u.end("preload"),ji(t.onProgress,c,"layout",60),w===M.styles.backgroundColor&&(M.styles.backgroundColor=0),c.logger.debug(`Starting renderer for element at ${O.x},${O.y} with size ${O.width}x${O.height}`),u.start("render"),Ue(d),y=await new qE(c,O).render(M),u.end("render")),ji(t.onProgress,c,"render",90)}finally{u.start("cleanup");try{M&&M.restoreTree()}finally{m&&(t.removeContainer??!0)&&Sf.destroy(m),u.end("cleanup")}}return u.end("total"),c.logger.debug("Finished rendering"),h&&u.logSummary(),ji(t.onProgress,c,"render",100),y},hm=(n,t={},e)=>{let i=e||Wy.fromElement(n,{cspNonce:t.cspNonce,cache:t.cache});return gT(n,t,i)};function xT(n,t){let e=Math.abs(n-.5)*2,i=Math.abs(t-.5)*2;return Math.min(1,.78*Math.pow(e,1.4)+.32*i*i)}var kl=class{n=323;off=new Float32Array(this.n*3);vel=new Float32Array(this.n*3);k=new Float32Array(this.n);e=new Float32Array(this.n);u=new Float32Array(this.n);v=new Float32Array(this.n);lap=new Float32Array(this.n*3);awake=0;constructor(){for(let t=0;t<=18;t++)for(let e=0;e<=16;e++){let i=t*17+e,s=e/16,r=t/18,o=xT(s,r);this.u[i]=s,this.v[i]=r,this.e[i]=o,this.k[i]=150*(1-.88*o)}}step(t,e){let{off:i,vel:s,lap:r,k:o,e:a,u:l,v:c}=this,h=17,u=Math.min(Math.abs(e.vx),4200),d=e.vx<0?-1:1;for(let p=0;p<=18;p++)for(let m=0;m<=16;m++){let y=p*h+m;for(let M=0;M<3;M++){let v=0,E=0;m>0&&(v+=i[(y-1)*3+M],E++),m<16&&(v+=i[(y+1)*3+M],E++),p>0&&(v+=i[(y-h)*3+M],E++),p<18&&(v+=i[(y+h)*3+M],E++),r[y*3+M]=v-E*i[y*3+M]}}let f=0,g=(e.w*.32)**2;for(let p=0;p<this.n;p++){let m=a[p],y=p*3,M=-o[p]*i[y]+560*r[y]-4.4*s[y],v=-o[p]*i[y+1]+560*r[y+1]-4.4*s[y+1],E=-o[p]*i[y+2]+560*r[y+2]-4.4*s[y+2],T=(-1.3*e.vx-.12*e.ax)*m;e.axis==="y"?v+=T:M+=T;let _=.35*u*m*Math.sin(l[p]*5.2+e.t*7+e.seed);if(e.axis==="y"?M+=_:v+=_,E+=6.5*u*m*Math.sin(5.4*l[p]*d+2.2*c[p]-e.t*9.5+e.seed)*(e.w/260),E+=1.1*e.vx*(l[p]-.5)*2,e.hf>0){let w=(l[p]-.5)*e.w-e.hx,O=(.5-c[p])*e.h-e.hy,P=(w*w+O*O)/g;if(P<6){let D=Math.exp(-P)*(.35+m);M+=e.hvx*7.5*D,v+=e.hvy*7.5*D,E+=e.hf*D*Math.sin(Math.sqrt(P)*5-e.t*13)}}s[y]+=M*t,s[y+1]+=v*t,s[y+2]+=E*t,f+=s[y]**2+s[y+1]**2+s[y+2]**2}let x=e.w*.2;for(let p=0;p<this.n*3;p++){let m=i[p]+s[p]*t;m>x?(m=x,s[p]*=.5):m<-x&&(m=-x,s[p]*=.5),i[p]=m,f+=m*m*.5}this.awake=f/this.n}settle(){this.off.fill(0),this.vel.fill(0),this.awake=0}};var um=1,_T=.3;function dm(n){return um-(um-_T)*Math.max(0,Math.min(1,n))**1.35}var zl=class extends kl{constructor(){super();for(let t=0;t<this.n;t++){let e=dm(this.v[t]);this.e[t]*=1-e,this.k[t]=90+210*e}}step(t,e){super.step(t,{...e,axis:"y"});for(let i=0;i<this.n;i++){for(let s=0;s<3;s++){let r=i*3+s,o=e.w*(s===2?.06:.03)*(1-dm(this.v[i])),a=Math.max(-o,Math.min(o,this.off[r]));a!==this.off[r]&&(this.vel[r]*=.4),this.off[r]=a}i<=16&&(this.off.fill(0,i*3,i*3+3),this.vel.fill(0,i*3,i*3+3))}}},io=(n,t,e)=>Math.max(t,Math.min(e,n)),Vl=class{target=0;velocity=0;acceleration=0;position=0;sampleAt=0;reset(t,e){this.position=t,this.sampleAt=e,this.target=this.velocity=this.acceleration=0}sample(t,e){let i=io((e-this.sampleAt)/1e3,.016,.05);this.target=io((t-this.position)/i,-2400,2400),this.position=t,this.sampleAt=e}step(t,e){e-this.sampleAt>70&&(this.target*=Math.exp(-t*14));let i=this.velocity;this.velocity+=(this.target-this.velocity)*(1-Math.exp(-t*13)),this.acceleration=io((this.velocity-i)/Math.max(.001,t),-9e3,9e3)}};var so=".fx-poster,.fx-blank",Mn={x:6,top:18,bottom:8};function vT(n){n.vertexShader=`varying vec3 vFoldN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFoldN = normalize(normalMatrix * normal);`),n.fragmentShader=`varying vec3 vFoldN;
`+n.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","vec3 n = normalize(vFoldN);","vec3 l = normalize(vec3(-0.45, 0.55, 0.7));","float shade = clamp(0.74 + 0.26 * dot(n,l) / l.z, 0.78, 1.09);","vec3 h = normalize(l + vec3(0.0,0.0,1.0));","float sheen = max(0.0,pow(max(0.0,dot(n,h)),18.0)-pow(h.z,18.0));","diffuseColor.rgb = diffuseColor.rgb * shade + vec3(1.0,0.97,0.93) * sheen * 0.38;"].join(`
`))}function fm(n){let t=n.querySelector(".fw-body"),e=n.querySelector(".inbox-panel");if(!t||!e)return()=>{};let i=document.createElement("canvas");i.dataset.flyerScroll="",i.setAttribute("aria-hidden","true"),i.style.cssText="position:absolute;pointer-events:none;z-index:3;display:block;visibility:hidden",e.append(i);let s;try{s=new Ka({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return i.remove(),n.dataset.clothRenderer="fallback",()=>{}}s.setClearColor(0,0),s.outputColorSpace=Ge;let r=new mr,o=new $e(40,1,1,1e4),a=new Map,l=new Map,c=matchMedia("(prefers-reduced-motion: reduce)"),h=new Vl,u=!1,d=!1,f=!1,g=0,x=0,p=0,m=1,y=1,M={id:-1,x:0,y:0,at:0};n.dataset.clothRenderer="webgl",n.dataset.clothRigidity="100%-30%";function v(){return!u&&!d&&!document.hidden&&!c.matches&&n.getClientRects().length>0&&getComputedStyle(n).visibility!=="hidden"&&getComputedStyle(n).display!=="none"}function E(F){F.el.style.opacity=F.opacity,F.mesh.visible=!1}function T(){g&&cancelAnimationFrame(g),g=0,a.forEach(F=>{E(F),F.cloth.settle(),F.brush=0}),i.style.visibility="hidden",i.dataset.fold="0.00",h.reset(t.scrollTop,performance.now())}function _(){let F=t.getBoundingClientRect(),rt=e.getBoundingClientRect(),Mt=Math.max(1,t.clientWidth),V=Math.max(1,t.clientHeight);i.style.left=F.left-rt.left+e.scrollLeft+"px",i.style.top=F.top-rt.top+e.scrollTop+"px",(Mt!==m||V!==y)&&(m=Mt,y=V,s.setPixelRatio(Math.min(2,devicePixelRatio||1)),s.setSize(m,y),o.aspect=m/y,o.position.z=y/2/Math.tan(20*Math.PI/180),o.far=o.position.z*4,o.updateProjectionMatrix())}function w(F){let rt=F.mesh.geometry.attributes.position,Mt=rt.array,V=F.cloth;for(let et=0;et<V.n;et++)Mt[et*3]=(V.u[et]-.5)*(F.width+Mn.x*2)+V.off[et*3],Mt[et*3+1]=F.height/2+Mn.top-V.v[et]*(F.height+Mn.top+Mn.bottom)+V.off[et*3+1],Mt[et*3+2]=V.off[et*3+2];rt.needsUpdate=!0,F.mesh.geometry.computeVertexNormals(),F.mesh.geometry.computeBoundingSphere()}function O(){!g&&v()&&(x=performance.now(),g=requestAnimationFrame(z))}function P(){for(let[F,rt]of a)n.contains(F)||(E(rt),r.remove(rt.mesh),rt.mesh.geometry.dispose(),rt.mesh.material.map?.dispose(),rt.mesh.material.dispose(),a.delete(F));for(let F of Array.from(t.querySelectorAll(".fw-row3")))l.has(F)||(l.set(F,{dirty:!0,width:0,height:0,version:0}),Y.observe(F));for(let F of l.keys())n.contains(F)||(Y.unobserve(F),l.delete(F));D(),O()}async function D(){if(f||!v())return;let F=t.getBoundingClientRect(),rt=Array.from(l.entries()).find(([ot,Nt])=>{let Zt=ot.getBoundingClientRect();return Nt.dirty&&Zt.width>0&&Zt.bottom>F.top-100&&Zt.top<F.bottom+100});if(!rt)return;f=!0;let[Mt,V]=rt,et=V.version,pt=Array.from(Mt.querySelectorAll(so)),at=[];try{await document.fonts.ready;let ot=Math.min(2,devicePixelRatio||1),Nt=await hm(Mt,{scale:ot,backgroundColor:null,logging:!1,useCORS:!0,imageTimeout:2e3,x:-Mn.x,y:-Mn.top,width:Mt.offsetWidth+Mn.x*2,height:Mt.offsetHeight+Mn.top+Mn.bottom,ignoreElements:Zt=>Zt.tagName==="CANVAS"||Zt.tagName==="IFRAME"||Zt.tagName==="VIDEO",onclone:(Zt,Tt)=>{let Lt=Tt.closest(".fw-body");Lt&&(Lt.style.overflow="visible");let Xt=Array.from(Tt.querySelectorAll(so));Xt.forEach(Qt=>{Qt.style.transform="none",Qt.style.opacity="1"});let kt=Tt.getBoundingClientRect();Xt.forEach(Qt=>{let oe=Qt.getBoundingClientRect();at.push({x:oe.left-kt.left,y:oe.top-kt.top,w:oe.width,h:oe.height})})}});if(u||et!==V.version||!n.contains(Mt))return;for(let Zt=0;Zt<pt.length;Zt++){let Tt=pt[Zt],Lt=at[Zt];if(!Lt||!Lt.w||!Lt.h)continue;let Xt=document.createElement("canvas");Xt.width=Math.ceil((Lt.w+Mn.x*2)*ot),Xt.height=Math.ceil((Lt.h+Mn.top+Mn.bottom)*ot),Xt.getContext("2d").drawImage(Nt,Lt.x*ot,Lt.y*ot,Xt.width,Xt.height,0,0,Xt.width,Xt.height);let kt=new yr(Xt);kt.colorSpace=Ge,kt.anisotropy=Math.min(4,s.capabilities.getMaxAnisotropy());let Qt=a.get(Tt);if(Qt)E(Qt),Qt.mesh.material.map?.dispose(),Qt.mesh.material.map=kt,Qt.mesh.material.needsUpdate=!0,Qt.width=Lt.w,Qt.height=Lt.h;else{let oe=new Ts({map:kt,transparent:!0,side:yn,depthWrite:!1});oe.onBeforeCompile=vT;let Te=new _n(new Wi(1,1,16,18),oe);Te.visible=!1,Te.renderOrder=a.size;let le=new DOMMatrix(getComputedStyle(Tt).transform);Qt={el:Tt,mesh:Te,cloth:new zl,width:Lt.w,height:Lt.h,angle:Math.atan2(le.b,le.a),opacity:Tt.style.opacity,brush:0,hx:0,hy:0},a.set(Tt,Qt),r.add(Te)}Qt.cloth.settle(),w(Qt),Tt.dataset.scrollClothReady="true"}V.dirty=!1,i.dataset.ready=String(a.size),O()}catch(ot){V.dirty=!1,i.dataset.captureError=String(ot).slice(0,180)}finally{f=!1,u||D()}}function z(F){if(g=0,!v()){T();return}_();let rt=io((F-x)/1e3,.001,.04);x=F,p+=rt,h.step(rt,F);let Mt=t.getBoundingClientRect(),V=Math.abs(h.velocity)>.8,et=0,pt=0;for(let at of a.values()){let ot=at.el.getBoundingClientRect();if(!ot.width||ot.bottom<Mt.top-30||ot.top>Mt.bottom+30){E(at),at.cloth.settle();continue}let Nt=at.el.closest(".fw-row3");if(Nt&&l.get(Nt)?.dirty){E(at);continue}if(!(Math.abs(h.velocity)>1||at.brush>2||at.cloth.awake>.02)){E(at),at.cloth.settle();continue}let Tt=Math.max(1,Math.ceil(rt*120));for(let Lt=0;Lt<Tt;Lt++)at.cloth.step(rt/Tt,{w:at.width,h:at.height,vx:h.velocity*.3,ax:h.acceleration*.16,t:p,seed:at.mesh.renderOrder*1.7,hx:at.hx,hy:at.hy,hf:at.brush,hvx:0,hvy:0});at.brush*=Math.exp(-rt*12),w(at),at.mesh.position.set(ot.left+ot.width/2-Mt.left-m/2,y/2-(ot.top+ot.height/2-Mt.top),0),at.mesh.rotation.z=-at.angle,at.mesh.visible=!0,at.el.style.opacity="0";for(let Lt=2;Lt<at.cloth.off.length;Lt+=3)et=Math.max(et,Math.abs(at.cloth.off[Lt]));pt++,V=!0}i.style.visibility=pt?"visible":"hidden",i.dataset.fold=et.toFixed(2),i.dataset.peakFold=Math.max(Number(i.dataset.peakFold)||0,et).toFixed(2),i.dataset.velocity=h.velocity.toFixed(1),i.dataset.dirtyRows=String(Array.from(l.values()).filter(at=>at.dirty).length),i.dataset.movingPapers=String(pt),s.render(r,o),V&&(g=requestAnimationFrame(z))}function $(){v()&&(h.sample(t.scrollTop,performance.now()),O(),D())}function I(F){if(!v()||!F.isPrimary||F.pointerType!=="mouse"&&F.buttons===0)return;let rt=performance.now(),V=M.id===F.pointerId&&rt-M.at<100?Math.hypot(F.clientX-M.x,F.clientY-M.y)/Math.max(.016,(rt-M.at)/1e3):0;M={id:F.pointerId,x:F.clientX,y:F.clientY,at:rt};let et=F.target.closest(so),pt=et&&a.get(et);if(!pt)return;let at=et.getBoundingClientRect();pt.hx=F.clientX-at.left-at.width/2,pt.hy=at.top+at.height/2-F.clientY,pt.brush=Math.max(pt.brush,F.type==="pointerdown"?180:Math.min(260,V*.5)),O()}let Y=new ResizeObserver(F=>{for(let rt of F){let Mt=rt.target,V=l.get(Mt);V&&Mt.offsetWidth&&(V.width!==Mt.offsetWidth||V.height!==Mt.offsetHeight)&&(V.width=Mt.offsetWidth,V.height=Mt.offsetHeight,V.dirty=!0,V.version++,Mt.querySelectorAll(so).forEach(et=>{let pt=a.get(et);pt&&E(pt)}))}D(),O()}),K=new ResizeObserver(()=>{_(),O()});K.observe(t);let H=new MutationObserver(F=>{for(let rt of F){let V=(rt.target instanceof Element?rt.target:rt.target.parentElement)?.closest(".fw-row3"),et=V&&l.get(V);et&&(et.dirty=!0,et.version++,V.querySelectorAll(so).forEach(pt=>{let at=a.get(pt);at&&E(at)}))}P()});H.observe(t,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["class","aria-pressed"]});let nt=new MutationObserver(()=>{T(),v()&&(_(),P())});nt.observe(n,{attributes:!0,attributeFilter:["class","style","hidden"]});function X(){T(),v()&&P()}function tt(F){F.preventDefault(),d=!0,T(),n.dataset.clothRenderer="fallback"}return t.addEventListener("scroll",$,{passive:!0}),t.addEventListener("pointerdown",I,{passive:!0}),t.addEventListener("pointermove",I,{passive:!0}),c.addEventListener("change",X),document.addEventListener("visibilitychange",X),i.addEventListener("webglcontextlost",tt),h.reset(t.scrollTop,performance.now()),_(),P(),()=>{u=!0,T(),H.disconnect(),nt.disconnect(),K.disconnect(),Y.disconnect(),t.removeEventListener("scroll",$),t.removeEventListener("pointerdown",I),t.removeEventListener("pointermove",I),c.removeEventListener("change",X),document.removeEventListener("visibilitychange",X),i.removeEventListener("webglcontextlost",tt),a.forEach(F=>{E(F),F.mesh.material.map?.dispose(),F.mesh.material.dispose(),F.mesh.geometry.dispose(),delete F.el.dataset.scrollClothReady}),s.dispose(),i.remove(),s.forceContextLoss(),delete n.dataset.clothRenderer,delete n.dataset.clothRigidity}}var pm=document.getElementById("flyerwall");pm&&fm(pm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

html2canvas-pro/dist/html2canvas-pro.esm.js:
  (*!
  * html2canvas-pro 2.6.6 <https://yorickshan.github.io/html2canvas-pro/>
  * Copyright (c) 2024-present yorickshan and html2canvas-pro contributors
  * Released under MIT License
  *)
*/
