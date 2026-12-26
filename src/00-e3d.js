/*! Includes three.js 0.170.0, MIT License, Copyright 2010-2024 three.js authors. Full text: src3d/THREE-LICENSE.txt */
var E3D=(()=>{var fa=Object.defineProperty;var Ru=Object.getOwnPropertyDescriptor;var Cu=Object.getOwnPropertyNames;var Iu=Object.prototype.hasOwnProperty;var Pu=(i,t)=>{for(var e in t)fa(i,e,{get:t[e],enumerable:!0})},Lu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Cu(t))!Iu.call(i,s)&&s!==e&&fa(i,s,{get:()=>t[s],enumerable:!(n=Ru(t,s))||n.enumerable});return i};var Du=i=>Lu(fa({},"__esModule",{value:!0}),i);var l1={};Pu(l1,{boot:()=>a1});var Uu=0,Hc=1,Nu=2;var $h=1,vc=2,wi=3,Gi=0,Tn=1,Ln=2,di=0,Vi=1,Ii=2,Vc=3,Gc=4,_c=5,Ti=100,Fu=101,Ou=102,Bu=103,zu=104,ku=200,yc=201,Hu=202,Vu=203,Za=204,Ar=205,Gu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,$u=212,Ju=213,Ku=214,$a=0,Ja=1,Ka=2,Vs=3,Qa=4,ja=5,tl=6,el=7,Jh=0,Qu=1,ju=2,fi=0,Mc=1,bc=2,Sc=3,zr=4,td=5,wc=6,Ec=7;var Kh=300,Gs=301,Ws=302,nl=303,il=304,$o=306,Xs=1e3,ds=1001,sl=1002,qn=1003,ed=1004;var Xr=1005;var hi=1006,pa=1007;var Ai=1008;var Pi=1009,Qh=1010,jh=1011,Rr=1012,Tc=1013,fs=1014,ui=1015,Dn=1016,Ac=1017,Rc=1018,qs=1020,tu=35902,eu=1021,nu=1022,si=1023,iu=1024,su=1025,zs=1026,Ys=1027,Cc=1028,Ic=1029,ru=1030,Pc=1031;var Lc=1033,vo=33776,_o=33777,yo=33778,Mo=33779,rl=35840,ol=35841,al=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,vl=37814,_l=37815,yl=37816,Ml=37817,bl=37818,Sl=37819,wl=37820,El=37821,bo=36492,Tl=36494,Al=36495,ou=36283,Rl=36284,Cl=36285,Il=36286;var So=2300,Pl=2301,ma=2302,Wc=2400,Xc=2401,qc=2402;var nd=3200,id=3201;var au=0,sd=1,Hi="",Bn="srgb",ir="srgb-linear",Jo="linear",He="srgb";var bs=7680;var Yc=519,rd=512,od=513,ad=514,lu=515,ld=516,cd=517,hd=518,ud=519,Zc=35044,kr=35048;var $c="300 es",Ri=2e3,wo=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ga=Math.PI/180,Ll=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function En(i,t,e){return Math.max(t,Math.min(e,i))}function dd(i,t){return(i%t+t)%t}function xa(i,t,e){return(1-e)*i+e*t}function pr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function On(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},we=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],b=s[4],_=s[7],P=s[2],R=s[5],I=s[8];return r[0]=o*v+a*M+l*P,r[3]=o*m+a*b+l*R,r[6]=o*p+a*_+l*I,r[1]=c*v+h*M+u*P,r[4]=c*m+h*b+u*R,r[7]=c*p+h*_+u*I,r[2]=d*v+f*M+g*P,r[5]=d*m+f*b+g*R,r[8]=d*p+f*_+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},va=new we;function cu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){let i=Eo("canvas");return i.style.display="block",i}var Jc={};function Mr(i){i in Jc||(Jc[i]=!0,console.warn(i))}function pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function md(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ue={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===He&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===He&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?Jo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kc=[.64,.33,.3,.6,.15,.06],Qc=[.2126,.7152,.0722],jc=[.3127,.329],th=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ue.define({[ir]:{primaries:Kc,whitePoint:jc,transfer:Jo,toXYZ:th,fromXYZ:eh,luminanceCoefficients:Qc,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:Kc,whitePoint:jc,transfer:He,toXYZ:th,fromXYZ:eh,luminanceCoefficients:Qc,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}});var Ss,Dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ss===void 0&&(Ss=Eo("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xd=0,To=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_a(s[o].image)):r.push(_a(s[o]))}else r=_a(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vd=0,kn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ds,s=ds,r=hi,o=Ai,a=si,l=Pi,c=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=sr(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Kh;kn.DEFAULT_ANISOTROPY=1;var en=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,P=(p+1)/2,R=(h+d)/4,I=(u+v)/4,D=(g+m)/4;return b>_&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=I/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=D/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=I/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new To(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ao=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let P=Math.sqrt(b),R=Math.atan2(P,p*M);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}let _=a*M;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ya=new O,nh=new Je,ri=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),Yr.subVectors(this.max,mr),ws.subVectors(t.a,mr),Es.subVectors(t.b,mr),Ts.subVectors(t.c,mr),Ni.subVectors(Es,ws),Fi.subVectors(Ts,Es),is.subVectors(ws,Ts);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-is.y,is.x,0];return!Ma(e,ws,Es,Ts,Yr)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,ws,Es,Ts,Yr))?!1:(Zr.crossVectors(Ni,Fi),e=[Zr.x,Zr.y,Zr.z],Ma(e,ws,Es,Ts,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_i=[new O,new O,new O,new O,new O,new O,new O,new O],ei=new O,qr=new ri,ws=new O,Es=new O,Ts=new O,Ni=new O,Fi=new O,is=new O,mr=new O,Yr=new O,Zr=new O,ss=new O;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _d=new ri,gr=new O,ba=new O,ps=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_d.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(ba)),this.expandByPoint(gr.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new O,Sa=new O,$r=new O,Oi=new O,wa=new O,Jr=new O,Ea=new O,Fl=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot($r),a=Oi.dot(this.direction),l=-Oi.dot($r),c=Oi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sa).addScaledVector($r,d),f}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){wa.subVectors(e,t),Jr.subVectors(n,t),Ea.crossVectors(wa,Jr);let o=this.direction.dot(Ea),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,t);let l=a*this.direction.dot(Jr.crossVectors(Oi,Jr));if(l<0)return null;let c=a*this.direction.dot(wa.cross(Oi));if(c<0||l+c>o)return null;let h=-a*Oi.dot(Ea);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yd,t,Md)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Bi.crossVectors(n,Wn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Bi.crossVectors(n,Wn)),Bi.normalize(),Kr.crossVectors(Wn,Bi),s[0]=Bi.x,s[4]=Kr.x,s[8]=Wn.x,s[1]=Bi.y,s[5]=Kr.y,s[9]=Wn.y,s[2]=Bi.z,s[6]=Kr.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],b=n[7],_=n[11],P=n[15],R=s[0],I=s[4],D=s[8],w=s[12],y=s[1],U=s[5],V=s[9],G=s[13],q=s[2],et=s[6],Y=s[10],lt=s[14],W=s[3],it=s[7],Tt=s[11],Bt=s[15];return r[0]=o*R+a*y+l*q+c*W,r[4]=o*I+a*U+l*et+c*it,r[8]=o*D+a*V+l*Y+c*Tt,r[12]=o*w+a*G+l*lt+c*Bt,r[1]=h*R+u*y+d*q+f*W,r[5]=h*I+u*U+d*et+f*it,r[9]=h*D+u*V+d*Y+f*Tt,r[13]=h*w+u*G+d*lt+f*Bt,r[2]=g*R+v*y+m*q+p*W,r[6]=g*I+v*U+m*et+p*it,r[10]=g*D+v*V+m*Y+p*Tt,r[14]=g*w+v*G+m*lt+p*Bt,r[3]=M*R+b*y+_*q+P*W,r[7]=M*I+b*U+_*et+P*it,r[11]=M*D+b*V+_*Y+P*Tt,r[15]=M*w+b*G+_*lt+P*Bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,b=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,P=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,R=e*M+n*b+s*_+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=M*I,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*I,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*I,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*I,t[4]=b*I,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*I,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*I,t[8]=_*I,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*I,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*I,t[12]=P*I,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*I,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,M=l*c,b=l*h,_=l*u,P=n.x,R=n.y,I=n.z;return s[0]=(1-(v+p))*P,s[1]=(f+_)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(d+p))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+b)*I,s[9]=(m-M)*I,s[10]=(1-(d+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);let c=1/r,h=1/o,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ri){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Ri)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ri){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,v;if(a===Ri)g=(o+r)*u,v=-2*u;else if(a===wo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new O,ni=new We,yd=new O(0,0,0),Md=new O(1,1,1),Bi=new O,Kr=new O,Wn=new O,ih=new We,sh=new Je,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(En(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bd=0,rh=new O,Rs=new Je,Mi=new We,Qr=new O,xr=new O,Sd=new O,wd=new Je,oh=new O(1,0,0),ah=new O(0,1,0),lh=new O(0,0,1),ch={type:"added"},Ed={type:"removed"},Cs={type:"childadded",child:null},Ta={type:"childremoved",child:null},Hn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new un,n=new Je,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new we}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(lh,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(xr,Qr,this.up):Mi.lookAt(Qr,xr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ch),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ch),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Hn.DEFAULT_UP=new O(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new O,bi=new O,Aa=new O,Si=new O,Is=new O,Ps=new O,hh=new O,Ra=new O,Ca=new O,Ia=new O,Pa=new en,La=new en,Da=new en,hs=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),bi.subVectors(n,e),Aa.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(bi),l=ii.dot(Aa),c=bi.dot(bi),h=bi.dot(Aa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pa.setScalar(0),La.setScalar(0),Da.setScalar(0),Pa.fromBufferAttribute(t,e),La.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(La,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),bi.subVectors(t,e),ii.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ii.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ps.subVectors(r,n),Ra.subVectors(t,n);let l=Is.dot(Ra),c=Ps.dot(Ra);if(l<=0&&c<=0)return e.copy(n);Ca.subVectors(t,s);let h=Is.dot(Ca),u=Ps.dot(Ca);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Is,o);Ia.subVectors(t,r);let f=Is.dot(Ia),g=Ps.dot(Ia);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ps,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return hh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(hh,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=dd(t,1),e=En(e,0,1),n=En(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return Ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return Ue.fromWorkingColorSpace(Rn.copy(this),t),Math.round(En(Rn.r*255,0,255))*65536+Math.round(En(Rn.g*255,0,255))*256+Math.round(En(Rn.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Bn){Ue.fromWorkingColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(jr);let n=xa(zi.h,jr.h,e),s=xa(zi.s,jr.s,e),r=xa(zi.l,jr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new se;se.NAMES=hu;var Td=0,ms=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=sr(),this.name="",this.blending=Vi,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ar,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ar&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zs=class extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var gn=new O,to=new ht,xn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=On(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array),s=On(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),n=On(n,this.array),s=On(s,this.array),r=On(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var Co=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Io=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ad=0,Qn=new We,Na=new Hn,Ls=new O,Xn=new ri,vr=new ri,Sn=new O,nn=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cu(t)?Io:Co)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(Xn.min,vr.min),Xn.expandByPoint(Sn),Sn.addVectors(Xn.max,vr.max),Xn.expandByPoint(Sn)):(Xn.expandByPoint(vr.min),Xn.expandByPoint(vr.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Sn.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),Sn.add(Ls)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new O,l[D]=new O;let c=new O,h=new O,u=new O,d=new ht,f=new ht,g=new ht,v=new O,m=new O;function p(D,w,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(U),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(U),a[D].add(v),a[w].add(v),a[y].add(v),l[D].add(m),l[w].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,w=M.length;D<w;++D){let y=M[D],U=y.start,V=y.count;for(let G=U,q=U+V;G<q;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new O,_=new O,P=new O,R=new O;function I(D){P.fromBufferAttribute(s,D),R.copy(P);let w=a[D];b.copy(w),b.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(R,w);let U=_.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,U)}for(let D=0,w=M.length;D<w;++D){let y=M[D],U=y.start,V=y.count;for(let G=U,q=U+V;G<q;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new xn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uh=new We,rs=new Fl,eo=new ps,dh=new O,no=new O,io=new O,so=new O,Fa=new O,ro=new O,fh=new O,oo=new O,Ve=class extends Hn{constructor(t=new nn,e=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fa.fromBufferAttribute(u,t),o?ro.addScaledVector(Fa,h):ro.addScaledVector(Fa.sub(e),h))}e.add(ro)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(eo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(eo,dh)===null||rs.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),rs.copy(t.ray).applyMatrix4(uh),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,P=b;_<P;_+=3){let R=a.getX(_),I=a.getX(_+1),D=a.getX(_+2);s=ao(this,p,t,n,c,h,u,R,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=ao(this,o,t,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,P=b;_<P;_+=3){let R=_,I=_+1,D=_+2;s=ao(this,p,t,n,c,h,u,R,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=m,b=m+1,_=m+2;s=ao(this,o,t,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rd(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Gi,a),l===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:i}}function ao(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,no),i.getVertexPosition(l,io),i.getVertexPosition(c,so);let h=Rd(i,t,e,n,no,io,so,fh);if(h){let u=new O;hs.getBarycoord(fh,no,io,so,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,l,c,u,new ht)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,l,c,u,new ht)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};hs.getNormal(no,io,so,d.normal),h.face=d,h.barycoord=u}return h}var gs=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function g(v,m,p,M,b,_,P,R,I,D,w){let y=_/I,U=P/D,V=_/2,G=P/2,q=R/2,et=I+1,Y=D+1,lt=0,W=0,it=new O;for(let Tt=0;Tt<Y;Tt++){let Bt=Tt*U-G;for(let oe=0;oe<et;oe++){let At=oe*y-V;it[v]=At*M,it[m]=Bt*b,it[p]=q,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[p]=R>0?1:-1,h.push(it.x,it.y,it.z),u.push(oe/I),u.push(1-Tt/D),lt+=1}}for(let Tt=0;Tt<D;Tt++)for(let Bt=0;Bt<I;Bt++){let oe=d+Bt+et*Tt,At=d+Bt+et*(Tt+1),J=d+(Bt+1)+et*(Tt+1),bt=d+(Bt+1)+et*Tt;l.push(oe,At,bt),l.push(At,J,bt),W+=6}a.addGroup(f,W,w),f+=W,d+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function Cd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var Zi={clone:$s,merge:Pn},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Po=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new O,ph=new ht,mh=new ht,Cn=class extends Po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Us=1,Ol=class extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Ds,Us,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Ds,Us,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Ds,Us,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Ds,Us,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Ds,Us,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lo=class extends kn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:di});r.uniforms.tEquirect.value=e;let o=new Ve(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=hi),new Ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oa=new O,Ld=new O,Dd=new we,Ei=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oa.subVectors(n,e).cross(Ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dd.getNormalMatrix(t),s=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new ps,lo=new O,Cr=class{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],b=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+M).normalize(),n[3].setComponents(l-o,d-h,m-g,_-M).normalize(),n[4].setComponents(l-a,d-u,m-v,_-b).normalize(),e===Ri)n[5].setComponents(l+a,d+u,m+v,_+b).normalize();else if(e===wo)n[5].setComponents(a,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function du(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ud(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Li=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let b=0;b<c;b++){let _=b*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,_=M+c*(p+1),P=M+1+c*(p+1),R=M+1+c*p;f.push(b,_,R),f.push(_,P,R)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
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
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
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
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rf=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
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
}`,wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,Uf=`struct PhysicalMaterial {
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
}`,Nf=`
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Kp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,am=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Nd,alphahash_pars_fragment:Fd,alphamap_fragment:Od,alphamap_pars_fragment:Bd,alphatest_fragment:zd,alphatest_pars_fragment:kd,aomap_fragment:Hd,aomap_pars_fragment:Vd,batching_pars_vertex:Gd,batching_vertex:Wd,begin_vertex:Xd,beginnormal_vertex:qd,bsdfs:Yd,iridescence_fragment:Zd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Jd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:jd,color_fragment:tf,color_pars_fragment:ef,color_pars_vertex:nf,color_vertex:sf,common:rf,cube_uv_reflection_fragment:of,defaultnormal_vertex:af,displacementmap_pars_vertex:lf,displacementmap_vertex:cf,emissivemap_fragment:hf,emissivemap_pars_fragment:uf,colorspace_fragment:df,colorspace_pars_fragment:ff,envmap_fragment:pf,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Rf,envmap_vertex:vf,fog_vertex:_f,fog_pars_vertex:yf,fog_fragment:Mf,fog_pars_fragment:bf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:wf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:Cf,lights_toon_pars_fragment:If,lights_phong_fragment:Pf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:Uf,lights_fragment_begin:Nf,lights_fragment_maps:Ff,lights_fragment_end:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Hf,map_fragment:Vf,map_pars_fragment:Gf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:Zf,morphcolor_vertex:$f,morphnormal_vertex:Jf,morphtarget_pars_vertex:Kf,morphtarget_vertex:Qf,normal_fragment_begin:jf,normal_fragment_maps:tp,normal_pars_fragment:ep,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:ap,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:dp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:vp,shadowmap_vertex:_p,shadowmask_pars_fragment:yp,skinbase_vertex:Mp,skinning_pars_vertex:bp,skinning_vertex:Sp,skinnormal_vertex:wp,specularmap_fragment:Ep,specularmap_pars_fragment:Tp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Rp,transmission_fragment:Cp,transmission_pars_fragment:Ip,uv_pars_fragment:Pp,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:Up,background_vert:Np,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:Bp,cube_vert:zp,cube_frag:kp,depth_vert:Hp,depth_frag:Vp,distanceRGBA_vert:Gp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:Yp,linedashed_frag:Zp,meshbasic_vert:$p,meshbasic_frag:Jp,meshlambert_vert:Kp,meshlambert_frag:Qp,meshmatcap_vert:jp,meshmatcap_frag:tm,meshnormal_vert:em,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:om,meshtoon_vert:am,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:fm,sprite_frag:pm},Ot={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},ci={basic:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Pn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Pn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Pn([Ot.points,Ot.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Pn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Pn([Ot.common,Ot.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Pn([Ot.sprite,Ot.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Pn([Ot.common,Ot.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Pn([Ot.lights,Ot.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};ci.physical={uniforms:Pn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var co={r:0,b:0,g:0},as=new un,mm=new We;function gm(i,t,e,n,s,r,o){let a=new se(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function v(M){let b=!1,_=g(M);_===null?p(a,l):_&&_.isColor&&(p(_,1),b=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let _=g(b);_&&(_.isCubeTexture||_.mapping===$o)?(h===void 0&&(h=new Ve(new gs(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:$s(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(b.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(as)),h.material.toneMapped=Ue.getTransfer(_.colorSpace)!==He,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ve(new Li(2,2),new Fe({name:"BackgroundMaterial",uniforms:$s(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ue.getTransfer(_.colorSpace)!==He,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(co,uu(i)),n.buffers.color.setClear(co.r,co.g,co.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m}}function xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,U,V,G,q){let et=!1,Y=u(G,V,U);r!==Y&&(r=Y,c(r.object)),et=f(y,G,V,q),et&&g(y,G,V,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,_(y,U,V,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,U,V){let G=V.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let et=q[U.id];et===void 0&&(et={},q[U.id]=et);let Y=et[G];return Y===void 0&&(Y=d(l()),et[G]=Y),Y}function d(y){let U=[],V=[],G=[];for(let q=0;q<e;q++)U[q]=0,V[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:G,object:y,attributes:{},index:null}}function f(y,U,V,G){let q=r.attributes,et=U.attributes,Y=0,lt=V.getAttributes();for(let W in lt)if(lt[W].location>=0){let Tt=q[W],Bt=et[W];if(Bt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Bt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Bt=y.instanceColor)),Tt===void 0||Tt.attribute!==Bt||Bt&&Tt.data!==Bt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function g(y,U,V,G){let q={},et=U.attributes,Y=0,lt=V.getAttributes();for(let W in lt)if(lt[W].location>=0){let Tt=et[W];Tt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Tt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Tt=y.instanceColor));let Bt={};Bt.attribute=Tt,Tt&&Tt.data&&(Bt.data=Tt.data),q[W]=Bt,Y++}r.attributes=q,r.attributesNum=Y,r.index=G}function v(){let y=r.newAttributes;for(let U=0,V=y.length;U<V;U++)y[U]=0}function m(y){p(y,0)}function p(y,U){let V=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;V[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),q[y]!==U&&(i.vertexAttribDivisor(y,U),q[y]=U)}function M(){let y=r.newAttributes,U=r.enabledAttributes;for(let V=0,G=U.length;V<G;V++)U[V]!==y[V]&&(i.disableVertexAttribArray(V),U[V]=0)}function b(y,U,V,G,q,et,Y){Y===!0?i.vertexAttribIPointer(y,U,V,q,et):i.vertexAttribPointer(y,U,V,G,q,et)}function _(y,U,V,G){v();let q=G.attributes,et=V.getAttributes(),Y=U.defaultAttributeValues;for(let lt in et){let W=et[lt];if(W.location>=0){let it=q[lt];if(it===void 0&&(lt==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),lt==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){let Tt=it.normalized,Bt=it.itemSize,oe=t.get(it);if(oe===void 0)continue;let At=oe.buffer,J=oe.type,bt=oe.bytesPerElement,ft=J===i.INT||J===i.UNSIGNED_INT||it.gpuType===Tc;if(it.isInterleavedBufferAttribute){let pt=it.data,Gt=pt.stride,ae=it.offset;if(pt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<W.locationSize;Yt++)p(W.location+Yt,pt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Yt=0;Yt<W.locationSize;Yt++)m(W.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let Yt=0;Yt<W.locationSize;Yt++)b(W.location+Yt,Bt/W.locationSize,J,Tt,Gt*bt,(ae+Bt/W.locationSize*Yt)*bt,ft)}else{if(it.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt,it.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let pt=0;pt<W.locationSize;pt++)b(W.location+pt,Bt/W.locationSize,J,Tt,Bt*bt,Bt/W.locationSize*pt*bt,ft)}}else if(Y!==void 0){let Tt=Y[lt];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(W.location,Tt);break;case 3:i.vertexAttrib3fv(W.location,Tt);break;case 4:i.vertexAttrib4fv(W.location,Tt);break;default:i.vertexAttrib1fv(W.location,Tt)}}}}M()}function P(){D();for(let y in n){let U=n[y];for(let V in U){let G=U[V];for(let q in G)h(G[q].object),delete G[q];delete U[V]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let U=n[y.id];for(let V in U){let G=U[V];for(let q in G)h(G[q].object),delete G[q];delete U[V]}delete n[y.id]}function I(y){for(let U in n){let V=n[U];if(V[y.id]===void 0)continue;let G=V[y.id];for(let q in G)h(G[q].object),delete G[q];delete V[y.id]}}function D(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function vm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _m(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==si&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Pi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ui&&!D)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:P,maxSamples:R}}function ym(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ei,a=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,_=p.clippingState||null;l.value=_,_=h(g,d,b,f);for(let P=0;P!==b;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==v;++b,_+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Mm(i){let t=new WeakMap;function e(o,a){return a===nl?o.mapping=Gs:a===il&&(o.mapping=Ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===nl||a===il)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xi=class extends Po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,gh=[.125,.215,.35,.446,.526,.582],us=20,Ba=new Xi,xh=new se,za=null,ka=0,Ha=0,Va=!1,cs=(1+Math.sqrt(5))/2,Ns=1/cs,vh=[new O(-cs,Ns,0),new O(cs,Ns,0),new O(-Ns,0,cs),new O(Ns,0,cs),new O(0,cs,-Ns),new O(0,cs,Ns),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Js=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,ka,Ha),this._renderer.xr.enabled=Va,t.scissorTest=!1,ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Dn,format:si,colorSpace:ir,depthBuffer:!1},s=_h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(r)),this._blurMaterial=Sm(r,t,e)}return s}_compileMaterial(t){let e=new Ve(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,n,s){let a=new Cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(xh),h.toneMapping=fi,h.autoClear=!1;let f=new Zs({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new Ve(new gs,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(xh),v=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;ho(s,M*b,p>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ho(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ba)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vh[(s-r-1)%vh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ve(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let p=[],M=0;for(let I=0;I<us;++I){let D=I/v,w=Math.exp(-D*D/2);p.push(w),I===0?M+=w:I<m&&(M+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],P=3*_*(s>b-Os?s-b+Os:0),R=4*(this._cubeSize-_);ho(e,P,R,3*_,2*_),l.setRenderTarget(e),l.render(u,Ba)}};function bm(i){let t=[],e=[],n=[],s=i,r=i-Os+1+gh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Os?l=gh[o-i+Os-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let R=0;R<f;R++){let I=R%3*2/3-1,D=R>2?0:-1,w=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];M.set(w,v*g*R),b.set(d,m*g*R);let y=[R,R,R,R,R,R];_.set(y,p*g*R)}let P=new nn;P.setAttribute("position",new xn(M,v)),P.setAttribute("uv",new xn(b,m)),P.setAttribute("faceIndex",new xn(_,p)),t.push(P),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _h(i,t,e){let n=new vn(i,t,e);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ho(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sm(i,t,e){let n=new Float32Array(us),s=new O(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function yh(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Mh(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function wm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===nl||l===il,h=l===Gs||l===Ws;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Js(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Js(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Em(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tm(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let b=0,_=M.length;b<_;b+=3){let P=M[b+0],R=M[b+1],I=M[b+2];d.push(P,R,R,I,I,P)}}else if(g!==void 0){let M=g.array;v=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let P=b+0,R=b+1,I=b+2;d.push(P,R,R,I,I,P)}}else return;let m=new(cu(d)?Io:Co)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Am(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cm(i,t,e){let n=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=a.attributes.position.count*b,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*P*4*u),I=new Ao(R,_,P,u);I.type=ui,I.needsUpdate=!0;let D=b*4;for(let y=0;y<u;y++){let U=m[y],V=p[y],G=M[y],q=_*P*4*y;for(let et=0;et<U.count;et++){let Y=et*D;f===!0&&(s.fromBufferAttribute(U,et),R[q+Y+0]=s.x,R[q+Y+1]=s.y,R[q+Y+2]=s.z,R[q+Y+3]=0),g===!0&&(s.fromBufferAttribute(V,et),R[q+Y+4]=s.x,R[q+Y+5]=s.y,R[q+Y+6]=s.z,R[q+Y+7]=0),v===!0&&(s.fromBufferAttribute(G,et),R[q+Y+8]=s.x,R[q+Y+9]=s.y,R[q+Y+10]=s.z,R[q+Y+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ht(_,P)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Im(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Do=class extends kn{constructor(t,e,n,s,r,o,a,l,c,h=zs){if(h!==zs&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zs&&(n=fs),n===void 0&&h===Ys&&(n=qs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fu=new kn,bh=new Do(1,1),pu=new Ao,mu=new Nl,gu=new Lo,Sh=[],wh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),yn(e,n)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),yn(e,n)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),yn(e,n)}}function Bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function Vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=lu,r=bh):r=fu,e.setTexture2D(t||r,s)}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mu,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gu,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pu,s)}function Jm(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Um;case 35674:return Nm;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return zm;case 35668:case 35672:return km;case 35669:case 35673:return Hm;case 5125:return Vm;case 36294:return Gm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return $m}}function Km(i,t){i.uniform1fv(this.addr,t)}function Qm(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function jm(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function t0(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function e0(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n0(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i0(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s0(i,t){i.uniform1iv(this.addr,t)}function r0(i,t){i.uniform2iv(this.addr,t)}function o0(i,t){i.uniform3iv(this.addr,t)}function a0(i,t){i.uniform4iv(this.addr,t)}function l0(i,t){i.uniform1uiv(this.addr,t)}function c0(i,t){i.uniform2uiv(this.addr,t)}function h0(i,t){i.uniform3uiv(this.addr,t)}function u0(i,t){i.uniform4uiv(this.addr,t)}function d0(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fu,r[o])}function f0(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mu,r[o])}function p0(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gu,r[o])}function m0(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pu,r[o])}function g0(i){switch(i){case 5126:return Km;case 35664:return Qm;case 35665:return jm;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jm(e.type)}},kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g0(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ga=/(\w+)(\])?(\[|\.)?/g;function Rh(i,t){i.seq.push(t),i.map[t.id]=t}function x0(i,t,e){let n=i.name,s=n.length;for(Ga.lastIndex=0;;){let r=Ga.exec(n),o=Ga.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rh(e,c===void 0?new zl(a,i,t):new kl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Hl(a),Rh(e,u)),e=u}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);x0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ch(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v0=37297,_0=0;function y0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ih=new we;function M0(i){Ue._getMatrix(Ih,Ue.workingColorSpace,i);let t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ph(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+y0(i.getShaderSource(t),o)}else return s}function b0(i,t){let e=M0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function S0(i,t){let e;switch(t){case Mc:e="Linear";break;case bc:e="Reinhard";break;case Sc:e="Cineon";break;case zr:e="ACESFilmic";break;case wc:e="AgX";break;case Ec:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uo=new O;function w0(){Ue.getLuminanceCoefficients(uo);let i=uo.x.toFixed(4),t=uo.y.toFixed(4),e=uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function T0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function br(i){return i!==""}function Lh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(R0,I0)}var C0=new Map;function I0(i,t){let e=Ae[t];if(e===void 0){let n=C0.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}var P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(P0,L0)}function L0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function D0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function U0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gs:case Ws:t="ENVMAP_TYPE_CUBE";break;case $o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function F0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Qu:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function O0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=D0(e),c=U0(e),h=N0(e),u=F0(e),d=O0(e),f=E0(e),g=T0(r),v=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==fi?S0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,b0("linearToOutputTexel",e.outputColorSpace),w0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=Vl(o),o=Lh(o,e),o=Dh(o,e),a=Vl(a),a=Lh(a,e),a=Dh(a,e),o=Uh(o),a=Uh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,_=M+p+a,P=Ch(s,s.VERTEX_SHADER,b),R=Ch(s,s.FRAGMENT_SHADER,_);s.attachShader(v,P),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(U){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v).trim(),G=s.getShaderInfoLog(P).trim(),q=s.getShaderInfoLog(R).trim(),et=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,R);else{let lt=Ph(s,P,"vertex"),W=Ph(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+lt+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||q==="")&&(Y=!1);Y&&(U.diagnostics={runnable:et,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(P),s.deleteShader(R),D=new Hs(s,v),w=A0(s,v)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,v0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=R,this}var z0=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wl(t),e.set(t,n)),n}},Wl=class{constructor(t){this.id=z0++,this.code=t,this.usedTimes=0}};function k0(i,t,e,n,s,r,o){let a=new Ro,l=new Gl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,U,V,G){let q=V.fog,et=G.geometry,Y=w.isMeshStandardMaterial?V.environment:null,lt=(w.isMeshStandardMaterial?e:t).get(w.envMap||Y),W=lt&&lt.mapping===$o?lt.image.height:null,it=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Tt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Bt=Tt!==void 0?Tt.length:0,oe=0;et.morphAttributes.position!==void 0&&(oe=1),et.morphAttributes.normal!==void 0&&(oe=2),et.morphAttributes.color!==void 0&&(oe=3);let At,J,bt,ft;if(it){let ze=ci[it];At=ze.vertexShader,J=ze.fragmentShader}else At=w.vertexShader,J=w.fragmentShader,l.update(w),bt=l.getVertexShaderID(w),ft=l.getFragmentShaderID(w);let pt=i.getRenderTarget(),Gt=i.state.buffers.depth.getReversed(),ae=G.isInstancedMesh===!0,Yt=G.isBatchedMesh===!0,xe=!!w.map,st=!!w.matcap,vt=!!lt,L=!!w.aoMap,Zt=!!w.lightMap,mt=!!w.bumpMap,Dt=!!w.normalMap,Mt=!!w.displacementMap,Xt=!!w.emissiveMap,Rt=!!w.metalnessMap,A=!!w.roughnessMap,S=w.anisotropy>0,X=w.clearcoat>0,ot=w.dispersion>0,gt=w.iridescence>0,at=w.sheen>0,Jt=w.transmission>0,Nt=S&&!!w.anisotropyMap,qt=X&&!!w.clearcoatMap,Ce=X&&!!w.clearcoatNormalMap,St=X&&!!w.clearcoatRoughnessMap,Kt=gt&&!!w.iridescenceMap,de=gt&&!!w.iridescenceThicknessMap,fe=at&&!!w.sheenColorMap,Qt=at&&!!w.sheenRoughnessMap,Ie=!!w.specularMap,_e=!!w.specularColorMap,Xe=!!w.specularIntensityMap,B=Jt&&!!w.transmissionMap,Ft=Jt&&!!w.thicknessMap,nt=!!w.gradientMap,ut=!!w.alphaMap,kt=w.alphaTest>0,Ht=!!w.alphaHash,ye=!!w.extensions,rn=fi;w.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(rn=i.toneMapping);let bn={shaderID:it,shaderType:w.type,shaderName:w.name,vertexShader:At,fragmentShader:J,defines:w.defines,customVertexShaderID:bt,customFragmentShaderID:ft,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Yt,batchingColor:Yt&&G._colorsTexture!==null,instancing:ae,instancingColor:ae&&G.instanceColor!==null,instancingMorph:ae&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ir,alphaToCoverage:!!w.alphaToCoverage,map:xe,matcap:st,envMap:vt,envMapMode:vt&&lt.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:Zt,bumpMap:mt,normalMap:Dt,displacementMap:d&&Mt,emissiveMap:Xt,normalMapObjectSpace:Dt&&w.normalMapType===sd,normalMapTangentSpace:Dt&&w.normalMapType===au,metalnessMap:Rt,roughnessMap:A,anisotropy:S,anisotropyMap:Nt,clearcoat:X,clearcoatMap:qt,clearcoatNormalMap:Ce,clearcoatRoughnessMap:St,dispersion:ot,iridescence:gt,iridescenceMap:Kt,iridescenceThicknessMap:de,sheen:at,sheenColorMap:fe,sheenRoughnessMap:Qt,specularMap:Ie,specularColorMap:_e,specularIntensityMap:Xe,transmission:Jt,transmissionMap:B,thicknessMap:Ft,gradientMap:nt,opaque:w.transparent===!1&&w.blending===Vi&&w.alphaToCoverage===!1,alphaMap:ut,alphaTest:kt,alphaHash:Ht,combine:w.combine,mapUv:xe&&v(w.map.channel),aoMapUv:L&&v(w.aoMap.channel),lightMapUv:Zt&&v(w.lightMap.channel),bumpMapUv:mt&&v(w.bumpMap.channel),normalMapUv:Dt&&v(w.normalMap.channel),displacementMapUv:Mt&&v(w.displacementMap.channel),emissiveMapUv:Xt&&v(w.emissiveMap.channel),metalnessMapUv:Rt&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:Nt&&v(w.anisotropyMap.channel),clearcoatMapUv:qt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&v(w.sheenRoughnessMap.channel),specularMapUv:Ie&&v(w.specularMap.channel),specularColorMapUv:_e&&v(w.specularColorMap.channel),specularIntensityMapUv:Xe&&v(w.specularIntensityMap.channel),transmissionMapUv:B&&v(w.transmissionMap.channel),thicknessMapUv:Ft&&v(w.thicknessMap.channel),alphaMapUv:ut&&v(w.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Dt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!et.attributes.uv&&(xe||ut),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Gt,skinning:G.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:rn,decodeVideoTexture:xe&&w.map.isVideoTexture===!0&&Ue.getTransfer(w.map.colorSpace)===He,decodeVideoTextureEmissive:Xt&&w.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(w.emissiveMap.colorSpace)===He,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ln,flipSided:w.side===Tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ye&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&w.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return bn.vertexUv1s=c.has(1),bn.vertexUv2s=c.has(2),bn.vertexUv3s=c.has(3),c.clear(),bn}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)y.push(U),y.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(M(y,w),b(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let y=g[w.type],U;if(y){let V=ci[y];U=Zi.clone(V.uniforms)}else U=w.uniforms;return U}function P(w,y){let U;for(let V=0,G=h.length;V<G;V++){let q=h[V];if(q.cacheKey===y){U=q,++U.usedTimes;break}}return U===void 0&&(U=new B0(i,y,w,r),h.push(U)),U}function R(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function I(w){l.remove(w)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:D}}function H0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function V0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Oh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||V0),n.length>1&&n.sort(d||Fh),s.length>1&&s.sort(d||Fh)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function G0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Oh,i.set(n,[o])):s>=r.length?(o=new Oh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function W0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new se};break;case"SpotLight":e={position:new O,direction:new O,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function X0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var q0=0;function Y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z0(i){let t=new W0,e=X0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new We,o=new We;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,b=0,_=0,P=0,R=0,I=0;c.sort(Y0);for(let w=0,y=c.length;w<y;w++){let U=c[w],V=U.color,G=U.intensity,q=U.distance,et=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=V.r*G,u+=V.g*G,d+=V.b*G;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(U.sh.coefficients[Y],G);I++}else if(U.isDirectionalLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let lt=U.shadow,W=e.get(U);W.shadowIntensity=lt.intensity,W.shadowBias=lt.bias,W.shadowNormalBias=lt.normalBias,W.shadowRadius=lt.radius,W.shadowMapSize=lt.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=et,n.directionalShadowMatrix[f]=U.shadow.matrix,M++}n.directional[f]=Y,f++}else if(U.isSpotLight){let Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(V).multiplyScalar(G),Y.distance=q,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[v]=Y;let lt=U.shadow;if(U.map&&(n.spotLightMap[P]=U.map,P++,lt.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[v]=lt.matrix,U.castShadow){let W=e.get(U);W.shadowIntensity=lt.intensity,W.shadowBias=lt.bias,W.shadowNormalBias=lt.normalBias,W.shadowRadius=lt.radius,W.shadowMapSize=lt.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=et,_++}v++}else if(U.isRectAreaLight){let Y=t.get(U);Y.color.copy(V).multiplyScalar(G),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=Y,m++}else if(U.isPointLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let lt=U.shadow,W=e.get(U);W.shadowIntensity=lt.intensity,W.shadowBias=lt.bias,W.shadowNormalBias=lt.normalBias,W.shadowRadius=lt.radius,W.shadowMapSize=lt.mapSize,W.shadowCameraNear=lt.camera.near,W.shadowCameraFar=lt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=U.shadow.matrix,b++}n.point[g]=Y,g++}else if(U.isHemisphereLight){let Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(G),Y.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==b||D.numSpotShadows!==_||D.numSpotMaps!==P||D.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=b,D.numSpotShadows=_,D.numSpotMaps=P,D.numLightProbes=I,n.version=q0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Bh(i){let t=new Z0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bh(i),t.set(s,[a])):r>=o.length?(a=new Bh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xl=class extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},J0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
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
}`;function Q0(i,t,e){let n=new Cr,s=new ht,r=new ht,o=new en,a=new Xl({depthPacking:id}),l=new ql,c={},h=e.maxTextureSize,u={[Gi]:Tn,[Tn]:Gi,[Ln]:Ln},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:J0,fragmentShader:K0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let p=this.type;this.render=function(R,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),V=i.state;V.setBlending(di),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let G=p!==wi&&this.type===wi,q=p===wi&&this.type!==wi;for(let et=0,Y=R.length;et<Y;et++){let lt=R[et],W=lt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let it=W.getFrameExtents();if(s.multiply(it),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,W.mapSize.y=r.y)),W.map===null||G===!0||q===!0){let Bt=this.type!==wi?{minFilter:qn,magFilter:qn}:{};W.map!==null&&W.map.dispose(),W.map=new vn(s.x,s.y,Bt),W.map.texture.name=lt.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Tt=W.getViewportCount();for(let Bt=0;Bt<Tt;Bt++){let oe=W.getViewport(Bt);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),V.viewport(o),W.updateMatrices(lt,Bt),n=W.getFrustum(),_(I,D,W.camera,lt,this.type)}W.isPointLightShadow!==!0&&this.type===wi&&M(W,D),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,U)};function M(R,I){let D=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,D,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,D,f,v,null)}function b(R,I,D,w){let y=null,U=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)y=U;else if(y=D.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let V=y.uuid,G=I.uuid,q=c[V];q===void 0&&(q={},c[V]=q);let et=q[G];et===void 0&&(et=y.clone(),q[G]=et,I.addEventListener("dispose",P)),y=et}if(y.visible=I.visible,y.wireframe=I.wireframe,w===wi?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=i.properties.get(y);V.light=D}return y}function _(R,I,D,w,y){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===wi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let G=t.update(R),q=R.material;if(Array.isArray(q)){let et=G.groups;for(let Y=0,lt=et.length;Y<lt;Y++){let W=et[Y],it=q[W.materialIndex];if(it&&it.visible){let Tt=b(R,it,w,y);R.onBeforeShadow(i,R,I,D,G,Tt,W),i.renderBufferDirect(D,null,G,Tt,R,W),R.onAfterShadow(i,R,I,D,G,Tt,W)}}}else if(q.visible){let et=b(R,q,w,y);R.onBeforeShadow(i,R,I,D,G,et,null),i.renderBufferDirect(D,null,G,et,R,null),R.onAfterShadow(i,R,I,D,G,et,null)}}let V=R.children;for(let G=0,q=V.length;G<q;G++)_(V[G],I,D,w,y)}function P(R){R.target.removeEventListener("dispose",P);for(let D in c){let w=c[D],y=R.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var j0={[$a]:Ja,[Ka]:tl,[Qa]:el,[Vs]:ja,[Ja]:$a,[tl]:Ka,[el]:Qa,[ja]:Vs};function tg(i,t){function e(){let B=!1,Ft=new en,nt=null,ut=new en(0,0,0,0);return{setMask:function(kt){nt!==kt&&!B&&(i.colorMask(kt,kt,kt,kt),nt=kt)},setLocked:function(kt){B=kt},setClear:function(kt,Ht,ye,rn,bn){bn===!0&&(kt*=rn,Ht*=rn,ye*=rn),Ft.set(kt,Ht,ye,rn),ut.equals(Ft)===!1&&(i.clearColor(kt,Ht,ye,rn),ut.copy(Ft))},reset:function(){B=!1,nt=null,ut.set(-1,0,0,0)}}}function n(){let B=!1,Ft=!1,nt=null,ut=null,kt=null;return{setReversed:function(Ht){if(Ft!==Ht){let ye=t.get("EXT_clip_control");Ft?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT);let rn=kt;kt=null,this.setClear(rn)}Ft=Ht},getReversed:function(){return Ft},setTest:function(Ht){Ht?pt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(Ht){nt!==Ht&&!B&&(i.depthMask(Ht),nt=Ht)},setFunc:function(Ht){if(Ft&&(Ht=j0[Ht]),ut!==Ht){switch(Ht){case $a:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Ht}},setLocked:function(Ht){B=Ht},setClear:function(Ht){kt!==Ht&&(Ft&&(Ht=1-Ht),i.clearDepth(Ht),kt=Ht)},reset:function(){B=!1,nt=null,ut=null,kt=null,Ft=!1}}}function s(){let B=!1,Ft=null,nt=null,ut=null,kt=null,Ht=null,ye=null,rn=null,bn=null;return{setTest:function(ze){B||(ze?pt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(ze){Ft!==ze&&!B&&(i.stencilMask(ze),Ft=ze)},setFunc:function(ze,Nn,In){(nt!==ze||ut!==Nn||kt!==In)&&(i.stencilFunc(ze,Nn,In),nt=ze,ut=Nn,kt=In)},setOp:function(ze,Nn,In){(Ht!==ze||ye!==Nn||rn!==In)&&(i.stencilOp(ze,Nn,In),Ht=ze,ye=Nn,rn=In)},setLocked:function(ze){B=ze},setClear:function(ze){bn!==ze&&(i.clearStencil(ze),bn=ze)},reset:function(){B=!1,Ft=null,nt=null,ut=null,kt=null,Ht=null,ye=null,rn=null,bn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,_=null,P=null,R=null,I=new se(0,0,0),D=0,w=!1,y=null,U=null,V=null,G=null,q=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,lt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=lt>=1):W.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=lt>=2);let it=null,Tt={},Bt=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),At=new en().fromArray(Bt),J=new en().fromArray(oe);function bt(B,Ft,nt,ut){let kt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(B,Ht),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<nt;ye++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(Ft+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Ht}let ft={};ft[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Vs),mt(!1),Dt(Hc),pt(i.CULL_FACE),L(di);function pt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Gt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ae(B,Ft){return u[B]!==Ft?(i.bindFramebuffer(B,Ft),u[B]=Ft,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ft),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function Yt(B,Ft){let nt=f,ut=!1;if(B){nt=d.get(Ft),nt===void 0&&(nt=[],d.set(Ft,nt));let kt=B.textures;if(nt.length!==kt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,ye=kt.length;Ht<ye;Ht++)nt[Ht]=i.COLOR_ATTACHMENT0+Ht;nt.length=kt.length,ut=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(nt)}function xe(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let st={[Ti]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};st[Bu]=i.MIN,st[zu]=i.MAX;let vt={[ku]:i.ZERO,[yc]:i.ONE,[Hu]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[Ar]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function L(B,Ft,nt,ut,kt,Ht,ye,rn,bn,ze){if(B===di){v===!0&&(Gt(i.BLEND),v=!1);return}if(v===!1&&(pt(i.BLEND),v=!0),B!==_c){if(B!==m||ze!==w){if((p!==Ti||_!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,_=Ti),ze)switch(B){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,b=null,P=null,R=null,I.set(0,0,0),D=0,m=B,w=ze}return}kt=kt||Ft,Ht=Ht||nt,ye=ye||ut,(Ft!==p||kt!==_)&&(i.blendEquationSeparate(st[Ft],st[kt]),p=Ft,_=kt),(nt!==M||ut!==b||Ht!==P||ye!==R)&&(i.blendFuncSeparate(vt[nt],vt[ut],vt[Ht],vt[ye]),M=nt,b=ut,P=Ht,R=ye),(rn.equals(I)===!1||bn!==D)&&(i.blendColor(rn.r,rn.g,rn.b,bn),I.copy(rn),D=bn),m=B,w=!1}function Zt(B,Ft){B.side===Ln?Gt(i.CULL_FACE):pt(i.CULL_FACE);let nt=B.side===Tn;Ft&&(nt=!nt),mt(nt),B.blending===Vi&&B.transparent===!1?L(di):L(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ut=B.stencilWrite;a.setTest(ut),ut&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(B){y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),y=B)}function Dt(B){B!==Uu?(pt(i.CULL_FACE),B!==U&&(B===Hc?i.cullFace(i.BACK):B===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),U=B}function Mt(B){B!==V&&(Y&&i.lineWidth(B),V=B)}function Xt(B,Ft,nt){B?(pt(i.POLYGON_OFFSET_FILL),(G!==Ft||q!==nt)&&(i.polygonOffset(Ft,nt),G=Ft,q=nt)):Gt(i.POLYGON_OFFSET_FILL)}function Rt(B){B?pt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function A(B){B===void 0&&(B=i.TEXTURE0+et-1),it!==B&&(i.activeTexture(B),it=B)}function S(B,Ft,nt){nt===void 0&&(it===null?nt=i.TEXTURE0+et-1:nt=it);let ut=Tt[nt];ut===void 0&&(ut={type:void 0,texture:void 0},Tt[nt]=ut),(ut.type!==B||ut.texture!==Ft)&&(it!==nt&&(i.activeTexture(nt),it=nt),i.bindTexture(B,Ft||ft[B]),ut.type=B,ut.texture=Ft)}function X(){let B=Tt[it];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Kt(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(B){At.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),At.copy(B))}function Qt(B){J.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function Ie(B,Ft){let nt=c.get(Ft);nt===void 0&&(nt=new WeakMap,c.set(Ft,nt));let ut=nt.get(B);ut===void 0&&(ut=i.getUniformBlockIndex(Ft,B.name),nt.set(B,ut))}function _e(B,Ft){let ut=c.get(Ft).get(B);l.get(Ft)!==ut&&(i.uniformBlockBinding(Ft,ut,B.__bindingPointIndex),l.set(Ft,ut))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,Tt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,_=null,P=null,R=null,I=new se(0,0,0),D=0,w=!1,y=null,U=null,V=null,G=null,q=null,At.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Gt,bindFramebuffer:ae,drawBuffers:Yt,useProgram:xe,setBlending:L,setMaterial:Zt,setFlipSided:mt,setCullFace:Dt,setLineWidth:Mt,setPolygonOffset:Xt,setScissorTest:Rt,activeTexture:A,bindTexture:S,unbindTexture:X,compressedTexImage2D:ot,compressedTexImage3D:gt,texImage2D:Kt,texImage3D:de,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:Ce,texStorage3D:St,texSubImage2D:at,texSubImage3D:Jt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:qt,scissor:fe,viewport:Qt,reset:Xe}}function zh(i,t,e,n){let s=eg(n);switch(e){case eu:return i*t;case iu:return i*t;case su:return i*t*2;case Cc:return i*t/s.components*s.byteLength;case Ic:return i*t/s.components*s.byteLength;case ru:return i*t*2/s.components*s.byteLength;case Pc:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Lc:return i*t*4/s.components*s.byteLength;case vo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case ll:return Math.max(i,16)*Math.max(t,8)/4;case rl:case al:return Math.max(i,8)*Math.max(t,8)/2;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bo:case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ou:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(i){switch(i){case Pi:case Qh:return{byteLength:1,components:1};case Rr:case jh:case Dn:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case fs:case Tc:case ui:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ng(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):Eo("canvas")}function v(A,S,X){let ot=1,gt=Rt(A);if((gt.width>X||gt.height>X)&&(ot=X/Math.max(gt.width,gt.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(ot*gt.width),Jt=Math.floor(ot*gt.height);u===void 0&&(u=g(at,Jt));let Nt=S?g(at,Jt):u;return Nt.width=at,Nt.height=Jt,Nt.getContext("2d").drawImage(A,0,0,at,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+at+"x"+Jt+")."),Nt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,S,X,ot,gt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let at=S;if(S===i.RED&&(X===i.FLOAT&&(at=i.R32F),X===i.HALF_FLOAT&&(at=i.R16F),X===i.UNSIGNED_BYTE&&(at=i.R8)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.R8UI),X===i.UNSIGNED_SHORT&&(at=i.R16UI),X===i.UNSIGNED_INT&&(at=i.R32UI),X===i.BYTE&&(at=i.R8I),X===i.SHORT&&(at=i.R16I),X===i.INT&&(at=i.R32I)),S===i.RG&&(X===i.FLOAT&&(at=i.RG32F),X===i.HALF_FLOAT&&(at=i.RG16F),X===i.UNSIGNED_BYTE&&(at=i.RG8)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RG8UI),X===i.UNSIGNED_SHORT&&(at=i.RG16UI),X===i.UNSIGNED_INT&&(at=i.RG32UI),X===i.BYTE&&(at=i.RG8I),X===i.SHORT&&(at=i.RG16I),X===i.INT&&(at=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RGB8UI),X===i.UNSIGNED_SHORT&&(at=i.RGB16UI),X===i.UNSIGNED_INT&&(at=i.RGB32UI),X===i.BYTE&&(at=i.RGB8I),X===i.SHORT&&(at=i.RGB16I),X===i.INT&&(at=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),X===i.UNSIGNED_INT&&(at=i.RGBA32UI),X===i.BYTE&&(at=i.RGBA8I),X===i.SHORT&&(at=i.RGBA16I),X===i.INT&&(at=i.RGBA32I)),S===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),S===i.RGBA){let Jt=gt?Jo:Ue.getTransfer(ot);X===i.FLOAT&&(at=i.RGBA32F),X===i.HALF_FLOAT&&(at=i.RGBA16F),X===i.UNSIGNED_BYTE&&(at=Jt===He?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(A,S){let X;return A?S===null||S===fs||S===qs?X=i.DEPTH24_STENCIL8:S===ui?X=i.DEPTH32F_STENCIL8:S===Rr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fs||S===qs?X=i.DEPTH_COMPONENT24:S===ui?X=i.DEPTH_COMPONENT32F:S===Rr&&(X=i.DEPTH_COMPONENT16),X}function P(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==qn&&A.minFilter!==hi?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){let S=A.target;S.removeEventListener("dispose",R),D(S),S.isVideoTexture&&h.delete(S)}function I(A){let S=A.target;S.removeEventListener("dispose",I),y(S)}function D(A){let S=n.get(A);if(S.__webglInit===void 0)return;let X=A.source,ot=d.get(X);if(ot){let gt=ot[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&w(A),Object.keys(ot).length===0&&d.delete(X)}n.remove(A)}function w(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let X=A.source,ot=d.get(X);delete ot[S.__cacheKey],o.memory.textures--}function y(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let gt=0;gt<S.__webglFramebuffer[ot].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[ot][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)i.deleteFramebuffer(S.__webglFramebuffer[ot]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let X=A.textures;for(let ot=0,gt=X.length;ot<gt;ot++){let at=n.get(X[ot]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(X[ot])}n.remove(A)}let U=0;function V(){U=0}function G(){let A=U;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function q(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function et(A,S){let X=n.get(A);if(A.isVideoTexture&&Mt(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){let ot=A.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,A,S);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function Y(A,S){let X=n.get(A);if(A.version>0&&X.__version!==A.version){J(X,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function lt(A,S){let X=n.get(A);if(A.version>0&&X.__version!==A.version){J(X,A,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function W(A,S){let X=n.get(A);if(A.version>0&&X.__version!==A.version){bt(X,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}let it={[Xs]:i.REPEAT,[ds]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},Tt={[qn]:i.NEAREST,[ed]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Bt={[rd]:i.NEVER,[ud]:i.ALWAYS,[od]:i.LESS,[lu]:i.LEQUAL,[ad]:i.EQUAL,[hd]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function oe(A,S){if(S.type===ui&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===hi||S.magFilter===pa||S.magFilter===Xr||S.magFilter===Ai||S.minFilter===hi||S.minFilter===pa||S.minFilter===Xr||S.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,it[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,it[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,it[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Tt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Tt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qn||S.minFilter!==Xr&&S.minFilter!==Ai||S.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function At(A,S){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));let ot=S.source,gt=d.get(ot);gt===void 0&&(gt={},d.set(ot,gt));let at=q(S);if(at!==A.__cacheKey){gt[at]===void 0&&(gt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),gt[at].usedTimes++;let Jt=gt[A.__cacheKey];Jt!==void 0&&(gt[A.__cacheKey].usedTimes--,Jt.usedTimes===0&&w(S)),A.__cacheKey=at,A.__webglTexture=gt[at].texture}return X}function J(A,S,X){let ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=i.TEXTURE_3D);let gt=At(A,S),at=S.source;e.bindTexture(ot,A.__webglTexture,i.TEXTURE0+X);let Jt=n.get(at);if(at.version!==Jt.__version||gt===!0){e.activeTexture(i.TEXTURE0+X);let Nt=Ue.getPrimaries(Ue.workingColorSpace),qt=S.colorSpace===Hi?null:Ue.getPrimaries(S.colorSpace),Ce=S.colorSpace===Hi||Nt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let St=v(S.image,!1,s.maxTextureSize);St=Xt(S,St);let Kt=r.convert(S.format,S.colorSpace),de=r.convert(S.type),fe=b(S.internalFormat,Kt,de,S.colorSpace,S.isVideoTexture);oe(ot,S);let Qt,Ie=S.mipmaps,_e=S.isVideoTexture!==!0,Xe=Jt.__version===void 0||gt===!0,B=at.dataReady,Ft=P(S,St);if(S.isDepthTexture)fe=_(S.format===Ys,S.type),Xe&&(_e?e.texStorage2D(i.TEXTURE_2D,1,fe,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,fe,St.width,St.height,0,Kt,de,null));else if(S.isDataTexture)if(Ie.length>0){_e&&Xe&&e.texStorage2D(i.TEXTURE_2D,Ft,fe,Ie[0].width,Ie[0].height);for(let nt=0,ut=Ie.length;nt<ut;nt++)Qt=Ie[nt],_e?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Qt.width,Qt.height,Kt,de,Qt.data):e.texImage2D(i.TEXTURE_2D,nt,fe,Qt.width,Qt.height,0,Kt,de,Qt.data);S.generateMipmaps=!1}else _e?(Xe&&e.texStorage2D(i.TEXTURE_2D,Ft,fe,St.width,St.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Kt,de,St.data)):e.texImage2D(i.TEXTURE_2D,0,fe,St.width,St.height,0,Kt,de,St.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_e&&Xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,fe,Ie[0].width,Ie[0].height,St.depth);for(let nt=0,ut=Ie.length;nt<ut;nt++)if(Qt=Ie[nt],S.format!==si)if(Kt!==null)if(_e){if(B)if(S.layerUpdates.size>0){let kt=zh(Qt.width,Qt.height,S.format,S.type);for(let Ht of S.layerUpdates){let ye=Qt.data.subarray(Ht*kt/Qt.data.BYTES_PER_ELEMENT,(Ht+1)*kt/Qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Ht,Qt.width,Qt.height,1,Kt,ye)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Qt.width,Qt.height,St.depth,Kt,Qt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,fe,Qt.width,Qt.height,St.depth,0,Qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Qt.width,Qt.height,St.depth,Kt,de,Qt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,fe,Qt.width,Qt.height,St.depth,0,Kt,de,Qt.data)}else{_e&&Xe&&e.texStorage2D(i.TEXTURE_2D,Ft,fe,Ie[0].width,Ie[0].height);for(let nt=0,ut=Ie.length;nt<ut;nt++)Qt=Ie[nt],S.format!==si?Kt!==null?_e?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Qt.width,Qt.height,Kt,Qt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,fe,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Qt.width,Qt.height,Kt,de,Qt.data):e.texImage2D(i.TEXTURE_2D,nt,fe,Qt.width,Qt.height,0,Kt,de,Qt.data)}else if(S.isDataArrayTexture)if(_e){if(Xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,fe,St.width,St.height,St.depth),B)if(S.layerUpdates.size>0){let nt=zh(St.width,St.height,S.format,S.type);for(let ut of S.layerUpdates){let kt=St.data.subarray(ut*nt/St.data.BYTES_PER_ELEMENT,(ut+1)*nt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,St.width,St.height,1,Kt,de,kt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Kt,de,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,St.width,St.height,St.depth,0,Kt,de,St.data);else if(S.isData3DTexture)_e?(Xe&&e.texStorage3D(i.TEXTURE_3D,Ft,fe,St.width,St.height,St.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Kt,de,St.data)):e.texImage3D(i.TEXTURE_3D,0,fe,St.width,St.height,St.depth,0,Kt,de,St.data);else if(S.isFramebufferTexture){if(Xe)if(_e)e.texStorage2D(i.TEXTURE_2D,Ft,fe,St.width,St.height);else{let nt=St.width,ut=St.height;for(let kt=0;kt<Ft;kt++)e.texImage2D(i.TEXTURE_2D,kt,fe,nt,ut,0,Kt,de,null),nt>>=1,ut>>=1}}else if(Ie.length>0){if(_e&&Xe){let nt=Rt(Ie[0]);e.texStorage2D(i.TEXTURE_2D,Ft,fe,nt.width,nt.height)}for(let nt=0,ut=Ie.length;nt<ut;nt++)Qt=Ie[nt],_e?B&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Kt,de,Qt):e.texImage2D(i.TEXTURE_2D,nt,fe,Kt,de,Qt);S.generateMipmaps=!1}else if(_e){if(Xe){let nt=Rt(St);e.texStorage2D(i.TEXTURE_2D,Ft,fe,nt.width,nt.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,de,St)}else e.texImage2D(i.TEXTURE_2D,0,fe,Kt,de,St);m(S)&&p(ot),Jt.__version=at.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function bt(A,S,X){if(S.image.length!==6)return;let ot=At(A,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+X);let at=n.get(gt);if(gt.version!==at.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);let Jt=Ue.getPrimaries(Ue.workingColorSpace),Nt=S.colorSpace===Hi?null:Ue.getPrimaries(S.colorSpace),qt=S.colorSpace===Hi||Jt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Ce=S.isCompressedTexture||S.image[0].isCompressedTexture,St=S.image[0]&&S.image[0].isDataTexture,Kt=[];for(let ut=0;ut<6;ut++)!Ce&&!St?Kt[ut]=v(S.image[ut],!0,s.maxCubemapSize):Kt[ut]=St?S.image[ut].image:S.image[ut],Kt[ut]=Xt(S,Kt[ut]);let de=Kt[0],fe=r.convert(S.format,S.colorSpace),Qt=r.convert(S.type),Ie=b(S.internalFormat,fe,Qt,S.colorSpace),_e=S.isVideoTexture!==!0,Xe=at.__version===void 0||ot===!0,B=gt.dataReady,Ft=P(S,de);oe(i.TEXTURE_CUBE_MAP,S);let nt;if(Ce){_e&&Xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Ie,de.width,de.height);for(let ut=0;ut<6;ut++){nt=Kt[ut].mipmaps;for(let kt=0;kt<nt.length;kt++){let Ht=nt[kt];S.format!==si?fe!==null?_e?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,Ht.width,Ht.height,fe,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,Ie,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,Ht.width,Ht.height,fe,Qt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,Ie,Ht.width,Ht.height,0,fe,Qt,Ht.data)}}}else{if(nt=S.mipmaps,_e&&Xe){nt.length>0&&Ft++;let ut=Rt(Kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Ie,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(St){_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Kt[ut].width,Kt[ut].height,fe,Qt,Kt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Ie,Kt[ut].width,Kt[ut].height,0,fe,Qt,Kt[ut].data);for(let kt=0;kt<nt.length;kt++){let ye=nt[kt].image[ut].image;_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,ye.width,ye.height,fe,Qt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,Ie,ye.width,ye.height,0,fe,Qt,ye.data)}}else{_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,fe,Qt,Kt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Ie,fe,Qt,Kt[ut]);for(let kt=0;kt<nt.length;kt++){let Ht=nt[kt];_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,fe,Qt,Ht.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,Ie,fe,Qt,Ht.image[ut])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),at.__version=gt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ft(A,S,X,ot,gt,at){let Jt=r.convert(X.format,X.colorSpace),Nt=r.convert(X.type),qt=b(X.internalFormat,Jt,Nt,X.colorSpace),Ce=n.get(S),St=n.get(X);if(St.__renderTarget=S,!Ce.__hasExternalTextures){let Kt=Math.max(1,S.width>>at),de=Math.max(1,S.height>>at);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,at,qt,Kt,de,S.depth,0,Jt,Nt,null):e.texImage2D(gt,at,qt,Kt,de,0,Jt,Nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Dt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,gt,St.__webglTexture,0,mt(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,gt,St.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(A,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let ot=S.depthTexture,gt=ot&&ot.isDepthTexture?ot.type:null,at=_(S.stencilBuffer,gt),Jt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=mt(S);Dt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,at,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Jt,i.RENDERBUFFER,A)}else{let ot=S.textures;for(let gt=0;gt<ot.length;gt++){let at=ot[gt],Jt=r.convert(at.format,at.colorSpace),Nt=r.convert(at.type),qt=b(at.internalFormat,Jt,Nt,at.colorSpace),Ce=mt(S);X&&Dt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,qt,S.width,S.height):Dt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,qt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,qt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(S.depthTexture);ot.__renderTarget=S,(!ot.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),et(S.depthTexture,0);let gt=ot.__webglTexture,at=mt(S);if(S.depthTexture.format===zs)Dt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(S.depthTexture.format===Ys)Dt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function ae(A){let S=n.get(A),X=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ot=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",gt)};ot.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=ot}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Gt(S.__webglFramebuffer,A)}else if(X){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=i.createRenderbuffer(),pt(S.__webglDepthbuffer[ot],A,!1);else{let gt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),pt(S.__webglDepthbuffer,A,!1);else{let ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(A,S,X){let ot=n.get(A);S!==void 0&&ft(ot.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ae(A)}function xe(A){let S=A.texture,X=n.get(A),ot=n.get(S);A.addEventListener("dispose",I);let gt=A.textures,at=A.isWebGLCubeRenderTarget===!0,Jt=gt.length>1;if(Jt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=S.version,o.memory.textures++),at){X.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[Nt]=[];for(let qt=0;qt<S.mipmaps.length;qt++)X.__webglFramebuffer[Nt][qt]=i.createFramebuffer()}else X.__webglFramebuffer[Nt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Nt=0;Nt<S.mipmaps.length;Nt++)X.__webglFramebuffer[Nt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Jt)for(let Nt=0,qt=gt.length;Nt<qt;Nt++){let Ce=n.get(gt[Nt]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Dt(A)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Nt=0;Nt<gt.length;Nt++){let qt=gt[Nt];X.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Nt]);let Ce=r.convert(qt.format,qt.colorSpace),St=r.convert(qt.type),Kt=b(qt.internalFormat,Ce,St,qt.colorSpace,A.isXRRenderTarget===!0),de=mt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Kt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,X.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),oe(i.TEXTURE_CUBE_MAP,S);for(let Nt=0;Nt<6;Nt++)if(S.mipmaps&&S.mipmaps.length>0)for(let qt=0;qt<S.mipmaps.length;qt++)ft(X.__webglFramebuffer[Nt][qt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,qt);else ft(X.__webglFramebuffer[Nt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Jt){for(let Nt=0,qt=gt.length;Nt<qt;Nt++){let Ce=gt[Nt],St=n.get(Ce);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),oe(i.TEXTURE_2D,Ce),ft(X.__webglFramebuffer,A,Ce,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),m(Ce)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Nt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Nt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Nt,ot.__webglTexture),oe(Nt,S),S.mipmaps&&S.mipmaps.length>0)for(let qt=0;qt<S.mipmaps.length;qt++)ft(X.__webglFramebuffer[qt],A,S,i.COLOR_ATTACHMENT0,Nt,qt);else ft(X.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,Nt,0);m(S)&&p(Nt),e.unbindTexture()}A.depthBuffer&&ae(A)}function st(A){let S=A.textures;for(let X=0,ot=S.length;X<ot;X++){let gt=S[X];if(m(gt)){let at=M(A),Jt=n.get(gt).__webglTexture;e.bindTexture(at,Jt),p(at),e.unbindTexture()}}}let vt=[],L=[];function Zt(A){if(A.samples>0){if(Dt(A)===!1){let S=A.textures,X=A.width,ot=A.height,gt=i.COLOR_BUFFER_BIT,at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=n.get(A),Nt=S.length>1;if(Nt)for(let qt=0;qt<S.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let qt=0;qt<S.length;qt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[qt]);let Ce=n.get(S[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,X,ot,0,0,X,ot,gt,i.NEAREST),l===!0&&(vt.length=0,L.length=0,vt.push(i.COLOR_ATTACHMENT0+qt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(vt.push(at),L.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let qt=0;qt<S.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[qt]);let Ce=n.get(S[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Ce,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function mt(A){return Math.min(s.maxSamples,A.samples)}function Dt(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Xt(A,S){let X=A.colorSpace,ot=A.format,gt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==ir&&X!==Hi&&(Ue.getTransfer(X)===He?(ot!==si||gt!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=et,this.setTexture2DArray=Y,this.setTexture3D=lt,this.setTextureCube=W,this.rebindTextures=Yt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Dt}function ig(i,t){function e(n,s=Hi){let r,o=Ue.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.BYTE;if(n===jh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Tc)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===si)return i.RGBA;if(n===iu)return i.LUMINANCE;if(n===su)return i.LUMINANCE_ALPHA;if(n===zs)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===ru)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===vo||n===_o||n===yo||n===Mo)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===Tl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ou||n===Rl||n===Cl||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yl=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},zn=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new kn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:rg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new Zl,m=e.getContextAttributes(),p=null,M=null,b=[],_=[],P=new ht,R=null,I=new Cn;I.viewport=new en;let D=new Cn;D.viewport=new en;let w=[I,D],y=new Yl,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let bt=b[J];return bt===void 0&&(bt=new Sr,b[J]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(J){let bt=b[J];return bt===void 0&&(bt=new Sr,b[J]=bt),bt.getGripSpace()},this.getHand=function(J){let bt=b[J];return bt===void 0&&(bt=new Sr,b[J]=bt),bt.getHandSpace()};function G(J){let bt=_.indexOf(J.inputSource);if(bt===-1)return;let ft=b[bt];ft!==void 0&&(ft.update(J.inputSource,J.frame,c||o),ft.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",et);for(let J=0;J<b.length;J++){let bt=_[J];bt!==null&&(_[J]=null,b[J].disconnect(bt))}U=null,V=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let bt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new vn(f.framebufferWidth,f.framebufferHeight,{format:si,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let bt=null,ft=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=m.stencil?Ys:zs,ft=m.stencil?qs:fs);let Gt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new vn(d.textureWidth,d.textureHeight,{format:si,type:Pi,depthTexture:new Do(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function et(J){for(let bt=0;bt<J.removed.length;bt++){let ft=J.removed[bt],pt=_.indexOf(ft);pt>=0&&(_[pt]=null,b[pt].disconnect(ft))}for(let bt=0;bt<J.added.length;bt++){let ft=J.added[bt],pt=_.indexOf(ft);if(pt===-1){for(let ae=0;ae<b.length;ae++)if(ae>=_.length){_.push(ft),pt=ae;break}else if(_[ae]===null){_[ae]=ft,pt=ae;break}if(pt===-1)break}let Gt=b[pt];Gt&&Gt.connect(ft)}}let Y=new O,lt=new O;function W(J,bt,ft){Y.setFromMatrixPosition(bt.matrixWorld),lt.setFromMatrixPosition(ft.matrixWorld);let pt=Y.distanceTo(lt),Gt=bt.projectionMatrix.elements,ae=ft.projectionMatrix.elements,Yt=Gt[14]/(Gt[10]-1),xe=Gt[14]/(Gt[10]+1),st=(Gt[9]+1)/Gt[5],vt=(Gt[9]-1)/Gt[5],L=(Gt[8]-1)/Gt[0],Zt=(ae[8]+1)/ae[0],mt=Yt*L,Dt=Yt*Zt,Mt=pt/(-L+Zt),Xt=Mt*-L;if(bt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Xt),J.translateZ(Mt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Gt[10]===-1)J.projectionMatrix.copy(bt.projectionMatrix),J.projectionMatrixInverse.copy(bt.projectionMatrixInverse);else{let Rt=Yt+Mt,A=xe+Mt,S=mt-Xt,X=Dt+(pt-Xt),ot=st*xe/A*Rt,gt=vt*xe/A*Rt;J.projectionMatrix.makePerspective(S,X,ot,gt,Rt,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function it(J,bt){bt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(bt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let bt=J.near,ft=J.far;v.texture!==null&&(v.depthNear>0&&(bt=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),y.near=D.near=I.near=bt,y.far=D.far=I.far=ft,(U!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),U=y.near,V=y.far),I.layers.mask=J.layers.mask|2,D.layers.mask=J.layers.mask|4,y.layers.mask=I.layers.mask|D.layers.mask;let pt=J.parent,Gt=y.cameras;it(y,pt);for(let ae=0;ae<Gt.length;ae++)it(Gt[ae],pt);Gt.length===2?W(y,I,D):y.projectionMatrix.copy(I.projectionMatrix),Tt(J,y,pt)};function Tt(J,bt,ft){ft===null?J.matrix.copy(bt.matrixWorld):(J.matrix.copy(ft.matrixWorld),J.matrix.invert(),J.matrix.multiply(bt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(bt.projectionMatrix),J.projectionMatrixInverse.copy(bt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ll*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Bt=null;function oe(J,bt){if(h=bt.getViewerPose(c||o),g=bt,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let pt=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,pt=!0);for(let ae=0;ae<ft.length;ae++){let Yt=ft[ae],xe=null;if(f!==null)xe=f.getViewport(Yt);else{let vt=u.getViewSubImage(d,Yt);xe=vt.viewport,ae===0&&(t.setRenderTargetTextures(M,vt.colorTexture,d.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(M))}let st=w[ae];st===void 0&&(st=new Cn,st.layers.enable(ae),st.viewport=new en,w[ae]=st),st.matrix.fromArray(Yt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Yt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(xe.x,xe.y,xe.width,xe.height),ae===0&&(y.matrix.copy(st.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),pt===!0&&y.cameras.push(st)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let ae=u.getDepthInformation(ft[0]);ae&&ae.isValid&&ae.texture&&v.init(t,ae,s.renderState)}}for(let ft=0;ft<b.length;ft++){let pt=_[ft],Gt=b[ft];pt!==null&&Gt!==void 0&&Gt.update(pt,bt,c||o)}Bt&&Bt(J,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),g=null}let At=new du;At.setAnimationLoop(oe),this.setAnimationLoop=function(J){Bt=J},this.dispose=function(){}}},ls=new un,ag=new We;function lg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,ls.copy(_),ls.x*=-1,ls.y*=-1,ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(ls)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function c(M,b){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let P=b.program;n.updateUBOMapping(M,P);let R=t.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){let b=u();M.__bindingPointIndex=b;let _=i.createBuffer(),P=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],_=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,I=_.length;R<I;R++){let D=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,y=D.length;w<y;w++){let U=D[w];if(f(U,R,w,P)===!0){let V=U.__offset,G=Array.isArray(U.value)?U.value:[U.value],q=0;for(let et=0;et<G.length;et++){let Y=G[et],lt=v(Y);typeof Y=="number"||typeof Y=="boolean"?(U.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,V+q,U.__data)):Y.isMatrix3?(U.__data[0]=Y.elements[0],U.__data[1]=Y.elements[1],U.__data[2]=Y.elements[2],U.__data[3]=0,U.__data[4]=Y.elements[3],U.__data[5]=Y.elements[4],U.__data[6]=Y.elements[5],U.__data[7]=0,U.__data[8]=Y.elements[6],U.__data[9]=Y.elements[7],U.__data[10]=Y.elements[8],U.__data[11]=0):(Y.toArray(U.__data,q),q+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,_,P){let R=M.value,I=b+"_"+_;if(P[I]===void 0)return typeof R=="number"||typeof R=="boolean"?P[I]=R:P[I]=R.clone(),!0;{let D=P[I];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return P[I]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(M){let b=M.uniforms,_=0,P=16;for(let I=0,D=b.length;I<D;I++){let w=Array.isArray(b[I])?b[I]:[b[I]];for(let y=0,U=w.length;y<U;y++){let V=w[y],G=Array.isArray(V.value)?V.value:[V.value];for(let q=0,et=G.length;q<et;q++){let Y=G[q],lt=v(Y),W=_%P,it=W%lt.boundary,Tt=W+it;_+=it,Tt!==0&&P-Tt<lt.storage&&(_+=P-Tt),V.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=lt.storage}}}let R=_%P;return R>0&&(_+=P-R),M.__size=_,M.__cache={},this}function v(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Uo=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bn,this.toneMapping=fi,this.toneMappingExposure=1;let _=this,P=!1,R=0,I=0,D=null,w=-1,y=null,U=new en,V=new en,G=null,q=new se(0),et=0,Y=e.width,lt=e.height,W=1,it=null,Tt=null,Bt=new en(0,0,Y,lt),oe=new en(0,0,Y,lt),At=!1,J=new Cr,bt=!1,ft=!1,pt=new We,Gt=new We,ae=new O,Yt=new en,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function vt(){return D===null?W:1}let L=n;function Zt(E,k){return e.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),L===null){let k="webgl2";if(L=Zt(k,E),L===null)throw Zt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let mt,Dt,Mt,Xt,Rt,A,S,X,ot,gt,at,Jt,Nt,qt,Ce,St,Kt,de,fe,Qt,Ie,_e,Xe,B;function Ft(){mt=new Em(L),mt.init(),_e=new ig(L,mt),Dt=new _m(L,mt,t,_e),Mt=new tg(L,mt),Dt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Xt=new Rm(L),Rt=new H0,A=new ng(L,mt,Mt,Rt,Dt,_e,Xt),S=new Mm(_),X=new wm(_),ot=new Ud(L),Xe=new xm(L,ot),gt=new Tm(L,ot,Xt,Xe),at=new Im(L,gt,ot,Xt),fe=new Cm(L,Dt,A),St=new ym(Rt),Jt=new k0(_,S,X,mt,Dt,Xe,St),Nt=new lg(_,Rt),qt=new G0,Ce=new $0(mt),de=new gm(_,S,X,Mt,at,f,l),Kt=new Q0(_,at,Dt),B=new cg(L,Xt,Dt,Mt),Qt=new vm(L,mt,Xt),Ie=new Am(L,mt,Xt),Xt.programs=Jt.programs,_.capabilities=Dt,_.extensions=mt,_.properties=Rt,_.renderLists=qt,_.shadowMap=Kt,_.state=Mt,_.info=Xt}Ft();let nt=new $l(_,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(Y,lt,!1))},this.getSize=function(E){return E.set(Y,lt)},this.setSize=function(E,k,K=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,lt=k,e.width=Math.floor(E*W),e.height=Math.floor(k*W),K===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Y*W,lt*W).floor()},this.setDrawingBufferSize=function(E,k,K){Y=E,lt=k,W=K,e.width=Math.floor(E*K),e.height=Math.floor(k*K),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(Bt)},this.setViewport=function(E,k,K,j){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,k,K,j),Mt.viewport(U.copy(Bt).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,k,K,j){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,k,K,j),Mt.scissor(V.copy(oe).multiplyScalar(W).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(E){Mt.setScissorTest(At=E)},this.setOpaqueSort=function(E){it=E},this.setTransparentSort=function(E){Tt=E},this.getClearColor=function(E){return E.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(E=!0,k=!0,K=!0){let j=0;if(E){let H=!1;if(D!==null){let wt=D.texture.format;H=wt===Lc||wt===Pc||wt===Ic}if(H){let wt=D.texture.type,Lt=wt===Pi||wt===fs||wt===Rr||wt===qs||wt===Ac||wt===Rc,jt=de.getClearColor(),ee=de.getClearAlpha(),he=jt.r,ge=jt.g,Vt=jt.b;Lt?(g[0]=he,g[1]=ge,g[2]=Vt,g[3]=ee,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=he,v[1]=ge,v[2]=Vt,v[3]=ee,L.clearBufferiv(L.COLOR,0,v))}else j|=L.COLOR_BUFFER_BIT}k&&(j|=L.DEPTH_BUFFER_BIT),K&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),qt.dispose(),Ce.dispose(),Rt.dispose(),S.dispose(),X.dispose(),at.dispose(),Xe.dispose(),B.dispose(),Jt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",ji),nt.removeEventListener("sessionend",Ui),Fn.stop()};function ut(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let E=Xt.autoReset,k=Kt.enabled,K=Kt.autoUpdate,j=Kt.needsUpdate,H=Kt.type;Ft(),Xt.autoReset=E,Kt.enabled=k,Kt.autoUpdate=K,Kt.needsUpdate=j,Kt.type=H}function Ht(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ye(E){let k=E.target;k.removeEventListener("dispose",ye),rn(k)}function rn(E){bn(E),Rt.remove(E)}function bn(E){let k=Rt.get(E).programs;k!==void 0&&(k.forEach(function(K){Jt.releaseProgram(K)}),E.isShaderMaterial&&Jt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,K,j,H,wt){k===null&&(k=xe);let Lt=H.isMesh&&H.matrixWorld.determinant()<0,jt=Ms(E,k,K,j,H);Mt.setMaterial(j,Lt);let ee=K.index,he=1;if(j.wireframe===!0){if(ee=gt.getWireframeAttribute(K),ee===void 0)return;he=2}let ge=K.drawRange,Vt=K.attributes.position,Ne=ge.start*he,De=(ge.start+ge.count)*he;wt!==null&&(Ne=Math.max(Ne,wt.start*he),De=Math.min(De,(wt.start+wt.count)*he)),ee!==null?(Ne=Math.max(Ne,0),De=Math.min(De,ee.count)):Vt!=null&&(Ne=Math.max(Ne,0),De=Math.min(De,Vt.count));let qe=De-Ne;if(qe<0||qe===1/0)return;Xe.setup(H,j,jt,K,ee);let wn,Oe=Qt;if(ee!==null&&(wn=ot.get(ee),Oe=Ie,Oe.setIndex(wn)),H.isMesh)j.wireframe===!0?(Mt.setLineWidth(j.wireframeLinewidth*vt()),Oe.setMode(L.LINES)):Oe.setMode(L.TRIANGLES);else if(H.isLine){let ne=j.linewidth;ne===void 0&&(ne=1),Mt.setLineWidth(ne*vt()),H.isLineSegments?Oe.setMode(L.LINES):H.isLineLoop?Oe.setMode(L.LINE_LOOP):Oe.setMode(L.LINE_STRIP)}else H.isPoints?Oe.setMode(L.POINTS):H.isSprite&&Oe.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Oe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ne=H._multiDrawStarts,Kn=H._multiDrawCounts,Be=H._multiDrawCount,Gn=ee?ot.get(ee).bytesPerElement:1,T=Rt.get(j).currentProgram.getUniforms();for(let C=0;C<Be;C++)T.setValue(L,"_gl_DrawID",C),Oe.render(ne[C]/Gn,Kn[C])}else if(H.isInstancedMesh)Oe.renderInstances(Ne,qe,H.count);else if(K.isInstancedBufferGeometry){let ne=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Kn=Math.min(K.instanceCount,ne);Oe.renderInstances(Ne,qe,Kn)}else Oe.render(Ne,qe)};function ze(E,k,K){E.transparent===!0&&E.side===Ln&&E.forceSinglePass===!1?(E.side=Tn,E.needsUpdate=!0,$t(E,k,K),E.side=Gi,E.needsUpdate=!0,$t(E,k,K),E.side=Ln):$t(E,k,K)}this.compile=function(E,k,K=null){K===null&&(K=E),p=Ce.get(K),p.init(k),b.push(p),K.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==K&&E.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let j=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let wt=H.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let jt=wt[Lt];ze(jt,K,H),j.add(jt)}else ze(wt,K,H),j.add(wt)}),b.pop(),p=null,j},this.compileAsync=function(E,k,K=null){let j=this.compile(E,k,K);return new Promise(H=>{function wt(){if(j.forEach(function(Lt){Rt.get(Lt).currentProgram.isReady()&&j.delete(Lt)}),j.size===0){H(E);return}setTimeout(wt,10)}mt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Nn=null;function In(E){Nn&&Nn(E)}function ji(){Fn.stop()}function Ui(){Fn.start()}let Fn=new du;Fn.setAnimationLoop(In),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(E){Nn=E,nt.setAnimationLoop(E),E===null?Fn.stop():Fn.start()},nt.addEventListener("sessionstart",ji),nt.addEventListener("sessionend",Ui),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(k),k=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,D),p=Ce.get(E,b.length),p.init(k),b.push(p),Gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(Gt),ft=this.localClippingEnabled,bt=St.init(this.clippingPlanes,ft),m=qt.get(E,M.length),m.init(),M.push(m),nt.enabled===!0&&nt.isPresenting===!0){let wt=_.xr.getDepthSensingMesh();wt!==null&&mi(wt,k,-1/0,_.sortObjects)}mi(E,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,Tt),st=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,st&&de.addToRenderList(m,E),this.info.render.frame++,bt===!0&&St.beginShadows();let K=p.state.shadowsArray;Kt.render(K,E,k),bt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){let wt=k.cameras;if(H.length>0)for(let Lt=0,jt=wt.length;Lt<jt;Lt++){let ee=wt[Lt];ts(j,H,E,ee)}st&&de.render(E);for(let Lt=0,jt=wt.length;Lt<jt;Lt++){let ee=wt[Lt];hr(m,E,ee,ee.viewport)}}else H.length>0&&ts(j,H,E,k),st&&de.render(E),hr(m,E,k);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(_,E,k),Xe.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],bt===!0&&St.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function mi(E,k,K,j){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){j&&Yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Gt);let Lt=at.update(E),jt=E.material;jt.visible&&m.push(E,Lt,jt,K,Yt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let Lt=at.update(E),jt=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Yt.copy(E.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Yt.copy(Lt.boundingSphere.center)),Yt.applyMatrix4(E.matrixWorld).applyMatrix4(Gt)),Array.isArray(jt)){let ee=Lt.groups;for(let he=0,ge=ee.length;he<ge;he++){let Vt=ee[he],Ne=jt[Vt.materialIndex];Ne&&Ne.visible&&m.push(E,Lt,Ne,K,Yt.z,Vt)}}else jt.visible&&m.push(E,Lt,jt,K,Yt.z,null)}}let wt=E.children;for(let Lt=0,jt=wt.length;Lt<jt;Lt++)mi(wt[Lt],k,K,j)}function hr(E,k,K,j){let H=E.opaque,wt=E.transmissive,Lt=E.transparent;p.setupLightsView(K),bt===!0&&St.setGlobalState(_.clippingPlanes,K),j&&Mt.viewport(U.copy(j)),H.length>0&&es(H,k,K),wt.length>0&&es(wt,k,K),Lt.length>0&&es(Lt,k,K),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function ts(E,k,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new vn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Dn:Pi,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let wt=p.state.transmissionRenderTarget[j.id],Lt=j.viewport||U;wt.setSize(Lt.z,Lt.w);let jt=_.getRenderTarget();_.setRenderTarget(wt),_.getClearColor(q),et=_.getClearAlpha(),et<1&&_.setClearColor(16777215,.5),_.clear(),st&&de.render(K);let ee=_.toneMapping;_.toneMapping=fi;let he=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),bt===!0&&St.setGlobalState(_.clippingPlanes,j),es(E,K,j),A.updateMultisampleRenderTarget(wt),A.updateRenderTargetMipmap(wt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Vt=0,Ne=k.length;Vt<Ne;Vt++){let De=k[Vt],qe=De.object,wn=De.geometry,Oe=De.material,ne=De.group;if(Oe.side===Ln&&qe.layers.test(j.layers)){let Kn=Oe.side;Oe.side=Tn,Oe.needsUpdate=!0,Gr(qe,K,j,wn,Oe,ne),Oe.side=Kn,Oe.needsUpdate=!0,ge=!0}}ge===!0&&(A.updateMultisampleRenderTarget(wt),A.updateRenderTargetMipmap(wt))}_.setRenderTarget(jt),_.setClearColor(q,et),he!==void 0&&(j.viewport=he),_.toneMapping=ee}function es(E,k,K){let j=k.isScene===!0?k.overrideMaterial:null;for(let H=0,wt=E.length;H<wt;H++){let Lt=E[H],jt=Lt.object,ee=Lt.geometry,he=j===null?Lt.material:j,ge=Lt.group;jt.layers.test(K.layers)&&Gr(jt,k,K,ee,he,ge)}}function Gr(E,k,K,j,H,wt){E.onBeforeRender(_,k,K,j,H,wt),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,k,K,j,E,wt),H.transparent===!0&&H.side===Ln&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,_.renderBufferDirect(K,k,j,H,E,wt),H.side=Gi,H.needsUpdate=!0,_.renderBufferDirect(K,k,j,H,E,wt),H.side=Ln):_.renderBufferDirect(K,k,j,H,E,wt),E.onAfterRender(_,k,K,j,H,wt)}function $t(E,k,K){k.isScene!==!0&&(k=xe);let j=Rt.get(E),H=p.state.lights,wt=p.state.shadowsArray,Lt=H.state.version,jt=Jt.getParameters(E,H.state,wt,k,K),ee=Jt.getProgramCacheKey(jt),he=j.programs;j.environment=E.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(E.isMeshStandardMaterial?X:S).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,he===void 0&&(E.addEventListener("dispose",ye),he=new Map,j.programs=he);let ge=he.get(ee);if(ge!==void 0){if(j.currentProgram===ge&&j.lightsStateVersion===Lt)return ur(E,jt),ge}else jt.uniforms=Jt.getUniforms(E),E.onBeforeCompile(jt,_),ge=Jt.acquireProgram(jt,ee),he.set(ee,ge),j.uniforms=jt.uniforms;let Vt=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=St.uniform),ur(E,jt),j.needsLights=Wr(E),j.lightsStateVersion=Lt,j.needsLights&&(Vt.ambientLightColor.value=H.state.ambient,Vt.lightProbe.value=H.state.probe,Vt.directionalLights.value=H.state.directional,Vt.directionalLightShadows.value=H.state.directionalShadow,Vt.spotLights.value=H.state.spot,Vt.spotLightShadows.value=H.state.spotShadow,Vt.rectAreaLights.value=H.state.rectArea,Vt.ltc_1.value=H.state.rectAreaLTC1,Vt.ltc_2.value=H.state.rectAreaLTC2,Vt.pointLights.value=H.state.point,Vt.pointLightShadows.value=H.state.pointShadow,Vt.hemisphereLights.value=H.state.hemi,Vt.directionalShadowMap.value=H.state.directionalShadowMap,Vt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Vt.spotShadowMap.value=H.state.spotShadowMap,Vt.spotLightMatrix.value=H.state.spotLightMatrix,Vt.spotLightMap.value=H.state.spotLightMap,Vt.pointShadowMap.value=H.state.pointShadowMap,Vt.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=ge,j.uniformsList=null,ge}function ns(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Hs.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function ur(E,k){let K=Rt.get(E);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Ms(E,k,K,j,H){k.isScene!==!0&&(k=xe),A.resetTextureUnits();let wt=k.fog,Lt=j.isMeshStandardMaterial?k.environment:null,jt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ir,ee=(j.isMeshStandardMaterial?X:S).get(j.envMap||Lt),he=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ge=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!K.morphAttributes.position,Ne=!!K.morphAttributes.normal,De=!!K.morphAttributes.color,qe=fi;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(qe=_.toneMapping);let wn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Oe=wn!==void 0?wn.length:0,ne=Rt.get(j),Kn=p.state.lights;if(bt===!0&&(ft===!0||E!==y)){let $=E===y&&j.id===w;St.setState(j,E,$)}let Be=!1;j.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Kn.state.version||ne.outputColorSpace!==jt||H.isBatchedMesh&&ne.batching===!1||!H.isBatchedMesh&&ne.batching===!0||H.isBatchedMesh&&ne.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ne.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ne.instancing===!1||!H.isInstancedMesh&&ne.instancing===!0||H.isSkinnedMesh&&ne.skinning===!1||!H.isSkinnedMesh&&ne.skinning===!0||H.isInstancedMesh&&ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ne.instancingMorph===!1&&H.morphTexture!==null||ne.envMap!==ee||j.fog===!0&&ne.fog!==wt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==St.numPlanes||ne.numIntersection!==St.numIntersection)||ne.vertexAlphas!==he||ne.vertexTangents!==ge||ne.morphTargets!==Vt||ne.morphNormals!==Ne||ne.morphColors!==De||ne.toneMapping!==qe||ne.morphTargetsCount!==Oe)&&(Be=!0):(Be=!0,ne.__version=j.version);let Gn=ne.currentProgram;Be===!0&&(Gn=$t(j,k,H));let T=!1,C=!1,N=!1,F=Gn.getUniforms(),z=ne.uniforms;if(Mt.useProgram(Gn.program)&&(T=!0,C=!0,N=!0),j.id!==w&&(w=j.id,C=!0),T||y!==E){Mt.buffers.depth.getReversed()?(pt.copy(E.projectionMatrix),md(pt),gd(pt),F.setValue(L,"projectionMatrix",pt)):F.setValue(L,"projectionMatrix",E.projectionMatrix),F.setValue(L,"viewMatrix",E.matrixWorldInverse);let tt=F.map.cameraPosition;tt!==void 0&&tt.setValue(L,ae.setFromMatrixPosition(E.matrixWorld)),Dt.logarithmicDepthBuffer&&F.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&F.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,C=!0,N=!0)}if(H.isSkinnedMesh){F.setOptional(L,H,"bindMatrix"),F.setOptional(L,H,"bindMatrixInverse");let $=H.skeleton;$&&($.boneTexture===null&&$.computeBoneTexture(),F.setValue(L,"boneTexture",$.boneTexture,A))}H.isBatchedMesh&&(F.setOptional(L,H,"batchingTexture"),F.setValue(L,"batchingTexture",H._matricesTexture,A),F.setOptional(L,H,"batchingIdTexture"),F.setValue(L,"batchingIdTexture",H._indirectTexture,A),F.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&F.setValue(L,"batchingColorTexture",H._colorsTexture,A));let dt=K.morphAttributes;if((dt.position!==void 0||dt.normal!==void 0||dt.color!==void 0)&&fe.update(H,K,Gn),(C||ne.receiveShadow!==H.receiveShadow)&&(ne.receiveShadow=H.receiveShadow,F.setValue(L,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(z.envMap.value=ee,z.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(z.envMapIntensity.value=k.environmentIntensity),C&&(F.setValue(L,"toneMappingExposure",_.toneMappingExposure),ne.needsLights&&ua(z,N),wt&&j.fog===!0&&Nt.refreshFogUniforms(z,wt),Nt.refreshMaterialUniforms(z,j,W,lt,p.state.transmissionRenderTarget[E.id]),Hs.upload(L,ns(ne),z,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Hs.upload(L,ns(ne),z,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&F.setValue(L,"center",H.center),F.setValue(L,"modelViewMatrix",H.modelViewMatrix),F.setValue(L,"normalMatrix",H.normalMatrix),F.setValue(L,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let $=j.uniformsGroups;for(let tt=0,Ut=$.length;tt<Ut;tt++){let It=$[tt];B.update(It,Gn),B.bind(It,Gn)}}return Gn}function ua(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Wr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,k,K){Rt.get(E.texture).__webglTexture=k,Rt.get(E.depthTexture).__webglTexture=K;let j=Rt.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let K=Rt.get(E);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,K=0){D=E,R=k,I=K;let j=!0,H=null,wt=!1,Lt=!1;if(E){let ee=Rt.get(E);if(ee.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(ee.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(ee.__hasExternalTextures)A.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Vt=E.depthTexture;if(ee.__boundDepthTexture!==Vt){if(Vt!==null&&Rt.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let he=E.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(Lt=!0);let ge=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ge[k])?H=ge[k][K]:H=ge[k],wt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?H=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(ge)?H=ge[K]:H=ge,U.copy(E.viewport),V.copy(E.scissor),G=E.scissorTest}else U.copy(Bt).multiplyScalar(W).floor(),V.copy(oe).multiplyScalar(W).floor(),G=At;if(Mt.bindFramebuffer(L.FRAMEBUFFER,H)&&j&&Mt.drawBuffers(E,H),Mt.viewport(U),Mt.scissor(V),Mt.setScissorTest(G),wt){let ee=Rt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,ee.__webglTexture,K)}else if(Lt){let ee=Rt.get(E.texture),he=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ee.__webglTexture,K||0,he)}w=-1},this.readRenderTargetPixels=function(E,k,K,j,H,wt,Lt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(jt=jt[Lt]),jt){Mt.bindFramebuffer(L.FRAMEBUFFER,jt);try{let ee=E.texture,he=ee.format,ge=ee.type;if(!Dt.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-j&&K>=0&&K<=E.height-H&&L.readPixels(k,K,j,H,_e.convert(he),_e.convert(ge),wt)}finally{let ee=D!==null?Rt.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(E,k,K,j,H,wt,Lt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(jt=jt[Lt]),jt){let ee=E.texture,he=ee.format,ge=ee.type;if(!Dt.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-j&&K>=0&&K<=E.height-H){Mt.bindFramebuffer(L.FRAMEBUFFER,jt);let Vt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Vt),L.bufferData(L.PIXEL_PACK_BUFFER,wt.byteLength,L.STREAM_READ),L.readPixels(k,K,j,H,_e.convert(he),_e.convert(ge),0);let Ne=D!==null?Rt.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,Ne);let De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await pd(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Vt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,wt),L.deleteBuffer(Vt),L.deleteSync(De),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,K=0){E.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);let j=Math.pow(2,-K),H=Math.floor(E.image.width*j),wt=Math.floor(E.image.height*j),Lt=k!==null?k.x:0,jt=k!==null?k.y:0;A.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Lt,jt,H,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(E,k,K=null,j=null,H=0){E.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],k=arguments[2],H=arguments[3]||0,K=null);let wt,Lt,jt,ee,he,ge,Vt,Ne,De,qe=E.isCompressedTexture?E.mipmaps[H]:E.image;K!==null?(wt=K.max.x-K.min.x,Lt=K.max.y-K.min.y,jt=K.isBox3?K.max.z-K.min.z:1,ee=K.min.x,he=K.min.y,ge=K.isBox3?K.min.z:0):(wt=qe.width,Lt=qe.height,jt=qe.depth||1,ee=0,he=0,ge=0),j!==null?(Vt=j.x,Ne=j.y,De=j.z):(Vt=0,Ne=0,De=0);let wn=_e.convert(k.format),Oe=_e.convert(k.type),ne;k.isData3DTexture?(A.setTexture3D(k,0),ne=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),ne=L.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),ne=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Kn=L.getParameter(L.UNPACK_ROW_LENGTH),Be=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gn=L.getParameter(L.UNPACK_SKIP_PIXELS),T=L.getParameter(L.UNPACK_SKIP_ROWS),C=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,qe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ee),L.pixelStorei(L.UNPACK_SKIP_ROWS,he),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ge);let N=E.isDataArrayTexture||E.isData3DTexture,F=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let z=Rt.get(E),dt=Rt.get(k),$=Rt.get(z.__renderTarget),tt=Rt.get(dt.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,$.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Ut=0;Ut<jt;Ut++)N&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,H,ge+Ut),E.isDepthTexture?(F&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.get(k).__webglTexture,H,De+Ut),L.blitFramebuffer(ee,he,wt,Lt,Vt,Ne,wt,Lt,L.DEPTH_BUFFER_BIT,L.NEAREST)):F?L.copyTexSubImage3D(ne,H,Vt,Ne,De+Ut,ee,he,wt,Lt):L.copyTexSubImage2D(ne,H,Vt,Ne,De+Ut,ee,he,wt,Lt);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else F?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(ne,H,Vt,Ne,De,wt,Lt,jt,wn,Oe,qe.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(ne,H,Vt,Ne,De,wt,Lt,jt,wn,qe.data):L.texSubImage3D(ne,H,Vt,Ne,De,wt,Lt,jt,wn,Oe,qe):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,H,Vt,Ne,wt,Lt,wn,Oe,qe.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,H,Vt,Ne,qe.width,qe.height,wn,qe.data):L.texSubImage2D(L.TEXTURE_2D,H,Vt,Ne,wt,Lt,wn,Oe,qe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Kn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Be),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,T),L.pixelStorei(L.UNPACK_SKIP_IMAGES,C),H===0&&k.generateMipmaps&&L.generateMipmap(ne),Mt.unbindTexture()},this.copyTextureToTexture3D=function(E,k,K=null,j=null,H=0){return E.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,E=arguments[2],k=arguments[3],H=arguments[4]||0),Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,K,j,H)},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){R=0,I=0,D=null,Mt.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var Ks=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jl=class extends kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=qn,h=qn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new We,kh=new We,fo=[],Hh=new ri,hg=new We,_r=new Ve,yr=new ps,Qs=class extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Hh.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),yr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),kh.multiplyMatrices(n,Fs),_r.matrixWorld=kh,_r.raycast(t,fo);for(let o=0,a=fo.length;o<a;o++){let l=fo[o];l.instanceId=r,l.object=this,e.push(l)}fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jl(new Float32Array(s*this.count),s,this.count,Cc,ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var No=class extends kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,s=[],r=[],o=[],a=new O,l=new We;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(En(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(En(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ir=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends Ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var po=new O,Wa=new Uc,Xa=new Uc,qa=new Uc,js=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(po.subVectors(s[0],s[1]).add(s[0]),c=po);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=po),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Wa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Xa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),qa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wa.calc(l),Xa.calc(l),qa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ug(i,t){let e=1-i;return e*e*t}function dg(i,t){return 2*(1-i)*i*t}function fg(i,t){return i*i*t}function wr(i,t,e,n){return ug(i,t)+dg(i,e)+fg(i,n)}function pg(i,t){let e=1-i;return e*e*e*t}function mg(i,t){let e=1-i;return 3*e*e*i*t}function gg(i,t){return 3*(1-i)*i*i*t}function xg(i,t){return i*i*i*t}function Er(i,t,e,n,s){return pg(i,t)+mg(i,e)+gg(i,n)+xg(i,s)}var Fo=class extends jn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends jn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y),Er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oo=class extends jn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends jn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends jn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tc=class extends jn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Vh(a,l.x,c.x,h.x,u.x),Vh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:js,CubicBezierCurve:Fo,CubicBezierCurve3:Ql,EllipseCurve:Ir,LineCurve:Oo,LineCurve3:jl,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:tc,SplineCurve:zo}),nc=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ec[s.type]().fromJSON(s))}return this}},ko=class extends nc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Oo(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Bo(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Fo(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qi=class i extends nn{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=En(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new O,d=new ht,f=new O,g=new O,v=new O,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=e;M++){let b=n+M*h*s,_=Math.sin(b),P=Math.cos(b);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*_,u.y=t[R].y,u.z=t[R].x*P,o.push(u.x,u.y,u.z),d.x=M/e,d.y=R/(t.length-1),a.push(d.x,d.y);let I=l[3*R+0]*_,D=l[3*R+1],w=l[3*R+0]*P;c.push(I,D,w)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let _=b+M*t.length,P=_,R=_+t.length,I=_+t.length+1,D=_+1;r.push(P,R,D),r.push(I,D,R)}this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var tr=class i extends nn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function M(){let _=new O,P=new O,R=0,I=(e-t)/n;for(let D=0;D<=r;D++){let w=[],y=D/r,U=y*(e-t)+t;for(let V=0;V<=s;V++){let G=V/s,q=G*l+a,et=Math.sin(q),Y=Math.cos(q);P.x=U*et,P.y=-y*n+m,P.z=U*Y,u.push(P.x,P.y,P.z),_.set(et,I,Y).normalize(),d.push(_.x,_.y,_.z),f.push(G,1-y),w.push(g++)}v.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let y=v[w][D],U=v[w+1][D],V=v[w+1][D+1],G=v[w][D+1];(t>0||w!==0)&&(h.push(y,U,G),R+=3),(e>0||w!==r-1)&&(h.push(U,V,G),R+=3)}c.addGroup(p,R,0),p+=R}function b(_){let P=g,R=new ht,I=new O,D=0,w=_===!0?t:e,y=_===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let U=g;for(let V=0;V<=s;V++){let q=V/s*l+a,et=Math.cos(q),Y=Math.sin(q);I.x=w*Y,I.y=m*y,I.z=w*et,u.push(I.x,I.y,I.z),d.push(0,y,0),R.x=et*.5+.5,R.y=Y*.5*y+.5,f.push(R.x,R.y),g++}for(let V=0;V<s;V++){let G=P+V,q=U+V;_===!0?h.push(q,q+1,G):h.push(q+1,q,G),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pr=class i extends nn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new O,_=new O,P=new O;for(let R=0;R<e.length;R+=3)f(e[R+0],b),f(e[R+1],_),f(e[R+2],P),l(b,_,P,M)}function l(M,b,_,P){let R=P+1,I=[];for(let D=0;D<=R;D++){I[D]=[];let w=M.clone().lerp(_,D/R),y=b.clone().lerp(_,D/R),U=R-D;for(let V=0;V<=U;V++)V===0&&D===R?I[D][V]=w:I[D][V]=w.clone().lerp(y,V/U)}for(let D=0;D<R;D++)for(let w=0;w<2*(R-D)-1;w++){let y=Math.floor(w/2);w%2===0?(d(I[D][y+1]),d(I[D+1][y]),d(I[D][y])):(d(I[D][y+1]),d(I[D+1][y+1]),d(I[D+1][y]))}}function c(M){let b=new O;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let M=new O;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=m(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;o.push(_,1-P)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],_=o[M+2],P=o[M+4],R=Math.max(b,_,P),I=Math.min(b,_,P);R>.9&&I<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let _=M*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){let M=new O,b=new O,_=new O,P=new O,R=new ht,I=new ht,D=new ht;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),R.set(o[y+0],o[y+1]),I.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),P.copy(M).add(b).add(_).divideScalar(3);let U=m(P);v(R,y+0,M,U),v(I,y+2,b,U),v(D,y+4,_,U)}}function v(M,b,_,P){P<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Lr=class extends ko{constructor(t){super(t),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ko().fromJSON(s))}return this}},vg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Sg(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Dr(r,o,e,a,l,f,0),o}};function xu(i,t,e,n,s){let r,o;if(s===Ug(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Gh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Gh(r,i[r],i[r+1],o);return o&&Qo(o,o.next)&&(Nr(o),o=o.next),o}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qo(e,e.next)||hn(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Rg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?yg(i,n,s,r):_g(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Nr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Mg(xs(i),t,e),Dr(i,t,e,n,s,r,2)):o===2&&bg(i,t,e,n,s,r):Dr(xs(i),t,e,n,s,r,1);break}}}function _g(i){let t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Bs(s,a,r,l,o,c,g.x,g.y)&&hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(hn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=ic(f,g,t,e,n),M=ic(v,m,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=M;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Bs(a,h,l,u,c,d,b.x,b.y)&&hn(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Bs(a,h,l,u,c,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Bs(a,h,l,u,c,d,b.x,b.y)&&hn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Bs(a,h,l,u,c,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Mg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Qo(s,r)&&vu(s,n,n.next,r)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Nr(n),Nr(n.next),n=i=r),n=n.next}while(n!==i);return xs(n)}function bg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pg(o,a)){let l=_u(o,a);o=xs(o,o.next),l=xs(l,l.next),Dr(o,t,e,n,s,r,0),Dr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sg(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ig(c));for(s.sort(wg),r=0;r<s.length;r++)e=Eg(s[r],e);return e}function wg(i,t){return i.x-t.x}function Eg(i,t){let e=Tg(i,t);if(!e)return t;let n=_u(e,i);return xs(n,n.next),xs(e,e.next)}function Tg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Bs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ur(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ag(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Ag(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function Rg(i,t,e,n){let s=i;do s.z===0&&(s.z=ic(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cg(s)}function Cg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function ic(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ig(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Pg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lg(i,t)&&(Ur(i,t)&&Ur(t,i)&&Dg(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||Qo(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qo(i,t){return i.x===t.x&&i.y===t.y}function vu(i,t,e,n){let s=go(hn(i,t,e)),r=go(hn(i,t,n)),o=go(hn(e,n,i)),a=go(hn(e,n,t));return!!(s!==r&&o!==a||s===0&&mo(i,e,t)||r===0&&mo(i,n,t)||o===0&&mo(e,i,n)||a===0&&mo(e,t,n))}function mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function go(i){return i>0?1:i<0?-1:0}function Lg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function Dg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _u(i,t){let e=new sc(i.i,i.x,i.y),n=new sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gh(i,t,e,n){let s=new sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ug(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wh(t),Xh(n,t);let o=t.length;e.forEach(Wh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xh(n,e[l]);let a=vg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ho=class i extends nn{constructor(t=new Lr([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ng,b,_=!1,P,R,I,D;p&&(b=p.getSpacedPoints(h),_=!0,d=!1,P=p.computeFrenetFrames(h,!1),R=new O,I=new O,D=new O),d||(m=0,f=0,g=0,v=0);let w=a.extractPoints(c),y=w.shape,U=w.holes;if(!Tr.isClockWise(y)){y=y.reverse();for(let st=0,vt=U.length;st<vt;st++){let L=U[st];Tr.isClockWise(L)&&(U[st]=L.reverse())}}let G=Tr.triangulateShape(y,U),q=y;for(let st=0,vt=U.length;st<vt;st++){let L=U[st];y=y.concat(L)}function et(st,vt,L){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(vt,L)}let Y=y.length,lt=G.length;function W(st,vt,L){let Zt,mt,Dt,Mt=st.x-vt.x,Xt=st.y-vt.y,Rt=L.x-st.x,A=L.y-st.y,S=Mt*Mt+Xt*Xt,X=Mt*A-Xt*Rt;if(Math.abs(X)>Number.EPSILON){let ot=Math.sqrt(S),gt=Math.sqrt(Rt*Rt+A*A),at=vt.x-Xt/ot,Jt=vt.y+Mt/ot,Nt=L.x-A/gt,qt=L.y+Rt/gt,Ce=((Nt-at)*A-(qt-Jt)*Rt)/(Mt*A-Xt*Rt);Zt=at+Mt*Ce-st.x,mt=Jt+Xt*Ce-st.y;let St=Zt*Zt+mt*mt;if(St<=2)return new ht(Zt,mt);Dt=Math.sqrt(St/2)}else{let ot=!1;Mt>Number.EPSILON?Rt>Number.EPSILON&&(ot=!0):Mt<-Number.EPSILON?Rt<-Number.EPSILON&&(ot=!0):Math.sign(Xt)===Math.sign(A)&&(ot=!0),ot?(Zt=-Xt,mt=Mt,Dt=Math.sqrt(S)):(Zt=Mt,mt=Xt,Dt=Math.sqrt(S/2))}return new ht(Zt/Dt,mt/Dt)}let it=[];for(let st=0,vt=q.length,L=vt-1,Zt=st+1;st<vt;st++,L++,Zt++)L===vt&&(L=0),Zt===vt&&(Zt=0),it[st]=W(q[st],q[L],q[Zt]);let Tt=[],Bt,oe=it.concat();for(let st=0,vt=U.length;st<vt;st++){let L=U[st];Bt=[];for(let Zt=0,mt=L.length,Dt=mt-1,Mt=Zt+1;Zt<mt;Zt++,Dt++,Mt++)Dt===mt&&(Dt=0),Mt===mt&&(Mt=0),Bt[Zt]=W(L[Zt],L[Dt],L[Mt]);Tt.push(Bt),oe=oe.concat(Bt)}for(let st=0;st<m;st++){let vt=st/m,L=f*Math.cos(vt*Math.PI/2),Zt=g*Math.sin(vt*Math.PI/2)+v;for(let mt=0,Dt=q.length;mt<Dt;mt++){let Mt=et(q[mt],it[mt],Zt);pt(Mt.x,Mt.y,-L)}for(let mt=0,Dt=U.length;mt<Dt;mt++){let Mt=U[mt];Bt=Tt[mt];for(let Xt=0,Rt=Mt.length;Xt<Rt;Xt++){let A=et(Mt[Xt],Bt[Xt],Zt);pt(A.x,A.y,-L)}}}let At=g+v;for(let st=0;st<Y;st++){let vt=d?et(y[st],oe[st],At):y[st];_?(I.copy(P.normals[0]).multiplyScalar(vt.x),R.copy(P.binormals[0]).multiplyScalar(vt.y),D.copy(b[0]).add(I).add(R),pt(D.x,D.y,D.z)):pt(vt.x,vt.y,0)}for(let st=1;st<=h;st++)for(let vt=0;vt<Y;vt++){let L=d?et(y[vt],oe[vt],At):y[vt];_?(I.copy(P.normals[st]).multiplyScalar(L.x),R.copy(P.binormals[st]).multiplyScalar(L.y),D.copy(b[st]).add(I).add(R),pt(D.x,D.y,D.z)):pt(L.x,L.y,u/h*st)}for(let st=m-1;st>=0;st--){let vt=st/m,L=f*Math.cos(vt*Math.PI/2),Zt=g*Math.sin(vt*Math.PI/2)+v;for(let mt=0,Dt=q.length;mt<Dt;mt++){let Mt=et(q[mt],it[mt],Zt);pt(Mt.x,Mt.y,u+L)}for(let mt=0,Dt=U.length;mt<Dt;mt++){let Mt=U[mt];Bt=Tt[mt];for(let Xt=0,Rt=Mt.length;Xt<Rt;Xt++){let A=et(Mt[Xt],Bt[Xt],Zt);_?pt(A.x,A.y+b[h-1].y,b[h-1].x+L):pt(A.x,A.y,u+L)}}}J(),bt();function J(){let st=s.length/3;if(d){let vt=0,L=Y*vt;for(let Zt=0;Zt<lt;Zt++){let mt=G[Zt];Gt(mt[2]+L,mt[1]+L,mt[0]+L)}vt=h+m*2,L=Y*vt;for(let Zt=0;Zt<lt;Zt++){let mt=G[Zt];Gt(mt[0]+L,mt[1]+L,mt[2]+L)}}else{for(let vt=0;vt<lt;vt++){let L=G[vt];Gt(L[2],L[1],L[0])}for(let vt=0;vt<lt;vt++){let L=G[vt];Gt(L[0]+Y*h,L[1]+Y*h,L[2]+Y*h)}}n.addGroup(st,s.length/3-st,0)}function bt(){let st=s.length/3,vt=0;ft(q,vt),vt+=q.length;for(let L=0,Zt=U.length;L<Zt;L++){let mt=U[L];ft(mt,vt),vt+=mt.length}n.addGroup(st,s.length/3-st,1)}function ft(st,vt){let L=st.length;for(;--L>=0;){let Zt=L,mt=L-1;mt<0&&(mt=st.length-1);for(let Dt=0,Mt=h+m*2;Dt<Mt;Dt++){let Xt=Y*Dt,Rt=Y*(Dt+1),A=vt+Zt+Xt,S=vt+mt+Xt,X=vt+mt+Rt,ot=vt+Zt+Rt;ae(A,S,X,ot)}}}function pt(st,vt,L){l.push(st),l.push(vt),l.push(L)}function Gt(st,vt,L){Yt(st),Yt(vt),Yt(L);let Zt=s.length/3,mt=M.generateTopUV(n,s,Zt-3,Zt-2,Zt-1);xe(mt[0]),xe(mt[1]),xe(mt[2])}function ae(st,vt,L,Zt){Yt(st),Yt(vt),Yt(Zt),Yt(vt),Yt(L),Yt(Zt);let mt=s.length/3,Dt=M.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);xe(Dt[0]),xe(Dt[1]),xe(Dt[3]),xe(Dt[1]),xe(Dt[2]),xe(Dt[3])}function Yt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function xe(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ec[s.type]().fromJSON(s)),new i(n,t.options)}},Ng={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-u),new ht(d,1-g),new ht(v,1-p)]:[new ht(a,1-l),new ht(h,1-u),new ht(f,1-g),new ht(m,1-p)]}};function Fg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var er=class i extends Pr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Vo=class i extends Pr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fr=class i extends nn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new O,g=new ht;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let M=p+m,b=M,_=M+n+1,P=M+n+2,R=M+1;a.push(b,_,R),a.push(_,P,R)}}this.setIndex(a),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Yi=class i extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let R=P/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+_,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=h[p][M+1],_=h[p][M],P=h[p+1][M],R=h[p+1][M+1];(p!==0||o>0)&&f.push(b,_,R),(p!==n-1||l<Math.PI)&&f.push(_,P,R)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Go=class i extends Pr{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Wo=class i extends nn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Xo=class extends Fe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Or=class extends ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function xo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,a=2*e-n;break;case qc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:o=t,l=2*n-e;break;case qc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+M*o[c+P]+b*o[l+P]+_*o[u+P];return r}},oc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ac=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xo(e,this.TimeBufferType),this.values=xo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xo(t.times,Array),values:xo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case So:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Og(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Pl;var vs=class extends oi{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=So;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends oi{};lc.prototype.ValueTypeName="color";var cc=class extends oi{};cc.prototype.ValueTypeName="number";var hc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},qo=class extends oi{InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends oi{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=So;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends oi{};uc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Bg=new dc,fc=class{constructor(t){this.manager=t!==void 0?t:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var pc=class extends Hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Ya=new We,qh=new O,Yh=new O,mc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gc=class extends mc{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends pc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yo=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Zh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Zh(){return performance.now()}var Nc="\\[\\]\\.:\\/",zg=new RegExp("["+Nc+"]","g"),Fc="[^"+Nc+"]",kg="[^"+Nc.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Vg=/(WCOD+)?/.source.replace("WCOD",kg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Xg=new RegExp("^"+Hg+Vg+Gg+Wg+"$"),qg=["material","materials","bones","map"],xc=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(t){let e=Xg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=xc;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Oc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new nn,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=yu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let g=yu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function yu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new xn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Mu(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let M=0,b=a.length;M<b;M++){let _=a[M],P=i.attributes[_];l[_]=new P.constructor(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);let R=i.morphAttributes[_];R&&(c[_]||(c[_]=[]),R.forEach((I,D)=>{let w=new I.array.constructor(I.count*I.itemSize);c[_][D]=new I.constructor(w,I.itemSize,I.normalized)}))}let f=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),m=f*v;for(let M=0;M<r;M++){let b=n?n.getX(M):M,_="";for(let P=0,R=a.length;P<R;P++){let I=a[P],D=i.getAttribute(I),w=D.itemSize;for(let y=0;y<w;y++)_+=`${~~(D[u[y]](b)*v+m)},`}if(_ in e)h.push(e[_]);else{for(let P=0,R=a.length;P<R;P++){let I=a[P],D=i.getAttribute(I),w=i.morphAttributes[I],y=D.itemSize,U=l[I],V=c[I];for(let G=0;G<y;G++){let q=u[G],et=d[G];if(U[et](o,D[q](b)),w)for(let Y=0,lt=w.length;Y<lt;Y++)V[Y][et](o,w[Y][q](b))}}e[_]=o,h.push(o),o++}}let p=i.clone();for(let M in i.attributes){let b=l[M];if(p.setAttribute(M,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),M in c)for(let _=0;_<c[M].length;_++){let P=c[M][_];p.morphAttributes[M][_]=new P.constructor(P.array.slice(0,o*P.itemSize),P.itemSize,P.normalized)}}return p.setIndex(h),p}var jo=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,n=this.maxEdgeLength*this.maxEdgeLength,s=new O,r=new O,o=new O,a=new O,l=[s,r,o,a],c=new O,h=new O,u=new O,d=new O,f=[c,h,u,d],g=new se,v=new se,m=new se,p=new se,M=[g,v,m,p],b=new ht,_=new ht,P=new ht,R=new ht,I=[b,_,P,R],D=new ht,w=new ht,y=new ht,U=new ht,V=[D,w,y,U],G=t.attributes,q=G.normal!==void 0,et=G.color!==void 0,Y=G.uv!==void 0,lt=G.uv1!==void 0,W=G.position.array,it=q?G.normal.array:null,Tt=et?G.color.array:null,Bt=Y?G.uv.array:null,oe=lt?G.uv1.array:null,At=W,J=it,bt=Tt,ft=Bt,pt=oe,Gt=0,ae=!0;function Yt(st,vt,L){let Zt=l[st],mt=l[vt],Dt=l[L];if(At.push(Zt.x,Zt.y,Zt.z),At.push(mt.x,mt.y,mt.z),At.push(Dt.x,Dt.y,Dt.z),q){let Mt=f[st],Xt=f[vt],Rt=f[L];J.push(Mt.x,Mt.y,Mt.z),J.push(Xt.x,Xt.y,Xt.z),J.push(Rt.x,Rt.y,Rt.z)}if(et){let Mt=M[st],Xt=M[vt],Rt=M[L];bt.push(Mt.r,Mt.g,Mt.b),bt.push(Xt.r,Xt.g,Xt.b),bt.push(Rt.r,Rt.g,Rt.b)}if(Y){let Mt=I[st],Xt=I[vt],Rt=I[L];ft.push(Mt.x,Mt.y),ft.push(Xt.x,Xt.y),ft.push(Rt.x,Rt.y)}if(lt){let Mt=V[st],Xt=V[vt],Rt=V[L];pt.push(Mt.x,Mt.y),pt.push(Xt.x,Xt.y),pt.push(Rt.x,Rt.y)}}for(;ae&&Gt<e;){Gt++,ae=!1,W=At,At=[],q&&(it=J,J=[]),et&&(Tt=bt,bt=[]),Y&&(Bt=ft,ft=[]),lt&&(oe=pt,pt=[]);for(let st=0,vt=0,L=W.length;st<L;st+=9,vt+=6){s.fromArray(W,st+0),r.fromArray(W,st+3),o.fromArray(W,st+6),q&&(c.fromArray(it,st+0),h.fromArray(it,st+3),u.fromArray(it,st+6)),et&&(g.fromArray(Tt,st+0),v.fromArray(Tt,st+3),m.fromArray(Tt,st+6)),Y&&(b.fromArray(Bt,vt+0),_.fromArray(Bt,vt+2),P.fromArray(Bt,vt+4)),lt&&(D.fromArray(oe,vt+0),w.fromArray(oe,vt+2),y.fromArray(oe,vt+4));let Zt=s.distanceToSquared(r),mt=r.distanceToSquared(o),Dt=s.distanceToSquared(o);Zt>n||mt>n||Dt>n?(ae=!0,Zt>=mt&&Zt>=Dt?(a.lerpVectors(s,r,.5),q&&d.lerpVectors(c,h,.5),et&&p.lerpColors(g,v,.5),Y&&R.lerpVectors(b,_,.5),lt&&U.lerpVectors(D,w,.5),Yt(0,3,2),Yt(3,1,2)):mt>=Zt&&mt>=Dt?(a.lerpVectors(r,o,.5),q&&d.lerpVectors(h,u,.5),et&&p.lerpColors(v,m,.5),Y&&R.lerpVectors(_,P,.5),lt&&U.lerpVectors(w,y,.5),Yt(0,1,3),Yt(3,2,0)):(a.lerpVectors(s,o,.5),q&&d.lerpVectors(c,u,.5),et&&p.lerpColors(g,m,.5),Y&&R.lerpVectors(b,P,.5),lt&&U.lerpVectors(D,y,.5),Yt(0,1,3),Yt(3,1,2))):Yt(0,1,2)}}let xe=new nn;return xe.setAttribute("position",new Me(At,3)),q&&xe.setAttribute("normal",new Me(J,3)),et&&xe.setAttribute("color",new Me(bt,3)),Y&&xe.setAttribute("uv",new Me(ft,2)),lt&&xe.setAttribute("uv1",new Me(pt,2)),xe}};var ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Zg=new Xi(-1,1,1,-1,0,1),Bc=class extends nn{constructor(){super(),this.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Me([0,2,0,0,2,0],2))}},$g=new Bc,$i=class{constructor(t){this._mesh=new Ve($g,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Zg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ea=class extends Yn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zi.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $i(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Hr=class extends Yn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},na=class extends Yn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ia=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ea(ta),this.copyPass.material.blending=di,this.clock=new Zo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hr!==void 0&&(o instanceof Hr?n=!0:o instanceof na&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sa=class extends Yn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new se}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var bu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var or=class i extends Yn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new se(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,o,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new vn(r,o,{type:Dn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new vn(r,o,{type:Dn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=bu;this.highPassUniforms=Zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ta;this.copyUniforms=Zi.clone(h.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ii,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new se,this.oldClearAlpha=1,this.basic=new Zs,this.fsQuad=new $i(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};or.BlurDirectionX=new ht(1,0);or.BlurDirectionY=new ht(0,1);var Su={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ra=class extends Yn{constructor(){super();let t=Su;this.uniforms=Zi.clone(t.uniforms),this.material=new Xo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $i(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===He&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ec&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var pe=Math.PI*2,xt=Math.PI,_t=(i=0,t=0,e=0)=>new O(i,t,e),Jn=(i,t,e)=>i+(t-i)*e,Mn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),dn=(i,t,e)=>(e=Mn((e-i)/(t-i)),e*e*(3-2*e)),ve=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Le=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},ti=(i,t)=>(i%t+t)%t;function Jg(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r;o=o*o*(3-2*o),a=a*a*(3-2*a);let l=ti(s,e),c=ti(s+1,e),h=ti(r,e),u=ti(r+1,e);return Jn(Jn(Le(l,h,n),Le(c,h,n),o),Jn(Le(l,u,n),Le(c,u,n),o),a)}function ln(i,t,e,n,s=4){let r=0,o=.5,a=0;for(let l=0;l<s;l++)r+=Jg(i*e,t*e,e,n+l*13)*o,a+=o,o*=.5,e*=2;return r/a}function Kg(i,t,e,n=0){let s=Math.floor(i),r=Math.floor(t),o=Math.floor(e),a=i-s,l=t-r,c=e-o;a=a*a*(3-2*a),l=l*l*(3-2*l),c=c*c*(3-2*c);let h=(u,d,f)=>Le(s+u,r+d,o+f+n*57);return Jn(Jn(Jn(h(0,0,0),h(1,0,0),a),Jn(h(0,1,0),h(1,1,0),a),l),Jn(Jn(h(0,0,1),h(1,0,1),a),Jn(h(0,1,1),h(1,1,1),a),l),c)}var Tu=(i,t,e,n,s=4)=>{let r=0,o=.5,a=0;for(let l=0;l<s;l++)r+=Kg(i,t,e,n+l)*o,a+=o,o*=.5,i*=2.03,t*=2.03,e*=2.03;return r/a};function Di(i,t,e,n){let s=i*e,r=t*e,o=Math.floor(s),a=Math.floor(r),l=9,c=9,h=0;for(let u=-1;u<2;u++)for(let d=-1;d<2;d++){let f=ti(o+d,e),g=ti(a+u,e),v=o+d+Le(f,g,n)-s,m=a+u+Le(f,g,n+9)-r,p=Math.hypot(v,m);p<l?(c=l,l=p,h=Le(f,g,n+21)):p<c&&(c=p)}return[l,c,h]}var Te=self.__tn||(matchMedia("(pointer:coarse)").matches?256:512);function lr(i,t){let e=document.createElement("canvas");e.width=e.height=Te,e.getContext("2d").putImageData(new ImageData(i,Te,Te),0,0);let s=new No(e);return s.wrapS=s.wrapT=Xs,s.anisotropy=8,t&&(s.colorSpace=Bn),s}function pi(i,t=3,e=!1){let n=Te*Te,s=new Float32Array(n),r=new Uint8ClampedArray(n*4),o=new Uint8ClampedArray(n*4),a=new Uint8ClampedArray(n*4),l=e?new Uint8ClampedArray(n*4):null,c={h:0,c:[1,1,1],ro:.5,me:0,e:[0,0,0]};for(let u=0,d=0;u<Te;u++)for(let f=0;f<Te;f++,d++){i(f/Te,u/Te,c,f,u),s[d]=c.h;let g=d*4;for(let v=0;v<3;v++)r[g+v]=c.c[v]*255,l&&(l[g+v]=c.e[v]*255);r[g+3]=255,l&&(l[g+3]=255),o[g]=255,o[g+1]=c.ro*255,o[g+2]=c.me*255,o[g+3]=255}for(let u=0,d=0;u<Te;u++)for(let f=0;f<Te;f++,d++){let g=s[u*Te+ti(f-1,Te)],v=s[u*Te+ti(f+1,Te)],m=s[ti(u-1,Te)*Te+f],p=s[ti(u+1,Te)*Te+f],M=(g-v)*t,b=(p-m)*t,_=1/Math.hypot(M,b,1),P=d*4;a[P]=(M*_*.5+.5)*255,a[P+1]=(b*_*.5+.5)*255,a[P+2]=(_*.5+.5)*255,a[P+3]=255}let h=lr(o);return{map:lr(r,!0),normalMap:lr(a),roughnessMap:h,metalnessMap:h,...l?{emissiveMap:lr(l,!0)}:{}}}function Qi({seed:i=1,min:t=26,base:e=[.72,.75,.79],vary:n=.12,seam:s=.35,me:r=.75,ro:o=.42,wear:a=.5,accent:l=null,accentP:c=.06}={}){let h=ve(i),u=new Uint16Array(Te*Te),d=new Uint8Array(Te*Te),f=[];return(function g(v,m,p,M,b){if(b>7||p<t*2.2&&M<t*2.2||b>2&&h()<.13){let _=f.length;f.push({t:h(),a:h(),rv:h()<.45,s:h()});for(let P=m;P<m+M;P++)for(let R=v;R<v+p;R++)u[P*Te+R]=_,d[P*Te+R]=Math.min(255,Math.min(R-v,v+p-1-R,P-m,m+M-1-P));return}if(p*(.6+h()*.8)>M){let _=Math.round(p*(.3+h()*.4));g(v,m,_,M,b+1),g(v+_,m,p-_,M,b+1)}else{let _=Math.round(M*(.3+h()*.4));g(v,m,p,_,b+1),g(v,m+_,p,M-_,b+1)}})(0,0,Te,Te,0),pi((g,v,m,p,M)=>{let b=M*Te+p,_=f[u[b]],P=d[b],R=ln(g,v,8,i+3,5),I=ln(g,v,48,i+8,2),D=ln(g,v*.25+.1,32,i+5,2),w=P<1?0:P<2?.45:1;w+=_.s*.25;let y=0;_.rv&&P>4&&P<8&&(p+M)%9<3&&(y=1,w+=.4);let U=1-n+_.t*n*2;U*=.86+R*.26;let V=a*dn(.58,.72,R+(P<3?.12:0)+(I-.5)*.35),G=l&&_.a<c?l:e,q=P<1?s:P<2?.88:1;for(let et=0;et<3;et++)m.c[et]=Mn((G[et]*U*(1-V*.4)+V*.08)*q*(.93+D*.13));m.h=w-V*.18,m.ro=Mn(o+(_.t-.5)*.22+(R-.5)*.35+V*.15+(P<2?.2:0),.06,1),m.me=Mn(r-V*.1)},1.05)}function aa({seed:i=5,col:t=[1,.85,.6],lit:e=.5,base:n=.08,cw:s=16,ch:r=26}={}){return pi((o,a,l,c,h)=>{let u=Math.floor(c/s),d=Math.floor(h/r),f=c%s,g=h%r,v=Le(u,d,i)<e&&f>4&&f<s-4&&g>8&&g<r-9,m=.5+Le(u,d,i+3)*.5,p=.8+ln(o,a,16,i,3)*.4;for(let M=0;M<3;M++)l.c[M]=n*p,l.e[M]=v?t[M]*m:0;l.h=g<1||f<1?0:v?.4:1,l.ro=.45,l.me=.6},1.5,!0)}var wu={},pn=(i,t)=>wu[i]||(wu[i]=t());function ar(i,t,e){return pn("in"+i,()=>{let n=new Uint8ClampedArray(Te*Te*4);for(let s=0,r=0;s<Te;s++)for(let o=0;o<Te;o++,r+=4){let a=o/Te,l=s/Te,c=(ln(a,l,8,i+4,3)-.5)*.16,h=(ln(a,l,8,i+7,3)-.5)*.16,[u,d,f]=Di(a+c,l+h,t,i),[g,v]=Di(a+h,l+c,t*3,i+2),m=ln(a,l,6,i+1,4);n[r]=255*Mn(Math.pow(1-dn(0,e,d-u),2.2)*dn(.3,.6,m+.12)+.55*Math.pow(1-dn(0,e*.8,v-g),2.5)*dn(.48,.7,m)),n[r+1]=255*m,n[r+2]=255*f,n[r+3]=255}return lr(n)})}function Qg(i,t){return pn("fc"+i,()=>{let e=new Uint8ClampedArray(Te*Te*4);for(let n=0,s=0;n<Te;n++)for(let r=0;r<Te;r++,s+=4){let o=Di(r/Te,n/Te,t,i)[2]*9999|0;for(let a=0;a<3;a++)e[s+a]=Le(o,a,5)*255;e[s+3]=255}return lr(e)})}var $n={t:{value:0}},jg=`attribute vec4 piece;uniform float uT,uBlow,uWob;uniform vec3 uWobK;varying vec3 vOb,vOn,vOd;
#ifdef USE_INSTANCING
attribute float iBlow;attribute float iSeed;
#endif
mat3 rotAA(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*s,a.z*a.x*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.z*a.y*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}
vec3 wob(vec3 p,float s){if(uWob==0.)return p;float t=uT*uWobK.x+s;if(uWob<1.5){float e=abs(p.z)*uWobK.z;p.y+=sin(p.x*uWobK.y-t)*.16*(1.+e*.6)+sin(t*1.3-abs(p.z)*1.1)*e*.35;p.z+=cos(p.x*uWobK.y*.8-t)*.13;}
 else if(uWob<2.5){float r=max(0.,length(p)-uWobK.y);p+=vec3(sin(t+p.y*.35+p.z*.2),sin(t*1.2+p.x*.4),cos(t*.9+p.x*.3))*r*uWobK.z;p*=1.+.012*sin(uT*2.2);}
 else{float e=max(0.,abs(p.z)-uWobK.y);p.y+=sin(t+p.x*.5)*e*e*uWobK.z;}return p;}`,t1=`float bl=uBlow,sd=0.;
#ifdef USE_INSTANCING
bl=iBlow;sd=iSeed;
#endif
mat3 bR=mat3(1.);vec3 bO=vec3(0.);float bS=1.;if(bl>0.){float h=fract(piece.w*7.13+.1),h2=fract(piece.w*13.7),h3=fract(piece.w*29.3);vec3 ax=normalize(vec3(h-.5,h2-.5,h3-.5)+.01);bR=rotAA(ax,bl*(2.+h*7.));vec3 dr=normalize(piece.xyz*vec3(.7,1.,1.)+(vec3(h2,h3,h)-.5)*2.5);bO=dr*(1.-exp(-bl*2.2))*(1.2+h*5.);bS=1.-smoothstep(.55+h2*.3,1.,bl);}`;function Re(i={}){let{wob:t=0,wobK:e=[1,1,1],inn:n=null,innCol:s=[1,.4,.1],innHot:r=[1,.9,.6],innScale:o=.2,innDepth:a=.35,innAmt:l=1,flow:c=0,rim:h=null,rimPow:u=3,frost:d=0,refr:f=0,facet:g=0,core:v=null,coreR:m=1,...p}=i,M=new Or({side:Ln,...p}),b=M.userData.u={uBlow:{value:0},uWob:{value:t},uWobK:{value:_t(...e)},uT:$n.t,uIn:{value:n},uFc:{value:g?Qg(66,7):null},uIC:{value:_t(...s)},uIH:{value:_t(...r)},uIS:{value:_t(o,a,l)},uFl:{value:c},uRim:{value:_t(...h||[0,0,0])},uRP:{value:u},uCore:{value:_t(...v||[0,0,0])},uCR:{value:m}},_=`${n?`#define INN
`:""}${h?`#define RIM
`:""}${d?"#define FROST "+d.toFixed(2)+`
`:""}${f?"#define REFR "+f.toFixed(2)+`
`:""}${g?"#define FACET "+g.toFixed(2)+`
`:""}${v?`#define CORE
`:""}`;return M.onBeforeCompile=P=>{Object.assign(P.uniforms,b),P.vertexShader=_+jg+`
`+P.vertexShader.replace("#include <beginnormal_vertex>",t1+`
vec3 objectNormal=bR*normal;vOn=normal;`).replace("#include <begin_vertex>",`vec3 transformed=bR*(position-piece.xyz)*bS+piece.xyz+bO;if(bl<=0.)transformed=wob(transformed,sd);vOb=position;
      mat3 mW=mat3(modelMatrix);vec3 wPos;
      #ifdef USE_INSTANCING
      mW=mW*mat3(instanceMatrix);wPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      #else
      wPos=(modelMatrix*vec4(transformed,1.)).xyz;
      #endif
      vOd=(wPos-cameraPosition)*mW;`),P.fragmentShader=_+`uniform float uT,uFl,uRP,uCR,uBlow;uniform sampler2D uIn,uFc;uniform vec3 uIC,uIH,uIS,uRim,uCore;varying vec3 vOb,vOn,vOd;
      vec2 pj(vec3 q,vec3 n){n=abs(n);return n.x>n.y&&n.x>n.z?q.zy:n.y>n.z?q.xz:q.xy;}
`+P.fragmentShader.replace("#include <opaque_fragment>",`
      {vec3 oN=normalize(vOn);vec3 oD=normalize(vOd);if(dot(oN,oD)>0.)oN=-oN;float ndv=saturate(dot(normal,normalize(vViewPosition)));float fd=clamp(1.15-length(fwidth(vOb))*4.,0.,1.);
      #ifdef REFR
        vec3 rd=refract(-normalize(vViewPosition),normal,.68);rd=inverseTransformDirection(rd,viewMatrix);
        #ifdef ENVMAP_TYPE_CUBE_UV
        #ifdef FACET
        {vec3 rf=refract(oD,oN,.7);vec4 j1=texture2D(uFc,pj(vOb+rf*uIS.y*.8,oN)*uIS.x*1.4),j2=texture2D(uFc,pj(vOb+rf*uIS.y*2.,oN)*uIS.x*.9+.4);j1=mix(vec4(.5),j1,fd);j2=mix(vec4(.5),j2,fd);vec3 b1=j1.rgb-.5,b2=j2.rgb-.5;
        vec3 ra=textureCubeUV(envMap,envMapRotation*normalize(rd+b1*1.5*FACET),.05).rgb,rb=textureCubeUV(envMap,envMapRotation*normalize(rd+b2*2.2*FACET),.05).rgb;vec3 tint=diffuseColor.rgb;ra*=ra*1.3;rb*=rb*1.3;vec3 h1=.75+.25*cos(j1.g*6.3+vec3(0.,2.1,4.2)),h2=.7+.3*cos(j2.r*6.3+vec3(1.,3.1,5.2));outgoingLight=outgoingLight*.55+min(vec3(4.),ra*h1+rb*h2)*(tint+.05)*REFR*(.3+pow(1.-abs(ndv-.45),3.));}
        #else
        vec3 rr=textureCubeUV(envMap,envMapRotation*rd,.12).rgb;outgoingLight+=rr*diffuseColor.rgb*REFR;
        #endif
        #endif
      #endif
      #ifdef INN
        vec3 rf=refract(oD,oN,.7);vec2 a=pj(vOb+rf*uIS.y,oN)*uIS.x,b=pj(vOb+rf*uIS.y*2.6,oN)*uIS.x*.73+.31;vec4 i1=texture2D(uIn,a),i2=texture2D(uIn,b);
        float fl=mix(1.,.35+1.5*texture2D(uIn,a*.6+vec2(uT*.02,uT*.013)).g,uFl);float g1=i1.r+i2.r*.45;g1*=fl;
        outgoingLight+=(uIC*g1+uIH*g1*g1*g1)*uIS.z;
        #ifdef FACET
          outgoingLight*=mix(1.,.45+1.1*mix(.5,texture2D(uFc,a*1.4).r,fd),FACET);
        #endif
      #endif
      #ifdef CORE
        {vec3 c0=vOb-oD*dot(vOb,oD);float d=length(c0*vec3(.55,1.,1.))/uCR;outgoingLight+=uCore*exp(-d*d*2.2)*(.85+.15*sin(uT*2.1));}
      #endif
      #ifdef RIM
        outgoingLight+=uRim*pow(1.-ndv,uRP);
      #endif
      outgoingLight=min(max(outgoingLight,0.),vec3(14.));}
      #include <opaque_fragment>`),d&&(P.fragmentShader=P.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      {vec3 wN=inverseTransformDirection(normalize(vNormal),viewMatrix);if(!gl_FrontFacing)wN=-wN;float sn=0.;
      #ifdef INN
      sn=texture2D(uIn,pj(vOb,vOn)*.35).g-.5;
      #endif
      float f=smoothstep(.35,.75,wN.y+sn*1.3)*FROST;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.31,.39),f);roughnessFactor=mix(roughnessFactor,.9,f);}`))},M.customProgramCacheKey=()=>_,M}var Un=(i,t=3)=>{let e=Re({color:0,roughness:1});return e.emissive=new se(i),e.emissiveIntensity=t,e};function Ji(i){return new Fe({transparent:!0,depthWrite:!1,blending:Ii,side:Ln,uniforms:{uT:$n.t,uC:{value:new se(i)},uBlow:{value:0},uThr:{value:1}},vertexShader:`varying vec2 vU;varying float vF,vB;uniform float uT,uBlow,uThr;attribute vec4 piece;
  #ifdef USE_INSTANCING
  attribute float iBlow;
  #endif
  void main(){float TH=uThr;
  #ifdef USE_INSTANCING
  TH*=1.6*(1.+min(0.,iBlow));
  #endif
  vU=uv;vec3 p=position;p.x=mix(p.x,piece.x,1.-TH*(.86+.14*sin(uT*31.+piece.z*9.+piece.y*5.)));mat4 M=modelMatrix;vB=uBlow;
  #ifdef USE_INSTANCING
  M=M*instanceMatrix;vB=iBlow;
  #endif
  vec4 w=M*vec4(p,1.);vec3 n=normalize(mat3(M)*normal);vF=abs(dot(n,normalize(cameraPosition-w.xyz)));gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 vU;varying float vF,vB;uniform vec3 uC;uniform float uT;void main(){float y=clamp(vU.y,0.,1.);float a=pow(1.-y,1.8)*pow(clamp(vF,0.,1.),1.6);a*=.85+.15*sin(vU.y*40.-uT*50.);vec3 c=mix(uC,vec3(1.),pow(1.-y,6.)*.8);gl_FragColor=vec4(c*a*2.2*step(vB,.02),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`})}var e1=new un,n1=new Je,Eu=(i=[0,0,0],t=[0,0,0],e=1)=>new We().compose(_t(...i),t.isQuaternion?t:n1.setFromEuler(e1.set(...t)).clone(),Array.isArray(e)?_t(...e):_t(e,e,e)),Ct={cham:(i=.35)=>[[1,1-i],[1-i,1],[i-1,1],[-1,1-i],[-1,i-1],[i-1,-1],[1-i,-1],[1,i-1]],hex:()=>[...Array(6)].map((i,t)=>[Math.cos(t*pe/6),Math.sin(t*pe/6)]),ring:i=>[...Array(i)].map((t,e)=>[Math.cos(e*pe/i),Math.sin(e*pe/i)]),ship:()=>[[1,.1],[.82,.62],[.45,1],[-.45,1],[-.82,.62],[-1,.1],[-.72,-.6],[-.25,-1],[.25,-1],[.72,-.6]],keel:()=>[[1,.25],[.6,.9],[-.6,.9],[-1,.25],[-.55,-.45],[0,-1],[.55,-.45]]};function yt(i,t,{smooth:e=!1}={}){let n=t.length,s=[],r=[];for(let l of i)for(let c of t)s.push(l[0],c[1]*l[2]+(l[3]||0),c[0]*l[1]+(l[4]||0));for(let l=0;l<i.length-1;l++)for(let c=0;c<n;c++){let h=l*n+c,u=l*n+(c+1)%n,d=h+n,f=u+n;r.push(h,d,u,u,d,f)}let o=(l,c)=>{let h=i[l],u=s.length/3;s.push(h[0],h[3]||0,h[4]||0);for(let d=0;d<n;d++){let f=l*n+d,g=l*n+(d+1)%n;c?r.push(u,f,g):r.push(u,g,f)}};o(0,!0),o(i.length-1,!1);let a=new nn;return a.setAttribute("position",new Me(s,3)),a.setIndex(r),zc(a,e)}function Au(i){let t=i.attributes.position.array,e=i.index?i.index.array:null,n=e?e.length:t.length/3,s=0;for(let r=0;r<n;r+=3){let[o,a,l]=[0,1,2].map(c=>(e?e[r+c]:r+c)*3);s+=t[o]*(t[a+1]*t[l+2]-t[a+2]*t[l+1])-t[o+1]*(t[a]*t[l+2]-t[a+2]*t[l])+t[o+2]*(t[a]*t[l+1]-t[a+1]*t[l])}return s}function i1(i){let t=i.index.array;for(let e=0;e<t.length;e+=3){let n=t[e];t[e]=t[e+1],t[e+1]=n}return i}function zc(i,t){return Au(i)<0&&i1(i),t?(i.computeVertexNormals(),i.toNonIndexed()):(i=i.toNonIndexed(),i.computeVertexNormals(),i)}var ue=(i,t,e,n=.12)=>yt([[-i/2,e/2-n*Math.min(e,t),t/2-n*Math.min(e,t)],[-i/2+n*Math.min(i,t),e/2,t/2],[i/2-n*Math.min(i,t),e/2,t/2],[i/2,e/2-n*Math.min(e,t),t/2-n*Math.min(e,t)]],Ct.cham(.18)),le=(i,t,e)=>new gs(i,t,e).toNonIndexed(),Se=(i,t,e,n=16,s=!1)=>new tr(t,i,e,n,1,s).rotateZ(-xt/2).toNonIndexed(),ce=(i,t,e,n=16,s=!1)=>{let r=new tr(i,t,e,n).toNonIndexed();return s&&r.computeVertexNormals(),r},Et=(i,t=24,e=16)=>new Yi(i,t,e).toNonIndexed(),re=(i,t,e=12,n=64,s=pe)=>new Wo(i,t,e,n,s).rotateX(xt/2).toNonIndexed();function me(i,t,e,n=6,s=.18){let r=[...Array(n)].map((l,c)=>{let h=c*pe/n+(e()-.5)*.35,u=.8+e()*.4;return[Math.cos(h)*u,Math.sin(h)*u]}),o=(e()-.5)*t*.5,a=(e()-.5)*t*.5;return yt([[-i*s,t*.45,t*.45],[0,t,t],[i*(.55+e()*.14),t*(.72+e()*.12),t*(.72+e()*.12)],[i,t*.03,t*.03,o,a]],r)}function be(i,t,e,n=9,s=26,r=null){let o=new js(i.map(u=>_t(...u))),a=o.computeFrenetFrames(s,!1),l=[],c=[];for(let u=0;u<=s;u++){let d=u/s,f=o.getPointAt(d),g=r?r(d):Jn(t,e,d);for(let v=0;v<n;v++){let m=v*pe/n,p=a.normals[u].clone().multiplyScalar(Math.cos(m)*g).addScaledVector(a.binormals[u],Math.sin(m)*g).add(f);l.push(p.x,p.y,p.z)}}for(let u=0;u<s;u++)for(let d=0;d<n;d++){let f=u*n+d,g=u*n+(d+1)%n;c.push(f,f+n,g,g,f+n,g+n)}let h=new nn;return h.setAttribute("position",new Me(l,3)),h.setIndex(c),zc(h,!0)}function mn(i,t=.12,e=.05,n=null,s=0){let r=new Lr(i.map(l=>new ht(l[0],l[1]))),o=new Ho(r,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:1,curveSegments:8,steps:1});o.translate(0,0,-t/2),o.rotateX(xt/2);let a=o.index?o.toNonIndexed():o;if(n){let l=a.attributes.position;for(let c=0;c<l.count;c++)l.setY(c,l.getY(c)+n(l.getX(c),l.getZ(c)))}return a.computeVertexNormals(),a}var Vr=(i,t,e,n,s=18,r=0,o=0)=>{let a=[],l=[];for(let c=0;c<=s;c++){let h=c/s,u=Jn(e,n,h),d=Math.sin(xt*Math.pow(h,.62))*t;a.push([r+Math.cos(u)*i,o+Math.sin(u)*i]),l.push([r+Math.cos(u)*(i-d-.03),o+Math.sin(u)*(i-d-.03)])}return a.concat(l.reverse())};function sn(i,t,e,n,s,{sq:r=[1,1,1],smooth:o=!1,fn:a=null}={}){let l=new er(i,t);l.deleteAttribute("uv"),l.deleteAttribute("normal"),l=Mu(l,.001);let c=l.attributes.position,h=_t();for(let u=0;u<c.count;u++){h.fromBufferAttribute(c,u);let d=h.clone().normalize(),f=1+(Tu(d.x*n+9,d.y*n+9,d.z*n+9,s,4)-.5)*2*e;h.multiplyScalar(f),h.set(h.x*r[0],h.y*r[1],h.z*r[2]),a&&a(h,d),c.setXYZ(u,h.x,h.y,h.z)}return zc(l,o)}function ca(i,t,e,n,s=()=>!0){let r=i.attributes.position,o=r.count/3,a=new Float32Array(o),l=0,c=_t(),h=_t(),u=_t(),d=_t();for(let f=0;f<o;f++)c.fromBufferAttribute(r,f*3),h.fromBufferAttribute(r,f*3+1),u.fromBufferAttribute(r,f*3+2),l+=h.sub(c).cross(u.sub(c)).length(),a[f]=l;for(let f=0,g=0;f<t&&g<t*8;g++){let v=e()*l,m=0,p=o-1;for(;m<p;){let P=m+p>>1;a[P]<v?m=P+1:p=P}c.fromBufferAttribute(r,m*3),h.fromBufferAttribute(r,m*3+1),u.fromBufferAttribute(r,m*3+2),d.copy(h).sub(c).cross(u.clone().sub(c)).normalize();let M=e(),b=e();M+b>1&&(M=1-M,b=1-b);let _=c.clone().addScaledVector(h.clone().sub(c),M).addScaledVector(u.clone().sub(c),b);s(_,d)&&(n(_,d.clone()),f++)}}var ha=(i,t=_t(0,1,0))=>new Je().setFromUnitVectors(t,i),Wt=class i{constructor(t=.18){this.P={},this.uv=t,this.n=0,this.guns=[],this.eng=[],this.arcs=[]}part(t,e=[0,0,0],n=null){return this.P[t]={m:{},pivot:e,anim:n},t}add(t,e,n={}){if(!(i.only==="flat"&&(n.hi||n.only==="full")))return n.chunk&&!n.only&&i.only!=="flat"?(this.add(t,new jo(n.chunk*1.15,5).modify(e.index?e.toNonIndexed():e),{...n,only:"full"}),this.add(t,e,{...n,only:"flat"})):this.add1(t,e,n)}add1(t,e,{p:n,r:s,s:r,part:o="body",hi:a=!1,chunk:l=0,keepUV:c=!1,uv:h=this.uv,off:u=!0,only:d=""}={}){e=e.index?e.toNonIndexed():e.clone(),(n||s||r)&&e.applyMatrix4(Eu(n,s,r));let f=this.P[o]||(this.P[o]={m:{},pivot:[0,0,0]}),g=e.attributes.position,v=g.count,m=e.attributes.normal,p=new Float32Array(v*4),M=this.n++;e.computeBoundingBox();let b=e.boundingBox.getCenter(_t()),_=u?Le(M,1,1)*7:0,P=u?Le(M,2,1)*7:0,R={};if(!c){let I=new Float32Array(v*2);for(let D=0;D<v;D+=3){let w=0,y=0,U=0;for(let V=0;V<3;V++)w+=m.getX(D+V),y+=m.getY(D+V),U+=m.getZ(D+V);w=Math.abs(w),y=Math.abs(y),U=Math.abs(U);for(let V=D;V<D+3;V++){let G=g.getX(V)*h,q=g.getY(V)*h,et=g.getZ(V)*h,Y,lt;w>y&&w>U?(Y=et,lt=q):y>U?(Y=G,lt=et):(Y=G,lt=q),I[V*2]=Y+_,I[V*2+1]=lt+P}}e.setAttribute("uv",new xn(I,2))}for(let I=0;I<v;I+=3){let D=b.x,w=b.y,y=b.z,U=Le(M,7,3);if(l){let V=W=>[g.getX(W),g.getY(W),g.getZ(W)],G=V(I),q=V(I+1),et=V(I+2),Y=[0,1,2].map(W=>(G[W]+q[W]+et[W])/3),lt=Y.map(W=>Math.floor(W/l));U=Le(lt[0]+M*31,lt[1],lt[2]),D=(lt[0]+.5)*l,w=(lt[1]+.5)*l,y=(lt[2]+.5)*l}for(let V=I;V<I+3;V++)p.set([D,w,y,U],V*4)}e.setAttribute("piece",new xn(p,4));for(let I of Object.keys(e.attributes))["position","normal","uv","piece"].includes(I)||e.deleteAttribute(I);return e.morphAttributes={},(f.m[t]||(f.m[t]=[])).push({g:e,hi:a,only:d}),e}mir(t,e,n={}){this.add(t,e,n);let s=e.index?e.toNonIndexed():e.clone();(n.p||n.r||n.s)&&s.applyMatrix4(Eu(n.p,n.r,n.s)),s.scale(1,1,-1);for(let r of Object.values(s.attributes)){let o=r.itemSize,a=r.array;for(let l=0;l<a.length;l+=o*3)for(let c=0;c<o;c++){let h=a[l+c];a[l+c]=a[l+o+c],a[l+o+c]=h}}this.add(t,s,{...n,p:null,r:null,s:null})}plume(t,e,n,s,r){let o=new tr(s,s*.15,r,14,1,!0).rotateZ(-xt/2),a=o.attributes.uv,l=o.attributes.position;for(let d=0;d<l.count;d++)a.setXY(d,a.getX(d),(r/2-l.getX(d))/r);o.translate(t-r/2,e,n);let c=o.toNonIndexed();this.add("plume",c,{keepUV:!0});let h=this.P.body.m.plume,u=h[h.length-1].g.attributes.piece;for(let d=0;d<u.count;d++)u.setXYZW(d,t,e,n,0);this.eng.push([t,e,n,s])}build(t,e=!0){let n=new zn;n.userData={parts:[],kit:this,mats:t};let s=0;for(let[r,o]of Object.entries(this.P)){let a=new zn;a.position.set(...o.pivot);for(let[l,c]of Object.entries(o.m)){let h=c.filter(d=>d.only!=="flat"&&(e||!d.hi)).map(d=>d.g);if(!h.length)continue;let u=new Ve(Oc(h),t[l]);s+=u.geometry.attributes.position.count/3,t[l]||console.error("no material",l),u.castShadow=l!=="plume"&&!t[l].transparent,u.receiveShadow=u.castShadow,a.add(u)}n.add(a),n.userData.parts.push({g:a,anim:o.anim,name:r})}return n.userData.tri=s,n}flat(t=0){let e={};for(let n of Object.values(this.P))for(let[s,r]of Object.entries(n.m))for(let o of r)if(!o.hi&&o.only!=="full"){if(t&&s!=="plume"&&(o.g.computeBoundingBox(),o.g.boundingBox.getSize(_t()).length()<t))continue;let a=o.g.clone();a.translate(...n.pivot);let l=a.attributes.piece;for(let c=0;c<l.count;c++)l.setXYZ(c,l.getX(c)+n.pivot[0],l.getY(c)+n.pivot[1],l.getZ(c)+n.pivot[2]);(e[s]||(e[s]=[])).push(a)}return Object.fromEntries(Object.entries(e).map(([n,s])=>[n,Oc(s)]))}},s1=()=>pn("mech",()=>Qi({seed:77,min:14,base:[.2,.215,.24],vary:.25,seam:.3,me:.85,ro:.48,wear:.35})),oa=()=>Re({...s1(),metalness:1,roughness:1,normalScale:new ht(1.2,1.2)}),cr=(i,t,e,n,s,r={})=>{let{mat:o="plate",dark:a="mech",n:l=2,part:c="body",yaw:h=0,up:u=1}=r,d=[u<0?xt:0,h,0],f=(g,v,m)=>{let p=_t(g*s,v*s,m*s).applyEuler(new un(...d));return[t+p.x,e+p.y,n+p.z]};i.add(a,ce(.42,.5,.2,14),{p:f(0,.05,0),r:d,s,part:c}),i.add(o,yt([[-.42,.32,.12,.26],[-.2,.42,.2,.28],[.25,.36,.17,.26],[.46,.24,.09,.22]],Ct.cham(.3)),{p:f(0,0,0),r:d,s,part:c});for(let g=0;g<l;g++){let v=(g-(l-1)/2)*.24;i.add(a,Se(.055,.045,.95,8),{p:f(.85,.26,v),r:d,s,part:c}),i.add(a,Se(.075,.075,.16,8),{p:f(1.28,.26,v),r:d,s,part:c,hi:!0})}i.guns.push({p:f(1.4,.26,0),d:[Math.cos(h),0,-Math.sin(h)]})},la=(i,t,e,n,s,r,o,a={})=>ca(t,e,n,(l,c)=>{let h=r*(.5+n()),u=r*(.4+n()*.9),d=r*(.18+n()*.35);i.add(s,le(h,d,u),{p:[l.x+c.x*d*.3,l.y+c.y*d*.3,l.z+c.z*d*.3],r:ha(c),hi:!0,...a})},o),Ee=(i,t,e,n,s,r,o={})=>{let{ring:a="mech",part:l="body"}=o;i.add(a,Se(s*1.12,s*.8,s*1.5,18,!0),{p:[t+s*.2,e,n],part:l}),i.add(a,re(s*1.1,s*.12,8,20),{p:[t-s*.5,e,n],r:[0,0,xt/2],part:l}),i.add("glow",Se(s*.86,s*.86,.05,18),{p:[t+s*.35,e,n],part:l}),i.plume(t-s*.4,e,n,s*.85,r)},ys={Terra:{col:"#8fd3ff",title:"Terran Armada",line:"Armoured battleships in polished plate. Hangar bays, gun turrets that track, running lights.",fire:"Cannon broadside",sky:[[.1,.2,.42],[.05,.3,.5],[.35,.16,.3]],sun:[1,.95,.88],planet:0,ends:"Magazine fire: the armour splits along its plates.",mats(){let i=pn("tP",()=>Qi({seed:11,min:15,base:[.5,.54,.59],accent:[.1,.16,.27],accentP:.05,vary:.16,seam:.45,me:.55,ro:.46,wear:.5}));return{plate:Re({...i,metalness:1,roughness:1}),trim:Re({...i,color:"#1d3c6e",metalness:.8,roughness:.8}),mech:oa(),red:Re({...i,color:"#a83224",metalness:.5}),win:Re({...pn("tW",()=>aa({seed:5,col:[1,.86,.6],lit:.55})),emissive:"#ffffff",emissiveIntensity:2.6,metalness:1,roughness:1}),glass:Re({color:"#0a1c30",metalness:.9,roughness:.06,rim:[.1,.35,.6]}),glow:Un("#6fd0ff",5),lamp:Un("#ff1808",2.6),plume:Ji("#58b8ff"),core:Un("#6cc4ff",1.8)}},cruiser(){let i=new Wt(.3),t=ve(4),e=yt([[-5,.95,.78],[-4.4,1.22,.98],[-1.2,1.3,1.05],[2.2,1.18,.95],[3.9,.82,.72,-.05],[5.2,.3,.36,-.12],[5.7,.06,.2,-.18]],Ct.ship());i.add("plate",e,{chunk:1.3}),i.add("trim",yt([[-4.2,.52,.2,-1],[-2,.62,.3,-1.08],[2,.5,.26,-1.02],[3.6,.2,.12,-.78]],Ct.cham(.4))),i.mir("win",le(6.6,.24,.08),{p:[-1.1,.12,1.31]}),i.mir("trim",ue(7.6,.3,.2),{p:[-.9,.48,1.2]}),i.mir("mech",ue(7.2,.36,.3),{p:[-1,-.26,1.2]}),i.add("mech",yt([[-4.3,.62,.16,1.08],[2.4,.5,.14,1.02],[3.4,.2,.05,.86]],Ct.cham(.3)));for(let[n,s,r,o,a]of[[-2.6,1.4,2.3,.62,.32],[-2.75,1.92,1.6,.46,.27],[-2.55,2.35,.85,.36,.2]])i.add("plate",yt([[-r/2,o*.86,a*.8],[r*.3,o,a],[r/2,o*.7,a*.7]],Ct.cham(.3)),{p:[n,s,0]});i.add("win",le(1.7,.1,.98),{p:[-2.7,1.93,0]}),i.add("glass",le(.3,.13,.62),{p:[-2.2,2.36,0]}),i.mir("win",le(1.9,.16,.06),{p:[-2.7,1.45,.6]}),i.add("mech",ce(.03,.05,1.5,6),{p:[-3,3.2,0]}),i.add("mech",ce(.02,.03,1,6),{p:[-2.6,2.9,.2],hi:!0}),i.add("mech",le(.05,.05,.9),{p:[-3,3.3,0],hi:!0}),i.add("lamp",Et(.05,8,6),{p:[-3,3.97,0]}),i.part("radar",[-3.35,2.55,0],(n,s)=>n.rotation.y=s*1.6),i.add("mech",ue(.1,.3,.85),{part:"radar",p:[0,.12,0]});for(let n=0;n<7;n++){let s=-3.7+n*1.02,r=1.28-(n>5?.16:0);i.mir("plate",ue(.62,.42,.34,.2),{p:[s,0,r]});for(let o of[-.09,.1])i.mir("mech",Se(.07,.06,.72,8),{p:[s+0,o,r+.42],r:[0,-xt/2,0]});i.guns.push({p:[s,0,r+.85],d:[0,0,1]},{p:[s,0,-r-.85],d:[0,0,-1]})}for(let[n,s,r]of[[2.35,1.08,0],[.85,1.14,1],[-.55,1.16,2]]){let o="t"+r;i.part(o,[n,s,0],(a,l,c)=>a.rotation.y=(c.aim??-xt/2)*dn(0,.5,c.alert)*(r==2?.96:1)+Math.sin(l*.5+r)*.12),cr(i,0,0,0,.92,{n:3,part:o})}for(let n of[-1,1])cr(i,.6*n+.4,-.98,0,.6,{up:-1,n:2,yaw:0});i.add("mech",yt([[-5.5,.78,.62],[-4.7,.9,.74]],Ct.cham(.35)));for(let[n,s]of[[.3,.42],[.3,-.42],[-.3,.42],[-.3,-.42]])Ee(i,-5.55,n,s,.28,2.5);return i.mir("lamp",Et(.05,8,6),{p:[4.4,.1,.62]}),la(i,e,90,t,"mech",.2,(n,s)=>s.y>.6&&n.x<3.6&&n.x>-4.6),la(i,e,60,t,"plate",.24,(n,s)=>s.y<-.2&&n.x<3.4),i.mir("red",ue(.7,.5,.06),{p:[3.2,.2,1],r:[0,.27,0]}),i},fighter(){let i=new Wt(.5),t=yt([[-2,.3,.26],[-1.3,.42,.36],[.1,.4,.36,.03],[1.2,.24,.24],[2.3,.07,.08,-.05],[2.6,.02,.02,-.06]],Ct.ship());i.add("plate",t,{chunk:.7}),i.add("glass",yt([[-.5,.08,.05,.34],[-.1,.17,.17,.36],[.5,.15,.13,.32],[1.05,.03,.02,.2]],Ct.ring(10),{smooth:!0})),i.mir("plate",mn([[.6,.3],[-.5,2.25],[-1.25,2.35],[-1.5,.3]],.1,.03,(e,n)=>-Math.abs(n)*.1)),i.mir("trim",mn([[-.1,1.55],[-.42,2.1],[-1.12,2.18],[-1.18,1.5]],.12,.02,(e,n)=>-Math.abs(n)*.1)),i.mir("plate",mn([[-1.2,.15],[-1.9,1],[-2.2,1],[-2,.15]],.07,.02),{r:[-1.05,0,0],p:[0,.12,.22]}),i.mir("mech",ue(1.5,.34,.34,.2),{p:[-1.2,-.02,.52]}),i.mir("mech",Se(.045,.035,1.5,8),{p:[.35,-.2,1.05]}),i.guns.push({p:[1.1,-.2,1.05],d:[1,0,0]},{p:[1.1,-.2,-1.05],d:[1,0,0]}),i.mir("red",Se(.06,.02,.7,8),{p:[-.6,-.3,1.6]});for(let e of[-.52,.52])Ee(i,-2.05,-.02,e,.17,1.5);return i.mir("lamp",Et(.05,6,5),{p:[-.9,-.22,2.36]}),i},mother(){let i=new Wt(.2),t=ve(9),e=(n,s,r,o,a={})=>i.add(o,ce(n,n*(a.t||1.06),s,6,!0),{p:[0,r,0],r:[0,xt/6,0],chunk:2.2,...a});e(5,1.2,0,"plate"),e(5.25,.3,-.75,"trim"),e(4.4,.8,-1.2,"mech",{t:.9}),e(3.2,1,-2,"plate",{t:.7}),e(4.1,.7,.95,"plate",{t:1.12}),e(3.1,.6,1.55,"mech"),e(3,.6,1.9,"plate",{t:1.15});for(let n=0;n<6;n++){let s=n*pe/6+xt/6,r=Math.cos(s),o=Math.sin(s),a=[0,-s,0];i.add("win",le(.1,.42,4.4),{p:[r*4.42,.05,o*4.42],r:a}),i.add("win",le(.1,.25,3.2),{p:[r*3.62,1,o*3.62],r:a,off:!0}),i.add("trim",ue(.4,.24,4.9),{p:[r*4.5,.55,o*4.5],r:a});let l=n*pe/6,c=Math.cos(l),h=Math.sin(l);i.add("mech",ue(3.4,.5,.5),{p:[c*6.4,0,h*6.4],r:[0,-l,0]}),i.add("plate",ue(1.5,.95,1),{p:[c*5.5,0,h*5.5],r:[0,-l,0]}),i.add("plate",ue(1.1,1.5,1.1,.2),{p:[c*4.75,.6,h*4.75],r:[0,-l,0]}),cr(i,c*4.75,1.36,h*4.75,.95,{yaw:-l,n:2}),i.add("lamp",Et(.09,8,6),{p:[c*5.6,.62,h*5.6]})}i.add("mech",re(1.75,.22,10,40),{p:[0,2.25,0]}),i.add("core",Et(1.5,32,20),{p:[0,2.05,0],s:[1,.7,1]}),i.add("glass",Et(1.66,32,20),{p:[0,1.95,0],s:[1,.55,1]});for(let n=0;n<6;n++)i.add("plate",re(1.72,.07,6,20,xt),{p:[0,2.05,0],r:[xt/2,0,0].map((s,r)=>r==0?-xt/2:0)&&new Je().setFromEuler(new un(-xt/2,n*xt/6,0,"YXZ")),s:[1,1,.72]});for(let[n,s,r]of[[-2.1,1.1,2.4],[-2.1,-1.1,1.8]])i.add("plate",ue(.8,r,.8,.15),{p:[n,2+r/2,s]}),i.add("win",le(.6,r*.7,.84),{p:[n,2+r/2,s]}),i.add("win",le(.84,r*.7,.6),{p:[n,2+r/2,s]}),i.add("mech",ce(.02,.05,1.8,6),{p:[n,2.8+r,s]}),i.add("lamp",Et(.07,8,6),{p:[n,3.7+r,s]});i.part("ring",[0,0,0],(n,s)=>n.rotation.y=s*.12);for(let n=0;n<6;n++){let s=yt([...Array(9)].map((c,h)=>[h,1,1]),[[.62,.4],[.4,.62],[-.4,.62],[-.62,.4],[-.62,-.4],[-.4,-.62],[.4,-.62],[.62,-.4]]),r=(c,h)=>{let u=c.attributes.position;for(let d=0;d<u.count;d++){let f=(u.getX(d)/8-.5)*h+n*pe/6,g=8.3+u.getZ(d),v=u.getY(d);u.setXYZ(d,Math.cos(f)*g,v,Math.sin(f)*g)}if(c.computeVertexNormals(),Au(c)<0){let d=u.array;for(let f=0;f<d.length;f+=9)for(let g=0;g<3;g++){let v=d[f+g];d[f+g]=d[f+3+g],d[f+3+g]=v}c.computeVertexNormals()}return c};i.add("plate",r(s,.78),{part:"ring",chunk:1.6});let o=yt([...Array(9)].map((c,h)=>[h,1,1]),[[.67,.17],[.66,.2],[-.66,.2],[-.67,.17],[-.67,-.17],[-.66,-.2],[.66,-.2],[.67,-.17]]);i.add("win",r(o,.62),{part:"ring"});let a=yt([...Array(9)].map((c,h)=>[h,1,1]),[[.3,.6],[.28,.7],[-.28,.7],[-.3,.6],[-.3,-.6],[-.28,-.7],[.28,-.7],[.3,-.6]]);i.add("trim",r(a,.7),{part:"ring"});for(let c=0;c<5;c++){let h=n*pe/6+(c-2)*.13;i.add("mech",ue(.35+t()*.3,.3,.4),{p:[Math.cos(h)*8.3,.75,Math.sin(h)*8.3],r:[0,-h,0],part:"ring",hi:!0})}let l=n*pe/6+.5236;i.add("mech",re(8.3,.16,8,8,.36),{r:[0,-l+.18-.36+.18,0],part:"ring"})}Ee(i,-.01,0,0,.01,.01),i.eng.pop();for(let n=0;n<3;n++){let s=(n-1)*1.3;i.add("mech",ue(1.6,.9,.9,.2),{p:[-4.7,-1.3,s]}),Ee(i,-5.6,-1.3,s,.42,3)}return ca(ce(4.9,5,1.2,6,!0),170,t,(n,s)=>{let r=.2+t()*.35;i.add(t()<.5?"mech":"plate",ue(r,.16+t()*.2,r*(.6+t()),.2),{p:[n.x,n.y+s.y*.05,n.z],r:ha(s),hi:!0})},(n,s)=>s.y>.5&&Math.hypot(n.x,n.z)>3.4),i}},Arida:{col:"#7ff0c0",title:"Arid Dominion",line:"Weathered sandstone and bronze under gold sun-sails, inlaid with turquoise. Sails flex, captive suns burn.",fire:"Sun beam",sky:[[.42,.24,.1],[.5,.3,.14],[.1,.28,.28]],sun:[1,.86,.62],planet:1,ends:"The captive sun bursts and the stone comes apart in blocks.",mats(){let i=pn("aS",()=>pi((n,s,r,o,a)=>{let c=Math.floor(a/64),h=128,u=o+c%2*64+Math.floor(Le(c,3,1)*30),d=ti(u,h),f=a%64,g=Le(Math.floor(ti(u,Te)/h),c,7),v=Math.min(d,h-d,f,64-f),m=ln(n,s,8,21,5),p=ln(n*.5,s,24,22,3),M=ln(n,s,64,23,2),b=v+(m-.5)*5,_=dn(.62,.8,M)*.35,P=c%4===1&&f>18&&f<46,R=Math.floor(u/16),I=u%16,D=f-18,w=P&&I>3&&I<13&&Le(R,Math.floor(D/7),31)>.42;r.h=dn(0,4,b)-_*.5-(w?.5:0)+m*.35;let y=(.74+g*.24+(m-.5)*.4+(p-.5)*.28)*(b<2?.5:1)*(w?.62:1);r.c=[.77*y,.6*y,.4*y],r.ro=.86-m*.15,r.me=0},2.2)),t=pn("aB",()=>Qi({seed:31,min:30,base:[.72,.47,.22],vary:.12,me:1,ro:.34,wear:.35})),e=pn("aL",()=>pi((n,s,r,o,a)=>{let l=o%64,c=a%64,h=l<3||c<3,u=ln(n,s,8,4,4),d=ln(n,s,40,6,2);r.h=h?1:.5+Math.sin(l/64*xt)*.15,r.c=h?[.5,.34,.16]:[.98*(.8+u*.3),.72*(.8+u*.3),.34*(.8+d*.3)],r.ro=h?.35:.22+u*.2,r.me=1},1.6));return{stone:Re({...i,roughness:1,metalness:0}),bronze:Re({...t,metalness:1,roughness:1}),sail:Re({...e,metalness:1,roughness:1,wob:3,wobK:[1.5,1.2,.012]}),turq:Re({color:"#16b89c",roughness:.18,metalness:.25,emissive:"#0fae92",emissiveIntensity:.55}),mech:oa(),glow:Un("#ffc46a",4.5),core:Un("#ffb84d",4.2),plume:Ji("#ffb050")}},cruiser(){let i=new Wt(.16),t=ve(5);i.add("stone",yt([[-5,.95,.6],[-4.6,1.15,.75],[3.2,.86,.62],[4.1,.7,.52]],Ct.cham(.14)),{chunk:1.2}),i.add("bronze",yt([[4.05,.78,.6],[4.4,.8,.62],[6.1,.03,.03]],Ct.cham(.06))),i.add("bronze",ue(.35,1.42,2.2),{p:[2.6,0,0]}),i.add("bronze",ue(.35,1.62,2.5),{p:[-4.2,0,0]});for(let n=0;n<4;n++)i.add("stone",yt([[-1.75+n*.42,.98-n*.2,.17],[1.65-n*.42,.98-n*.2,.17]],Ct.cham(.08)),{p:[-1.6,.86+n*.34,0],chunk:1});i.mir("turq",le(3.2,.07,.05),{p:[-1.6,1.03,.98]}),i.mir("turq",le(2.3,.07,.05),{p:[-1.6,1.37,.79]}),i.add("stone",yt([[-.5,.98,.05],[.8,.3,.05]],Ct.cham(.1)),{p:[.1,1,0],r:[0,0,-.42]}),i.mir("turq",le(6.4,.12,.07),{p:[-.8,.02,1.03],r:[0,.036,0]}),i.mir("bronze",le(6.4,.05,.1),{p:[-.8,.2,1.03],r:[0,.036,0]}),i.mir("bronze",le(6.4,.05,.1),{p:[-.8,-.17,1.03],r:[0,.036,0]}),i.add("core",Et(.42,24,16),{p:[-1.6,2.95,0]}),i.part("halo",[-1.6,2.95,0],(n,s)=>n.rotation.set(Math.sin(s*.4)*.35,s*.9,0)),i.add("bronze",re(.78,.05,8,40),{part:"halo"}),i.add("bronze",re(.95,.035,8,44),{part:"halo",r:[1.1,0,0]});for(let n of[-1,1])i.add("bronze",be([[-1.6-.5*n,2.1,0],[-1.6-.85*n,2.6,0],[-1.6-.55*n,3.4,0],[-1.6-.1*n,3.7,0]],.09,.03,8,14));let e=(n,s)=>.55*Math.sin(Mn((Math.abs(s)-1)/4)*xt*.5)+Math.cos(n*.9)*.05*Math.abs(s);i.mir("sail",mn([[2.3,.9],[1.4,2.2],[-.4,4.9],[-1,5],[-2,2.6],[-3.4,.9]],.05,.02,e),{uv:.32});for(let[n,s]of[[[2.3,.05,.9],[-.7,.62,5.05]],[[-3.4,.05,.9],[-.9,.62,5.05]],[[-.6,.05,.9],[-.8,.66,5]]])i.mir("bronze",be([n,[(n[0]+s[0])/2+.1,(n[1]+s[1])/2+.22,(n[2]+s[2])/2],s],.08,.04,7,14));i.mir("turq",me(.7,.13,t,4),{p:[-.8,.62,5],r:[0,-xt/2,0]});for(let n of[1.6,3.3])for(let s of[.55,-.55])i.add("stone",yt([[0,.2,.2],[1.2,.13,.13],[1.45,.01,.01]],Ct.cham(.05)),{p:[n,.55,s],r:[0,0,xt/2]}),i.add("bronze",ue(.12,.48,.48),{p:[n,.78,s],r:[0,0,xt/2]});i.guns.push({p:[-1.6,2.95,0],d:[0,0,1]});for(let n of[-.6,0,.6])Ee(i,-5.15,0,n,.27,2.4,{ring:"bronze"});return i.add("bronze",ue(.5,1.1,1.9),{p:[-5,0,0]}),i},fighter(){let i=new Wt(.35),t=ve(3);return i.add("stone",yt([[-1.8,.26,.2],[-.6,.36,.28],[.9,.24,.2]],Ct.cham(.12)),{chunk:.6}),i.add("bronze",yt([[.85,.28,.24],[1.05,.28,.24],[2.4,.015,.015]],Ct.cham(.06))),i.mir("sail",mn([[.7,.25],[-.9,2.3],[-1.35,2.4],[-1.7,.25]],.04,.015,(e,n)=>Math.pow(Math.abs(n),1.5)*.18),{uv:.6}),i.mir("bronze",be([[.7,.05,.25],[-.2,.2,1.3],[-1.1,.63,2.4]],.05,.03,6,12)),i.mir("bronze",be([[-1.7,.05,.25],[-1.5,.2,1.3],[-1.2,.63,2.4]],.04,.03,6,12)),i.add("turq",le(1.5,.06,.12),{p:[-.4,.29,0]}),i.add("core",Et(.2,16,12),{p:[-.9,.48,0]}),i.add("bronze",re(.32,.035,8,28),{p:[-.9,.48,0],r:[.6,0,0]}),i.guns.push({p:[2.4,0,0],d:[1,0,0]}),Ee(i,-1.9,0,0,.2,1.6,{ring:"bronze"}),i},mother(){let i=new Wt(.1),t=ve(8),e=(n,s,r,o="stone",a=1.05,l={})=>i.add(o,ce(n*1.414,n*1.414*a,s,4,!0),{p:[0,r,0],r:[0,xt/4,0],chunk:o==="stone"?1.7:0,...l});e(5.4,.55,-.3,"bronze",1),[5.2,4.3,3.4,2.55,1.75].forEach((n,s)=>{e(n,.95,.45+s*.95),e(n*1+.03,.12,.8+s*.95,s%2?"bronze":"turq",1);for(let r=0;r<4;r++)for(let o of[-1,1]){let a=r*xt/2,l=_t(n-.1,.95+s*.95+0,o*(n-.1)).applyAxisAngle(_t(0,1,0),a);o>0&&i.add("stone",yt([[0,.24,.24],[.75,.15,.15],[.95,.01,.01]],Ct.cham(.06)),{p:[l.x,l.y,l.z],r:[0,0,xt/2]})}});for(let n=0;n<4;n++){let s=n*xt/2,r=[0,-s,0],o=(a,l,c)=>{let h=_t(a,l,c).applyEuler(new un(...r));return[h.x,h.y,h.z]};for(let a=0;a<22;a++)i.add("stone",le(.34,.26,1.3),{p:o(5.75-a*.185,.1+a*.215,0),r,hi:a%2>0});for(let a of[-1,1])i.add("bronze",ue(6.2,.2,.18),{p:o(3.75,2.55,a*.78),r:new Je().setFromEuler(new un(0,-s,-.86,"YXZ"))});i.add("bronze",yt([[0,.55,.55],[2.6,.3,.3],[3,.02,.02]],Ct.cham(.08)),{p:o(5.2,-.3,0),r}),i.add("turq",ue(.12,.75,.75),{p:o(6.3,-.3,0),r})}[4.6,3.4,2.1].forEach((n,s)=>e(n,.9,-1-s*.95,s==1?"bronze":"stone",.84)),e(1.2,1.8,-4.1,"bronze",.05),i.add("bronze",ce(.9,1.3,.4,4,!0),{p:[0,5.35,0],r:[0,xt/4,0]});for(let n=0;n<4;n++)i.add("bronze",be([[.9,5.3,0],[1.75,6.1,0],[1.7,7.4,0],[1.05,8.3,0]],.16,.04,8,18),{r:[0,n*xt/2+xt/4,0]});i.add("core",Et(1.05,32,20),{p:[0,6.9,0]}),i.part("halo",[0,6.9,0],(n,s)=>n.rotation.set(Math.sin(s*.35)*.4,s*.6,Math.cos(s*.3)*.25)),i.add("bronze",re(2.05,.1,10,64),{part:"halo"});for(let n=0;n<24;n++){let s=n*pe/24;i.add("bronze",yt([[0,.07,.07],[n%2?.35:.65,.01,.01]],Ct.cham(.2)),{p:[Math.cos(s)*2.1,0,Math.sin(s)*2.1],r:[0,-s,0],part:"halo"})}i.part("orb",[0,0,0],(n,s)=>n.rotation.y=-s*.1);for(let n=0;n<8;n++){let s=n*pe/8,r=Math.cos(s)*8.7,o=Math.sin(s)*8.7;i.add("stone",yt([[-1.5,.32,.32],[1.2,.24,.24]],Ct.cham(.05)),{p:[r,.6,o],r:[0,0,xt/2],part:"orb"}),i.add("bronze",yt([[1.2,.27,.27],[1.3,.27,.27],[1.95,.01,.01]],Ct.cham(.05)),{p:[r,.6,o],r:[0,0,xt/2],part:"orb"}),i.add("bronze",yt([[-2.1,.02,.02],[-1.5,.36,.36]],Ct.cham(.05)),{p:[r,.6,o],r:[0,0,xt/2],part:"orb"}),i.add("turq",le(.68,.14,.68),{p:[r,.3,o],part:"orb"}),i.add("turq",le(.6,.1,.6),{p:[r,1.3,o],part:"orb"})}return i.guns.push({p:[0,6.9,0],d:[1,0,0]}),i}},Acidus:{col:"#b6ff3b",title:"Acid Swarm",line:"Grown, not built. Wet chitin over glowing acid sacs. The hulls breathe, crawl and flap as they move.",fire:"Acid spit",sky:[[.12,.26,.06],[.3,.32,.06],[.05,.16,.12]],sun:[.95,1,.8],planet:2,ends:"The body ruptures and dissolves into acid.",mats(){let i=pn("cC",()=>pi((a,l,c)=>{let h=(ln(a,l,8,41,3)-.5)*.1,[u,d,f]=Di(a+h,l+h,9,42),[g,v]=Di(a,l,34,43),m=ln(a,l,8,44,4),p=dn(0,.22,d-u);c.h=p*.9+(1-u)*.6+dn(0,.3,v-g)*.22+m*.4;let M=(.5+f*.4+m*.5)*(.45+p*.55);c.c=[.13*M,.15*M,.06*M],f>.6&&(c.c=[.22*M,.13*M,.06*M]),c.ro=.27+m*.28+(1-p)*.2,c.me=.12},3)),t=ar(44,6,.16),e={wob:1,wobK:[2.6,.9,.02]},n=a=>({shell:Re({...i,...a,metalness:1,roughness:1,inn:t,innCol:[.13,.5,.02],innHot:[.45,.8,.1],innScale:.12,innDepth:.2,innAmt:.3,flow:1,rim:[.03,.07,.01]}),flesh:Re({color:"#2c1f14",roughness:.3,...a,normalMap:i.normalMap,rim:[.16,.09,.03]}),sac:Re({color:"#3f7a08",roughness:.08,...a,emissive:"#4aa806",emissiveIntensity:.38,inn:t,innCol:[.3,.8,.05],innHot:[1,1,.4],innScale:.3,innDepth:.3,innAmt:.55,flow:1,rim:[.22,.42,.05],rimPow:2}),bone:Re({color:"#8d8157",roughness:.42,...a,normalMap:i.normalMap}),eye:Object.assign(Re({color:0,...a}),{emissive:new se("#ff2008"),emissiveIntensity:2.4}),glow:Object.assign(Re({color:0,...a}),{emissive:new se("#a8ff30"),emissiveIntensity:3.4}),plume:Ji("#8cff28")}),s=n(e),r=n({wob:2,wobK:[1.1,4.2,.085]}),o=n({wob:1,wobK:[4.2,.5,.42]});for(let[a,l]of Object.entries(r))s["m_"+a]=l;for(let[a,l]of Object.entries(o))s["f_"+a]=l;return s},cruiser(){let i=new Wt(.24),t=ve(14),e=8;for(let n=0;n<e;n++){let s=n/(e-1),r=-4.4+n*1.12,o=.62+Math.sin((s*.86+.12)*xt)*.72;i.add("sac",Et(o*.86,20,14),{p:[r-.55,-.08,0],s:[.7,.8,1]}),i.add("shell",sn(1,4,.12,2.2,n+3,{smooth:!0,fn:(l,c)=>{let h=Math.max(0,c.y);l.y*=1+.2*h,c.y<-.2&&(l.y*=.62),l.x-=Math.abs(l.z)*.25;let u=Math.sin(Math.atan2(c.z,Math.max(.01,c.y+.4))*5);l.multiplyScalar(1+u*.02)}}),{p:[r,.02,0],s:[.82,o*.88,o*1.12],chunk:.9});let a=1.1+Math.sin(s*xt)*1.1;i.mir("bone",be([[r-.05,.05,o*.9],[r-.1,.5,o*1.1+a*.45],[r-.65,.35,o*1.05+a]],.17,.012,8,14),{}),i.mir("flesh",be([[r,-.4,o*.6],[r+.15,-1,o*.95],[r-.25,-1.5,o*.7+.25]],.12,.015,7,12)),i.add("bone",be([[r,o*.8,0],[r-.25,o*1.05+.45,0],[r-.75,o*1.05+.75,0]],.15,.01,8,12)),i.mir("glow",Et(.085,10,8),{p:[r+.18,.36,o*.98]}),i.guns.push({p:[r-.6,.35,o+a],d:[0,.1,1]},{p:[r-.6,.35,-o-a],d:[0,.1,-1]})}i.add("shell",sn(1,4,.16,2.6,33,{smooth:!0,fn:(n,s)=>{s.x>0&&(n.x*=1.5),s.y<0&&(n.y*=.6)}}),{p:[4.35,.02,0],s:[.85,.72,.95],chunk:.6});for(let n=0;n<4;n++)i.mir("eye",Et(.13-n*.018,12,8),{p:[5.05-n*.2,.34+n*.09,.32+n*.17]});i.mir("bone",be([[5,-.15,.45],[5.8,-.12,.95],[6.7,-.1,.7],[7,-.08,.2]],.2,.02,9,18)),i.mir("bone",be([[5.2,-.35,.2],[5.7,-.55,.35],[6.1,-.6,.15]],.1,.01,7,12)),i.add("sac",Et(.34,14,10),{p:[5.25,-.2,0]}),i.add("flesh",be([[-4.8,0,0],[-5.8,.2,0],[-6.9,.7,0]],.4,.03,10,16));for(let n of[-.3,.3])i.add("flesh",Se(.26,.2,.5,12,!0),{p:[-5.3,-.1,n]}),i.plume(-5.5,-.1,n,.22,2.2);return i},fighter(){let i=new Wt(.5);i.add("f_shell",sn(1,4,.14,2.4,5,{smooth:!0,fn:(t,e)=>{e.y<0&&(t.y*=.6),t.x*=1}}),{s:[1.5,.36,.46],chunk:.6}),i.mir("f_shell",mn([[1,.25],[.3,1.5],[-.8,2.5],[-1.9,2.7],[-1.25,1.7],[-1.5,.9],[-1.25,.2]],.08,.05,(t,e)=>.1-Math.abs(e)*.02));for(let[t,e]of[[[.6,.1,.3],[-1.7,.14,2.6]],[[.1,.1,.3],[-1.2,.14,1.7]],[[-.4,.1,.3],[-1.35,.14,.95]]])i.mir("f_bone",be([t,[(t[0]+e[0])/2+.3,.2,(t[2]+e[2])/2+.1],e],.06,.015,6,12));return i.mir("f_sac",Et(.2,12,8),{p:[-.7,.17,.33],s:[1.6,.7,.8]}),i.mir("f_eye",Et(.08,10,6),{p:[1.18,.16,.2]}),i.mir("f_bone",be([[1.3,0,.16],[1.9,0,.42],[2.4,0,.18]],.075,.01,7,12)),i.add("f_flesh",be([[-1.3,0,0],[-2,.08,0],[-2.8,.3,0]],.17,.01,7,12)),i.guns.push({p:[1.9,0,0],d:[1,0,0]}),i.plume(-1.4,0,0,.16,1.3),i},mother(){let i=new Wt(.13),t=ve(23);i.add("m_shell",sn(3.9,5,.2,2.1,7,{smooth:!0,sq:[1.08,.78,1.08],fn:(e,n)=>{let s=Math.atan2(n.z,n.x),r=Math.pow(.5+.5*Math.cos(s*7),.6),o=1-Math.abs(n.y);if(e.multiplyScalar(1+(r-.6)*.22*o),n.y>.72){let a=dn(.72,.98,n.y);e.y-=a*1.8}}}),{chunk:1.6}),i.add("m_glow",Et(1.35,24,16),{p:[0,1.5,0],s:[1,.55,1]});for(let e=0;e<9;e++){let n=e*pe/9;i.add("m_bone",be([[Math.cos(n)*1.9,2.35,Math.sin(n)*1.9],[Math.cos(n)*1.75,3.2,Math.sin(n)*1.75],[Math.cos(n)*.75,3.5,Math.sin(n)*.75]],.24,.015,8,14))}for(let e=0;e<7;e++){let n=(e+.5)*pe/7,s=Math.cos(n),r=Math.sin(n);i.add("m_sac",Et(.95,24,16),{p:[s*3.95,-.1+e%2*.4,r*3.95],s:[.9,1.15,.9]}),i.add("m_sac",Et(.5,16,12),{p:[s*3.2,1.75,r*3.2]}),i.add("m_eye",Et(.2,12,8),{p:[s*4.25,1.2,r*4.25]})}ca(new er(3.9,3),46,t,(e,n)=>{let s=.7+t()*1.1;i.add("m_bone",be([[0,0,0],[s*.6,.05,0],[s,.25,.05]],.17,.01,7,8),{p:[e.x*.98,e.y*.74,e.z*.98],r:new Je().setFromUnitVectors(_t(1,0,0),n)})},(e,n)=>n.y<.65);for(let e=0;e<14;e++){let n=e*pe/14+t()*.2,s=5.2+t()*2.2,r=(t()-.5)*1.6,o=Math.cos(n),a=Math.sin(n),l=(t()-.5)*2.4,c=(t()-.5)*4,h=[[o*3.4,r,a*3.4],[o*5.2-a*l*.4,r+c*.15,a*5.2+o*l*.4],[o*6.8-a*l,r+c*.6,a*6.8+o*l],[o*(3.6+s)-a*l*1.7,r+c,a*(3.6+s)+o*l*1.7]];i.add("m_flesh",be(h,.5,.03,11,34,d=>Jn(.52,.04,Math.pow(d,.8))*(1+.12*Math.sin(d*60))),{chunk:1.2});for(let d=1;d<4;d++){let f=new js(h.map(g=>_t(...g))).getPointAt(.25+d*.2);i.add("m_sac",Et(.2-.03*d,10,8),{p:[f.x,f.y+.24-.04*d,f.z]})}let u=h[3];i.add("m_glow",Et(.12,8,6),{p:u}),i.guns.push({p:u,d:[o,0,a]})}return i}},Gemma:{col:"#ff5ad1",title:"Prism Concord",line:"Living gemstone with light trapped inside. Facets flash as they turn, shards float free around the core.",fire:"Prism beam",sky:[[.3,.08,.36],[.12,.12,.45],[.45,.12,.34]],sun:[1,.92,1],planet:3,ends:"The lattice shatters into spinning splinters.",mats(){let i=ar(61,5,.07),t=(e,n={})=>Re({color:e,roughness:.03,metalness:0,envMapIntensity:2.6,inn:i,innCol:[.3,.06,.35],innHot:[.5,.35,.5],innScale:.22,innDepth:.9,innAmt:.16,refr:2.6,facet:1,rim:[.3,.08,.38],rimPow:3.4,...n});return{gem:t("#8a1a5e",{core:[.55,.07,.36],coreR:1.1}),gemM:t("#8c1468",{core:[1,.16,.7],coreR:2.2}),deep:t("#3d128a",{rim:[.14,.12,.55]}),ice:t("#8a6fb8",{innCol:[.1,.2,.35],rim:[.12,.3,.5]}),glow:Un("#ff8be8",4),core:Un("#ffd0ff",4),gold:Re({color:"#e8c9a0",metalness:1,roughness:.2}),plume:Ji("#ff6fe0")}},cruiser(){let i=new Wt,t=ve(6);i.add("gem",yt([[-4.8,.3,.3],[-4,.95,.85],[-.4,1.18,1.05],[2.6,.95,.86],[5.8,.03,.04]],[[1,.12],[.55,.95],[-.45,1],[-1,.2],[-.6,-.85],[.5,-1]]),{chunk:1.1}),i.add("deep",me(4.6,.5,t),{p:[-3.4,.75,.35],r:[0,-.1,.16]}),i.add("deep",me(3.6,.42,t),{p:[-3,-.85,-.3],r:[0,.12,-.12]});for(let e=0;e<6;e++){let n=-3.6+e*1.18,s=2.1+Math.sin((e+1)/7*xt)*1.6;i.mir(e%2?"ice":"gem",me(s,.34+.08*(e%3),t),{p:[n,.1,.65],r:new Je().setFromEuler(new un(0,-xt/2-.55+e*.1,.12+.1*(e%2),"YXZ"))}),i.guns.push({p:[n-.6,.4,s+.7],d:[0,0,1]},{p:[n-.6,.4,-s-.7],d:[0,0,-1]})}for(let e=0;e<5;e++)i.add(e%2?"deep":"gem",me(1.5+t()*1.2,.3,t),{p:[-3+e*1.05,.7,(t()-.5)*.5],r:[0,0,xt/2+.55-e*.12]});i.part("float",[0,0,0],(e,n)=>{e.rotation.x=n*.35});for(let e=0;e<8;e++){let n=e*pe/8;i.add(e%2?"ice":"deep",me(.85,.15,t),{p:[1.3+Math.sin(e*2.4)*.5,Math.cos(n)*2.1,Math.sin(n)*2.1],r:[n,0,.15],part:"float"})}i.add("gold",re(1.32,.07,8,6),{p:[2,0,0],r:[0,0,xt/2],s:[1,1,1]}),i.add("gold",re(1.3,.07,8,6),{p:[-3.1,0,0],r:[0,0,xt/2]});for(let e of[-.45,.45])i.add("glow",Et(.2,10,8),{p:[-4.6,0,e]}),i.plume(-4.6,0,e,.26,2.3);return i},fighter(){let i=new Wt(.3),t=ve(2);return i.add("gem",yt([[-1.6,.12,.12],[-.7,.42,.32],[.5,.34,.26],[2.5,.01,.01]],[[1,.1],[.5,.9],[-.5,1],[-1,.1],[-.5,-.8],[.5,-.9]]),{chunk:.5}),i.mir("ice",me(2.3,.24,t),{p:[-.4,.05,.3],r:[0,-xt+.75,0]}),i.mir("deep",me(1.5,.17,t),{p:[-.2,.1,.25],r:[0,-xt+1.1,.25]}),i.add("glow",Et(.13,10,8),{p:[-1.55,0,0]}),i.guns.push({p:[2.5,0,0],d:[1,0,0]}),i.plume(-1.6,0,0,.17,1.4),i},mother(){let i=new Wt(.1),t=ve(17);i.add("gemM",sn(2.9,1,.16,1.5,5),{chunk:1.4});let e=[];for(let n=0;n<22;n++){let s=1-(n+.5)/22*2,r=n*2.39996,o=Math.sqrt(1-s*s);e.push(_t(Math.cos(r)*o,s,Math.sin(r)*o))}e.forEach((n,s)=>{let r=3.2+t()*2.6+(Math.abs(n.y)<.35?1.1:0)+(n.y>.85?2.6:0);i.add(["gemM","gemM","deep","ice"][s%4],me(r,.62+t()*.42,t),{p:[n.x*1.6,n.y*1.6,n.z*1.6],r:new Je().setFromUnitVectors(_t(1,0,0),n),chunk:1.6}),s%2&&i.add("gemM",me(r*.55,.35,t),{p:[n.x*2,n.y*2,n.z*2],r:new Je().setFromUnitVectors(_t(1,0,0),n.clone().add(_t(t()-.5,t()-.5,t()-.5)).normalize())})});for(let[n,s,r,o,a]of[["orb1",8,.16,10,.12],["orb2",6.9,-.24,7,-.5]]){i.part(n,[0,0,0],(l,c)=>{l.rotation.set(a,c*r,0)});for(let l=0;l<o;l++){let c=l*pe/o;i.add(l%3?"gemM":"ice",me(1.25,.3,t,6,.7),{p:[Math.cos(c)*s,Math.sin(l*2.1)*.35,Math.sin(c)*s],r:[t(),-c+xt/2+.3,xt/2*(l%2)],part:n}),i.guns.push({p:[Math.cos(c)*s,0,Math.sin(c)*s],d:[Math.cos(c),0,Math.sin(c)]})}}return i.part("gold",[0,0,0],(n,s)=>n.rotation.set(.3+Math.sin(s*.2)*.1,-s*.15,0)),i.add("gold",re(5.9,.07,8,12),{part:"gold"}),i}},Electrum:{col:"#ffa040",title:"Coilworks",line:"Chrome and brass wound in copper. Coils spin up, arcs leap between the terminals before each shot.",fire:"Chain lightning",sky:[[.35,.2,.08],[.2,.16,.3],[.42,.26,.1]],sun:[1,.93,.8],planet:4,ends:"The coils overload and arc through the wreck.",mats(){let i=pn("eC",()=>Qi({seed:52,min:52,base:[.86,.84,.8],vary:.04,seam:.6,me:1,ro:.13,wear:.12})),t=pn("eB",()=>Qi({seed:53,min:26,base:[.83,.62,.3],vary:.1,me:1,ro:.28,wear:.3})),e=pn("eK",()=>pi((n,s,r,o,a)=>{let l=a%16/16,c=Math.sin(l*xt),h=ln(n,s,8,54,3);r.h=c*1.6,r.c=[.98*(.3+c*.7),.56*(.3+c*.7)*(.8+h*.4),.33*(.3+c*.7)],r.ro=.24+h*.15,r.me=1},4));return{chrome:Re({...i,metalness:1,roughness:1}),brass:Re({...t,metalness:1,roughness:1}),coil:Re({...e,metalness:1,roughness:1}),mech:oa(),win:Re({...pn("eW",()=>aa({seed:8,col:[1,.7,.3],lit:.45})),emissive:"#fff",emissiveIntensity:2.2,metalness:1,roughness:1}),ceram:Re({color:"#e9e2d2",roughness:.25}),glow:Un("#ffd9a0",5),arc:Un("#cfe2ff",4.5),plume:Ji("#ffb868")}},cruiser(){let i=new Wt(.22),t=ve(7),e=Ct.ring(26);i.add("chrome",yt([[-4.7,.7,.7],[-4.3,.95,.95],[3.4,.95,.95],[4.2,.8,.8],[4.9,.42,.42],[5.1,.05,.05]],e,{smooth:!1}),{chunk:1.2});for(let n=0;n<6;n++){let s=-3.5+n*1.24;i.add("coil",Se(1.17,1.17,.56,30),{p:[s,0,0],uv:.5});for(let r of[-1,1])i.add("brass",Se(1.32,1.32,.09,30),{p:[s+r*.33,0,0]});for(let r of[-1,1]){i.add("ceram",ce(.13,.17,.55,12),{p:[s,r*1.5,0]});for(let o=0;o<3;o++)i.add("ceram",ce(.21,.21,.06,14),{p:[s,r*(1.34+o*.16),0],hi:!0});r>0&&(i.add("chrome",Et(.24,16,12),{p:[s,1.95,0]}),i.arcs.push([s,1.95,0]))}i.guns.push({p:[s,.2,1.4],d:[0,0,1]},{p:[s,.2,-1.4],d:[0,0,-1]})}i.mir("brass",ue(8,.3,.2),{p:[-.5,0,1.32]}),i.mir("win",le(6.6,.14,.04),{p:[-.5,0,1.43]}),i.mir("mech",be([[-4,.62,1],[-1,.78,1.15],[2,.7,1.1],[3.6,.4,.8]],.08,.06,8,20)),i.add("brass",yt([[-1.2,.28,.12],[1,.34,.16],[1.5,.2,.08]],Ct.cham(.3)),{p:[3,1.05,0]}),i.add("win",le(1,.12,.72),{p:[2.9,1.08,0]});for(let n of[-1,1])i.add("chrome",yt([[0,.18,.18],[2.3,.1,.1],[2.5,.02,.02]],Ct.ring(12)),{p:[4.1,0,n*.5]});i.add("arc",Et(.14,12,8),{p:[6.5,0,0]}),i.add("brass",re(.3,.05,8,24),{p:[6.4,0,0],r:[0,0,xt/2]});for(let n of[-1,1])i.add("brass",Se(.04,.04,.7,6),{p:[6.4,0,n*.35],r:[0,n*.4,0]});i.part("gyro",[-4.95,0,0],(n,s,r)=>n.rotation.x=s*(1.4+r.alert*5)),i.add("brass",re(1.05,.12,10,36),{r:[0,0,xt/2],part:"gyro"});for(let n=0;n<8;n++){let s=n*pe/8;i.add("chrome",Et(.17,12,8),{p:[0,Math.cos(s)*1.05,Math.sin(s)*1.05],part:"gyro"})}i.add("mech",Se(.7,.8,.5,20),{p:[-4.9,0,0]});for(let n=0;n<3;n++){let s=n*pe/3;Ee(i,-5.25,Math.cos(s)*.36,Math.sin(s)*.36,.25,2.4,{ring:"brass"})}return i},fighter(){let i=new Wt(.4);return i.add("chrome",yt([[-1.7,.18,.18],[-1.2,.34,.3],[.6,.3,.27],[1.7,.12,.12],[2.4,.01,.01]],Ct.ring(20)),{chunk:.6}),i.add("coil",Se(.42,.42,.35,20),{p:[-.5,0,0],uv:1}),i.add("brass",Se(.47,.47,.05,20),{p:[-.3,0,0]}),i.add("brass",Se(.47,.47,.05,20),{p:[-.7,0,0]}),i.mir("chrome",mn([[.8,.2],[-.1,1.5],[-1,2.1],[-1.6,2],[-1,1.2],[-1.35,.2]],.07,.03,(t,e)=>-.08*e*e*.5)),i.mir("chrome",Et(.17,14,10),{p:[-1.3,-.15,2.1]}),i.arcs.push([-1.3,-.15,2.1],[-1.3,-.15,-2.1]),i.add("brass",re(1.05,.05,8,44),{p:[-.5,0,0],r:[0,0,xt/2]}),i.add("arc",Et(.12,12,8),{p:[1.05,.24,0]}),i.guns.push({p:[2.4,0,0],d:[1,0,0]}),Ee(i,-1.75,0,0,.2,1.6,{ring:"brass"}),i},mother(){let i=new Wt(.12),t=ve(3),e=Ct.ring(48);i.add("chrome",new qi([[.01,-2.3],[1.6,-2.2],[2.2,-1.5],[4,-1.1],[4.9,-.35],[4.9,.35],[4,1],[2.7,1.25],[2.5,1.7],[1.7,1.9],[.01,2]].map(n=>new ht(...n)),64).toNonIndexed(),{chunk:1.8}),i.add("brass",re(4.95,.2,12,72)),i.add("brass",re(4.1,.09,8,64),{p:[0,1.02,0]}),i.add("win",ce(4.86,4.86,.3,64),{p:[0,0,0],s:1.005}),i.add("win",ce(2.62,2.7,.24,48),{p:[0,1.45,0]});for(let n=0;n<24;n++){let s=n*pe/24;i.add(n%2?"brass":"mech",ue(1.5,.18,.2),{p:[Math.cos(s)*3.5,1.18,Math.sin(s)*3.5],r:[0,-s,-.12],hi:n%2>0}),i.add("mech",ue(1.4,.16,.26),{p:[Math.cos(s)*3.4,-1.22,Math.sin(s)*3.4],r:[0,-s,.2],hi:!0})}i.add("ceram",ce(.75,1.1,1.6,24),{p:[0,2.6,0]});for(let n=0;n<4;n++)i.add("ceram",ce(1.25-n*.09,1.25-n*.09,.12,28),{p:[0,2.1+n*.36,0]});i.add("coil",ce(.62,.62,1.2,28),{p:[0,3.9,0],uv:.6}),i.add("brass",re(1.35,.4,16,44),{p:[0,4.9,0]}),i.add("chrome",Et(.95,28,18),{p:[0,5.05,0]}),i.arcs.push([0,5.6,0]),i.part("coilr",[0,0,0],(n,s)=>n.rotation.y=s*.22);{let n=re(8,.52,18,140);i.add("coil",n,{part:"coilr",keepUV:!1,uv:.6,chunk:1.5});for(let s=0;s<12;s++){let r=s*pe/12;i.add("brass",re(.68,.12,8,24),{p:[Math.cos(r)*8,0,Math.sin(r)*8],r:[xt/2,0,-0].map((o,a)=>o)&&new Je().setFromEuler(new un(xt/2,-r,0,"YXZ")),part:"coilr"})}for(let s=0;s<6;s++){let r=s*pe/6,o=Math.cos(r)*8,a=Math.sin(r)*8;i.add("ceram",ce(.26,.36,.9,16),{p:[o,.95,a],part:"coilr"});for(let l=0;l<3;l++)i.add("ceram",ce(.42,.42,.09,18),{p:[o,.72+l*.24,a],part:"coilr"});i.add("chrome",Et(.55,22,16),{p:[o,1.75,a],part:"coilr"}),i.arcs.push({a:r,R:8,y:1.75,w:.22})}}i.part("gy",[0,0,0],(n,s)=>n.rotation.set(Math.sin(s*.3)*.25,-s*.5,0)),i.add("brass",re(6.3,.13,10,90),{part:"gy"});for(let n=0;n<3;n++){let s=n*pe/3;i.add("chrome",Et(.3,16,12),{p:[Math.cos(s)*6.3,0,Math.sin(s)*6.3],part:"gy"})}for(let n=0;n<3;n++){let s=n*pe/3+.4;i.add("mech",Se(.14,.14,3,10),{p:[Math.cos(s)*6.3,0,Math.sin(s)*6.3],r:[0,-s,0]})}return i.guns.push({p:[0,5.4,0],d:[1,0,0]}),i}},Vulcania:{col:"#ff6b5e",title:"Forgeborn",line:"Basalt columns and forged iron with magma running in the cracks. Heat pulses through the hull and embers trail behind.",fire:"Flamethrower",sky:[[.4,.1,.04],[.3,.08,.08],[.12,.05,.1]],sun:[1,.8,.6],planet:5,ends:"The magma core blows and throws burning rock.",mats(){let i=pn("vB",()=>pi((e,n,s)=>{let r=(ln(e,n,8,71,3)-.5)*.14,[o,a,l]=Di(e+r,n+r,7,72),c=ln(e,n,8,73,5),h=ln(e,n,64,74,2),u=dn(.62,.74,h);s.h=dn(0,.12,a-o)*.8+c*1.5-u*.35;let d=.55+c*.6+(l-.5)*.2;s.c=[.105*d,.092*d,.088*d],s.ro=.93-c*.25,s.me=0},3.2)),t=pn("iron",()=>Qi({seed:75,min:40,base:[.3,.27,.25],vary:.2,seam:.3,me:.9,ro:.5,wear:.7}));return{rock:Re({...i,roughness:1,inn:ar(73,3,.055),innCol:[1.3,.2,.015],innHot:[1.5,.7,.12],innScale:.13,innDepth:.16,innAmt:.62,flow:1}),crust:Re({...i,color:"#c9beb8",roughness:1}),iron:Re({...t,metalness:1,roughness:1}),lava:Re({color:"#160602",roughness:.7,inn:ar(79,5,.34),innCol:[2,.42,.03],innHot:[1.2,.7,.15],innScale:.2,innDepth:.1,innAmt:1,flow:1,emissive:"#ff3000",emissiveIntensity:.6}),glow:Un("#ff8a30",5),plume:Ji("#ff7020")}},cruiser(){let i=new Wt(.2),t=ve(12),e=(s,r,o,a,l,c="rock")=>i.add(c,yt([[s,l*.86,l*.86],[s+.08,l,l],[r-.1,l,l],[r,l*.84,l*.84]],Ct.hex()),{p:[0,o,a],chunk:1.3}),n=.5;for(let s=-2;s<=2;s++)for(let r=-2;r<=2;r++){let o=s*n*1.5*1.02,a=(r+(s&1?.5:0))*n*1.732*1,l=Math.hypot(o*.85,a*1.1);if(l>1.75)continue;let c=4.9-l*1.35+t()*.9;e(-4.6+l*.4+t()*.5,c,a,o,n*1.02)}i.add("lava",yt([[-4.2,1.05,.95],[3.6,.95,.85]],Ct.ring(12)));for(let s of[-3.2,-.6,1.9]){i.add("iron",yt([[s-.24,1.95,1.72],[s+.24,1.95,1.72]],Ct.cham(.32)));for(let r=0;r<8;r++){let o=r*pe/8+.39;i.add("iron",Se(.09,.09,.62,6),{p:[s,Math.sin(o)*1.72,Math.cos(o)*1.92],hi:!0})}}i.add("iron",yt([[4.1,.95,.85],[4.7,1.12,1],[5.3,.8,.85],[6.5,.12,.95,-.1]],Ct.cham(.25))),i.add("glow",le(1.1,.1,1.5),{p:[4.75,.15,0],s:[.9,1,1.25]});for(let s=0;s<5;s++){let r=-2.5+s*1.25;i.mir("iron",Se(.34,.26,.95,12),{p:[r,.1,2],r:[0,-xt/2,0]}),i.mir("iron",re(.28,.07,8,18),{p:[r,.1,2.46],r:[xt/2,0,0]}),i.mir("glow",Et(.2,10,8),{p:[r,.1,2.4],s:[1,1,.4]}),i.guns.push({p:[r,.1,2.6],d:[0,0,1]},{p:[r,.1,-2.6],d:[0,0,-1]})}for(let[s,r]of[[-2.3,1.2],[-1.5,1.6],[-3.9,.9]])i.add("iron",ce(.22,.36,r,12),{p:[s,1.6+r/2,0]}),i.add("glow",ce(.17,.17,.05,12),{p:[s,1.62+r,0]}),i.eng.push([s,1.7+r,0,.2,1]);for(let s=0;s<16;s++){let r=-4+t()*7,o=t()*pe;i.add("crust",sn(.3+t()*.3,1,.4,2,s),{p:[r,Math.sin(o)*1.45,Math.cos(o)*1.6],hi:s%2>0})}for(let[s,r]of[[.4,.55],[.4,-.55],[-.5,0]])Ee(i,-4.9,s,r,.38,2.6,{ring:"iron"});return i},fighter(){let i=new Wt(.4),t=ve(4);return i.add("rock",sn(1,3,.3,2.2,9,{sq:[1.9,.42,.55],fn:(e,n)=>{n.x>0&&(e.z*=1-.5*n.x)}}),{chunk:.7}),i.mir("rock",mn([[.7,.3],[-.2,1.2],[-1.2,2],[-1.8,1.75],[-1.35,1],[-1.4,.3]],.2,.06,(e,n)=>-.05*n)),i.mir("iron",ue(.3,.34,1.2),{p:[-.55,0,.95],r:[0,.55,0]}),i.add("iron",yt([[1.1,.34,.26],[1.5,.4,.3],[2.4,.05,.2]],Ct.cham(.25))),i.mir("iron",Se(.09,.08,1.1,10),{p:[.65,-.1,.75]}),i.mir("glow",Et(.07,8,6),{p:[1.2,-.1,.75]}),i.guns.push({p:[2.4,0,0],d:[1,0,0]}),Ee(i,-1.95,0,0,.27,1.7,{ring:"iron"}),i},mother(){let i=new Wt(.11),t=ve(31);i.add("rock",sn(1,6,0,1,13,{fn:(n,s)=>{let r=Math.sqrt(1-s.y*s.y),o=Math.atan2(s.z,s.x),a=Tu(s.x*3+5,s.y*3,s.z*3+5,13,5)-.5,l=Math.pow(Math.abs(Math.sin(o*4.5+a*3)),.7),c=r*6.1,h;if(s.y>0){let u=Mn((r-.34)/.66);h=r<.34?4.7-2.6*dn(.33,.2,r):4.7*Math.pow(1-u,1.45),c*=1+(l-.5)*.2*dn(.3,.7,r),h+=a*1.5*dn(.2,.45,r)+(l-.5)*.9*u*(1-u)*2}else h=-4.4*Math.pow(1-r,.75)-Math.abs(a)*2.4,c*=1+a*.35;n.set(Math.cos(o)*c,h,Math.sin(o)*c)}}),{chunk:1.5}),i.add("lava",ce(1.95,1.95,.2,32),{p:[0,3.35,0]}),i.add("glow",ce(.9,.9,.1,24),{p:[0,3.42,0]});let e=.46;for(let n=0;n<120;n++){let s=t()*pe,r=4.9+t()*1.3,o=Math.cos(s)*r,a=Math.sin(s)*r,l=Math.round(o/(e*1.5)),c=Math.round(a/(e*1.732))+(l&1?.5:0),h=1.6+t()*2.6-(r-4.9)*.8;i.add("rock",ce(e*.98,e*.98,h,6,!0),{p:[l*e*1.5,h/2-1.7+t()*.7,c*e*1.732],r:[0,0,0]})}for(let n=0;n<5;n++){let s=n*pe/5+.3,r=Math.cos(s),o=Math.sin(s);i.add("lava",be([[r*1.7,3.5,o*1.7],[r*2.2,4.45,o*2.2],[r*3.1,2.75,o*3.1],[r*4.6,1,o*4.6],[r*6.1,.1,o*6.1],[r*6.2,-1.6,o*6.2]],.34,.18,9,34,l=>.27+.1*Math.sin(l*9)+l*.12)),i.add("iron",ue(1.7,1.5,1.7,.2),{p:[Math.cos(s+.63)*5.6,-.2,Math.sin(s+.63)*5.6],r:[0,-s-.63,0]});let a=s+.63;i.add("iron",Se(.55,.42,1.6,16),{p:[Math.cos(a)*6.9,-.1,Math.sin(a)*6.9],r:[0,-a,0]}),i.add("glow",Se(.36,.36,.06,16),{p:[Math.cos(a)*7.62,-.1,Math.sin(a)*7.62],r:[0,-a,0]}),i.guns.push({p:[Math.cos(a)*7.7,-.1,Math.sin(a)*7.7],d:[Math.cos(a),0,Math.sin(a)]})}i.add("iron",re(5.75,.24,8,40),{p:[0,-1.05,0]}),i.part("orb",[0,0,0],(n,s)=>n.rotation.y=s*.13);for(let n=0;n<12;n++){let s=n*pe/12+t()*.2,r=8.3+t()*1;i.add("rock",sn(.45+t()*.45,2,.42,1.8,n+40),{p:[Math.cos(s)*r,(t()-.5)*1.4,Math.sin(s)*r],part:"orb"})}return i.eng.push([0,4,0,1.1,1]),i}},Procella:{col:"#ffe14d",title:"Stormwing",line:"Storm-slate blades around turbine hearts. Blades flex under way and the mothership wears its own hurricane.",fire:"Storm bolts",sky:[[.16,.2,.32],[.28,.3,.38],[.3,.26,.12]],sun:[.95,.97,1],planet:6,ends:"The turbine tears loose and the blades scatter.",mats(){let i=pn("pP",()=>Qi({seed:81,min:46,base:[.34,.39,.46],vary:.1,seam:.3,me:.75,ro:.32,wear:.3}));return{slate:Re({...i,metalness:1,roughness:1}),blade:Re({...i,color:"#ffffff",emissive:"#2a3a58",emissiveIntensity:.5,metalness:1,roughness:.8,wob:3,wobK:[2.2,1.2,.016]}),edge:Re({color:"#f0c820",metalness:.5,roughness:.3,emissive:"#ffb800",emissiveIntensity:.5,wob:3,wobK:[2.2,1.2,.016]}),pale:Re({...i,color:"#7f8da3",map:null,metalness:.9}),mech:oa(),chev:Un("#ffd23a",2.6),glow:Un("#d8ecff",4.5),plume:Ji("#a8d4ff"),win:Re({...pn("pW",()=>aa({seed:12,col:[1,.9,.55],lit:.4})),emissive:"#fff",emissiveIntensity:2.2,metalness:1,roughness:1}),storm:r1()}},cruiser(){let i=new Wt(.2),t=ve(15),e=yt([[-4.9,.5,.45],[-4.2,.82,.74],[-1,.86,.8],[2.4,.62,.58],[5,.2,.2],[6.4,.02,.02]],Ct.ship());i.add("slate",e,{chunk:1.2});for(let[n,s,r]of[[1.1,.82,.1],[-1.6,1.08,.16],[-3.7,.75,.05]]){let o=(h,u)=>Math.pow(Math.max(0,Math.abs(u)-.6),1.5)*.17*(r>.12?1.4:1),a=Vr(3*s,.95*s,.15,2.15,20,n-1.6*s,.55-.44999999999999996*s);i.mir("blade",mn(a,.1,.05,o));let l=21,c=a.slice(0,l).map(h=>[h[0],o(h[0],h[1])+.02,h[1]]);i.mir("edge",be([c[1],c[5],c[10],c[15],c[19]],.055,.02,6,24))}for(let n=0;n<6;n++){let s=-2.3+n*.95,r=.4-n*.03;for(let o of[-1,1])i.add("chev",le(.5,.035,.11),{p:[s,.81-n*.045-(n>3?(n-3)*.05:0),o*r*.42],r:[0,o*.85,0]})}i.part("fan",[-3,.86,0],(n,s,r)=>n.rotation.y=s*(5+r.alert*9)),i.add("mech",ce(.52,.62,.28,26),{p:[-3,.84,0]});for(let n=0;n<9;n++)i.add("pale",ue(.4,.03,.16),{p:[Math.cos(n*pe/9)*.27,.17,Math.sin(n*pe/9)*.27],r:[.5,-n*pe/9,0],part:"fan"});i.add("slate",yt([[-.9,.3,.18],[.5,.34,.26],[1.3,.08,.05]],Ct.cham(.3)),{p:[.6,.85,0]}),i.add("win",le(.9,.09,.7),{p:[.4,.92,0]});for(let n of[-1,1])i.add("slate",yt([[-1.6,.36,.36],[-.9,.46,.46],[.9,.4,.4],[1.3,.25,.25]],Ct.ring(18)),{p:[-3.9,-.1,n*1.05]}),i.add("mech",re(.4,.07,8,24),{p:[-2.75,-.1,n*1.05],r:[0,0,xt/2]}),Ee(i,-5.5,-.1,n*1.05,.33,3),i.guns.push({p:[1,0,n],d:[0,0,n]});for(let n of[-1,1])for(let s of[-.5,1.6,2.8])i.add("mech",Se(.07,.05,1.4,8),{p:[s+.7,-.45,n*.55]}),i.guns.push({p:[s+.6,-.3,n*.8],d:[0,0,n]});return la(i,e,50,t,"mech",.16,(n,s)=>Math.abs(s.y)>.5&&n.x<2.5),i},fighter(){let i=new Wt(.4);i.add("slate",yt([[-1.6,.2,.18],[-.8,.34,.28],[.6,.26,.22],[2.7,.01,.01]],Ct.ship()),{chunk:.6});let t=(n,s)=>Math.pow(Math.abs(s),1.7)*.09,e=Vr(2.1,.8,.1,2.05,18,-1.25,.1);i.mir("blade",mn(e,.07,.03,t)),i.mir("edge",be([1,5,10,14,17].map(n=>[e[n][0],t(0,e[n][1])+.01,e[n][1]]),.045,.015,6,18));for(let n=0;n<3;n++)for(let s of[-1,1])i.add("chev",le(.26,.03,.06),{p:[-.2+n*.38,.27-n*.025,s*.09],r:[0,s*.85,0]});return i.add("mech",re(.24,.05,8,20),{p:[-1.55,0,0],r:[0,0,xt/2]}),i.guns.push({p:[2.6,0,0],d:[1,0,0]}),Ee(i,-1.7,0,0,.2,2),i},mother(){let i=new Wt(.13),t=ve(19);i.add("slate",new qi([[.01,-2.6],[1,-2.3],[2.4,-1.2],[3.4,-.5],[3.7,0],[3.4,.6],[2.9,.95],[2.75,.7],[.01,.65]].map(e=>new ht(...e)),48).toNonIndexed(),{chunk:1.4}),i.add("edge",re(3.68,.1,8,72)),i.add("mech",re(2.8,.22,10,60),{p:[0,.95,0]}),i.add("win",ce(3.52,3.6,.2,64),{p:[0,.32,0]}),i.part("fan",[0,.95,0],(e,n,s)=>e.rotation.y=-n*(2.2+s.alert*3));for(let e=0;e<16;e++){let n=e*pe/16;i.add("pale",mn([[.5,-.1],[2.6,-.42],[2.65,.2],[.5,.12]],.05,.015),{r:new Je().setFromEuler(new un(.5,-n,0,"YXZ")),part:"fan"})}i.add("slate",ce(.25,.75,1.1,20),{p:[0,.35,0],part:"fan"}),i.add("glow",Et(.3,14,10),{p:[0,1,0],part:"fan"});for(let e=0;e<12;e++){let n=e*pe/12;for(let s of[-1,1])i.add("chev",le(.55,.04,.12),{p:[Math.cos(n+s*.045)*3.2,.86,Math.sin(n+s*.045)*3.2],r:[0,-n+s*.8,0]})}i.part("arms",[0,0,0],(e,n)=>e.rotation.y=-n*.28);for(let e=0;e<5;e++){let n=e*pe/5,s=[],r=[],o=24;for(let c=0;c<=o;c++){let h=c/o,u=h*1.55,d=3.5+h*5.6,f=.95*Math.sin(xt*Math.pow(h*.93+.07,.55))+.02;s.push([Math.cos(u)*(d+f*.5),Math.sin(u)*(d+f*.5)]),r.push([Math.cos(u)*(d-f*.5),Math.sin(u)*(d-f*.5)])}let a=(c,h)=>{let u=Math.hypot(c,h);return Math.pow(Math.max(0,u-3.4),1.4)*.09};i.add("slate",mn(s.concat(r.reverse()),.2,.07,a),{r:[0,-n,0],part:"arms",chunk:1.4}),i.add("chev",be([2,7,12,17,23].map(c=>[s[c][0],a(...s[c])+.03,s[c][1]]),.07,.03,6,30),{r:[0,-n,0],part:"arms"});let l=s[o];i.guns.push({p:[Math.cos(n+1.55)*9,.9,Math.sin(n+1.55)*9],d:[Math.cos(n),0,Math.sin(n)]})}i.part("storm",[0,-.4,0],(e,n)=>e.rotation.y=-n*.1);for(let e=0;e<6;e++){let n=new Fr(3.9+e*.25,11.5-e*.5,96,6).rotateX(-xt/2),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=Math.hypot(s.getX(r),s.getZ(r));s.setY(r,(e-2.5)*.42*dn(3,6,o)*dn(12.5,8,o)+Math.pow(o/11,3)*.5)}i.add("storm",n.toNonIndexed(),{part:"storm",keepUV:!0})}return i.arcs.push({storm:1}),i}},Gelida:{col:"#b9a0ff",title:"Gelid Throne",line:"Carved glacier with a violet frost core. Snow lies on the upper faces, deep cracks catch the light below.",fire:"Ice lances",sky:[[.1,.16,.4],[.22,.16,.45],[.1,.3,.42]],sun:[.9,.95,1],planet:7,ends:"The ice cracks through and falls away in slabs.",mats(){let i=pn("gF",()=>pi((e,n,s)=>{let[r,o,a]=Di(e,n,8,91),l=ln(e,n,8,92,5),c=ln(e*.5,n,40,93,2);s.h=dn(0,.25,o-r)*.25+l*1.1+c*.25;let h=.8+l*.3;s.c=[.42*h,.66*h,.9*h],s.ro=.1+l*.32,s.me=0},1.7)),t=(e={})=>Re({...i,roughness:1,color:"#3b78b4",envMapIntensity:1.3,inn:ar(95,4,.06),innCol:[.1,.2,.34],innHot:[.3,.42,.55],innScale:.15,innDepth:.75,innAmt:.3,refr:1.1,facet:.55,frost:.8,rim:[.05,.13,.26],rimPow:3,...e});return{ice:t({core:[.22,.07,.6],coreR:1}),iceM:t({core:[.12,.04,.38],coreR:2.6}),blue:t({color:"#1c4488",frost:.5,innCol:[.05,.13,.36]}),clear:t({color:"#5c9ccc",frost:0,refr:1.3}),silver:Re({color:"#c8d2e4",metalness:1,roughness:.26,normalMap:i.normalMap}),glow:Un("#b48cff",4.5),plume:Ji("#9cc8ff"),core:Un("#8a55ff",2.2)}},cruiser(){let i=new Wt(.2),t=ve(26);i.add("ice",yt([[-4.7,.55,.5],[-4,1.12,.85,.05],[-2,1.32,1.08,.1],[.6,1.2,.95,.02],[3,.85,.72,-.03],[5.9,.03,.05,-.15]],[[1,.28],[.62,.85],[.1,1],[-.55,.9],[-1,.3],[-.72,-.5],[-.15,-1],[.6,-.62]]),{chunk:1.1}),i.add("blue",yt([[-3.6,.5,.3,-.9],[-.6,.72,.55,-1.05],[2.6,.3,.25,-.75]],[[1,.4],[-1,.4],[-.5,-.6],[0,-1],[.5,-.7]]));for(let e=0;e<5;e++){let n=-3.4+e*1.35,s=2+Math.sin((e+1)/6*xt)*1.3;i.mir("ice",me(s,.36,t,5),{p:[n,0,.75],r:new Je().setFromEuler(new un(0,-xt/2-.4,.1,"YXZ"))}),i.mir("blue",me(s*.6,.24,t,5),{p:[n+.6,-.15,.75],r:new Je().setFromEuler(new un(0,-xt/2-.2,-.25,"YXZ"))}),i.guns.push({p:[n-.6,.2,s+.8],d:[0,0,1]},{p:[n-.6,.2,-s-.8],d:[0,0,-1]})}for(let e=0;e<9;e++)i.add("clear",me(.7+t()*.9,.13,t,5),{p:[-3.4+e*.75,-.75-t()*.2,(t()-.5)*1.1],r:[0,0,-xt/2-.1]});for(let[e,n,s]of[[-2.6,2.1,.42],[-1.9,2.9,.48],[-1.1,1.9,.38],[-3.3,1.4,.34],[-.3,1.2,.3]])i.add("ice",me(n,s,t,6),{p:[e,.75,(t()-.5)*.5],r:[0,0,xt/2+.12]});i.add("silver",re(.62,.06,8,6),{p:[-1.9,1.75,0]}),i.add("silver",yt([[2.7,.98,.85],[3,.98,.85]],Ct.hex())),i.add("silver",yt([[-3.3,1.3,1.1],[-3,1.36,1.15]],Ct.hex())),i.add("core",Et(.3,14,10),{p:[-.6,1.02,0],s:[1.7,.7,1]});for(let e of[-.45,.45])Ee(i,-4.95,0,e,.3,2.4,{ring:"silver"});return i},fighter(){let i=new Wt(.35),t=ve(8);i.add("ice",yt([[-1.6,.18,.16],[-.8,.42,.32],[.6,.3,.24],[2.6,.01,.02]],[[1,.2],[.4,1],[-.5,.9],[-1,.2],[-.4,-.8],[.4,-.8]]),{chunk:.5});for(let[e,n,s]of[[.62,2.5,.22],[1,1.7,.17]])i.mir("ice",me(n,s,t,5),{p:[-.2,.02,.25],r:[0,-xt+e,.06]});return i.add("blue",me(1.1,.16,t,5),{p:[-.7,.2,0],r:[0,0,xt-.75]}),i.add("core",Et(.12,10,8),{p:[.3,.27,0],s:[2,.6,1]}),i.guns.push({p:[2.6,0,0],d:[1,0,0]}),Ee(i,-1.7,0,0,.17,1.5,{ring:"silver"}),i},mother(){let i=new Wt(.11),t=ve(40);i.add("iceM",sn(4.3,3,.26,1.8,17,{sq:[1.12,.5,1.12],fn:(e,n)=>{n.y<0&&(e.y*=1+1.1*dn(4.6,0,Math.hypot(e.x,e.z)))}}),{chunk:1.5}),i.add("iceM",me(6.4,1.15,t,6,.1),{p:[0,1,0],r:[0,0,xt/2],chunk:1.2});for(let e=0;e<6;e++){let n=e*pe/6+.2;i.add("iceM",me(4+t()*.8,.75,t,6,.1),{p:[Math.cos(n)*1.7,1,Math.sin(n)*1.7],r:new Je().setFromUnitVectors(_t(1,0,0),_t(Math.cos(n)*.13,1,Math.sin(n)*.13).normalize()),chunk:1.2}),i.add("silver",re(.86,.06,8,6),{p:[Math.cos(n)*1.98,3.2,Math.sin(n)*1.98]})}for(let e=0;e<14;e++){let n=e*pe/14+t()*.2,s=3+t()*.7;i.add(e%3?"iceM":"blue",me(1.6+t()*1.5,.42+t()*.15,t,6,.15),{p:[Math.cos(n)*s,.8,Math.sin(n)*s],r:new Je().setFromUnitVectors(_t(1,0,0),_t(Math.cos(n)*.35,1,Math.sin(n)*.35).normalize())})}for(let e=0;e<12;e++){let n=e*pe/12,s=e%2;i.add(s?"blue":"iceM",me(s?3.1:4.3,s?.5:.66,t,5,.2),{p:[Math.cos(n)*3.6,-.1,Math.sin(n)*3.6],r:new Je().setFromUnitVectors(_t(1,0,0),_t(Math.cos(n),s?-.1:.22,Math.sin(n)).normalize()),chunk:1.3}),i.guns.push({p:[Math.cos(n)*8,.6,Math.sin(n)*8],d:[Math.cos(n),0,Math.sin(n)]})}for(let e=0;e<16;e++){let n=t()*pe,s=t()*3;i.add("clear",me(1.3+t()*1.8,.3,t,5),{p:[Math.cos(n)*s,-1.9+s*.3,Math.sin(n)*s],r:[0,0,-xt/2]})}i.add("silver",re(4.75,.14,8,12),{p:[0,.1,0]}),i.add("core",Et(.62,20,14),{p:[0,4.1,0],s:[1.95,.24,1.95]}),i.add("silver",re(1.3,.1,8,6),{p:[0,4.1,0]}),i.part("orb",[0,0,0],(e,n)=>{e.rotation.y=-n*.11,e.position.y=Math.sin(n*.7)*.15});for(let e=0;e<14;e++){let n=e*pe/14,s=e%2;i.add(s?"clear":"iceM",me(s?1:1.7,s?.2:.32,t,5,.7),{p:[Math.cos(n)*(s?8.5:9),Math.sin(e*1.7)*.4,Math.sin(n)*(s?8.5:9)],r:[0,-n,0],part:"orb"})}return i}}};function r1(){return new Fe({transparent:!0,depthWrite:!1,side:Ln,uniforms:{uT:$n.t,uBlow:{value:0},uFlash:{value:0}},vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vP;uniform float uT,uBlow,uFlash;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){float a=.5,t=0.;for(int i=0;i<4;i++){t+=n(p)*a;p=p*2.1+3.;a*=.5;}return t;}
 void main(){float R=length(vP.xz),a=atan(vP.z,vP.x);float s=a+R*.42;vec2 q=vec2(cos(s),sin(s))*R*.55;float d=fb(q+vP.y*1.7+uT*.05)+.35*fb(q*2.7-uT*.1);d+=.18*cos(s*3.);float m=smoothstep(3.6,5.6,R)*(1.-smoothstep(8.2,11.,R));float al=smoothstep(.55,.95,d*m*1.35)*.34;vec3 c=mix(vec3(.16,.19,.25),vec3(.78,.84,.92),smoothstep(.6,1.05,d))*(.55+.25*vP.y);c+=vec3(.8,.85,1.)*uFlash*smoothstep(.5,0.,abs(fract(a/6.283+floor(uT*3.)*.37)-.5)-.1);gl_FragColor=vec4(c,al*(1.-min(1.,uBlow*2.)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}var Ki=(i,t,e)=>new Je().setFromEuler(new un(i,t,e,"YXZ")),Zn=(i,t,e)=>new Je().setFromUnitVectors(_t(1,0,0),_t(i,t,e).normalize()),an=(i,t,e=0)=>{for(let n=0;n<i;n++){let s=n*pe/i+e;t(Math.cos(s),Math.sin(s),s,n)}},o1={Terra:{flak(){let i=new Wt(.3);i.add("plate",yt([[-3.2,1.1,.6],[-2.6,1.7,.8],[.6,1.8,.8],[2.2,1.1,.6],[3.1,.4,.3]],Ct.ship()),{chunk:1.2}),i.add("trim",ce(1.35,1.5,.5,8,!0),{p:[-.7,.95,0]}),i.add("plate",ce(.95,1.15,.5,8,!0),{p:[-.7,1.35,0]}),i.add("mech",ce(.5,.7,.35,12),{p:[-.7,1.75,0]}),i.add("core",Et(.42,14,10),{p:[-.7,1.95,0],s:[1,.6,1]}),an(6,(t,e,n)=>{i.add("plate",ue(1,.7,.9),{p:[-.7+t*1.95,.35,e*1.95],r:[0,-n,0]}),cr(i,-.7+t*2.05,.72,e*2.05,.82,{yaw:-n,n:2})}),i.mir("win",le(3,.16,.06),{p:[-.6,.15,1.76]}),i.mir("red",ue(1,.36,.08),{p:[1.7,.25,1.25],r:[0,.5,0]});for(let t of[-.75,.75])Ee(i,-3.4,0,t,.38,2.2);return i.mir("lamp",Et(.07,6,5),{p:[2.4,.3,.75]}),i},bomber(){let i=new Wt(.3);for(let t of[-1,1])i.add("plate",yt([[-3.4,.55,.5],[-2.8,.75,.66],[1.4,.62,.55],[3,.3,.28]],Ct.ship()),{p:[0,0,t*1.45],chunk:1.1}),i.add("trim",ue(3.4,.22,.9),{p:[-.8,.6,t*1.45]}),Ee(i,-3.6,0,t*1.45,.42,2.6);i.add("plate",ue(3.4,.7,2.6),{p:[-1.5,.05,0]}),i.add("mech",Se(.46,.4,8.6,16),{p:[1.6,.25,0]});for(let t=0;t<5;t++)i.add(t%2?"trim":"plate",Se(.66,.66,.42,8),{p:[-.6+t*1.25,.25,0]});i.add("mech",Se(.6,.66,.8,12),{p:[5.9,.25,0]}),i.add("core",Se(.34,.34,.06,14),{p:[6.33,.25,0]});for(let t of[-1,1])i.add("core",le(4.6,.07,.07),{p:[2,.62,t*.32]});return i.add("plate",yt([[-1,.5,.3],[.3,.5,.34],[.9,.3,.12]],Ct.cham(.3)),{p:[-1.9,.7,0]}),i.add("glass",le(.6,.16,.7),{p:[-1.1,.86,0]}),i.mir("red",ue(1.1,.4,.06),{p:[.7,.15,2.07]}),i},flag(){let i=new Wt(.26),t=ve(44),e=yt([[-9,1.7,1.2],[-8,2.3,1.6],[-2,2.5,1.75],[3,2.2,1.5],[7,1.4,1.1,-.1],[9.6,.5,.5,-.2],[10.4,.1,.25,-.25]],Ct.ship());i.add("plate",e,{chunk:2}),i.mir("trim",ue(13,.5,.4),{p:[-1.4,.85,2.32]}),i.mir("win",le(12,.4,.1),{p:[-1.6,.2,2.5]}),i.mir("mech",ue(12,.55,.5),{p:[-1.5,-.4,2.3]});for(let n of[-1,1])i.add("plate",yt([[-4.4,.7,.6],[-3.8,.95,.85],[3,.9,.8],[4.6,.4,.4]],Ct.cham(.35)),{p:[-3.2,-.2,n*3.4],chunk:1.6}),i.add("win",le(5,.4,.06),{p:[-3.4,-.1,n*4.34]}),i.add("mech",ue(4,.4,1.2),{p:[-3.2,-.2,n*2.6]}),Ee(i,-7.9,-.2,n*3.4,.62,3.6);for(let[n,s,r,o,a]of[[-4.6,2.2,4.6,1.2,.55],[-4.9,3.1,3.2,.9,.45],[-4.6,3.85,1.8,.66,.36]])i.add("plate",yt([[-r/2,o*.86,a*.8],[r*.3,o,a],[r/2,o*.7,a*.7]],Ct.cham(.3)),{p:[n,s,0]});i.add("win",le(3.4,.18,1.9),{p:[-4.8,3.1,0]}),i.add("glass",le(.5,.22,1.1),{p:[-3.8,3.9,0]}),i.add("mech",ce(.05,.1,2.4,6),{p:[-5.4,5.2,0]}),i.add("lamp",Et(.1,8,6),{p:[-5.4,6.4,0]}),i.add("core",ce(.7,.7,.3,16),{p:[-7.2,1.85,0]});for(let n of[5.6,3,.4])cr(i,n,1.62+(n<5?.14:-.32),0,1.7,{n:3});for(let n of[-7.2,-1.6])i.mir("mech",Se(.12,.1,1.3,8),{p:[n,.1,3],r:[0,-xt/2,0]});for(let n=0;n<8;n++)i.mir("plate",ue(1,.7,.5,.2),{p:[-6.6+n*1.65,.05,2.45]});i.mir("red",ue(1.6,.9,.08),{p:[6.2,.3,1.72],r:[0,.24,0]});for(let[n,s]of[[.5,.8],[.5,-.8],[-.55,.8],[-.55,-.8]])Ee(i,-9.3,n,s,.55,4.2);return la(i,e,60,t,"mech",.42,(n,s)=>s.y>.6&&n.x<6),i},bulwark(){let i=new Wt(.27),t=ve(45);i.add("plate",yt([[-5.4,1.9,.9],[-4.6,2.7,1.2],[1.6,2.8,1.2],[4,1.9,.9],[5.2,1,.5]],Ct.cham(.4)),{chunk:1.8}),i.add("trim",yt([[-4.4,2.1,.3],[1.6,2.2,.3],[3.4,1.4,.2]],Ct.cham(.4)),{p:[0,1.25,0]});for(let e of[-1,1])i.add("plate",yt([[-2.6,.5,1.6],[-1.9,.7,2.1],[1.9,.7,2.1],[2.9,.4,1.4]],Ct.cham(.3)),{p:[-.8,.1,e*3.7],chunk:1.5}),i.add("core",le(3.2,.22,.08),{p:[-.8,.7,e*4.42]}),i.add("core",le(3.2,.22,.08),{p:[-.8,-.5,e*4.42]}),i.add("mech",ue(1.2,.6,1.4),{p:[-.8,0,e*2.8]});i.add("mech",ce(1.7,2,.5,24),{p:[-.8,1.6,0]}),i.add("plate",re(1.75,.2,8,32),{p:[-.8,1.9,0]}),i.add("core",Et(1.35,24,14),{p:[-.8,1.8,0],s:[1,.75,1]}),an(4,(e,n,s)=>i.add("plate",re(1.62,.1,6,16,xt),{p:[-.8,1.8,0],r:Ki(-xt/2,s/2,0),s:[1,1,.8]})),an(4,(e,n,s)=>cr(i,-.8+e*2.9,1.4,n*1.9,1,{yaw:-s,n:2}),xt/4),i.mir("win",le(5,.22,.08),{p:[-2,-.2,2.72]}),i.mir("red",ue(1.2,.7,.08),{p:[3,.2,2.3],r:[0,.35,0]});for(let e of[-1.4,0,1.4])Ee(i,-5.7,0,e,.5,3);return i}},Arida:{flak(){let i=new Wt(.18),t=ve(51);for(let e=0;e<4;e++)i.add(e%2?"bronze":"stone",ce((2.3-e*.5)*1.2,(2.3-e*.5)*1.3,.42,8,!0),{p:[0,-.2+e*.42,0],chunk:e%2?0:1});return i.add("core",Et(.5,18,12),{p:[0,2.05,0]}),i.add("bronze",re(.85,.06,8,32),{p:[0,2.05,0],r:[.5,0,.3]}),an(8,(e,n,s)=>{i.add("stone",yt([[0,.24,.24],[1.7,.15,.15],[2.1,.01,.01]],Ct.cham(.06)),{p:[e*2.35,.1,n*2.35],r:Zn(e,.55,n)}),i.add("bronze",ue(.14,.55,.55),{p:[e*2.6,.25,n*2.6],r:Zn(e,.55,n)}),i.add("turq",le(.08,.18,.8),{p:[e*2.86,-.12,n*2.86],r:[0,-s,0]})}),i.add("bronze",yt([[2.4,.5,.3],[4.2,.02,.02]],Ct.cham(.06))),Ee(i,-2.9,-.1,0,.42,2.2,{ring:"bronze"}),i},bomber(){let i=new Wt(.18),t=ve(52);i.add("stone",yt([[-3.6,.7,.55],[-2.8,.95,.72],[1,.7,.55]],Ct.cham(.12)),{chunk:1});for(let e of[-1,1])i.add("bronze",be([[-2.6,.1,e*.8],[-.4,.5,e*2.2],[2.6,.3,e*1.7],[4.6,.1,e*.85]],.28,.1,8,20)),i.add("turq",me(1,.2,t,4),{p:[4.4,.1,e*.9],r:[0,e*.4,0]});i.add("bronze",re(1.25,.16,10,40),{p:[3.4,.1,0],r:[0,0,xt/2]}),i.add("bronze",re(.95,.1,8,36),{p:[4.3,.1,0],r:[0,0,xt/2]}),i.add("core",Et(.62,20,14),{p:[2.2,.1,0]}),i.add("bronze",yt([[.6,.5,.4],[1.6,.2,.2]],Ct.cham(.1))),i.mir("sail",mn([[-.6,.8],[-1.9,3.2],[-2.6,3.4],[-3.4,.8]],.05,.02,(e,n)=>Math.abs(n)*.14),{uv:.4}),i.add("turq",le(3,.1,.3),{p:[-1.6,.72,0]});for(let e of[-.45,.45])Ee(i,-3.8,0,e,.32,2.4,{ring:"bronze"});return i},flag(){let i=new Wt(.14),t=ve(53);i.add("stone",yt([[-8,1.9,1],[-7,2.4,1.25],[4,1.9,1.05],[6,1.4,.8]],Ct.cham(.12)),{chunk:2}),i.add("bronze",yt([[5.9,1.55,.95],[6.5,1.6,1],[10.5,.05,.05]],Ct.cham(.06)));for(let n of[-6.4,-2.2,3.2])i.add("bronze",ue(.5,2.7,4.7-(n+7)*.08),{p:[n,0,0]});for(let n=0;n<5;n++)i.add("stone",yt([[-3+n*.55,2-n*.36,.28],[3-n*.55,2-n*.36,.28]],Ct.cham(.06)),{p:[-3,1.5+n*.56,0],chunk:1.3}),i.mir("turq",le(5.4-n*1.1,.1,.08),{p:[-3,1.78+n*.56,2.02-n*.36]});i.add("core",Et(.95,24,16),{p:[-3,5.4,0]}),i.add("bronze",re(1.6,.1,8,48),{p:[-3,5.4,0],r:[.4,0,.2]}),i.add("bronze",re(1.95,.07,8,48),{p:[-3,5.4,0],r:[1.4,0,.2]});for(let n of[-1,1])i.add("bronze",be([[-3-1.1*n,4,0],[-3-1.9*n,5,0],[-3-1.2*n,6.7,0],[-3-.3*n,7.3,0]],.18,.05,8,16));let e=(n,s)=>1.1*Math.sin(Mn((Math.abs(s)-2)/8)*xt*.5);i.mir("sail",mn([[4,1.8],[2.4,5],[-1.4,9.4],[-2.6,9.6],[-4,5],[-6.6,1.8]],.08,.03,e),{uv:.22});for(let[n,s]of[[[4,.1,1.8],[-2,1.1,9.6]],[[-6.6,.1,1.8],[-2.3,1.1,9.6]],[[-1.2,.1,1.8],[-2.1,1.15,9.5]]])i.mir("bronze",be([n,[(n[0]+s[0])/2,(n[1]+s[1])/2+.35,(n[2]+s[2])/2],s],.16,.07,7,14));i.mir("turq",le(9,.22,.12),{p:[-1.4,0,2.25],r:[0,.045,0]});for(let n of[1.2,3.6])for(let s of[1,-1])i.add("stone",yt([[0,.32,.32],[1.9,.2,.2],[2.4,.01,.01]],Ct.cham(.05)),{p:[n,1,s],r:[0,0,xt/2]});for(let n of[-1.2,0,1.2])Ee(i,-8.3,0,n,.55,3.8,{ring:"bronze"});return i},dronem(){let i=new Wt(.16),t=ve(54);i.add("stone",yt([[-4.8,1.2,.8],[-3.6,2.2,1.3],[1.6,2.3,1.35],[3.6,1.2,.8]],Ct.ring(10)),{chunk:1.5});for(let e=0;e<4;e++)i.add("bronze",Se(2.42-Math.abs(e-1.4)*.12,2.42-Math.abs(e-1.4)*.12,.28,20),{p:[-3+e*1.5,0,0],s:[1,.6,1]});i.add("bronze",yt([[3.4,1.3,.9],[4,1.3,.9],[5.6,.1,.1]],Ct.cham(.1)));for(let e of[-1,1])for(let n=0;n<4;n++){let s=-2.6+n*1.5;i.add("bronze",ce(.62,.7,.4,6,!0),{p:[s,1.25,e*1.05]}),i.add("core",ce(.42,.42,.1,6),{p:[s,1.46,e*1.05]}),i.add("bronze",be([[s,-.1,e*2.1],[s-.4,.5,e*3.4],[s-.9,-.3,e*4.5]],.2,.03,7,12))}i.add("turq",yt([[-4,.16,.2],[3,.16,.2]],Ct.cham(.2)),{p:[0,1.35,0]}),i.mir("sail",mn([[.8,2],[-1.4,5.2],[-3,5.6],[-3.8,1.8]],.06,.02,(e,n)=>.9+Math.abs(n)*.12),{uv:.3});for(let e of[-.8,.8])Ee(i,-5,0,e,.5,3,{ring:"bronze"});return i},drone(){let i=new Wt(.5);return i.add("bronze",yt([[-1.2,.2,.16],[-.3,.46,.34],[.7,.34,.26],[1.7,.03,.03]],Ct.hex())),i.mir("sail",mn([[.5,.3],[-.7,1.7],[-1.3,1.6],[-1,.3]],.05,.02,(t,e)=>Math.abs(e)*.3),{uv:.7}),i.add("core",Et(.22,10,8),{p:[-.1,.34,0]}),i.add("turq",le(.7,.06,.16),{p:[.7,.24,0]}),i.plume(-1.2,0,0,.18,1.3),i}},Acidus:{flak(){let i=new Wt(.26),t=ve(61);return i.add("shell",sn(1.9,4,.2,2,61,{smooth:!0,sq:[1.15,.7,1.05]}),{chunk:1}),i.add("sac",Et(1.1,18,12),{p:[-.1,.75,0],s:[1.1,.8,1]}),ca(new er(1.9,2),34,t,(e,n)=>{let s=1.1+t()*1.3;i.add("bone",be([[0,0,0],[s*.6,.08,0],[s,.3,.05]],.17,.01,6,7),{p:[e.x*1.05,e.y*.62,e.z],r:new Je().setFromUnitVectors(_t(1,0,0),n)})},(e,n)=>n.y>-.45),an(7,(e,n)=>i.add("glow",Et(.2,8,6),{p:[e*1.5,.75,n*1.4]})),i.mir("eye",Et(.17,8,6),{p:[1.9,.35,.4]}),i.add("flesh",be([[-1.8,0,0],[-2.9,.1,.2],[-4,.5,0]],.4,.04,8,12)),i.plume(-2,-.2,0,.3,1.8),i},bomber(){let i=new Wt(.24),t=ve(62);i.add("sac",sn(1.55,4,.1,1.8,62,{smooth:!0,sq:[1.5,.95,1.15]}),{p:[-1.6,.15,0]});for(let e=0;e<5;e++)i.add("bone",re(1.62-Math.abs(e-1.8)*.22,.13,7,24),{p:[-3.2+e*.8,.15,0],r:[0,0,xt/2],s:[1,.86,1]});i.add("shell",sn(1.1,4,.14,2.4,63,{smooth:!0,sq:[1.2,.8,1]}),{p:[.8,.1,0],chunk:.8}),i.add("shell",yt([[.6,.8,.7],[2,.62,.56],[3.6,.46,.44],[5,.62,.58],[5.5,.4,.38]],Ct.ring(14),{smooth:!0}));for(let e=0;e<4;e++)i.add("flesh",re(.62-.03*e,.12,7,18),{p:[1.6+e*.85,0,0],r:[0,0,xt/2]});i.add("glow",Se(.36,.36,.08,12),{p:[5.5,0,0]}),an(5,(e,n)=>i.add("bone",be([[5,e*.5,n*.5],[5.8,e*.85,n*.85],[6.5,e*.4,n*.4]],.13,.01,6,10))),i.mir("eye",Et(.14,8,6),{p:[1.5,.7,.5]}),i.mir("bone",be([[0,0,.9],[-.8,.6,2.3],[-2.2,.2,3.2]],.2,.02,7,14)),i.add("flesh",be([[-3.8,.1,0],[-5,.2,0],[-6,.8,0]],.4,.03,8,12));for(let e of[-.6,.6])i.plume(-3.8,-.2,e,.26,2);return i},flag(){let i=new Wt(.2),t=ve(64),e=9;for(let n=0;n<e;n++){let s=n/(e-1),r=-7.6+n*1.75,o=1+Math.sin((s*.84+.12)*xt)*1.55;i.add("sac",Et(o*.9,18,12),{p:[r-.85,-.15,0],s:[.75,.8,1]}),i.add("shell",sn(1,4,.13,2.1,n+70,{smooth:!0,fn:(l,c)=>{l.y*=1+.25*Math.max(0,c.y),c.y<-.2&&(l.y*=.6),l.x-=Math.abs(l.z)*.3}}),{p:[r,0,0],s:[1.25,o*.85,o*1.15],chunk:1.4});let a=1.8+Math.sin(s*xt)*2.6;i.mir("bone",be([[r,.1,o*.95],[r-.3,1.1,o+a*.5],[r-1.4,.6,o+a]],.28,.02,7,14)),i.add("bone",be([[r,o*.8,0],[r-.4,o+.9,0],[r-1.3,o+1.5,0]],.26,.015,7,10)),i.mir("glow",Et(.16,8,6),{p:[r+.3,.6,o*1.02]})}i.add("shell",sn(1.9,4,.18,2.3,81,{smooth:!0,sq:[1.35,.75,1.1]}),{p:[7.2,0,0],chunk:1});for(let n=0;n<5;n++)i.mir("eye",Et(.24-n*.03,10,8),{p:[8.8-n*.4,.6+n*.16,.55+n*.3]});i.mir("bone",be([[8.6,-.2,1],[10.4,-.2,2.1],[12.2,-.1,1.5],[12.8,0,.3]],.4,.03,9,20)),i.mir("bone",be([[8.8,-.7,.4],[9.8,-1,.8],[10.7,-1.1,.3]],.2,.02,7,12));for(let n of[-1,0,1])i.add("flesh",be([[-8,0,n*.7],[-10,.3,n*1.4],[-12,1.2,n*2]],.6,.04,9,16));for(let n of[-1,1])i.plume(-8.6,-.3,n*.8,.5,3.4);return i.mir("m_sac",Et(.9,16,12),{p:[-2,1.6,1.4]}),i},spore(){let i=new Wt(.2),t=ve(65);return i.add("m_shell",sn(2.9,4,.2,1.9,82,{smooth:!0,sq:[1.2,.62,1.2],fn:(e,n)=>{n.y>.6&&(e.y-=dn(.6,.95,n.y)*.9)}}),{chunk:1.4}),an(7,(e,n,s,r)=>{i.add("m_sac",Et(.95,16,12),{p:[e*2.3,1+r%2*.3,n*2.3],s:[1,1.2,1]}),i.add("m_flesh",ce(.3,.55,.8,9),{p:[e*2.3,2.1+r%2*.3,n*2.3]}),i.add("m_glow",Et(.26,8,6),{p:[e*2.3,2.5+r%2*.3,n*2.3]})}),i.add("m_sac",Et(1.4,20,14),{p:[0,1.2,0]}),i.add("m_glow",Et(.5,12,8),{p:[0,2.5,0]}),an(10,(e,n,s)=>{let r=(t()-.5)*1.6,o=2.6+t()*1.6;i.add("m_flesh",be([[e*2.8,-.2,n*2.8],[e*4-n*.5,-.5+r*.3,n*4+e*.5],[e*(2.8+o)-n*.9,r,n*(2.8+o)+e*.9]],.36,.03,8,16))},.2),i.mir("m_eye",Et(.22,8,6),{p:[3.1,.4,.7]}),i.plume(-3.4,-.2,0,.5,2.6),i}},Gemma:{flak(){let i=new Wt(.16),t=ve(71);i.add("gem",sn(1.35,1,.12,1.6,71),{}),an(9,(e,n,s,r)=>{i.add(r%3?"gem":"ice",me(2.1+t()*.8,.38,t),{p:[e*.7,.2,n*.7],r:Zn(e,.35+.35*(r%2),n)})});for(let e=0;e<4;e++)i.add("deep",me(1.5+t(),.32,t),{p:[t()-.5,.7,t()-.5],r:Zn(t()-.5,1.4,t()-.5)});return i.add("gold",re(1.75,.08,8,9),{p:[0,.1,0]}),i.add("gem",me(3.2,.42,t),{p:[.6,0,0]}),i.add("glow",Et(.22,8,6),{p:[-1.8,0,0]}),i.plume(-1.9,0,0,.28,1.8),i},bomber(){let i=new Wt(.18),t=ve(72);i.add("gem",yt([[-3.6,.25,.25],[-2.6,.95,.8],[.4,.8,.7],[2.4,.4,.4],[3,.05,.05]],Ct.hex()),{chunk:1});for(let e of[-1,1])i.add("ice",yt([[-1.6,.2,.3],[-.8,.4,.5],[4.6,.22,.26],[6,.02,.02]],[[1,.1],[.4,1],[-.5,.9],[-1,-.1],[-.3,-.9],[.6,-.8]]),{p:[.6,.05,e*1.35]});i.add("deep",me(3.4,.4,t),{p:[-2,.6,0],r:[0,0,.3]}),an(6,(e,n)=>i.add("gold",me(.8,.09,t,4),{p:[3.4,e*.75,n*.75]})),i.add("gold",re(.8,.07,8,6),{p:[3.3,0,0],r:[0,0,xt/2]}),i.add("glow",Et(.34,12,8),{p:[3.6,0,0]}),i.mir("gem",me(2.6,.36,t),{p:[-1.8,0,.6],r:Zn(-.6,.1,1)});for(let e of[-1,1])i.plume(-3.4,0,e*.4,.26,2.2);return i},flag(){let i=new Wt(.12),t=ve(73),e=[[1,.12],[.55,.95],[-.45,1],[-1,.2],[-.6,-.85],[.5,-1]];i.add("gemM",yt([[-8,.6,.5],[-6.4,1.9,1.6],[0,2.3,1.95],[5,1.6,1.4],[11,.05,.06]],e),{chunk:1.8}),i.add("deep",me(8,.95,t),{p:[-6,1.4,.5],r:[0,-.08,.2]}),i.add("deep",me(6.6,.8,t),{p:[-5.4,-1.4,-.4],r:[0,.1,-.14]});for(let n=0;n<8;n++){let s=-6+n*1.55,r=3.6+Math.sin((n+1)/9*xt)*3.6;i.mir(n%2?"ice":"gemM",me(r,.62+.12*(n%3),t),{p:[s,.1,1.2],r:Ki(0,-xt/2-.5+n*.08,.1+.12*(n%2))})}for(let n=0;n<8;n++)i.add(n%2?"deep":"gemM",me(2.4+t()*2.6*Math.sin((n+1)/9*xt),.55,t),{p:[-5.4+n*1.25,1.2,(t()-.5)*.9],r:[0,0,xt/2+.5-n*.08]});an(12,(n,s,r,o)=>i.add(o%2?"ice":"deep",me(1.5,.26,t),{p:[3+Math.sin(o*2.4)*.7,n*3.9,s*3.9],r:[r,0,.15]})),i.add("gold",re(2.35,.13,8,6),{p:[4,0,0],r:[0,0,xt/2]}),i.add("gold",re(2.5,.13,8,6),{p:[-5,0,0],r:[0,0,xt/2]}),i.add("core",Et(.7,16,10),{p:[-1,2.2,0]});for(let n of[-.9,.9])i.add("glow",Et(.4,10,8),{p:[-7.6,0,n]}),i.plume(-7.6,0,n,.5,3.8);return i},prism(){let i=new Wt(.12),t=ve(74);return i.add("gemM",new Vo(2.6,0).toNonIndexed(),{s:[1.1,1.25,1.1]}),i.add("gold",re(3.1,.12,8,8),{r:[0,xt/8,0]}),an(8,(e,n,s,r)=>i.add(r%2?"ice":"gem",me(2.7,.46,t),{p:[e*3.1,0,n*3.1],r:Zn(e,.05,n)})),an(6,(e,n,s,r)=>i.add("deep",me(1.4,.26,t),{p:[e*4.6,1+r%2*.6,n*4.6],r:Zn(-n,.4,e)}),.3),i.add("core",Et(.5,12,8),{p:[0,3.5,0]}),i.add("gem",me(2.6,.5,t),{p:[4.4,0,0]}),i.plume(-4,0,0,.5,2.8),i}},Electrum:{flak(){let i=new Wt(.26);return i.add("chrome",new qi([[.01,-1],[1.3,-.8],[2.3,-.1],[2.3,.2],[1.5,.7],[.01,.9]].map(t=>new ht(...t)),36).toNonIndexed(),{chunk:1}),i.add("coil",ce(1.15,1.15,.6,28),{p:[0,1,0],uv:.6}),i.add("brass",re(2.35,.16,8,40),{p:[0,.05,0]}),i.add("chrome",Et(.6,18,12),{p:[0,1.75,0]}),an(8,(t,e,n)=>{i.add("ceram",Se(.16,.2,.7,10),{p:[t*2.6,.15,e*2.6],r:Zn(t,.25,e)}),i.add("chrome",Et(.26,12,8),{p:[t*3.15,.3,e*3.15]})}),i.add("brass",yt([[1.8,.5,.3],[3.6,.3,.2],[4.3,.05,.05]],Ct.cham(.3))),i.add("arc",Et(.16,8,6),{p:[4.3,0,0]}),Ee(i,-2.7,0,0,.42,2.2,{ring:"brass"}),i},bomber(){let i=new Wt(.24),t=Ct.ring(22);i.add("chrome",yt([[-3.8,.7,.6],[-3,.95,.85],[-.4,.9,.8],[.4,.5,.5]],t),{chunk:1});for(let e of[-1,1])i.add("chrome",ue(7.6,.32,.3),{p:[2.4,.1,e*.62]}),i.add("brass",ue(7,.1,.42),{p:[2.3,.32,e*.62]});for(let e=0;e<6;e++)i.add("coil",re(.82,.17,8,24),{p:[.6+e*.95,.1,0],r:[0,0,xt/2],uv:.6});i.add("arc",le(6,.1,.12),{p:[2.6,.1,0]}),i.add("arc",Et(.3,12,8),{p:[6.2,.1,0]}),i.mir("chrome",Et(.55,16,12),{p:[-2.4,.2,1.75]}),i.mir("coil",Se(.34,.34,1.4,16),{p:[-2.4,.1,1.15],r:[0,xt/2,0],uv:.6}),i.add("win",le(1.4,.14,.9),{p:[-1.6,.85,0]});for(let e of[-.42,.42])Ee(i,-4,0,e,.34,2.4,{ring:"brass"});return i},flag(){let i=new Wt(.18),t=Ct.ring(28);i.add("chrome",yt([[-8,1.2,1.1],[-7,1.8,1.6],[4.6,1.8,1.6],[6.4,1.3,1.2],[8,.5,.5]],t),{chunk:2});for(let e=0;e<7;e++){let n=-6+e*1.7;i.add("coil",Se(2.15,2.15,.8,30),{p:[n,0,0],uv:.4,s:[1,.92,1]});for(let s of[-1,1])i.add("brass",Se(2.36,2.36,.13,30),{p:[n+s*.47,0,0],s:[1,.92,1]})}for(let e=0;e<4;e++){let n=-5+e*3;for(let s=0;s<3;s++)i.add("ceram",ce(.62-s*.08,.62-s*.08,.13,18),{p:[n,2.3+s*.34,0]});i.add("ceram",ce(.32,.42,1.3,12),{p:[n,2.5,0]}),i.add("chrome",Et(.62,18,12),{p:[n,3.65,0]})}for(let e of[-1,1])i.add("brass",ue(13,.5,.4),{p:[-1,0,e*2.4]}),i.add("win",le(11,.24,.06),{p:[-1,0,e*2.62]}),i.add("chrome",yt([[-4,.4,.4],[-3.2,.7,.7],[2,.6,.6],[3,.2,.2]],t),{p:[-4,-.2,e*3.9]}),i.add("coil",Se(.86,.86,1.6,20),{p:[-4.4,-.2,e*3.9],uv:.5}),i.add("mech",ue(1.2,.4,1.4),{p:[-4,-.1,e*3]}),Ee(i,-8.2,-.2,e*3.9,.5,3.2,{ring:"brass"}),i.add("chrome",yt([[0,.32,.32],[4,.18,.18],[4.4,.03,.03]],Ct.ring(12)),{p:[6.6,0,e*.9]});return i.add("brass",re(.95,.13,8,30),{p:[10.2,0,0],r:[0,0,xt/2]}),i.add("arc",Et(.45,14,10),{p:[10.4,0,0]}),i.add("brass",yt([[-1.8,.7,.35],[1.4,.8,.4],[2.2,.4,.15]],Ct.cham(.3)),{p:[4.6,1.8,0]}),i.add("win",le(1.8,.2,1.66),{p:[4.4,1.86,0]}),an(3,(e,n)=>Ee(i,-8.5,e*.7,n*.7,.5,4,{ring:"brass"})),i},dynamo(){let i=new Wt(.2);i.add("chrome",yt([[-4.6,.8,.7],[-3.8,1.2,1],[3,1.2,1],[4.4,.7,.6],[5.6,.1,.1]],Ct.ring(22)),{chunk:1.4}),i.add("coil",re(3.1,.55,14,60),{p:[-.3,.2,0],uv:.6}),an(10,(t,e,n)=>i.add("brass",re(.74,.12,8,20),{p:[-.3+t*3.1,.2,e*3.1],r:Ki(xt/2,-n,0)})),an(4,(t,e,n)=>{i.add("mech",ue(2.4,.3,.4),{p:[-.3+t*1.8,.2,e*1.8],r:[0,-n,0]}),i.add("ceram",ce(.28,.4,.9,12),{p:[-.3+t*3.1,1.1,e*3.1]}),i.add("chrome",Et(.5,16,10),{p:[-.3+t*3.1,1.85,e*3.1]})},xt/4);for(let t=0;t<4;t++)i.add("ceram",ce(1.05-t*.12,1.05-t*.12,.16,22),{p:[-.3,1.15+t*.36,0]});i.add("coil",ce(.55,.6,1.6,20),{p:[-.3,1.9,0],uv:.6}),i.add("chrome",Et(.95,22,14),{p:[-.3,3.2,0]}),i.add("arc",re(1.25,.08,6,30),{p:[-.3,3.2,0]});for(let t of[-.6,.6])Ee(i,-4.9,0,t,.42,2.8,{ring:"brass"});return i}},Vulcania:{flak(){let i=new Wt(.24),t=ve(91);return i.add("rock",sn(2,3,.22,1.8,91,{sq:[1.25,.62,1.1]}),{chunk:1}),i.add("iron",re(2.05,.22,8,24),{p:[0,.1,0],s:[1.15,1,1.05]}),an(7,(e,n,s)=>{i.add("iron",ce(.32,.46,1.3,10),{p:[e*1.55,1.1,n*1.4],r:ha(_t(e*.55,1,n*.55).normalize())}),i.add("glow",ce(.24,.24,.08,10),{p:[e*1.9,1.72,n*1.75],r:ha(_t(e*.55,1,n*.55).normalize())})}),i.add("lava",Et(.8,14,10),{p:[0,1.05,0],s:[1,.6,1]}),i.add("iron",yt([[1.9,.8,.5],[2.6,.9,.55],[3.6,.2,.4]],Ct.cham(.25))),Ee(i,-2.6,0,0,.5,2.2,{ring:"iron"}),i},bomber(){let i=new Wt(.22),t=ve(92);i.add("rock",sn(1.7,3,.2,1.9,92,{sq:[1.5,.75,1.05]}),{p:[-1.8,0,0],chunk:1});for(let e=0;e<4;e++)i.add("iron",Se(1.02-e*.08,1.02-e*.08,.4,14),{p:[.2+e*1.2,.15,0]});i.add("iron",Se(.86,.62,5.6,14),{p:[2.4,.15,0]}),i.add("iron",Se(.7,1,1,14),{p:[5.4,.15,0]}),i.add("glow",Se(.68,.68,.08,14),{p:[5.9,.15,0]});for(let e of[-1,1])i.add("lava",le(4,.16,.1),{p:[2.2,.35,e*.78]}),i.add("rock",sn(.8,2,.3,2,93+e,{sq:[1.6,.7,.8]}),{p:[-1.6,-.1,e*1.7]}),i.add("iron",ue(1.4,.5,.9),{p:[-1.2,0,e*1.2]}),Ee(i,-4,0,e*.8,.42,2.4,{ring:"iron"});return i.add("iron",ce(.3,.45,1.2,10),{p:[-2.4,1.5,0]}),i.add("glow",ce(.24,.24,.06,10),{p:[-2.4,2.1,0]}),i},flag(){let i=new Wt(.17),t=ve(94),e=(s,r,o,a,l)=>i.add("rock",yt([[s,l*.86,l*.86],[s+.1,l,l],[r-.2,l,l],[r,l*.84,l*.84]],Ct.hex()),{p:[0,o,a],chunk:1.8}),n=.92;for(let s=-3;s<=3;s++)for(let r=-2;r<=2;r++){let o=s*n*1.53,a=(r+(s&1?.5:0))*n*1.732,l=Math.hypot(o*.72,a*1.15);l>3||e(-7.4+l*.5+t(),6.6-l*1.35+t()*1.2,a,o,n*1.02)}i.add("lava",yt([[-7,2.3,1.6],[5,2,1.5]],Ct.ring(12)));for(let s of[-5.4,-1.2,3])i.add("iron",yt([[s-.4,4-Math.max(0,s)*.25,2.9-Math.max(0,s)*.2],[s+.4,4-Math.max(0,s)*.25,2.9-Math.max(0,s)*.2]],Ct.cham(.32)));i.add("iron",yt([[5.8,1.9,1.5],[6.9,2.2,1.8],[8,1.6,1.4],[10.6,.2,1.7,-.1]],Ct.cham(.25))),i.add("glow",le(2,.2,3.4),{p:[7,.3,0]});for(let s=0;s<5;s++){let r=-3.6+s*1.7;i.mir("iron",Se(.6,.46,1.5,12),{p:[r,.1,4],r:[0,-xt/2,0]}),i.mir("glow",Et(.36,8,6),{p:[r,.1,4.75],s:[1,1,.4]})}for(let[s,r]of[[-4.4,2.4],[-3,3],[-6.2,1.8]])i.add("iron",ce(.42,.7,r,12),{p:[s,2.7+r/2,0]}),i.add("glow",ce(.34,.34,.1,12),{p:[s,2.75+r,0]}),i.eng.push([s,2.9+r,0,.4,1]);for(let[s,r]of[[.7,1.3],[.7,-1.3],[-.9,0]])Ee(i,-8,s,r,.75,4.4,{ring:"iron"});return i},magma(){let i=new Wt(.18),t=ve(95);i.add("rock",sn(3,4,.2,1.7,95,{sq:[1.35,.62,1.1],fn:(e,n)=>{n.y>.75&&(e.y-=dn(.75,.97,n.y)*1.1)}}),{chunk:1.4}),i.add("lava",ce(1.25,1.25,.14,20),{p:[0,1.15,0]}),i.add("glow",ce(.6,.6,.1,16),{p:[0,1.2,0]});for(let e of[-1,1])for(let n=0;n<4;n++){let s=-2.7+n*1.7;i.add("iron",be([[s,.2,e*2.4],[s+.3,1.1,e*3.9],[s+.4,-1.1,e*5]],.36,.16,7,12)),i.add("iron",Et(.42,10,8),{p:[s+.3,1,e*3.8]}),i.add("lava",be([[s,.9,e*1.1],[s,.75,e*2],[s+.1,.2,e*2.7]],.14,.1,6,8))}return i.add("iron",yt([[3,1.5,.9],[4,1.7,1],[4.8,1.1,.8]],Ct.cham(.25))),i.add("iron",Se(.9,.75,2.2,14),{p:[5.4,.1,0]}),i.add("iron",re(.86,.16,8,20),{p:[6.4,.1,0],r:[0,0,xt/2]}),i.add("glow",Se(.62,.62,.08,14),{p:[6.4,.1,0]}),Ee(i,-4.3,0,.9,.5,2.6,{ring:"iron"}),Ee(i,-4.3,0,-.9,.5,2.6,{ring:"iron"}),i}},Procella:{flak(){let i=new Wt(.24);return i.add("slate",new qi([[.01,-.7],[1.2,-.6],[1.9,0],[1.5,.5],[.01,.6]].map(t=>new ht(...t)),30).toNonIndexed(),{chunk:1}),an(6,(t,e,n)=>{let s=Vr(3.2,.7,0,1.05,14);i.add("blade",mn(s,.1,.04,(r,o)=>Math.max(0,Math.hypot(r,o)-1.6)*.2),{r:[0,-n,0]}),i.add("edge",be([1,5,9,13].map(r=>[s[r][0],Math.max(0,3.2-1.6)*.2+.03,s[r][1]]),.05,.02,5,14),{r:[0,-n,0]})}),i.add("mech",ce(.9,1.05,.4,22),{p:[0,.65,0]}),an(9,(t,e,n)=>i.add("pale",ue(.7,.04,.22),{p:[t*.5,.9,e*.5],r:Ki(.5,-n,0)})),i.add("glow",Et(.24,10,8),{p:[0,1,0]}),i.add("slate",yt([[1.2,.6,.4],[3,.3,.2],[4.4,.02,.02]],Ct.ship())),i.add("chev",le(.7,.05,.14),{p:[2.2,.4,0]}),Ee(i,-2.1,0,0,.4,2.4),i},bomber(){let i=new Wt(.22);i.add("slate",yt([[-3.8,.5,.45],[-3,.85,.75],[.4,.8,.7],[2,.45,.42]],Ct.ship()),{chunk:1});for(let n of[-1,1])i.add("slate",yt([[-1,.16,.4],[4.6,.12,.24],[6.2,.02,.03]],Ct.cham(.3)),{p:[1.4,0,n*.55]}),i.add("chev",le(5,.05,.07),{p:[3.6,.32,n*.55]});i.add("glow",le(5.6,.12,.14),{p:[3.6,0,0]}),i.add("glow",Et(.3,10,8),{p:[6.6,0,0]});let t=(n,s)=>Math.pow(Math.max(0,Math.abs(s)-.6),1.5)*.18,e=Vr(3.4,1.05,.15,1.9,18,-3,.1);i.mir("blade",mn(e,.12,.05,t)),i.mir("edge",be([1,5,10,14,17].map(n=>[e[n][0],t(0,e[n][1])+.02,e[n][1]]),.06,.02,6,18)),i.add("win",le(.9,.1,.6),{p:[-.4,.74,0]});for(let n of[-.45,.45])Ee(i,-4,0,n,.34,2.8);return i},flag(){let i=new Wt(.16),t=ve(103),e=yt([[-8.6,.9,.8],[-7.4,1.5,1.35],[-1.6,1.6,1.45],[4.4,1.1,1],[9,.35,.35],[11.6,.03,.03]],Ct.ship());i.add("slate",e,{chunk:2});for(let[n,s,r]of[[3,1.35,.1],[-1,1.9,.2],[-4.8,1.7,.16],[-7,1.1,.05]]){let o=(l,c)=>Math.pow(Math.max(0,Math.abs(c)-1),1.45)*.13,a=Vr(3*s,.95*s,.15,2.1,20,n-1.6*s,.9-.45*s);i.mir("blade",mn(a,.18,.07,o)),i.mir("edge",be([1,5,10,15,19].map(l=>[a[l][0],o(0,a[l][1])+.04,a[l][1]]),.1,.03,6,22))}for(let n=0;n<9;n++)for(let s of[-1,1])i.add("chev",le(.9,.06,.2),{p:[-4+n*1.1,1.48-Math.max(0,n-4)*.12,s*.3],r:[0,s*.85,0]});for(let n of[-5.6,-2.6])i.add("mech",ce(1,1.2,.4,26),{p:[n,1.5,0]}),an(10,(s,r,o)=>i.add("pale",ue(.76,.05,.28),{p:[n+s*.52,1.8,r*.52],r:Ki(.5,-o,0)})),i.add("glow",Et(.22,8,6),{p:[n,1.9,0]});i.add("slate",yt([[-1.6,.6,.35],[.9,.66,.5],[2.3,.15,.1]],Ct.cham(.3)),{p:[1.6,1.35,0]}),i.add("win",le(1.6,.18,1.36),{p:[1.2,1.5,0]});for(let n of[-1,1])i.add("slate",yt([[-2.8,.6,.6],[-1.6,.85,.85],[1.6,.7,.7],[2.4,.4,.4]],Ct.ring(18)),{p:[-6.6,-.2,n*2.3]}),Ee(i,-9.5,-.2,n*2.3,.6,4.6);return Ee(i,-8.9,0,0,.6,4.8),i},tempest(){let i=new Wt(.18);return i.add("slate",new qi([[.01,-1.4],[1.6,-1],[2.6,-.2],[2.6,.3],[2.1,.7],[.01,.5]].map(t=>new ht(...t)),40).toNonIndexed(),{chunk:1.4}),i.add("mech",re(2,.18,8,40),{p:[0,.7,0]}),an(12,(t,e,n)=>i.add("pale",mn([[.4,-.1],[1.85,-.32],[1.9,.16],[.4,.1]],.05,.015),{p:[0,.72,0],r:Ki(.5,-n,0)})),i.add("glow",Et(.5,14,10),{p:[0,.95,0]}),an(5,(t,e,n)=>{let s=[],r=[];for(let l=0;l<=18;l++){let c=l/18,h=c*1.4,u=2.5+c*3.1,d=.75*Math.sin(xt*Math.pow(c*.93+.07,.55))+.02;s.push([Math.cos(h)*(u+d*.5),Math.sin(h)*(u+d*.5)]),r.push([Math.cos(h)*(u-d*.5),Math.sin(h)*(u-d*.5)])}let a=(l,c)=>Math.pow(Math.max(0,Math.hypot(l,c)-2.4),1.4)*.13;i.add("blade",mn(s.concat(r.reverse()),.14,.05,a),{r:[0,-n,0]}),i.add("chev",be([2,6,10,14,17].map(l=>[s[l][0],a(...s[l])+.03,s[l][1]]),.06,.02,6,20),{r:[0,-n,0]})}),i.add("slate",yt([[1.8,.8,.5],[4,.4,.3],[6.2,.02,.02]],Ct.ship())),i.plume(-2.6,-.2,.7,.4,3),i.plume(-2.6,-.2,-.7,.4,3),i}},Gelida:{flak(){let i=new Wt(.24),t=ve(111);return i.add("ice",sn(1.8,2,.22,1.7,111,{sq:[1.2,.6,1.05]}),{chunk:1}),an(9,(e,n,s,r)=>i.add(r%3?"ice":"blue",me(1.9+t()*.8,.34,t,5),{p:[e*1.1,.3,n*1],r:Zn(e,.75,n)})),i.add("silver",re(1.75,.1,8,8),{p:[0,.1,0],s:[1.15,1,1]}),i.add("core",Et(.4,12,8),{p:[0,1.05,0]}),i.add("ice",me(3,.5,t,5),{p:[1.1,0,0]}),Ee(i,-2.4,0,0,.4,2,{ring:"silver"}),i},bomber(){let i=new Wt(.2),t=ve(112);i.add("ice",yt([[-3.8,.4,.4],[-3,1.05,.85],[.2,.9,.75],[1.6,.4,.4]],[[1,.28],[.62,.85],[.1,1],[-.55,.9],[-1,.3],[-.72,-.5],[-.15,-1],[.6,-.62]]),{chunk:1});for(let e of[-1,1])i.add("clear",yt([[-.6,.24,.34],[4,.2,.26],[5.6,.02,.02]],Ct.hex()),{p:[1,.05,e*.62]});for(let e=0;e<4;e++)i.add("silver",re(.95-.05*e,.08,8,6),{p:[.9+e*1.2,.05,0],r:[0,0,xt/2]});i.add("core",Se(.16,.16,5,10),{p:[3,.05,0]}),i.add("glow",Et(.28,10,8),{p:[5.8,.05,0]}),i.mir("blue",me(2.4,.36,t,5),{p:[-1.8,0,.7],r:Zn(-.7,.15,1)});for(let e=0;e<3;e++)i.add("ice",me(1.3+e*.3,.28,t,5),{p:[-2.9+e*.8,.6,0],r:[0,0,xt/2+.3]});for(let e of[-.42,.42])Ee(i,-4,0,e,.32,2.4,{ring:"silver"});return i},flag(){let i=new Wt(.14),t=ve(113),e=[[1,.28],[.62,.85],[.1,1],[-.55,.9],[-1,.3],[-.72,-.5],[-.15,-1],[.6,-.62]];i.add("iceM",yt([[-8,1,.9],[-6.8,2.1,1.6,.1],[-3,2.5,2,.15],[2,2.1,1.7],[6,1.3,1.1,-.1],[11,.05,.08,-.3]],e),{chunk:1.8}),i.add("blue",yt([[-6,1,.6,-1.6],[-1,1.4,1.1,-1.9],[5,.6,.5,-1.3]],[[1,.4],[-1,.4],[-.5,-.6],[0,-1],[.5,-.7]]));for(let n=0;n<7;n++){let s=-6+n*1.75,r=3.4+Math.sin((n+1)/8*xt)*3;i.mir("iceM",me(r,.66,t,5),{p:[s,0,1.4],r:Ki(0,-xt/2-.4,.1)}),i.mir("blue",me(r*.6,.44,t,5),{p:[s+.9,-.3,1.3],r:Ki(0,-xt/2-.2,-.25)})}for(let[n,s,r]of[[-4.6,3.6,.8],[-3.2,5.4,.95],[-1.7,3.8,.75],[-6,2.5,.6],[-.2,2.4,.6],[1.2,1.6,.5]])i.add("iceM",me(s,r,t,6),{p:[n,1.3,(t()-.5)*.8],r:[0,0,xt/2+.1]});i.add("silver",re(1.15,.12,8,6),{p:[-3.2,3.2,0]}),i.add("silver",yt([[5,1.75,1.5],[5.6,1.75,1.5]],Ct.hex())),i.add("silver",yt([[-5.6,2.5,2],[-5,2.6,2.1]],Ct.hex())),i.add("core",Et(.65,14,10),{p:[.4,1.75,0],s:[1.8,.7,1]});for(let n of[-1,0,1])Ee(i,-8.3,0,n,.55,4,{ring:"silver"});return i},glacier(){let i=new Wt(.16),t=ve(114);i.add("iceM",sn(2.9,2,.24,1.7,114,{sq:[1.35,.6,1.15]}),{chunk:1.4});for(let e of[-1,1])i.add("iceM",yt([[-2.6,.5,1.2],[-1,.8,1.9],[2.2,.7,1.7],[3.6,.2,.6]],Ct.cham(.3)),{p:[.6,.1,e*3.1],r:[0,e*.12,0],chunk:1.3}),i.add("silver",ue(.4,3,.3),{p:[.8,.1,e*3.9]});for(let e=0;e<7;e++)i.add(e%2?"blue":"iceM",me(1.6+t()*2,.5,t,6),{p:[(t()-.5)*3.4-.6,.9,(t()-.5)*2.4],r:Zn((t()-.5)*.5,1,(t()-.5)*.5)});i.add("core",Et(.7,14,10),{p:[.2,1.5,0],s:[1.3,.7,1]});for(let e=0;e<5;e++)i.add("blue",me(2.4,.5,t,5),{p:[3,e%2*.4-.2,(e-2)*.75],r:Zn(1,.05,(e-2)*.16)});for(let e of[-1,1])Ee(i,-4,0,e,.5,2.8,{ring:"silver"});return i}}};function a1(i,t={}){let e={t:0,calm:!1,scale:1,dpr:1,q:"",full:!1,shots:!0},n=new Uo({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=zr,n.toneMappingExposure=1.12,n.shadowMap.type=vc,n.info.autoReset=!1;let s=new Ks,r=new zn,o=new Xi(-1,1,1,-1,1,1e3),a=new Cn;s.add(r);let l=new Br("#fff",3.9),c=new Br("#88aaff",1),h=_t(-.6,.62,.2).normalize(),u=_t(1,1,1),d=_t(.12,.12,.13);l.shadow.mapSize.set(2048,2048),l.shadow.bias=-6e-4,s.add(l,l.target,c),c.position.set(.7,-.25,-.9);let f=new Yi(1,t.lite?64:96,t.lite?40:64),g=new Yi(1.09,64,48),v=new Fr(1.35,2.3,160,1),m=new Yi(1,64,32),p=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,t=0.;for(int i=0;i<6;i++){t+=n3(p)*a;p=p*2.03+1.7;a*=.5;}return t;}float rg(vec3 p){float a=.5,t=0.;for(int i=0;i<5;i++){t+=(1.-abs(n3(p)*2.-1.))*a;p=p*2.1+3.1;a*=.5;}return t;}
vec2 wo(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),o=vec3(h3(i+g),h3(i+g+31.),h3(i+g+57.));float d=length(g+o-f);if(d<a){b=a;a=d;}else b=min(b,d);}return vec2(a,b);}`,M=new Fe({side:Tn,depthWrite:!1,uniforms:{a:{value:_t()},b:{value:_t()},c:{value:_t()},sc:{value:_t()},sd:{value:_t()},env:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,c,sc,sd;uniform float env;${p}void main(){vec3 p=normalize(d);vec3 w=p+.35*vec3(fb(p*2.+4.),fb(p*2.+9.),fb(p*2.+14.));float n1=smoothstep(.42,.86,fb(w*2.1)),n2=smoothstep(.45,.85,fb(w*2.9+11.)),du=smoothstep(.44,.72,fb(w*4.2+23.));
 vec3 k=vec3(.004,.006,.012)+a*n1*.62+b*n2*n1*.8+c*pow(n2,2.)*.42;k*=1.-du*.78;float mu=max(0.,dot(p,sd));k+=sc*(pow(mu,mix(7000.,900.,env))*14.+pow(mu,60.)*.22+pow(mu,8.)*.05);
 if(env<.5){for(float s=0.;s<3.;s++){vec3 g=p*(90.+s*85.),i=floor(g);float r=h3(i+s*7.);if(r>.985-.004*s){vec3 o=vec3(h3(i+3.),h3(i+5.),h3(i+8.))*.6+.2;float q=length(fract(g)-o);float m=pow(h3(i+12.),6.)*4.+.25;k+=mix(vec3(.7,.82,1.),vec3(1.,.86,.7),h3(i+20.))*smoothstep(.1,0.,q)*m*(1.-du*.5);}}}
 else{k*=2.2;k+=sc*smoothstep(.86,.97,dot(p,sd))*5.;k+=vec3(.55,.68,.9)*smoothstep(.55,.9,p.y)*.55;k+=b*2.*smoothstep(.8,.97,dot(p,normalize(vec3(.8,.05,-.6))))*2.5;float gb=sin(p.x*8.+1.)*sin(p.y*7.+1.)*sin(p.z*8.+2.);k+=mix(sc,b*3.+.4,.5)*smoothstep(.55,.72,gb)*3.2;k+=vec3(.05,.06,.08);}
 gl_FragColor=vec4(k,1.);}`}),b=new Ks;b.add(new Ve(new Yi(50,32,16),M));let _=new Js(n),P=null,R=new Fe({uniforms:{ty:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform int ty;${p}
 vec3 pal(float t,vec3 a,vec3 b,vec3 c){return t<.5?mix(a,b,t*2.):mix(b,c,t*2.-1.);}
 void main(){float th=u.x*6.28318,ph=(u.y-.5)*3.14159;vec3 p=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));float la=abs(p.y);vec3 k;float e=0.;vec3 w=p+.12*vec3(fb(p*4.),fb(p*4.+7.),fb(p*4.+13.));float n=fb(w*2.6),f=fb(w*11.),cl=smoothstep(.5,.72,fb(vec3(w.x*3.,w.y*6.,w.z*3.)+fb(w*7.)));
 if(ty==0){float l=smoothstep(.5,.53,n+(f-.5)*.12);k=mix(mix(vec3(.01,.045,.12),vec3(.02,.16,.24),smoothstep(.4,.51,n)),pal(smoothstep(.5,.75,n+f*.15-.06),vec3(.045,.085,.03),vec3(.2,.17,.1),vec3(.36,.33,.29)),l);k=mix(k,vec3(.8,.86,.92),smoothstep(.8,.9,la+f*.12));k=mix(k,vec3(.85),cl*.85);e=l*(1.-cl)*smoothstep(.6,.85,n3(p*150.))*smoothstep(.45,.65,n3(p*16.))*smoothstep(.4,.6,n3(p*5.));}
 else if(ty==1){float du=.5+.5*sin((p.y*40.+f*9.+p.x*14.));float r=rg(w*3.);k=pal(n*.7+f*.35,vec3(.2,.075,.03),vec3(.52,.24,.09),vec3(.8,.52,.27));k*=.82+du*.2;k*=1.-.55*smoothstep(.74,.86,r);k=mix(k,vec3(.88,.84,.78),smoothstep(.88,.95,la+f*.08));k=mix(k,vec3(.75,.5,.3),cl*.3);}
 else if(ty==2){float s=smoothstep(.54,.44,n);k=pal(f,vec3(.05,.07,.02),vec3(.14,.15,.04),vec3(.26,.24,.07));k=mix(k,vec3(.11,.27,.02),s);e=s*(.12+f*.4);k=mix(k,vec3(.5,.5,.14),cl*.7);e*=1.-cl*.8;}
 else if(ty==3){vec2 v=wo(w*6.);float c=smoothstep(.1,.0,v.y-v.x);k=pal(f*.6+v.x*.5,vec3(.12,.03,.17),vec3(.4,.12,.4),vec3(.75,.42,.72));vec2 v2=wo(w*17.);k*=.6+v2.x*.8;e=c*.5;}
 else if(ty==4){float y=p.y*8.+fb(vec3(p.x*2.,p.y*9.,p.z*2.))*1.8;float q=fb(vec3(y*1.3,f*1.4,0.));k=pal(q,vec3(.35,.17,.06),vec3(.72,.43,.18),vec3(.95,.8,.56));k*=.85+.3*f;}
 else if(ty==5){float r=rg(w*3.4),c=smoothstep(.8,.94,r)*smoothstep(.36,.6,n);k=vec3(.05,.042,.04)*(.5+f*1.6);e=c;k+=vec3(.05,.02,.01)*smoothstep(.6,.9,r);}
 else if(ty==6){float sx=.6;vec2 sp=vec2(th-3.6,(ph+.3)*1.7);float sd=length(sp);float tw=exp(-sd*2.2)*4.;vec3 q=vec3(p.x*2.2,p.y*9.+tw*sin(atan(sp.y,sp.x)*1.+sd*14.)*.7,p.z*2.2);float z=fb(q+fb(q*2.3)*1.1);k=pal(z*1.15-.1,vec3(.16,.2,.28),vec3(.58,.55,.5),vec3(.95,.88,.68));k=mix(k,vec3(.95,.78,.36),smoothstep(.42,.05,sd)*.6);k*=.8+f*.4;}
 else{float r=rg(w*2.7);k=pal(n*.8+f*.3,vec3(.22,.3,.52),vec3(.55,.66,.86),vec3(.9,.94,1.));k=mix(k,vec3(.05,.09,.36),smoothstep(.78,.9,r));k=mix(k,vec3(.52,.42,.8),smoothstep(.5,.7,n3(w*3.+5.))*.3);k=mix(k,vec3(.95),cl*.4);}
 gl_FragColor=vec4(k,e);}`}),I=new Ks;I.add(new Ve(new Li(2,2),R));let D={};function w(T){if(D[T])return D[T].texture;let C=D[T]=new vn(t.lite?1024:2048,t.lite?512:1024,{type:Dn,generateMipmaps:!0,minFilter:Ai,wrapS:Xs,anisotropy:4});return R.uniforms.ty.value=T,n.setRenderTarget(C),n.render(I,a),n.setRenderTarget(null),C.texture}let y=["#ff9a50","#000","#8aff20","#ff70f0","#000","#ff5a10","#000","#000"],U=["#5aa8ff","#ff9a5a","#b0e040","#e070ff","#ffb060","#ff5020","#cfd8e8","#8fa8ff"],V=new Fe({uniforms:{m:{value:null},sd:{value:_t()},sc:{value:_t()},at:{value:new se},gl:{value:new se},uT:$n.t},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 n,w;uniform sampler2D m;uniform vec3 sd,sc,at,gl;uniform float uT;void main(){vec2 q=vec2(u.x+uT*.0008,u.y);vec4 k=texture2D(m,q);vec3 v=normalize(cameraPosition-w),N=normalize(n);float l0=dot(k.rgb,vec3(.33)),lx=dot(texture2D(m,q+vec2(.0007,0.)).rgb,vec3(.33)),ly=dot(texture2D(m,q+vec2(0.,.0014)).rgb,vec3(.33));vec3 t=normalize(cross(vec3(0,1,0),N)),b=cross(N,t);vec3 M=normalize(N+(t*(l0-lx)+b*(l0-ly))*1.6);
 float d=dot(M,sd),g=dot(N,sd);float li=smoothstep(-.08,.9,d)*smoothstep(-.2,.12,g);vec3 c=k.rgb*sc*li*1.05;c+=mix(vec3(0.),k.rgb,.012);c+=gl*k.a*k.a*1.3*(1.-.8*li);float f=pow(1.-max(0.,dot(v,N)),3.);c+=at*f*smoothstep(-.25,.6,g)*.55;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),G=new Fe({side:Tn,transparent:!0,depthWrite:!1,blending:Ii,uniforms:{sd:V.uniforms.sd,at:V.uniforms.at},vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 n,w;uniform vec3 sd,at;void main(){float f=max(0.,-dot(normalize(cameraPosition-w),normalize(n)));f=pow(smoothstep(0.,.42,f),2.6);gl_FragColor=vec4(at*f*smoothstep(-.35,.6,dot(normalize(n),sd))*.6,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),q=new Fe({side:Ln,transparent:!0,depthWrite:!1,uniforms:{sd:V.uniforms.sd,sc:V.uniforms.sc,pc:{value:_t()},pr:{value:1}},vertexShader:"varying vec3 o,w;void main(){o=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 o,w;uniform vec3 sd,sc,pc;uniform float pr;${p}void main(){float r=length(o.xy);float b=n3(vec3(r*26.,0.,0.))*.6+n3(vec3(r*90.,3.,0.))*.4;float a=smoothstep(1.35,1.42,r)*(1.-smoothstep(2.2,2.3,r))*smoothstep(.2,.6,b)*(1.-.9*smoothstep(.02,0.,abs(r-1.86)));vec3 q=pc-w;float s=dot(q,sd);float sh=s>0.?1.:smoothstep(pr*.96,pr*1.02,length(q-sd*s));if(s>0.)sh=smoothstep(pr*.96,pr*1.02,length(q-sd*s));sh=dot(w-pc,sd)>0.?1.:sh;gl_FragColor=vec4(mix(vec3(.2,.13,.07),vec3(.5,.4,.27),b)*sc*(.08+.92*sh),a*.8);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});class et{constructor(C,N,F){this.n=C,this.c=0;let z=new Yo;z.setAttribute("position",new Me([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),z.setIndex([0,1,2,0,2,3]),this.at=Object.entries(F).map(([dt,$])=>{let tt=new Vn(new Float32Array(C*$),$);return tt.setUsage(kr),z.setAttribute(dt,tt),tt}),z.instanceCount=0,this.g=z,this.m=new Ve(z,N),this.m.frustumCulled=!1,this.m.renderOrder=6,s.add(this.m)}push(...C){if(this.c>=this.n)return;let N=this.c++;this.at.forEach((F,z)=>F.array.set(C[z],N*F.itemSize))}end(){this.g.instanceCount=this.c;for(let C of this.at)C.clearUpdateRanges(),C.addUpdateRange(0,this.c*C.itemSize),C.needsUpdate=!0;this.c=0}}let Y={transparent:!0,depthWrite:!1,blending:_c,blendSrc:yc,blendDst:Ar,blendEquation:Ti},lt=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>`,W=new et(t.lite?1200:2400,new Fe({...Y,uniforms:{mw:{value:1}},vertexShader:"uniform float mw;attribute vec3 a,b;attribute vec4 c;attribute float w;varying vec4 vc;varying vec2 u;void main(){float W=max(w,mw);vc=c;vc.a*=mix(1.,w/W,.4);u=vec2(position.x,position.y);vec3 p=mix(a,b,position.y*.5+.5),d=normalize(b-a+1e-5),s=normalize(cross(d,cameraPosition-p));p+=s*position.x*W+d*position.y*W*.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec4 vc;varying vec2 u;void main(){float x=min(1.,abs(u.x));float co=smoothstep(.32,.05,x),h=pow(1.-x,2.4);h*=smoothstep(1.,.85,abs(u.y));vec3 k=vc.rgb*vc.rgb*h*.75+mix(vc.rgb,vec3(1.),.55)*co*1.7;gl_FragColor=vec4(k*vc.a,0.);${lt}}`}),{a:3,b:3,c:4,w:1}),it=new et(t.lite?2200:4600,new Fe({...Y,vertexShader:"attribute vec3 p;attribute vec4 c,q;varying vec4 vc,vq;varying vec2 u;void main(){vc=c;vq=q;u=position.xy;float s=sin(q.y),o=cos(q.y);vec4 v=viewMatrix*vec4(p,1.);v.xy+=mat2(o,s,-s,o)*position.xy*q.x;gl_Position=projectionMatrix*v;}",fragmentShader:`varying vec4 vc,vq;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){float r=length(u);if(r>1.)discard;float a=vc.a;if(vq.z<.5){float g=pow(max(0.,1.-r),2.6);gl_FragColor=vec4(vc.rgb*g*a*1.5,0.);}
 else if(vq.z<2.5){vec2 q=u*1.7+vq.y*9.;float f=n(q)*.55+n(q*2.3+4.)*.3+n(q*5.1)*.15;float d=smoothstep(1.,.15,r+(f-.5)*1.1);if(vq.z<1.5){float t=clamp(d*1.5-vq.w*1.15,0.,1.);vec3 k=mix(vc.rgb*.18,vc.rgb*1.6,smoothstep(.05,.5,t));k=mix(k,vec3(.8,.7,.5)+vc.rgb*.8,smoothstep(.72,1.1,t));gl_FragColor=vec4(k*d*a*(.07+.33*t),d*min(1.,a)*(.62+.25*vq.w));}else{gl_FragColor=vec4(vc.rgb*(.6+f*.7)*d*a*.6,d*a*.6);}}
 else if(vq.z<3.5){float g=smoothstep(.1,0.,abs(r-.85))*a;gl_FragColor=vec4(vc.rgb*g*1.2,0.);}else if(vq.z>4.5){float g=(pow(r,7.)*.75+.07)*smoothstep(1.,.93,r)*(.93+.07*sin(u.y*16.+vq.y));gl_FragColor=vec4(vc.rgb*g*a,0.);}else{float g=exp(-abs(u.x)*22.)*pow(max(0.,1.-abs(u.y)),2.)+exp(-abs(u.y)*22.)*pow(max(0.,1.-abs(u.x)),2.)+pow(max(0.,1.-r),5.);gl_FragColor=vec4(vc.rgb*g*a*1.6,0.);}${lt}}`}),{p:3,c:4,q:4}),Tt=[],Bt=[],oe=[],At=Math.random,J=(T=1)=>_t(At()-.5,At()-.5,At()-.5).multiplyScalar(T*2),bt=T=>{let C=new se(T);return[C.r,C.g,C.b]},ft=(T,C,N,F,z,dt,$,tt=1,Ut=1)=>{Tt.length<(t.lite?700:2200)&&Tt.push({p:T.clone(),v:C,k:N,s:F,g:z,l:dt,t:0,c:$,a:tt,d:Ut,r:At()*6.3,w:(At()-.5)*1.2})},pt=(T,C)=>oe.push([e.t+T,C]),Gt=(T,C,N,F,z,dt={})=>Bt.push({a:T.clone(),b:C.clone(),c:N,w:F,l:z,t:0,...dt}),ae={Terra:[1,.62,.25],Arida:[1,.72,.28],Acidus:[.55,1,.12],Gemma:[1,.35,.95],Electrum:[.62,.75,1],Vulcania:[1,.36,.06],Procella:[1,.86,.35],Gelida:[.55,.72,1]};function Yt(T,C,N,F,z,dt=.14,$=9){let tt=T.clone(),Ut=C.clone().sub(T),It=Ut.length();for(let te=1;te<=$;te++){let Pt=T.clone().addScaledVector(Ut,te/$);te<$&&Pt.add(J(It*dt*.5)),Gt(tt,Pt,N,F,z,{fl:1}),At()<.25&&te<$&&Gt(Pt,Pt.clone().add(J(It*.12)),N,F*.55,z*.7,{fl:1}),tt=Pt}}function xe(T,C,N,F=0){let z=Array.isArray(N)?N:ae[N],dt=F?t.lite?14:26:t.lite?4:8;ft(T,_t(),0,C*2.6,C*1.2,.22,z.map($=>$*.7+.12),F?.8:1),F&&ft(T,_t(),3,C*.8,C*4.2,.7,z,.4);for(let $=0;$<dt;$++)ft(T.clone().add(J(C*(F?.95:.6))),J(C*(F?2.2:1.4)),1,C*(.4+At()*.5),C*(1+At()),.5+At()*(F?1.3:.5),N==="Terra"||N==="Arida"?[1,.34,.05]:z.map(tt=>tt*tt*1.1+.02),F?.7:.85,.97);if(F)for(let $=0;$<10;$++)ft(T.clone().add(J(C)),J(C*.7),2,C*.8,C*1.6,1.5+At()*1.5,N==="Gelida"?[.4,.48,.6]:[.028,.024,.024],.5,.98);for(let $=0;$<dt*1.4;$++){let tt=J(1).normalize().multiplyScalar(C*(3+At()*6));ft(T,tt,0,C*.13,0,.5+At()*.8,z,1.6,.985)}}function st(T,C,N,F){ft(T.clone().addScaledVector(C,N*.3),_t(),4,N*2.2,0,.09,[1,.85,.6],1.2),ft(T.clone().addScaledVector(C,N*.4),C.clone().multiplyScalar(N*2),1,N*.4,N*1.4,.28,F,1),ft(T.clone().addScaledVector(C,N*.5),C.clone().multiplyScalar(N*1.4),2,N*.4,N*1.5,.9,[.12,.12,.13],.4)}function vt(T,C,N,F,z,dt){let $=ae[T],tt=F.clone().sub(C),Ut=tt.length(),It=tt.clone().normalize(),te=Pt=>pt(Pt,()=>dt?dt(F):xe(F,z*.45,T));if(T==="Terra"){st(C,N,z*.7,$);let Pt=Ut/(75*Math.max(.5,z));Gt(C,C,$,.13*z,Pt,{sh:[C.clone(),F.clone()],len:2.8*z}),te(Pt)}else if(T==="Arida"){for(let Pt=0;Pt<8;Pt++){let ie=J(z*1.6);ft(C.clone().add(ie),ie.multiplyScalar(-2.4),0,z*.16,0,.4,$,1.2)}pt(.32,()=>{Gt(C,F,$,.34*z,.5),Gt(C,F,[1,.95,.7],.12*z,.5),ft(C,_t(),0,z*2.4,0,.5,$,1),te(.05)})}else if(T==="Acidus"){let Pt=Ut/(34*Math.max(.5,z));for(let ie=0;ie<3;ie++){let Ke=F.clone().add(J(z*.6));Tt.push({p:C.clone(),v:Ke.clone().sub(C).divideScalar(Pt),k:1,s:z*(.34-ie*.07),g:0,l:Pt,t:-ie*.05,c:$,a:1.5,d:1,r:0,w:4,tr:1,ts:z})}ft(C,N.clone().multiplyScalar(z*2),2,z*.3,z*1.3,.7,[.18,.32,.03],.6),te(Pt)}else if(T==="Gemma")ft(C,_t(),4,z*2.2,0,.35,$,1),pt(.12,()=>{let Pt=C.clone().lerp(F,.55);Gt(C,Pt,[1,.75,1],.16*z,.45),[[1,.3,.4],[1,.85,.3],[.3,1,.7],[.35,.6,1],[.85,.35,1]].forEach((ie,Ke)=>Gt(Pt,F.clone().add(_t(0,(Ke-2)*.5*z,(Ke-2)*.35*z)),ie,.13*z,.45)),ft(Pt,_t(),4,z*2,0,.4,$,1),te(.04)});else if(T==="Electrum")Yt(C,F,$,.09*z,.32,.07,20),pt(.07,()=>Yt(C,F,$,.06*z,.22,.08,20)),ft(C,_t(),0,z*1.6,0,.2,$,1),te(.03),pt(.1,()=>Yt(F,F.clone().add(J(z*3)),$,.07*z,.2,.2,6));else if(T==="Vulcania"){for(let Pt=0;Pt<20;Pt++)pt(Pt*.03,()=>{let ie=.34+Ut/(40*Math.max(.5,z));ft(C,It.clone().multiplyScalar(Ut/ie*.95).add(J(z*1.1)),1,z*.2,z*(1.5+At()),ie,[1,.33,.05],.95),Pt%3==0&&ft(C,It.clone().multiplyScalar(Ut/ie).add(J(z*2)),0,z*.12,0,ie*1.2,[1,.6,.2],1.6)});te(.5)}else if(T==="Procella"){let Pt=Ut/(110*Math.max(.5,z));for(let ie=0;ie<2;ie++)pt(ie*.08,()=>{Gt(C,C,$,.14*z,Pt,{sh:[C.clone(),F.clone()],len:3.6*z}),ft(C,_t(),4,z*1.2,0,.08,$,1)});At()<.35&&pt(Pt,()=>Yt(F.clone().add(_t(0,5*z,0)),F,[.8,.88,1],.1*z,.22,.16,7)),te(Pt)}else{let Pt=Ut/(48*Math.max(.5,z));Gt(C,C,[.65,.82,1],.17*z,Pt,{sh:[C.clone(),F.clone()],len:1.5*z});for(let ie=0;ie<4;ie++)ft(C,N.clone().multiplyScalar(z*(1+At()*2)).add(J(z*.5)),2,z*.25,z*1.1,.8,[.38,.46,.6],.45);for(let ie=0;ie<8;ie++)pt(Pt*ie/8,()=>ft(C.clone().lerp(F,ie/8),J(z*.4),0,z*.09,0,.8,[.7,.85,1],1.2));pt(Pt,()=>{for(let ie=0;ie<5;ie++)ft(F,J(z*1.2),2,z*.3,z*1.1,.9,[.45,.54,.7],.5)}),te(Pt)}}function L(T){let C=oe.filter(N=>N[0]<=e.t);oe=oe.filter(N=>N[0]>e.t);for(let N of C)N[1]();for(let N of Bt){N.t+=T;let F=N.t/N.l;if(!(F>=1))if(N.sh){let[z,dt]=N.sh,$=z.distanceTo(dt),tt=F*$;W.push([...z.clone().lerp(dt,Math.max(0,tt-N.len)/$)],[...z.clone().lerp(dt,tt/$)],[...N.c,1.5],[N.w])}else{if(N.fl&&!e.calm&&Math.sin(N.t*170)>.82)continue;W.push([...N.a],[...N.b],[...N.c,(1-F)*1.5],[N.w*(N.fl?1:1-.4*F)])}}Bt=Bt.filter(N=>N.t<N.l);for(let N of Tt){if(N.t+=T,N.t<0)continue;let F=N.t/N.l;if(F>=1)continue;N.p.addScaledVector(N.v,T),N.d<1&&N.v.multiplyScalar(Math.pow(N.d,T*60)),N.r+=N.w*T,N.tr&&At()<.6&&ft(N.p,J(N.ts*.3),0,N.ts*.16,0,.45,N.c,.8);let z=N.k===2?Math.sin(Math.min(1,F*3)*xt/2)*(1-F):N.k===1?1-F*F:1-F;it.push([N.p.x,N.p.y,N.p.z],[...N.c,N.a*z],[N.s+N.g*F,N.r*(N.k===4?0:1),N.k,F])}Tt=Tt.filter(N=>N.t<N.l)}let mt=Object.fromEntries(Object.entries({Terra:"#58b8ff",Arida:"#ffb050",Acidus:"#8cff28",Gemma:"#ff6fe0",Electrum:"#ffb868",Vulcania:"#ff7020",Procella:"#a8d4ff",Gelida:"#9cc8ff"}).map(([T,C])=>[T,bt(C)])),Dt={},Mt=(T,C)=>((C==="cruiser"||C==="fighter"?ys[T][C]:(o1[T]||{})[C])||ys[T].fighter).call(ys[T]),Xt=T=>Dt[T]||(Dt[T]={mats:ys[T].mats(),geo:{},mother:null});function Rt(T,C){let N=Xt(T);if(N.geo[C])return N.geo[C];Wt.only="flat";let F=Mt(T,C);Wt.only="";let z=new ri;for(let te of Object.values(F.P))for(let[Pt,ie]of Object.entries(te.m))if(Pt!=="plume")for(let Ke of ie){Ke.g.computeBoundingBox();let je=Ke.g.boundingBox.clone();je.min.add(_t(...te.pivot)),je.max.add(_t(...te.pivot)),z.union(je)}let dt=z.getSize(_t()),$=Math.max(dt.x,dt.z*.82),tt=F.flat(),Ut=F.flat($*.13),It=(z.max.x+z.min.x)/2;return N.geo[C]={mid:tt,lo:Object.keys(Ut).length?Ut:tt,k:1/$,cx:It,eng:F.eng,h:z.max.y/$}}let A=new Set;class S{constructor(C,N){this.rc=C,this.ty=N,this.M=Xt(C),this.G=Rt(C,N),this.cap=0,this.n=0,this.lod="",this.im=[],this.grow(N==="fighter"||N==="drone"?48:16)}grow(C){this.cap=C;for(let dt of this.im)r.remove(dt),dt.dispose();this.im=[];let N=this.bl,F=this.sd;this.bl=new Vn(new Float32Array(C),1),this.sd=new Vn(new Float32Array(C),1),N&&(this.bl.array.set(N.array),this.sd.array.set(F.array)),this.bl.setUsage(kr),this.sd.setUsage(kr);let z=this.mx;this.mx=new Vn(new Float32Array(C*16),16),z&&this.mx.array.set(z.array),this.mx.setUsage(kr),this.w={};for(let dt of["mid","lo"])this.w[dt]=Object.fromEntries(Object.entries(this.G[dt]).map(([$,tt])=>{let Ut=new nn;for(let It in tt.attributes)Ut.setAttribute(It,tt.attributes[It]);return Ut.setAttribute("iBlow",this.bl),Ut.setAttribute("iSeed",this.sd),[$,Ut]}));for(let dt of Object.keys(this.G.mid)){let $=new Qs(this.w.mid[dt],this.M.mats[dt],1);$.instanceMatrix=this.mx,$.frustumCulled=!1,$.count=0,$.userData.mn=dt,dt==="plume"&&($.renderOrder=4),$.castShadow=dt!=="plume",$.receiveShadow=dt!=="plume",r.add($),this.im.push($)}this.lod=""}push(C,N,F){this.n>=this.cap&&this.grow(this.cap*2),C.toArray(this.mx.array,this.n*16),this.bl.array[this.n]=N,this.sd.array[this.n]=F,this.n++}end(C){if(C!==this.lod){this.lod=C;for(let F of this.im){let z=this.w[C][F.userData.mn];F.userData.off=!z,z&&(F.geometry=z)}}let N=this.n;for(let F of this.im)F.count=F.userData.off?0:N,F.visible=F.count>0;if(N)for(let F of[this.mx,this.bl,this.sd])F.clearUpdateRanges(),F.addUpdateRange(0,N*F.itemSize),F.needsUpdate=!0;this.n=0}free(){for(let C of this.im)r.remove(C),C.dispose();for(let C of Object.values(this.w))for(let N of Object.values(C))N.dispose()}}function X(T){if(T.isShaderMaterial){let N=T.clone();return N.uniforms.uT=$n.t,N}let C=new Or;return C.copy(T),C.userData={u:{...T.userData.u,uBlow:{value:0}}},C.onBeforeCompile=N=>{T.onBeforeCompile(N),Object.assign(N.uniforms,C.userData.u)},C.customProgramCacheKey=T.customProgramCacheKey,C}function ot(T){let C=Xt(T);if(!C.mother){let N=ys[T].mother();C.mother={kit:N,src:N.build(C.mats,!t.lite)}}return C.mother}let gt=11.4;function at(T){let C=ot(T),N=new zn,F=C.src.userData.parts.map(dt=>{let $=dt.g.clone();return $.position.copy(dt.g.position),N.add($),{g:$,anim:dt.anim}}),z={};return N.traverse(dt=>{if(dt.isMesh){let $=dt.material;dt.material=z[$.uuid]||(z[$.uuid]=X($)),$.isShaderMaterial&&(dt.renderOrder=4)}}),N.scale.setScalar(gt),r.add(N),{g:N,parts:F,rc:T,kit:C.kit,mats:Object.values(z),alert:0,aim:-xt/2,s:gt,ty:"mother",dead:0,ghost:0}}let Jt=(T,C)=>T.g.localToWorld(_t(...C));function Nt(T,C){for(let N of T.mats){let F=N.isShaderMaterial?N.uniforms:N.userData.u;F.uBlow&&(F.uBlow.value=C)}}function qt(T,C){if(T.ghost!==C){T.ghost=C;for(let N of T.mats)N.isShaderMaterial||(N.transparent=!!C,N.opacity=C?.24:1,N.depthWrite=!C,N.needsUpdate=!0);T.g.traverse(N=>{N.isMesh&&(N.castShadow=!C&&!N.material.isShaderMaterial)})}}let Ce={Terra:[[.6,.8,1],.05,10,0],Arida:[[1,.75,.4],.085,90,.4],Acidus:[[.6,1,.15],.13,44,-.5],Gemma:[[1,.6,1],.12,34,0],Electrum:[[1,.8,.5],.07,18,0],Vulcania:[[1,.42,.08],.12,80,1.4],Procella:[[.8,.87,1],.08,44,0],Gelida:[[.85,.92,1],.085,100,-.35]};function St(T,C){let[N,F,z,dt]=Ce[T.rc],$=T.s,tt=T.g.position,Ut=t.lite?z*.4:z;for(let It=0;It<Ut;It++){let te=It*2.39996+C*(.12+Le(It,1,1)*.2),Pt=(C*.09*(1+Le(It,2,1))+Le(It,3,1))%1,ie=(T.rc==="Vulcania"?2+Pt*8:5.5+Le(It,4,1)*6)*$,Ke=(T.rc==="Vulcania"?3+Pt*7:(Le(It,5,1)-.5)*5+dt*(Pt-.5)*6)*$,je=Math.sin(Pt*xt)*(.5+.5*Math.sin(C*3+It));it.push([tt.x+Math.cos(te)*ie,tt.y+Ke,tt.z+Math.sin(te)*ie],[...N,je*1.3],[F*$*(1.2+Le(It,6,1)),0,T.rc==="Gemma"&&It%4===0?4:0,0])}}function Kt(T,C,N){if(e.calm)return;let F=T.kit.arcs,z=T.s;if(T.rc==="Electrum"&&F.length&&At()<N*9){let dt=Ut=>Array.isArray(Ut)?Jt(T,Ut):(()=>{let It=Ut.a-C*Ut.w;return Jt(T,[Math.cos(It)*Ut.R,Ut.y,Math.sin(It)*Ut.R])})(),$=At()*F.length|0,tt=$===0?1+(At()*(F.length-1)|0):0;Yt(dt(F[$]),dt(F[tt]),[.6,.74,1],.18*z,.2,.13,12)}if(T.rc==="Procella"){let dt=T.storm===void 0?T.storm=T.mats.find($=>$.uniforms&&$.uniforms.uFlash)||null:T.storm;if(dt){let $=dt.uniforms.uFlash;if($.value*=Math.exp(-N*7),At()<N*.8){$.value=1.6;let tt=At()*pe;Yt(Jt(T,[Math.cos(tt)*5,.3,Math.sin(tt)*5]),Jt(T,[Math.cos(tt+.9)*9,.2,Math.sin(tt+.9)*9]),[.85,.9,1],.14*z,.24,.17,10)}}}}function de(T){let C=new zn,N=V.clone(),F=N.uniforms;F.uT=$n.t,F.m.value=w(T),F.at.value=new se(U[T]),F.gl.value=new se(y[T]),F.sd.value=h,F.sc.value=u;let z=G.clone();if(z.uniforms.sd.value=h,z.uniforms.at.value=F.at.value,C.add(new Ve(f,N),new Ve(g,z)),C.children[1].renderOrder=1,T===4){let dt=q.clone();dt.uniforms.sd.value=h,dt.uniforms.sc.value=u;let $=new Ve(v,dt);$.rotation.set(-1.15,.3,0),$.renderOrder=2,C.add($),C.userData.ring=dt}return C.userData.m=N,C}let fe=null,Qt={};function Ie(T){if(!fe){let dt=pn("moon",()=>pi((tt,Ut,It)=>{let te=ln(tt,Ut,8,201,5),Pt=ln(tt,Ut,48,202,2),ie=0;for(let[je,Qe]of[[5,203],[11,207]]){let Ge=Di(tt,Ut,je,Qe)[0]*(je>5?1.5:1.15);ie+=Ge<.36?-(1-Math.pow(Ge/.36,2))*.9:Ge<.5?.35*(1-(Ge-.36)/.14):0}It.h=te*1.4+ie+Pt*.2;let Ke=.62+te*.5+ie*.16;It.c=[.36*Ke,.335*Ke,.31*Ke],It.ro=.94,It.me=0},2.6)),$=pn("gold",()=>pi((tt,Ut,It)=>{let te=ln(tt,Ut,8,211,5),[Pt,ie]=Di(tt+(te-.5)*.1,Ut,9,212),Ke=ln(tt,Ut,40,213,2),je=dn(.55,.72,te+(Ke-.5)*.3);It.h=te*1.5+je*.5+(ie-Pt)*.3;let Qe=.6+te*.6;It.c=je>.4?[.95*Qe,.66*Qe,.22*Qe]:[.33*Qe,.25*Qe,.17*Qe],It.ro=je>.4?.3:.88,It.me=je>.4?1:.1},2.6));fe=[Re({...dt,roughness:1,rim:[.05,.07,.1]}),Re({...$,metalness:1,roughness:1,inn:ar(214,5,.07),innCol:[1,.55,.08],innHot:[1,.8,.4],innScale:.02,innDepth:3,innAmt:.32,rim:[.22,.13,.03]})]}let C=T.rich>1,N=new Wt(.02);N.add("m",sn(1,t.lite?4:6,C?.16:.13,C?2.2:1.7,Math.round(T.seed)%97,{smooth:!0}),{uv:.55});let F=new Ve(Object.values(N.flat())[0],fe[C?1:0]);F.castShadow=F.receiveShadow=!0;let z=new zn;return z.add(F),z.userData.me=F,r.add(z),z}let _e=null;function Xe(T){if(!_e){Wt.only="flat";let F=new Wt(.35);F.add("steel",re(1.42,.07,8,60)),F.add("steel",re(1.42,.035,6,60),{p:[0,.16,0]});for(let z=0;z<6;z++){let dt=z*pe/6,$=Math.cos(dt),tt=Math.sin(dt);z%2?(F.add("steel",ue(.34,.2,.3),{p:[$*1.42,0,tt*1.42],r:[0,-dt,0]}),F.add("steel",ce(.05,.08,.3,8),{p:[$*1.42,.22,tt*1.42]}),F.add("lit",Et(.05,8,6),{p:[$*1.42,.4,tt*1.42]})):(F.add("steel",ue(.52,.34,.5,.2),{p:[$*1.44,.02,tt*1.44],r:[0,-dt,0]}),F.add("win",le(.54,.09,.36),{p:[$*1.44,.06,tt*1.44],r:[0,-dt,0]}),F.add("steel",ce(.13,.17,.16,12),{p:[$*1.44,.26,tt*1.44]}),F.add("lit",ce(.09,.09,.04,12),{p:[$*1.44,.36,tt*1.44]}),F.add("steel",Se(.03,.03,.42,6),{p:[$*1.14,0,tt*1.14],r:[0,-dt,0]}))}Wt.only="",_e=F.flat()}let C=new zn,N=Un(T,3.2);for(let[F,z]of Object.entries(_e)){let dt=new Ve(z,F==="lit"?N:F==="win"?ut():nt());dt.castShadow=dt.receiveShadow=!0,C.add(dt)}return r.add(C),C}let B=null,Ft=null,nt=()=>B||(B=Re({...pn("mech2",()=>Qi({seed:78,min:18,base:[.46,.49,.53],vary:.2,seam:.35,me:.7,ro:.45,wear:.4})),metalness:1,roughness:1})),ut=()=>Ft||(Ft=Re({...pn("tW",()=>aa({seed:5,col:[1,.86,.6],lit:.55})),emissive:"#fff",emissiveIntensity:2.4,metalness:1,roughness:1})),kt=null,Ht=null;function ye(){if(!kt){Wt.only="flat";let C=new Wt(.25),N=ve(140);for(let F=0;F<3;F++)for(let z=0;z<7;z++)C.add("ice",me(1.4+N()*1.8,.34+N()*.2,N,6,.3),{p:[(N()-.5)*.9,-.2,(F-1)*1.8+(N()-.5)*1.5],r:Zn((N()-.5)*.6,1,(N()-.5)*.6)});Wt.only="",kt=C.flat().ice,Ht=Xt("Gelida").mats.iceM}let T=new Ve(kt,Ht);return T.castShadow=!0,r.add(T),T}let rn=new Fe({transparent:!0,depthWrite:!1,uniforms:{uT:$n.t},side:Ln,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT;${p}
 void main(){float r=length(p),a=atan(p.y,p.x);if(r>1.)discard;float s=a*1.+5./(r+.18)-uT*(.9/(r+.25));float d=fb(vec3(cos(s)*r*5.,sin(s)*r*5.,r*3.));d*=smoothstep(1.,.55,r)*smoothstep(.27,.36,r);float dop=.65+.55*cos(a-.6);vec3 k=mix(vec3(.9,.28,.95),vec3(1.,.62,.22),smoothstep(.75,.4,r));k=mix(k,vec3(1.,.95,.85),smoothstep(.45,.3,r));vec3 c=k*pow(d,1.5)*5.*dop;c+=vec3(1.,.86,.7)*2.6*exp(-pow((r-.3)*46.,2.))*(.6+.4*dop);float hole=smoothstep(.305,.285,r);float al=max(hole,min(1.,d*1.5));gl_FragColor=vec4(c*(1.-hole),al*smoothstep(1.,.8,r));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),bn=new Fe({transparent:!0,depthWrite:!1,blending:Ii,uniforms:{uT:$n.t,c:{value:new se},k:{value:1}},vertexShader:"varying vec3 n,o;void main(){o=normalize(position);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n,o;uniform vec3 c;uniform float k,uT;void main(){float f=pow(1.-abs(n.z),2.4);vec2 q=vec2(atan(o.z,o.x)*6.,asin(clamp(o.y,-1.,1.))*7.);q.x+=mod(floor(q.y),2.)*.5;vec2 g=abs(fract(q)-.5);float l=smoothstep(.42,.5,max(g.x,g.y));float w=.5+.5*sin(o.y*9.-uT*3.);gl_FragColor=vec4(c*(f*1.1+l*.16*w+.035)*k,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),ze=T=>new Fe({transparent:!0,depthWrite:!1,blending:T?Ii:Vi,uniforms:{uT:$n.t},vertexShader:"attribute vec4 c;attribute vec2 k;varying vec4 vc;varying vec2 p,vk,pw;void main(){vc=c;vk=k;p=position.xz;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);pw=q.xz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec4 vc;varying vec2 p,vk,pw;uniform float uT;${p}void main(){float r=length(p);if(r>1.)discard;float a;vec3 c=vc.rgb;
 if(vk.x<.5){a=smoothstep(.93,.965,r)*smoothstep(1.,.975,r)*.8+.2*vk.y*smoothstep(1.,.1,r);}
 else if(vk.x<1.5){vec2 q=pw*(vk.y>1.?.02:.032);float n=fb(vec3(q,uT*.12)),v=pow(1.-abs(n*2.-1.),5.),h=clamp(v*1.4+.25*n,0.,1.);a=smoothstep(1.,.35,r+(n-.5)*.6);c=mix(vec3(.05,.012,.004),c*(1.+2.*v)+vec3(1.,.42,.08)*v*v*.7,h);a*=.35+.6*h;}
 else if(vk.x<2.5){float n=fb(vec3(p*2.4+vec2(uT*.05,0.),uT*.09));a=smoothstep(1.,.3,r+(n-.5)*.9)*(.35+n);c*=.5+n;}
 else{float an=atan(p.y,p.x)+uT*vk.y+4.*r;float n=fb(vec3(cos(an)*r*3.4,sin(an)*r*3.4,uT*.1));a=smoothstep(1.,.5,r)*smoothstep(.0,.25,r)*smoothstep(.34,.75,n);c*=.45+n;}
 gl_FragColor=vec4(c,a*vc.a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});class Nn{constructor(C,N,F){let z=new Li(2,2).rotateX(-xt/2);this.n=C,this.i=0,this.c=new Vn(new Float32Array(C*4),4),this.k=new Vn(new Float32Array(C*2),2),z.setAttribute("c",this.c),z.setAttribute("k",this.k),this.m=new Qs(z,ze(N),C),this.m.frustumCulled=!1,this.m.renderOrder=F,r.add(this.m)}push(C,N,F,z,dt,$,tt=0,Ut=1){if(this.i>=this.n)return;let It=this.i++,te=this.m.instanceMatrix.array,Pt=It*16;te.fill(0,Pt,Pt+16),te[Pt]=z,te[Pt+5]=1,te[Pt+10]=z,te[Pt+15]=1,te[Pt+12]=C,te[Pt+13]=N,te[Pt+14]=F,this.c.array.set([dt[0],dt[1],dt[2],$],It*4),this.k.array[It*2]=tt,this.k.array[It*2+1]=Ut}end(){this.m.count=this.i,this.m.visible=this.i>0,this.m.instanceMatrix.needsUpdate=this.c.needsUpdate=this.k.needsUpdate=!0,this.i=0}}let In=new Nn(1200,!0,2),ji=new Nn(60,!1,1),Ui=new Go(1,0).toNonIndexed();Ui.setAttribute("piece",new xn(new Float32Array(Ui.attributes.position.count*4),4));{let T=t.lite?120:400;Ui.setAttribute("iBlow",new Vn(new Float32Array(T),1)),Ui.setAttribute("iSeed",new Vn(new Float32Array(T),1))}let Fn=new Qs(Ui,nt(),t.lite?120:400);Fn.frustumCulled=!1,r.add(Fn);let mi=0,hr=new vn(t.lite?1280:2560,t.lite?800:1600,{type:Dn}),ts=new Ve(new Li(2,2),new Fe({depthTest:!1,depthWrite:!1,uniforms:{m:{value:hr.texture},o:{value:new en},p:{value:new en}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D m;uniform vec4 o,p;float h(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
 float st(vec2 q,float d,float w){vec2 i=floor(q),f=fract(q)-.5;float r=h(i);vec2 j=vec2(h(i+7.),h(i+19.))*.7-.35;return step(d,r)*smoothstep(w,.0,length(f-j))*(.3+pow(h(i+3.),3.)*1.8);}
 void main(){vec3 c=texture2D(m,vec2(.5)+(u-.5)*o.zw+o.xy).rgb;vec2 px=(u-.5)*p.zw;c+=vec3(.75,.85,1.)*st(px/64.+p.xy*.35,.8,.022)*.8;c+=vec3(1.,.92,.8)*st(px/110.+p.xy*.7+9.,.84,.016)*1.1;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));ts.frustumCulled=!1,ts.renderOrder=-10,s.add(ts);let es="";function Gr(T,C){if(es===T)return;es=T;let N=M.uniforms,F=C.neb.map(tt=>tt.map(Ut=>Math.pow(Ut/255,1.5)*.62)),z=C.sun.map(tt=>Math.pow(tt/255,1.6));N.a.value.set(...F[0]),N.b.value.set(...F[1]),N.c.value.set(...F[2]),N.sc.value.set(...z),N.sd.value.copy(h),N.env.value=1,P&&P.dispose(),P=_.fromScene(b,.015,.1,100),s.environment=P.texture,s.environmentIntensity=.72,N.env.value=0,N.sc.value.multiplyScalar(.075);let dt=new Cn(74,1.6,.1,100),$=n.toneMapping;dt.position.set(0,0,0),dt.lookAt(.35+C.sx*.5,-.25-C.sy*.2,-1),N.sd.value.copy(_t((C.sx-.5)*1.5,(.5-C.sy)*.95,-1).normalize().applyQuaternion(dt.quaternion)),n.toneMapping=fi,n.setRenderTarget(hr),n.render(b,dt),n.setRenderTarget(null),n.toneMapping=$,l.color.setRGB(...z),u.set(...z),c.color.setRGB(...F[1].map(tt=>tt*1.4+.3))}let $t=null,ns={},ur={},Ms=T=>ur[T]||(ur[T]=T.split(",").map(C=>Math.pow(C/255,2.2))),ua=(T,C)=>ns[T+C]||(ns[T+C]=new S(T,C));function Wr(){if($t){for(let T of $t.ms)T&&(r.remove(T.g),T.mats.forEach(C=>C.dispose()));for(let T of $t.pl)r.remove(T);for(let T of $t.moon)r.remove(T);for(let T of $t.col.values())r.remove(T);for(let T of $t.wall.values())r.remove(T);for(let T of[...$t.hole,$t.rock,...$t.sh])T&&r.remove(T);Tt=[],Bt=[],oe=[],$t=null}}function E(T){Wr(),$t={G:T,byCol:{},ms:[],pl:[],moon:[],col:new Map,wall:new Map,hole:[],sh:[],rock:null,known:new Map,wreck:[],team:[],jets:[]};for(let C of T.worlds){let N=de(ys[C.race].planet);N.userData.w=C,r.add(N),$t.pl.push(N),$t.ms.push(at(C.race));let F=new se(C.col);$t.team.push([F.r,F.g,F.b]),$t.byCol[k(C.col)]=C.race}for(let C of T.mines)$t.moon.push(Ie(C))}let k=T=>{let C=parseInt(T.slice(1),16);return`${C>>16},${C>>8&255},${C&255}`},K=(T,C)=>Math.atan2(Math.sin(T-C),Math.cos(T-C));function j(T,C,N,F,z,dt,$){let tt=$?6:3.2,Ut=6,It=_t(C,Ut,N),te=_t(F,Ut,z),Pt=ae[T],ie=te.clone().sub(It),Ke=ie.length()||1,je=ie.clone().divideScalar(Ke),Qe=Mn(Ke/1500,.1,.26);if(T==="Terra")Gt(It,It,Pt,.2*tt,Qe,{sh:[It,te],len:4.5*tt}),ft(It,_t(),4,tt*2.4,0,.09,[1,.85,.6],1.2),t.lite||ft(It,je.clone().multiplyScalar(tt*4),2,tt*.7,tt*2,.7,[.12,.12,.13],.35);else if(T==="Arida")Gt(It,te,Pt,.42*tt,.34),Gt(It,te,[1,.95,.7],.16*tt,.34),ft(It,_t(),0,tt*2.6,0,.34,Pt,1);else if(T==="Acidus"){for(let Ge=0;Ge<2;Ge++)Tt.push({p:It.clone(),v:te.clone().add(J(tt)).sub(It).divideScalar(Qe),k:1,s:tt*(1.5-Ge*.4),g:0,l:Qe,t:-Ge*.04,c:Pt,a:1.6,d:1,r:0,w:4,tr:1,ts:tt*3.6});ft(It,_t(),0,tt*2.2,0,.16,Pt,.9)}else if(T==="Gemma"){let Ge=It.clone().lerp(te,.55);Gt(It,Ge,[1,.75,1],.24*tt,.32),[[1,.3,.4],[1,.85,.3],[.35,.6,1]].forEach((ai,cn)=>Gt(Ge,te.clone().add(_t(0,(cn-1)*tt,(cn-1)*tt*1.1)),ai,.2*tt,.32)),ft(Ge,_t(),4,tt*2.2,0,.3,Pt,1)}else if(T==="Electrum")Yt(It,te,Pt,.13*tt,.24,.07,9),ft(It,_t(),0,tt*1.8,0,.16,Pt,1);else if(T==="Vulcania")for(let Ge=0;Ge<(t.lite?3:6);Ge++)ft(It,je.clone().multiplyScalar(Ke/Qe*.9).add(J(tt*4)),1,tt*.4,tt*2.2,Qe+At()*.12,[1,.33,.05],.95);else T==="Procella"?(Gt(It,It,Pt,.22*tt,Qe,{sh:[It,te],len:5.5*tt}),ft(It,_t(),4,tt*1.6,0,.08,Pt,1),At()<.12&&pt(Qe,()=>Yt(te.clone().add(_t(0,16*tt,0)),te,[.8,.88,1],.14*tt,.22,.16,7))):(Gt(It,It,[.65,.82,1],.27*tt,Qe,{sh:[It,te],len:3*tt}),pt(Qe,()=>{for(let Ge=0;Ge<2;Ge++)ft(te,J(tt*3),2,tt*.6,tt*2,.7,[.45,.54,.7],.45)}))}let H=.5;function wt(T,C,N){let F=T.s,z=T.k;T.g&&T.g.hp>0&&(T.gx=T.g.x,T.gy=T.g.y);{let cn=Math.min(1,N*12);T.tx+=(T.gx-T.tx)*cn,T.ty+=(T.gy-T.ty)*cn}if(F.hp>0&&z.F&&T.t<T.on){let cn=z.L*.72;T.a=Math.atan2(T.ty-F.y,T.tx-F.x),T.x=F.x+Math.cos(z.hd)*cn,T.y=F.y+Math.sin(z.hd)*cn}else F.hp<=0&&(T.on=Math.min(T.on,T.t));let dt=T.tx-T.x,$=T.ty-T.y,tt=Math.max(30,Math.hypot(dt,$)),Ut=dt/tt,It=$/tt;if(!z.on||!Vt(C,T.x+dt/2,T.y+$/2,tt/2+60))return;let te=Math.max(.16,tt/1100),Pt=Math.min(1,5/$t.jets.length),ie=(t.lite?120:175)*Pt,Ke=1/Math.sqrt(Pt),je=Math.floor(Math.min(T.t,T.on)*ie);for(let cn=Math.max(0,Math.ceil((T.t-te*1.7)*ie));cn<=je;cn++){let gi=T.t-cn/ie,x=gi/te,Q=Le(cn,T.sd,1)-.5,ct=Le(cn,T.sd,2)-.5,Z=Le(cn,T.sd,3),rt=Math.min(1,x),zt=tt*(1-Math.pow(1-rt,1.45)),Pe=Math.max(0,x-1),Ye=Q*(3+zt*.11)+Math.sin(T.t*13-x*5+T.sd)*zt*.018+Q*Pe*70,ke=zt-Pe*14+ct*Pe*50,Ze=((8+zt*.06)*(.8+Z*.45)+Pe*16)*Ke;it.push([T.x+Ut*ke-It*Ye,6+ct*zt*.09+Pe*22,T.y+It*ke+Ut*Ye],[1,.3,.04,(x<1?.72-.27*rt:.45*(1-Pe/.7))*Math.min(1,rt*16)],[Ze*1.35,cn*2.4+gi*Q*9,1,Math.min(1,.36+rt*.4+Pe*.5)])}let Qe=Math.min(1,T.t/.06)*Mn((T.on-T.t)/.1),Ge=.85+.15*Math.sin(T.t*70);if(Qe>0){let cn=Math.min(tt*(1-Math.pow(1-Math.min(1,T.t/te),1.45)),70);W.push([T.x,6,T.y],[T.x+Ut*cn,6,T.y+It*cn],[1,.6,.22,Qe*Ge*.8],[4]),it.push([T.x,7,T.y],[1,.5,.16,Qe*Ge*.6],[15,0,0,0])}let ai=Mn((T.t-te*.8)/.12)*Mn((T.on+te-T.t)/.3);ai>0&&it.push([T.tx,6,T.ty],[1,.32,.06,ai*.4*Ge],[58,0,0,0])}let Lt=new We,jt=new Je,ee=new un,he=_t(),ge=_t(),Vt=(T,C,N,F)=>C>T.x0-F&&C<T.x1+F&&N>T.y0-F&&N<T.y1+F;function Ne(T,C,N,F){let z=T.view,dt=C.z,$=C.hooks,tt=t.lite,Ut=1/Math.tan(C.el),It=$t.team,te=0;$t.pl.forEach(x=>{let Q=x.userData.w,ct=Q.planet.r,Z=ct*1.35+90;x.visible=Vt(z,Q.planet.x,Q.planet.y,ct*2.4),x.position.set(Q.planet.x,-Z,Q.planet.y-Z*Ut),x.scale.setScalar(ct),x.rotation.set(-.8,2.2+F*.004,.22,"XZY"),x.userData.ring&&(x.userData.ring.uniforms.pc.value.copy(x.position),x.userData.ring.uniforms.pr.value=ct),x.userData.m.uniforms.sc.value=Q.alive?u:d}),T.mines.forEach((x,Q)=>{let ct=$t.moon[Q],Z=x.r+34;if(ct.visible=Vt(z,x.x,x.y,x.r*2),!ct.visible)return;if(ct.position.set(x.x,-Z,x.y-Z*Ut),ct.scale.setScalar(x.r*1.06),ct.userData.me.rotation.set(.3+Q,x.rot,.2),x.rich>1&&it.push([x.x,-Z,x.y-Z*Ut],[1,.62,.2,.16+.04*Math.sin(F*1.5)],[x.r*3,0,0,0]),x.owner!=null){let Pe=It[x.owner];it.push([x.x,-Z,x.y-Z*Ut],[...Pe,.2+.06*Math.sin(F*3)],[x.r*2.1,0,0,0])}let rt=$.colOf(x),zt=$t.col.get(x);if(rt){(!zt||zt.userData.w!==rt.w)&&(zt&&r.remove(zt),zt=Xe(T.worlds[rt.w].col),zt.userData.w=rt.w,$t.col.set(x,zt));let Pe=Mn(rt.bt/$.colTime);zt.position.copy(ct.position),zt.scale.setScalar(x.r*(.4+.6*Pe)),zt.rotation.set(.22,-F*.25,0)}else zt&&(r.remove(zt),$t.col.delete(x))});for(let x of T.worlds){if(!x.alive||!$.vis(x.ms)||$.cloaked(x.ms)&&!T.demo&&$.foe(x.i,0))continue;let Q=It[x.i],ct=[x.planet];for(let Z of T.mines)Z.owner===x.i&&ct.push(Z);for(let Z of ct){let rt=x.ms,zt=Math.hypot(Z.x-rt.x,Z.y-rt.y);if(!Vt(z,(Z.x+rt.x)/2,(Z.y+rt.y)/2,zt/2+50))continue;W.push([Z.x,-30,Z.y],[rt.x,-30,rt.y],[...Q,.1],[5/Math.sqrt(dt)]);let Pe=Math.max(2,Math.floor(zt/200));for(let Ye=0;Ye<Pe;Ye++){let ke=(F*.22+Ye/Pe)%1;it.push([Z.x+(rt.x-Z.x)*ke,-28,Z.y+(rt.y-Z.y)*ke],[...Q,.5],[7/Math.sqrt(dt),0,0,0])}}}if($t.ms.forEach((x,Q)=>{let ct=T.worlds[Q],Z=ct.ms,rt=ct.alive&&$.vis(Z)&&Vt(z,Z.x,Z.y,320);if(!ct.alive&&!x.dead)if(x.dead=.001,!x.g.visible||F<2)x.dead=9;else{let Ze=_t(Z.x,20,Z.y);for(let tn=0;tn<5;tn++)pt(tn*.12,()=>xe(Ze.clone().add(J(80)),34,x.rc));for(let tn=0;tn<16;tn++)pt(.3+tn*.05,()=>ft(Ze.clone().add(J(95)),J(40),1,42,60,.9+At()*.8,ae[x.rc],1,.97));pt(.45,()=>xe(Ze,86,x.rc,1))}if(x.dead){x.dead+=N;let Ze=Mn((x.dead-.4)/3.4);rt=Ze<1,rt&&Nt(x,Math.max(.001,Ze))}if(x.g.visible=rt,!rt)return;let zt=F*.25+Q*1.7,Pe=$.cloaked(Z)&&!T.demo&&!x.dead;qt(x,Pe?1:0),x.g.position.set(Z.x,Math.sin(zt*.9)*4,Z.y),x.g.rotation.set(Math.sin(zt*.8)*.025,-Z.f,Math.sin(zt*.53)*.03),Z.hit>0&&(x.alert=1),x.alert=Math.max(0,x.alert-N*.5),x.g.updateMatrixWorld();for(let Ze of x.parts)Ze.anim&&Ze.anim(Ze.g,F,x);if(x.dead)return;if(!Pe){Kt(x,F,N),dt>.22&&St(x,F);for(let[Ze,tn,xi,vi,$e]of x.kit.eng){let li=Jt(x,[Ze+($e?0:-vi*.6),tn,xi]);it.push([li.x,li.y,li.z],[...$e?[1,.35,.06]:mt[x.rc],($e?.5:.6)*(Z.moving||$e?1.3:.6)],[vi*x.s*($e?2.6:3.4),0,0,0]),x.rc==="Vulcania"&&At()<N*4&&ft(li,_t((At()-.5)*20,26,(At()-.5)*20),2,9,20,1.6,[.1,.08,.08],.45)}}ct.tier>=4&&(it.push([Z.x,-190,Z.y-190*Ut],[1,.7,.3,.34+.08*Math.sin(F*1.6)],[250,0,0,0]),it.push([Z.x,-190,Z.y-190*Ut],[1,.8,.5,.4],[300,0,4,0]));let Ye=Z.shieldT>0,ke=$t.sh[Q];if(Ye){if(!ke){let Ze=bn.clone();Ze.uniforms.uT=$n.t,Ze.uniforms.c.value=new se(ct.col),ke=$t.sh[Q]=new Ve(m,Ze),ke.renderOrder=5,r.add(ke)}ke.position.set(Z.x,0,Z.y),ke.scale.set($.shR,$.shR*.7,$.shR),ke.material.uniforms.k.value=Mn(Z.shieldT/2,.15,1)}ke&&(ke.visible=Ye),Z.heal&&W.push([Z.x,30,Z.y],[Z.heal.x,5,Z.heal.y],[.2,1,.5,.4+.2*Math.sin(F*10)],[4/Math.sqrt(dt)])}),T.flames){for(let x of T.flames)if(!x._j){x._j=1;let Q=$t.known.get(x.sh);if(!Q)continue;let ct=Q.jet;(!ct||ct.t>ct.on)&&(ct=Q.jet={s:x.sh,k:Q,x:x.x,y:x.y,a:x.a,tx:x.tx,ty:x.ty,t:0,sd:Math.random()*99|0},$t.jets.push(ct));let Z=x.sh.tgt;ct.g=Z&&Math.hypot(Z.x-x.tx,Z.y-x.ty)<60?Z:null,ct.gx=x.tx,ct.gy=x.ty,ct.on=ct.t+H}}let Pt=$t.known,ie=$t.stamp=($t.stamp||0)+1,Ke=!tt||dt>.5;for(let x of T.ships){let Q=Pt.get(x);Q||(Q={b:0,r:0,ph:x.id*2.39%pe,h:x.h},Pt.set(x,Q)),Q.m=ie,Q.x=x.x,Q.y=x.y;let ct=Vt(z,x.x,x.y,60)&&$.vis(x);Q.on=ct;let Z=$.U[x.type],rt=Z.len,zt=x.h;if(x.type==="magma"){let fn=Q.jet,fr=fn&&fn.t<fn.on+(x.moving?.1:2.2);Q.vh===void 0&&(Q.vh=x.h),Q.vh+=K(fr?fn.a:x.h,Q.vh)*Math.min(1,N*(fr?11:4)),zt=Q.vh}Q.hd=zt;{let fn=K(zt,Q.h);Q.h=zt,Q.b+=((N>0?Mn(-fn/N*.45,-1,1):0)*(rt<20?1:.28)-Q.b)*Math.min(1,N*6)}if(!ct)continue;let Pe=T.worlds[x.w].race,Ye=ua(Pe,x.type),ke=rt*dt,Ze=(Z.uniq?1.16:rt<20?1.6:1.45)*Math.max(1,8.5/ke),tn=Ye.G.k*rt*Ze,xi=(x.moving?1:.32)*(T.worlds[x.w].sq[x.sq]&&T.worlds[x.w].sq[x.sq].burnT>0?1.6:1),vi=$.cloaked(x)&&!T.demo,$e=Math.sin(F*(rt<20?1.6:.7)+Q.ph)*rt*.05;ee.set(Q.b+Math.sin(F*.8+Q.ph)*.03,-zt,0,"YXZ"),jt.setFromEuler(ee);let li=Math.cos(zt),dr=Math.sin(zt),da=Ye.G.cx*tn;if(he.set(x.x-li*da,$e,x.y-dr*da),ge.setScalar(tn),Lt.compose(he,jt,ge),Q.F=Ye,Q.K=tn,(Q.M||(Q.M=new We)).copy(Lt),Q.L=rt,Q.rc=Pe,vi){it.push([x.x,$e,x.y],[...It[x.w],.35+.1*Math.sin(F*6+x.x*.01)],[rt*.6,0,0,0]),In.push(x.x,-rt*.3,x.y,rt*.7*Ze,It[x.w],.5);continue}if(Ye.push(Lt,-Mn(1-xi/1.6,0,.9),Q.ph),In.push(x.x,-1,x.y,rt*(.62+(ke<14?.1:0))*Ze,It[x.w],ke<16?.6:ke>70?.1:ke>34?.16:.28),ke>11&&Ke)for(let fn of Ye.G.eng){if(fn[4]&&ke<40)continue;let fr=(fn[0]-fn[3]*.6)*tn-da,kc=fn[2]*tn;it.push([x.x+li*fr-dr*kc,$e+fn[1]*tn,x.y+dr*fr+li*kc],[...fn[4]?[1,.35,.06]:mt[Pe],(fn[4]?.45:.85)*Math.min(1.2,xi)],[fn[3]*tn*(fn[4]?2.2:3.1),0,0,0])}if(x.hit>0&&it.push([x.x,$e+rt*.1,x.y],[1,.8,.55,x.hit*1.6],[rt*.55,0,0,0]),(x.shHit>0||x.shield>0)&&it.push([x.x,$e,x.y],[...It[x.w],x.shield>0?Math.min(.55,x.shield*1.5):Math.min(.55,x.shHit*3)],[rt*.95,F*5,5,0]),x.aim>0){let fn=1-x.aim/(x.aim0||.75);it.push([x.x+li*rt*.6,$e+2,x.y+dr*rt*.6],[...ae[Pe],.4+fn],[rt*(.2+.7*fn),0,0,0])}if(x.shockT>0&&!e.calm&&At()<N*14&&Yt(_t(x.x-rt*.4,$e,x.y),_t(x.x+rt*.4,$e+4,x.y),[.6,.8,1],1.1,.1,.3,4),x.frozT>0){let fn=Math.min(1,x.frozT*2);it.push([x.x,$e,x.y],[.35,.6,1,.55*fn],[rt*.9,0,0,0]),it.push([x.x,$e,x.y],[.6,.85,1,.6*fn],[rt*.85*Ze*.7,Q.ph,5,0]),At()<N*3&&ft(_t(x.x+(At()-.5)*rt,$e+6,x.y+(At()-.5)*rt),_t(0,6,0),4,rt*.22,0,.5,[.75,.9,1],1)}x.empT>0&&At()<.4&&it.push([x.x+(At()-.5)*rt,$e+4,x.y+(At()-.5)*rt],[.4,.8,1,.8],[rt*.3,0,4,0]),x.acid>0&&it.push([x.x,$e+2,x.y],[.4,1,.1,.32],[rt*.5,0,0,0]),(x.slowT>0||x.gasT>0)&&it.push([x.x,$e,x.y],[.4,.6,.9,.25],[rt*.55,0,0,0]),x.boostT>0&&it.push([x.x-li*rt*.7,$e,x.y-dr*rt*.7],[1,.7,.25,.8],[rt*.6,0,0,0]),ke>16&&x.hp<Z.hp*.45&&At()<N*3&&ft(_t(x.x,$e+3,x.y),_t((At()-.5)*10,10,(At()-.5)*10),At()<.4?1:2,rt*.14,rt*.4,1.1,At()<.4?[1,.4,.08]:[.06,.06,.065],.6)}for(let[x,Q]of Pt)Q.m!==ie&&(Pt.delete(x),Q.on&&Q.F&&x.hp<=0&&$t.wreck.length<(tt?40:140)&&$t.wreck.push({k:Q,t:0,l:Q.L>50?2.6:Q.L>25?1.9:1.1,ph:Q.ph,vx:Math.cos(x.h)*20,vy:Math.sin(x.h)*20,h:x.h}));$t.wreck=$t.wreck.filter(x=>{x.t+=N;let Q=x.t/x.l;return Q>=1?!1:(he.setFromMatrixPosition(x.k.M),he.x+=x.vx*x.t,he.z+=x.vy*x.t,jt.setFromRotationMatrix(Lt.extractRotation(x.k.M)),ge.setScalar(x.k.K),Lt.compose(he,jt,ge),x.k.F.push(Lt,.03+Q*.95,x.ph),!0)});let je=e.dpr;for(let x of Object.values(ns))x.end($.U[x.ty].len*dt*je*e.scale<(tt?44:26)?"lo":"mid");mi=0;let Qe=e.calm?.45:1;for(let x of T.pt){let Q=x.r||0;if(!Vt(z,x.x,x.y,Q+(x.gr||0)+20))continue;let ct=x.t/x.life,Z=typeof x.col=="string"?Ms(x.col):null;x._h===void 0&&(x._h=(Math.random()-.4)*Math.min(160,Math.hypot(x.vx,x.vy)*.8));let rt=6+x._h*x.t;if(x.k==="m")it.push([x.x,rt+x.t*8,x.y],[.055,.057,.065,(1-ct)*x.col*1.3],[Q+x.gr*ct,x._h,2,ct]);else if(x.k==="fl"){let zt=(1-ct)*(1-ct)*Qe;it.push([x.x,rt,x.y],[...Z,zt*(Q>60?.3:Q<20?.6:.9)],[Q*(Q<20?.8:1)*(1+ct*.4),0,0,0]),Q>60&&it.push([x.x,rt,x.y],[...Z,zt],[Q*.38,0,0,0])}else if(x.k==="lf")it.push([x.x,rt,x.y],[...Z,(1-ct)*Qe],[Q*3.4,0,4,0]);else if(x.k==="f")it.push([x.x,rt,x.y],[...Z[0]>.5&&Z[1]<.7?[1,.4,.08]:Z,1-ct*ct],[(Q+(x.gr||0)*ct)*1.5,x._h,1,ct]);else if(x.k==="s"){let zt=.05*(1-ct*.6);W.push([x.x,rt,x.y],[x.x-x.vx*zt,rt-x._h*zt,x.y-x.vy*zt],[Z[0],Z[1]*(1-ct*.55),Z[2]*(1-ct*.8),(1-ct)*1.2],[Q*.45/Math.sqrt(dt)])}else x.k==="rg"?In.push(x.x,2,x.y,Q+x.gr*Math.sqrt(ct),Z,(1-ct)*(x.gr>120?.45:.8),0,0):x.k==="d"&&mi<Fn.instanceMatrix.count&&(ee.set(x.rot,x.rot*.7,x._h),Lt.compose(he.set(x.x,rt,x.y),jt.setFromEuler(ee),ge.setScalar(Q*1.5*(1-ct*.4))),Fn.setMatrixAt(mi++,Lt))}Fn.count=mi,Fn.instanceMatrix.needsUpdate=mi>0;let Ge=1/Math.sqrt(dt);for(let x of T.tr){let Q=!x._s;if(x._s=1,!Vt(z,x.x1,x.y1,60)&&!Vt(z,x.x2,x.y2,60)&&x.k!==4)continue;let ct=$t.byCol[x.col],Z=x.t/x.life;if(x.k===1&&ct&&e.shots){Q&&j(ct,x.x1,x.y1,x.x2,x.y2,x.w,x.w>2.6);continue}let rt=Ms(x.col);if(x.k&&x.k!==4){let zt=Math.min(1,Z/.55),Pe=Math.max(0,(Z-.25)/.75);W.push([x.x1+(x.x2-x.x1)*Pe,6,x.y1+(x.y2-x.y1)*Pe],[x.x1+(x.x2-x.x1)*zt,6,x.y1+(x.y2-x.y1)*zt],[...rt,1.6],[x.w*1.5*Ge]),x.k===3&&Z<.6&&it.push([x.x1+(x.x2-x.x1)*zt,6,x.y1+(x.y2-x.y1)*zt],[...rt,1],[15,0,0,0])}else x.k===4?W.push([x.x1,7,x.y1],[x.x2,7,x.y2],[...rt,Math.pow(1-Z,1.5)*1.8],[x.w*(1.9-Z)*Math.max(.8,Ge*.8)]):W.push([x.x1,6,x.y1],[x.x2,6,x.y2],[...rt,(1-Z)*1.5],[x.w*1.5*Ge])}for(let x of T.mis){if(!Vt(z,x.x,x.y,80)||T.fog&&$.foe(x.w,0)&&!$.seen(x.x,x.y))continue;let Q=It[x.w],ct=x.trail;for(let Z=0;Z+3<ct.length;Z+=2)W.push([ct[Z],10,ct[Z+1]],[ct[Z+2],10,ct[Z+3]],[...Q,.25+.7*Z/ct.length],[2.4*Ge]);it.push([x.x,10,x.y],[1,.85,.6,1.2],[11,0,0,0]),it.push([x.x,10,x.y],[...Q,.8],[22,0,0,0]),At()<.5&&ft(_t(x.x,10,x.y),J(6),2,4,9,.7,[.1,.1,.11],.35)}if(T.zones)for(let x of T.zones){if(!Vt(z,x.x,x.y,x.r)||T.fog&&$.foe(x.w,0)&&!$.seen(x.x,x.y))continue;let Q=Mn(Math.min(x.t*3,(x.life-x.t)*1.5)),ct=tt?.5:1;if(x.k==="gasl"){for(let Z=0;Z<18*ct;Z++){let rt=(Z/(18*ct)+F*.03)%1,zt=Math.sin(F*.9+Z*1.7)*x.wd*.55,Pe=x.x0+(x.x1-x.x0)*rt-Math.sin(x.a)*zt,Ye=x.y0+(x.y1-x.y0)*rt+Math.cos(x.a)*zt;it.push([Pe,8+Math.sin(Z)*14,Ye],[.75,.05,.09,.5*Q],[x.wd*1.25,Z+F*.2,2,0]),Z%3===0&&it.push([Pe,14,Ye],[1,.12,.2,.3*Q],[x.wd*1.2,0,0,0])}continue}if(x.k==="lava"){ji.push(x.x,-6,x.y,x.r*1.25,[.62,.13,.012],Q*.85,1,x.r/110);let Z=(x.x*7+x.y*13|0)%997;for(let rt=0,zt=Math.max(2,Math.round(x.r*(tt?.035:.06)));rt<zt;rt++){let Pe=F*(.55+Le(rt,Z,4)*.35)+Le(rt,Z,1),Ye=Pe%1,ke=Math.floor(Pe),Ze=Le(rt,Z+ke,2)*pe,tn=x.r*Math.sqrt(Le(rt,Z+ke,3))*.9,xi=Math.sin(Math.min(1,Ye*4)*xt/2)*(1-Ye);it.push([x.x+Math.cos(Ze)*tn,Ye*26,x.y+Math.sin(Ze)*tn],[1,.34,.05,xi*Q*.75],[7+Ye*13,rt+Ye*2,1,.15+Ye*.7])}continue}if(x.k==="gas"){ji.push(x.x,-4,x.y,x.r*1.1,[.3,.75,.06],.55*Q,2);for(let Z=0;Z<22*ct;Z++){let rt=F*.12*(1+Le(Z,1,1))+Z*2.4,zt=x.r*Math.sqrt(Le(Z,2,1))*.92;it.push([x.x+Math.cos(rt)*zt,10+Le(Z,3,1)*46,x.y+Math.sin(rt)*zt],[.2,.42,.04,.34*Q],[x.r*.36,Z+F*.1,2,0])}continue}ji.push(x.x,-4,x.y,x.r*1.1,[.24,.28,.36],.62*Q,3,1.3);for(let Z=0;Z<18*ct;Z++){let rt=F*(1.2+Le(Z,1,1))+Z*2.4,zt=x.r*(.25+Le(Z,2,1)*.7);it.push([x.x+Math.cos(rt)*zt,14+Le(Z,3,1)*70,x.y+Math.sin(rt)*zt],[.3,.34,.42,.34*Q],[x.r*.3,Z+F,2,0])}if(!e.calm&&At()<N*5*Q){let Z=At()*pe,rt=At()*x.r,zt=_t(x.x+Math.cos(Z)*rt,0,x.y+Math.sin(Z)*rt);Yt(zt.clone().add(_t(20,190,0)),zt,[.85,.9,1],4,.2,.14,8),ft(zt,_t(),0,50,0,.2,[.8,.88,1],1)}}{let x=new Set;if(T.walls)for(let Q of T.walls){x.add(Q);let ct=$t.wall.get(Q);ct||(ct=ye(),$t.wall.set(Q,ct));let Z=Mn(Math.min(Q.t*2,(Q.life-Q.t)/2)),rt=Math.atan2(Q.c[2].y-Q.c[0].y,Q.c[2].x-Q.c[0].x);ct.position.set(Q.c[1].x,-16+(1-Z)*-60,Q.c[1].y),ct.rotation.y=-rt+xt/2,ct.scale.set(44,44*Z*(.6+.4*Q.hp/900),44)}for(let[Q,ct]of $t.wall)if(!x.has(Q)&&(r.remove(ct),$t.wall.delete(Q),Vt(z,Q.c[1].x,Q.c[1].y,100)))for(let Z of Q.c)xe(_t(Z.x,10,Z.y),14,"Gelida")}$t.jets=$t.jets.filter(x=>(x.t+=N,x.t<x.on+1));for(let x of $t.jets)wt(x,z,N);if(T.zaps)for(let x of T.zaps){let Q=1-x.t/x.life;if(!(Q<=0)&&(!e.calm||!x._s)){x._s=1;for(let ct=1;ct<x.pts.length;ct++){let Z=x.pts[ct-1],rt=x.pts[ct],zt=_t(Z.x,8,Z.y),Pe=_t(rt.x,8,rt.y),Ye=zt.distanceTo(Pe),ke=Math.max(5,Math.min(tt?11:18,Math.round(Ye/16))),Ze=Math.min(20,Ye*.12),tn=zt,xi=_t();for(let vi=1;vi<=ke;vi++){let $e=zt.clone().lerp(Pe,vi/ke);vi<ke&&(xi.multiplyScalar(.55).add(J(Ze*.6)),$e.add(xi)),W.push([tn.x,tn.y,tn.z],[$e.x,$e.y,$e.z],[.5,.75,1,1.4*Q],[2.6*Ge]),tn=$e}it.push([rt.x,8,rt.y],[.5,.8,1,Q],[26,0,0,0])}}}let ai=null;if(T.swq)for(let x of T.swq){let Q=x.t/x.life;if(x.k==="meteor"&&x.t<0)ai=x;else if(x.k==="shell"&&x.t<0&&x.t>-.35){let ct=-x.t*2600;W.push([x.x+ct*.25,ct+90,x.y-ct*.1],[x.x+ct*.25-22,ct,x.y-ct*.1],[1,.7,.35,1.6],[9])}else{if(x.t<0)continue;if(x.k==="beam"){let ct=1-Q;for(let[Z,rt,zt]of[[$.beamR*1.5,[.6,.15,1],.55],[$.beamR*.75,[1,.45,1],.9],[$.beamR*.24,[1,.95,1],1.6]])W.push([x.x0,12,x.y0],[x.x1,12,x.y1],[...rt,zt*ct],[Z*(1-Q*.4)]);if(At()<.7){let Z=_t(x.x0,12,x.y0).lerp(_t(x.x1,12,x.y1),At());ft(Z,J(60),4,40,0,.4,[1,.6,1],1)}}else if(x.k==="ring"){let ct=Ms(x.col);if(In.push(x.x,3,x.y,x.r*(.3+.7*Math.sqrt(Q)),ct,(1-Q)*2),it.push([x.x,20,x.y],[ct[0]*.5,ct[1]*.6,ct[2]*.8,(1-Q)*(1-Q)*.5*Qe],[x.r,0,0,0]),!x._s){x._s=1;let Z=tt?12:30;for(let rt=0;rt<Z;rt++){let zt=rt*pe/Z;ft(_t(x.x,10,x.y),_t(Math.cos(zt)*x.r*1.2,20,Math.sin(zt)*x.r*1.2),2,30,70,1.2,[ct[0]*.3,ct[1]*.3,ct[2]*.35],.5,.96),ct[2]>.9&&ct[1]<.8&&rt%3===0&&!e.calm&&pt(At()*.5,()=>Yt(_t(x.x,10,x.y),_t(x.x+Math.cos(zt)*x.r*.8,10,x.y+Math.sin(zt)*x.r*.8),[.6,.85,1],5,.25,.12,10))}}}}}if(ai){if(!$t.rock){Wt.only="flat";let Z=new Wt(.25);Z.add("rock",sn(1,3,.3,1.8,77)),Wt.only="",$t.rock=new Ve(Z.flat().rock,Xt("Vulcania").mats.rock),r.add($t.rock)}let x=-ai.t*1500,Q=ai.x+x*.5,ct=ai.y-x*.25;$t.rock.visible=!0,$t.rock.position.set(Q,x,ct),$t.rock.scale.setScalar(70),$t.rock.rotation.set(F*3,F*2,0);for(let Z=0;Z<10;Z++)it.push([Q+Z*34,x+Z*60,ct-Z*16],[1,.4,.07,1.2-Z*.1],[95-Z*3,Z+F*4,1,Z*.08]);it.push([Q,x,ct],[1,.5,.15,1],[190,0,0,0])}else $t.rock&&($t.rock.visible=!1);let cn=T.ev,gi=0;if(cn){for(let x of cn.bh||[]){let Q=$t.hole[gi];Q||(Q=$t.hole[gi]=new Ve(new Li(2,2),rn),Q.renderOrder=3,r.add(Q)),gi++,Q.visible=Vt(z,x.x,x.y,360),Q.position.set(x.x,-20,x.y),Q.scale.setScalar(330),Q.rotation.set(-xt/2+.42,.1,0)}for(let x of cn.comets||[])if(x.warn<=0){let Q=x.x0+(x.x1-x.x0)*x.p,ct=x.y0+(x.y1-x.y0)*x.p,Z=Math.atan2(x.y1-x.y0,x.x1-x.x0);if(!Vt(z,Q,ct,900))continue;for(let rt=0;rt<(tt?14:26);rt++){let zt=rt*(tt?44:30),Pe=Math.sin(rt*1.1+F*9)*rt*.8;it.push([Q-Math.cos(Z)*zt-Math.sin(Z)*Pe,20+Math.cos(rt*2+F*7)*rt,ct-Math.sin(Z)*zt+Math.cos(Z)*Pe],rt<5?[1,.75,.45,1]:[.55,.28,1,.8*(1-rt/28)],[95-rt*2.2,rt+F*2,rt<9?1:0,rt*.09])}it.push([Q,20,ct],[.8,.9,1,1.3],[150,0,0,0]),it.push([Q,20,ct],[.8,.9,1,.55],[190,0,4,0])}}for(;gi<$t.hole.length;gi++)$t.hole[gi].visible=!1}let De=null,qe=null,wn="";function Oe(T,C,N){let F=N==="High",z=Math.min(devicePixelRatio||1,F?2:N==="Medium"?1.5:1)*e.scale,dt=[T,C,N,z].join();if(dt===wn)return;let $=e.q;wn=dt,e.q=N,e.dpr=z/e.scale,n.setPixelRatio(z),n.setSize(T,C,!1),e.full=F&&!t.lite;let tt=e.full;if(e.shots=N!=="Low",(n.shadowMap.enabled!==tt||$!==N)&&(n.shadowMap.enabled=tt,l.castShadow=tt,s.traverse(Ut=>{Ut.isMesh&&Ut.material.isMeshStandardMaterial&&(Ut.material.needsUpdate=!0)})),e.full){if(!De){let Ut=new vn(4,4,{type:Dn,samples:4});De=new ia(n,Ut),De.addPass(new sa(s,o)),qe=new or(new ht(T/2,C/2),.4,.45,1.3),De.addPass(qe),De.addPass(new ra)}De.setPixelRatio(z),De.setSize(T,C)}}function ne(T,C){if(!$t||$t.G!==T)return!1;e.t+=C.dt,e.calm=C.calm,$n.t.value=($n.t.value+C.rdt)%3600,Oe(C.w,C.h,C.q);let N=C.z,F=C.w/2/N,z=C.h/2/N,dt=1400+z*2.2;o.left=-F,o.right=F,o.top=z,o.bottom=-z,o.near=10,o.far=dt*2+z*3+1500;let $=C.x-C.shx/N,tt=C.y-C.shy/N/Math.sin(C.el);if(o.position.set($,Math.sin(C.el)*dt,tt+Math.cos(C.el)*dt),o.lookAt($,0,tt),o.updateProjectionMatrix(),o.updateMatrixWorld(),e.full){let Pt=Math.max(F,z/Math.sin(C.el))+140,ie=l.shadow.camera,Ke=N>.26;if(l.castShadow=Ke,Ke){let je=Pt*2/2048;l.target.position.set(Math.round($/je)*je,0,Math.round(tt/je)*je),l.target.updateMatrixWorld(),l.position.copy(l.target.position).addScaledVector(h,Pt*2+600),ie.left=ie.bottom=-Pt,ie.right=ie.top=Pt,ie.near=10,ie.far=Pt*4+1500,ie.updateProjectionMatrix(),l.shadow.normalBias=Pt*.0016}}else l.position.copy(h).multiplyScalar(100);let Ut=ts.material.uniforms,It=T.B,te=C.w/C.h;return Ut.o.value.set(Kn($/It)*.06,-Kn(tt/It)*.06,te>1.6?.84:.84*te/1.6,te>1.6?.84*1.6/te:.84),Ut.p.value.set($*N/900,-tt*N/900,C.w,C.h),Ne(T,C,C.dt,$n.t.value),L(C.dt),W.m.material.uniforms.mw.value=1.5/N,W.end(),it.end(),In.end(),ji.end(),n.info.reset(),e.full?De.render(C.rdt):n.render(s,o),!0}let Kn=T=>Math.max(-1,Math.min(1,T));async function Be(T,C,N,F){let z=[()=>Gr(...N)];for(let tt of T){z.push(()=>Xt(tt),()=>w(ys[tt].planet),()=>ot(tt));for(let Ut of C(tt))z.push(()=>Rt(tt,Ut))}z.push(()=>Gn(),()=>{nt(),ut()});let dt=0,$=performance.now();for(let tt of z)tt(),dt++,performance.now()-$>40&&(F&&F(dt/z.length),await new Promise(Ut=>setTimeout(Ut,0)),$=performance.now());F&&F(1)}let Gn=()=>{for(let T of[1,2]){let C=Ie({rich:T,seed:3,r:1});r.remove(C),C.userData.me.geometry.dispose()}};return{prep:Be,begin:E,frame:ne,clear:Wr,blast:(T,C,N,F,z)=>{$t&&xe(_t(T,8,C),N,typeof F=="string"?$t.byCol[F]||Ms(F):F,z)},info:()=>({tri:n.info.render.triangles,calls:n.info.render.calls,P:Tt.length}),scale:T=>(T&&(e.scale=T),e.scale),ready:T=>!!(Dt[T]&&Dt[T].mother),R3:n,scene:s,cam:o,S:e,shipGeo:Rt,model:Xt,_:()=>({W:$t,fleets:ns})}}return Du(l1);})();
