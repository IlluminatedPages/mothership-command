/*! Includes three.js 0.170.0, MIT License, Copyright 2010-2024 three.js authors. Full text: src3d/THREE-LICENSE.txt */
var E3D=(()=>{var la=Object.defineProperty;var wu=Object.getOwnPropertyDescriptor;var Eu=Object.getOwnPropertyNames;var Tu=Object.prototype.hasOwnProperty;var Au=(i,t)=>{for(var e in t)la(i,e,{get:t[e],enumerable:!0})},Ru=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Eu(t))!Tu.call(i,s)&&s!==e&&la(i,s,{get:()=>t[s],enumerable:!(n=wu(t,s))||n.enumerable});return i};var Cu=i=>Ru(la({},"__esModule",{value:!0}),i);var s1={};Au(s1,{boot:()=>i1});var Iu=0,Oc=1,Pu=2;var Xh=1,fc=2,xi=3,Fi=0,Sn=1,In=2,li=0,Ni=1,Si=2,Bc=3,zc=4,pc=5,_i=100,Lu=101,Du=102,Uu=103,Nu=104,Fu=200,mc=201,Ou=202,Bu=203,Ga=204,Mr=205,zu=206,ku=207,Hu=208,Vu=209,Gu=210,Wu=211,Xu=212,qu=213,Yu=214,Wa=0,Xa=1,qa=2,Bs=3,Ya=4,Za=5,$a=6,Ja=7,qh=0,Zu=1,$u=2,ci=0,gc=1,xc=2,vc=3,Dr=4,Ju=5,_c=6,yc=7;var Yh=300,zs=301,ks=302,Ka=303,Qa=304,Go=306,Hs=1e3,os=1001,ja=1002,Gn=1003,Ku=1004;var zr=1005;var oi=1006,ca=1007;var yi=1008;var wi=1009,Zh=1010,$h=1011,br=1012,Mc=1013,as=1014,ai=1015,Pn=1016,bc=1017,Sc=1018,Vs=1020,Jh=35902,Kh=1021,Qh=1022,ei=1023,jh=1024,tu=1025,Ns=1026,Gs=1027,wc=1028,Ec=1029,eu=1030,Tc=1031;var Ac=1033,uo=33776,fo=33777,po=33778,mo=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,_l=37820,yl=37821,go=36492,Ml=36494,bl=36495,nu=36283,Sl=36284,wl=36285,El=36286;var xo=2300,Tl=2301,ha=2302,kc=2400,Hc=2401,Vc=2402;var Qu=3200,ju=3201;var iu=0,td=1,Ui="",Fn="srgb",js="srgb-linear",Wo="linear",ke="srgb";var vs=7680;var Gc=519,ed=512,nd=513,id=514,su=515,sd=516,rd=517,od=518,ad=519,Wc=35044,Ur=35048;var Xc="300 es",Mi=2e3,vo=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,Al=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function bn(i,t,e){return Math.max(t,Math.min(e,i))}function ld(i,t){return(i%t+t)%t}function da(i,t,e){return(1-e)*i+e*t}function lr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},we=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],b=s[4],_=s[7],I=s[2],R=s[5],C=s[8];return r[0]=o*v+a*M+l*I,r[3]=o*m+a*b+l*R,r[6]=o*p+a*_+l*C,r[1]=c*v+h*M+u*I,r[4]=c*m+h*b+u*R,r[7]=c*p+h*_+u*C,r[2]=d*v+f*M+g*I,r[5]=d*m+f*b+g*R,r[8]=d*p+f*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new we;function ru(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=_o("canvas");return i.style.display="block",i}var qc={};function mr(i){i in qc||(qc[i]=!0,console.warn(i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ud(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function dd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var De={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ke&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ke&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?Wo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yc=[.64,.33,.3,.6,.15,.06],Zc=[.2126,.7152,.0722],$c=[.3127,.329],Jc=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);De.define({[js]:{primaries:Yc,whitePoint:$c,transfer:Wo,toXYZ:Jc,fromXYZ:Kc,luminanceCoefficients:Zc,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:Yc,whitePoint:$c,transfer:ke,toXYZ:Jc,fromXYZ:Kc,luminanceCoefficients:Zc,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}});var _s,Rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=_o("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pa(s[o].image)):r.push(pa(s[o]))}else r=pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pd=0,Bn=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=os,s=os,r=oi,o=yi,a=ei,l=wi,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=tr(),this.name="",this.source=new yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Yh;Bn.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,I=(p+1)/2,R=(h+d)/4,C=(u+v)/4,L=(g+m)/4;return b>_&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=C/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=C/r,s=L/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mo=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let I=Math.sqrt(b),R=Math.atan2(I,p*M);m=Math.sin(m*R)/I,a=Math.sin(a*R)/I}let _=a*M;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new F,Qc=new Xe,ni=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),Hr.subVectors(this.max,cr),ys.subVectors(t.a,cr),Ms.subVectors(t.b,cr),bs.subVectors(t.c,cr),Ri.subVectors(Ms,ys),Ci.subVectors(bs,Ms),Ki.subVectors(ys,bs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Ki.z,Ki.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Ki.z,0,-Ki.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Ki.y,Ki.x,0];return!ga(e,ys,Ms,bs,Hr)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,ys,Ms,bs,Hr))?!1:(Vr.crossVectors(Ri,Ci),e=[Vr.x,Vr.y,Vr.z],ga(e,ys,Ms,bs,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new F,new F,new F,new F,new F,new F,new F,new F],Qn=new F,kr=new ni,ys=new F,Ms=new F,bs=new F,Ri=new F,Ci=new F,Ki=new F,cr=new F,Hr=new F,Vr=new F,Qi=new F;function ga(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var md=new ni,hr=new F,xa=new F,ls=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(xa)),this.expandByPoint(hr.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new F,va=new F,Gr=new F,Ii=new F,_a=new F,Wr=new F,ya=new F,Pl=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(va);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Gr),a=Ii.dot(this.direction),l=-Ii.dot(Gr),c=Ii.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(Gr,d),f}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){_a.subVectors(e,t),Wr.subVectors(n,t),ya.crossVectors(_a,Wr);let o=this.direction.dot(ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let l=a*this.direction.dot(Wr.crossVectors(Ii,Wr));if(l<0)return null;let c=a*this.direction.dot(_a.cross(Ii));if(c<0||l+c>o)return null;let h=-a*Ii.dot(ya);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,xd)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Pi.crossVectors(n,Hn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Pi.crossVectors(n,Hn)),Pi.normalize(),Xr.crossVectors(Hn,Pi),s[0]=Pi.x,s[4]=Xr.x,s[8]=Hn.x,s[1]=Pi.y,s[5]=Xr.y,s[9]=Hn.y,s[2]=Pi.z,s[6]=Xr.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],b=n[7],_=n[11],I=n[15],R=s[0],C=s[4],L=s[8],w=s[12],y=s[1],D=s[5],V=s[9],G=s[13],Y=s[2],tt=s[6],Z=s[10],at=s[14],W=s[3],st=s[7],Rt=s[11],Ot=s[15];return r[0]=o*R+a*y+l*Y+c*W,r[4]=o*C+a*D+l*tt+c*st,r[8]=o*L+a*V+l*Z+c*Rt,r[12]=o*w+a*G+l*at+c*Ot,r[1]=h*R+u*y+d*Y+f*W,r[5]=h*C+u*D+d*tt+f*st,r[9]=h*L+u*V+d*Z+f*Rt,r[13]=h*w+u*G+d*at+f*Ot,r[2]=g*R+v*y+m*Y+p*W,r[6]=g*C+v*D+m*tt+p*st,r[10]=g*L+v*V+m*Z+p*Rt,r[14]=g*w+v*G+m*at+p*Ot,r[3]=M*R+b*y+_*Y+I*W,r[7]=M*C+b*D+_*tt+I*st,r[11]=M*L+b*V+_*Z+I*Rt,r[15]=M*w+b*G+_*at+I*Ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,b=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,I=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,R=e*M+n*b+s*_+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=M*C,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*C,t[4]=b*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=_*C,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*C,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=I*C,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,M=l*c,b=l*h,_=l*u,I=n.x,R=n.y,C=n.z;return s[0]=(1-(v+p))*I,s[1]=(f+_)*I,s[2]=(g-b)*I,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(d+p))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+b)*C,s[9]=(m-M)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let c=1/r,h=1/o,u=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Mi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,v;if(a===Mi)g=(o+r)*u,v=-2*u;else if(a===vo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new F,jn=new Ve,gd=new F(0,0,0),xd=new F(1,1,1),Pi=new F,Xr=new F,Hn=new F,jc=new Ve,th=new Xe,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,eh=new F,ws=new Xe,pi=new Ve,qr=new F,ur=new F,_d=new F,yd=new Xe,nh=new F(1,0,0),ih=new F(0,1,0),sh=new F(0,0,1),rh={type:"added"},Md={type:"removed"},Es={type:"childadded",child:null},Ma={type:"childremoved",child:null},zn=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new on,n=new Xe,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new we}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(ur,qr,this.up):pi.lookAt(qr,ur,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(pi),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Md),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};zn.DEFAULT_UP=new F(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new F,mi=new F,ba=new F,gi=new F,Ts=new F,As=new F,oh=new F,Sa=new F,wa=new F,Ea=new F,Ta=new Ze,Aa=new Ze,Ra=new Ze,ss=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),mi.subVectors(n,e),ba.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(mi),l=ti.dot(ba),c=mi.dot(mi),h=mi.dot(ba),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ta,r.x),o.addScaledVector(Aa,r.y),o.addScaledVector(Ra,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),mi.subVectors(t,e),ti.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),ti.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,n),As.subVectors(r,n),Sa.subVectors(t,n);let l=Ts.dot(Sa),c=As.dot(Sa);if(l<=0&&c<=0)return e.copy(n);wa.subVectors(t,s);let h=Ts.dot(wa),u=As.dot(wa);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ts,o);Ea.subVectors(t,r);let f=Ts.dot(Ea),g=As.dot(Ea);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(As,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return oh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(oh,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ts,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=ld(t,1),e=bn(e,0,1),n=bn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ca(o,r,t+1/3),this.g=Ca(o,r,t),this.b=Ca(o,r,t-1/3)}return De.toWorkingColorSpace(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return De.fromWorkingColorSpace(Tn.copy(this),t),Math.round(bn(Tn.r*255,0,255))*65536+Math.round(bn(Tn.g*255,0,255))*256+Math.round(bn(Tn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.fromWorkingColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Fn){De.fromWorkingColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(Yr);let n=da(Li.h,Yr.h,e),s=da(Li.s,Yr.s,e),r=da(Li.l,Yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ie;ie.NAMES=ou;var bd=0,cs=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=tr(),this.name="",this.blending=Ni,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Mr,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Mr&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ws=class extends cs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var un=new F,Zr=new ct,dn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=lr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array),s=Nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),n=Nn(n,this.array),s=Nn(s,this.array),r=Nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}};var So=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wo=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sd=0,Zn=new Ve,Ia=new zn,Rs=new F,Vn=new ni,dr=new ni,vn=new F,$e=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ru(t)?wo:So)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(Vn.min,dr.min),Vn.expandByPoint(vn),vn.addVectors(Vn.max,dr.max),Vn.expandByPoint(vn)):(Vn.expandByPoint(dr.min),Vn.expandByPoint(dr.max))}Vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),vn.add(Rs)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new F,l[L]=new F;let c=new F,h=new F,u=new F,d=new ct,f=new ct,g=new ct,v=new F,m=new F;function p(L,w,y){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[L].add(v),a[w].add(v),a[y].add(v),l[L].add(m),l[w].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,w=M.length;L<w;++L){let y=M[L],D=y.start,V=y.count;for(let G=D,Y=D+V;G<Y;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new F,_=new F,I=new F,R=new F;function C(L){I.fromBufferAttribute(s,L),R.copy(I);let w=a[L];b.copy(w),b.sub(I.multiplyScalar(I.dot(w))).normalize(),_.crossVectors(R,w);let D=_.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,D)}for(let L=0,w=M.length;L<w;++L){let y=M[L],D=y.start,V=y.count;for(let G=D,Y=D+V;G<Y;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new dn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ah=new Ve,ji=new Pl,$r=new ls,lh=new F,Jr=new F,Kr=new F,Qr=new F,Pa=new F,jr=new F,ch=new F,to=new F,He=class extends zn{constructor(t=new $e,e=new Ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Pa.fromBufferAttribute(u,t),o?jr.addScaledVector(Pa,h):jr.addScaledVector(Pa.sub(e),h))}e.add(jr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!($r.containsPoint(ji.origin)===!1&&(ji.intersectSphere($r,lh)===null||ji.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(ah.copy(r).invert(),ji.copy(t.ray).applyMatrix4(ah),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,I=b;_<I;_+=3){let R=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);s=eo(this,p,t,n,c,h,u,R,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=eo(this,o,t,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,I=b;_<I;_+=3){let R=_,C=_+1,L=_+2;s=eo(this,p,t,n,c,h,u,R,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=m,b=m+1,_=m+2;s=eo(this,o,t,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wd(i,t,e,n,s,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;to.copy(a),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Jr),i.getVertexPosition(l,Kr),i.getVertexPosition(c,Qr);let h=wd(i,t,e,n,Jr,Kr,Qr,ch);if(h){let u=new F;ss.getBarycoord(ch,Jr,Kr,Qr,u),s&&(h.uv=ss.getInterpolatedAttribute(s,a,l,c,u,new ct)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};ss.getNormal(Jr,Kr,Qr,d.normal),h.face=d,h.barycoord=u}return h}var hs=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function g(v,m,p,M,b,_,I,R,C,L,w){let y=_/C,D=I/L,V=_/2,G=I/2,Y=R/2,tt=C+1,Z=L+1,at=0,W=0,st=new F;for(let Rt=0;Rt<Z;Rt++){let Ot=Rt*D-G;for(let oe=0;oe<tt;oe++){let Pt=oe*y-V;st[v]=Pt*M,st[m]=Ot*b,st[p]=Y,c.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[p]=R>0?1:-1,h.push(st.x,st.y,st.z),u.push(oe/C),u.push(1-Rt/L),at+=1}}for(let Rt=0;Rt<L;Rt++)for(let Ot=0;Ot<C;Ot++){let oe=d+Ot+tt*Rt,Pt=d+Ot+tt*(Rt+1),K=d+(Ot+1)+tt*(Rt+1),bt=d+(Ot+1)+tt*Rt;l.push(oe,Pt,bt),l.push(Pt,K,bt),W+=6}a.addGroup(f,W,w),f+=W,d+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ed(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var Hi={clone:Xs,merge:Cn},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends cs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Eo=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new F,hh=new ct,uh=new ct,An=class extends Eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,hh,uh),e.subVectors(uh,hh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Is=1,Ll=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Cs,Is,t,e);s.layers=this.layers,this.add(s);let r=new An(Cs,Is,t,e);r.layers=this.layers,this.add(r);let o=new An(Cs,Is,t,e);o.layers=this.layers,this.add(o);let a=new An(Cs,Is,t,e);a.layers=this.layers,this.add(a);let l=new An(Cs,Is,t,e);l.layers=this.layers,this.add(l);let c=new An(Cs,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},To=class extends Bn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dl=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:li});r.uniforms.tEquirect.value=e;let o=new He(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=oi),new Ll(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},La=new F,Rd=new F,Cd=new we,vi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=La.subVectors(n,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cd.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new ls,no=new F,Sr=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],b=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+M).normalize(),n[3].setComponents(l-o,d-h,m-g,_-M).normalize(),n[4].setComponents(l-a,d-u,m-v,_-b).normalize(),e===Mi)n[5].setComponents(l+a,d+u,m+v,_+b).normalize();else if(e===vo)n[5].setComponents(a,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Id(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ei=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let b=0;b<c;b++){let _=b*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,_=M+c*(p+1),I=M+1+c*(p+1),R=M+1+c*p;f.push(b,_,R),f.push(_,I,R)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,Bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sf=`uniform bool receiveShadow;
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
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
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
#endif`,If=`struct PhysicalMaterial {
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
}`,Pf=`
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Pd,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:Bd,batching_pars_vertex:zd,batching_vertex:kd,begin_vertex:Hd,beginnormal_vertex:Vd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:$d,color_fragment:Jd,color_pars_fragment:Kd,color_pars_vertex:Qd,color_vertex:jd,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:rf,emissivemap_fragment:of,emissivemap_pars_fragment:af,colorspace_fragment:lf,colorspace_pars_fragment:cf,envmap_fragment:hf,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:ff,envmap_physical_pars_fragment:wf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:xf,fog_pars_fragment:vf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:yf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:bf,lights_pars_begin:Sf,lights_toon_fragment:Ef,lights_toon_pars_fragment:Tf,lights_phong_fragment:Af,lights_phong_pars_fragment:Rf,lights_physical_fragment:Cf,lights_physical_pars_fragment:If,lights_fragment_begin:Pf,lights_fragment_maps:Lf,lights_fragment_end:Df,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Of,map_fragment:Bf,map_pars_fragment:zf,map_particle_fragment:kf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Vf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:qf,morphtarget_pars_vertex:Yf,morphtarget_vertex:Zf,normal_fragment_begin:$f,normal_fragment_maps:Jf,normal_pars_fragment:Kf,normal_pars_vertex:Qf,normal_vertex:jf,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:op,premultiplied_alpha_fragment:ap,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:xp,skinning_pars_vertex:vp,skinning_vertex:_p,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:bp,tonemapping_fragment:Sp,tonemapping_pars_fragment:wp,transmission_fragment:Ep,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:Rp,uv_vertex:Cp,worldpos_vertex:Ip,background_vert:Pp,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Fp,depth_vert:Op,depth_frag:Bp,distanceRGBA_vert:zp,distanceRGBA_frag:kp,equirect_vert:Hp,equirect_frag:Vp,linedashed_vert:Gp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:$p,meshmatcap_frag:Jp,meshnormal_vert:Kp,meshnormal_frag:Qp,meshphong_vert:jp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:om,shadow_vert:am,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},Ft={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},ri={basic:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Cn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Cn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Cn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Cn([Ft.points,Ft.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Cn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Cn([Ft.common,Ft.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Cn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Cn([Ft.sprite,Ft.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Cn([Ft.common,Ft.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Cn([Ft.lights,Ft.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};ri.physical={uniforms:Cn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var io={r:0,b:0,g:0},es=new on,um=new Ve;function dm(i,t,e,n,s,r,o){let a=new ie(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function v(M){let b=!1,_=g(M);_===null?p(a,l):_&&_.isColor&&(p(_,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let _=g(b);_&&(_.isCubeTexture||_.mapping===Go)?(h===void 0&&(h=new He(new hs(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Xs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),es.copy(b.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(es)),h.material.toneMapped=De.getTransfer(_.colorSpace)!==ke,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new He(new Ei(2,2),new Ue({name:"BackgroundMaterial",uniforms:Xs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=De.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(io,au(i)),n.buffers.color.setClear(io.r,io.g,io.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m}}function fm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,D,V,G,Y){let tt=!1,Z=u(G,V,D);r!==Z&&(r=Z,c(r.object)),tt=f(y,G,V,Y),tt&&g(y,G,V,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,_(y,D,V,G),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,D,V){let G=V.wireframe===!0,Y=n[y.id];Y===void 0&&(Y={},n[y.id]=Y);let tt=Y[D.id];tt===void 0&&(tt={},Y[D.id]=tt);let Z=tt[G];return Z===void 0&&(Z=d(l()),tt[G]=Z),Z}function d(y){let D=[],V=[],G=[];for(let Y=0;Y<e;Y++)D[Y]=0,V[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:G,object:y,attributes:{},index:null}}function f(y,D,V,G){let Y=r.attributes,tt=D.attributes,Z=0,at=V.getAttributes();for(let W in at)if(at[W].location>=0){let Rt=Y[W],Ot=tt[W];if(Ot===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Ot=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Ot=y.instanceColor)),Rt===void 0||Rt.attribute!==Ot||Ot&&Rt.data!==Ot.data)return!0;Z++}return r.attributesNum!==Z||r.index!==G}function g(y,D,V,G){let Y={},tt=D.attributes,Z=0,at=V.getAttributes();for(let W in at)if(at[W].location>=0){let Rt=tt[W];Rt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Rt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Rt=y.instanceColor));let Ot={};Ot.attribute=Rt,Rt&&Rt.data&&(Ot.data=Rt.data),Y[W]=Ot,Z++}r.attributes=Y,r.attributesNum=Z,r.index=G}function v(){let y=r.newAttributes;for(let D=0,V=y.length;D<V;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){let V=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;V[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),Y[y]!==D&&(i.vertexAttribDivisor(y,D),Y[y]=D)}function M(){let y=r.newAttributes,D=r.enabledAttributes;for(let V=0,G=D.length;V<G;V++)D[V]!==y[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function b(y,D,V,G,Y,tt,Z){Z===!0?i.vertexAttribIPointer(y,D,V,Y,tt):i.vertexAttribPointer(y,D,V,G,Y,tt)}function _(y,D,V,G){v();let Y=G.attributes,tt=V.getAttributes(),Z=D.defaultAttributeValues;for(let at in tt){let W=tt[at];if(W.location>=0){let st=Y[at];if(st===void 0&&(at==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),at==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){let Rt=st.normalized,Ot=st.itemSize,oe=t.get(st);if(oe===void 0)continue;let Pt=oe.buffer,K=oe.type,bt=oe.bytesPerElement,dt=K===i.INT||K===i.UNSIGNED_INT||st.gpuType===Mc;if(st.isInterleavedBufferAttribute){let ut=st.data,Ht=ut.stride,ae=st.offset;if(ut.isInstancedInterleavedBuffer){for(let qt=0;qt<W.locationSize;qt++)p(W.location+qt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let qt=0;qt<W.locationSize;qt++)m(W.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let qt=0;qt<W.locationSize;qt++)b(W.location+qt,Ot/W.locationSize,K,Rt,Ht*bt,(ae+Ot/W.locationSize*qt)*bt,dt)}else{if(st.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut,st.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let ut=0;ut<W.locationSize;ut++)b(W.location+ut,Ot/W.locationSize,K,Rt,Ot*bt,Ot/W.locationSize*ut*bt,dt)}}else if(Z!==void 0){let Rt=Z[at];if(Rt!==void 0)switch(Rt.length){case 2:i.vertexAttrib2fv(W.location,Rt);break;case 3:i.vertexAttrib3fv(W.location,Rt);break;case 4:i.vertexAttrib4fv(W.location,Rt);break;default:i.vertexAttrib1fv(W.location,Rt)}}}}M()}function I(){L();for(let y in n){let D=n[y];for(let V in D){let G=D[V];for(let Y in G)h(G[Y].object),delete G[Y];delete D[V]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let V in D){let G=D[V];for(let Y in G)h(G[Y].object),delete G[Y];delete D[V]}delete n[y.id]}function C(y){for(let D in n){let V=n[D];if(V[y.id]===void 0)continue;let G=V[y.id];for(let Y in G)h(G[Y].object),delete G[Y];delete V[y.id]}}function L(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function pm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ei&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==wi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ai&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:I,maxSamples:R}}function gm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vi,a=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,_=p.clippingState||null;l.value=_,_=h(g,d,b,f);for(let I=0;I!==b;++I)_[I]=e[I];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==v;++b,_+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function xm(i){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=zs:a===Qa&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===Qa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Dl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bi=class extends Eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ds=4,dh=[.125,.215,.35,.446,.526,.582],rs=20,Da=new Bi,fh=new ie,Ua=null,Na=0,Fa=0,Oa=!1,is=(1+Math.sqrt(5))/2,Ps=1/is,ph=[new F(-is,Ps,0),new F(is,Ps,0),new F(-Ps,0,is),new F(Ps,0,is),new F(0,is,-Ps),new F(0,is,Ps),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],qs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=Oa,t.scissorTest=!1,so(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Pn,format:ei,colorSpace:js,depthBuffer:!1},s=mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vm(r)),this._blurMaterial=_m(r,t,e)}return s}_compileMaterial(t){let e=new He(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,s){let a=new An(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(fh),h.toneMapping=ci,h.autoClear=!1;let f=new Ws({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new He(new hs,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(fh),v=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;so(s,M*b,p>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;so(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ph[(s-r-1)%ph.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new He(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let p=[],M=0;for(let C=0;C<rs;++C){let L=C/v,w=Math.exp(-L*L/2);p.push(w),C===0?M+=w:C<m&&(M+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],I=3*_*(s>b-Ds?s-b+Ds:0),R=4*(this._cubeSize-_);so(e,I,R,3*_,2*_),l.setRenderTarget(e),l.render(u,Da)}};function vm(i){let t=[],e=[],n=[],s=i,r=i-Ds+1+dh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ds?l=dh[o-i+Ds-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let R=0;R<f;R++){let C=R%3*2/3-1,L=R>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];M.set(w,v*g*R),b.set(d,m*g*R);let y=[R,R,R,R,R,R];_.set(y,p*g*R)}let I=new $e;I.setAttribute("position",new dn(M,v)),I.setAttribute("uv",new dn(b,m)),I.setAttribute("faceIndex",new dn(_,p)),t.push(I),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mh(i,t,e){let n=new fn(i,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _m(i,t,e){let n=new Float32Array(rs),s=new F(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function gh(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function xh(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function ym(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ka||l===Qa,h=l===zs||l===ks;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new qs(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new qs(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Mm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let b=0,_=M.length;b<_;b+=3){let I=M[b+0],R=M[b+1],C=M[b+2];d.push(I,R,R,C,C,I)}}else if(g!==void 0){let M=g.array;v=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let I=b+0,R=b+1,C=b+2;d.push(I,R,R,C,C,I)}}else return;let m=new(ru(d)?wo:So)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,t,e){let n=new WeakMap,s=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=a.attributes.position.count*b,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*I*4*u),C=new Mo(R,_,I,u);C.type=ai,C.needsUpdate=!0;let L=b*4;for(let y=0;y<u;y++){let D=m[y],V=p[y],G=M[y],Y=_*I*4*y;for(let tt=0;tt<D.count;tt++){let Z=tt*L;f===!0&&(s.fromBufferAttribute(D,tt),R[Y+Z+0]=s.x,R[Y+Z+1]=s.y,R[Y+Z+2]=s.z,R[Y+Z+3]=0),g===!0&&(s.fromBufferAttribute(V,tt),R[Y+Z+4]=s.x,R[Y+Z+5]=s.y,R[Y+Z+6]=s.z,R[Y+Z+7]=0),v===!0&&(s.fromBufferAttribute(G,tt),R[Y+Z+8]=s.x,R[Y+Z+9]=s.y,R[Y+Z+10]=s.z,R[Y+Z+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new ct(_,I)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ao=class extends Bn{constructor(t,e,n,s,r,o,a,l,c,h=Ns){if(h!==Ns&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ns&&(n=as),n===void 0&&h===Gs&&(n=Vs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Gn,this.minFilter=l!==void 0?l:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cu=new Bn,vh=new Ao(1,1),hu=new Mo,uu=new Il,du=new To,_h=[],yh=[],Mh=new Float32Array(16),bh=new Float32Array(9),Sh=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xo(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),mn(e,n)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;bh.set(n),i.uniformMatrix3fv(this.addr,!1,bh),mn(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Mh.set(n),i.uniformMatrix4fv(this.addr,!1,Mh),mn(e,n)}}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function Bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vh.compareFunction=su,r=vh):r=cu,e.setTexture2D(t||r,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||du,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function qm(i){switch(i){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Im;case 35674:return Pm;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return zm;case 36295:return km;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}function Ym(i,t){i.uniform1fv(this.addr,t)}function Zm(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function $m(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function Jm(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function Km(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qm(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jm(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t0(i,t){i.uniform1iv(this.addr,t)}function e0(i,t){i.uniform2iv(this.addr,t)}function n0(i,t){i.uniform3iv(this.addr,t)}function i0(i,t){i.uniform4iv(this.addr,t)}function s0(i,t){i.uniform1uiv(this.addr,t)}function r0(i,t){i.uniform2uiv(this.addr,t)}function o0(i,t){i.uniform3uiv(this.addr,t)}function a0(i,t){i.uniform4uiv(this.addr,t)}function l0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||cu,r[o])}function c0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uu,r[o])}function h0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||du,r[o])}function u0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hu,r[o])}function d0(i){switch(i){case 5126:return Ym;case 35664:return Zm;case 35665:return $m;case 35666:return Jm;case 35674:return Km;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return o0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}var Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qm(e.type)}},Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d0(e.type)}},Fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ba=/(\w+)(\])?(\[|\.)?/g;function wh(i,t){i.seq.push(t),i.map[t.id]=t}function f0(i,t,e){let n=i.name,s=n.length;for(Ba.lastIndex=0;;){let r=Ba.exec(n),o=Ba.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wh(e,c===void 0?new Ul(a,i,t):new Nl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Fl(a),wh(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);f0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Eh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var p0=37297,m0=0;function g0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Th=new we;function x0(i){De._getMatrix(Th,De.workingColorSpace,i);let t=`mat3( ${Th.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case Wo:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ah(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+g0(i.getShaderSource(t),o)}else return s}function v0(i,t){let e=x0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _0(i,t){let e;switch(t){case gc:e="Linear";break;case xc:e="Reinhard";break;case vc:e="Cineon";break;case Dr:e="ACESFilmic";break;case _c:e="AgX";break;case yc:e="Neutral";break;case Ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ro=new F;function y0(){De.getLuminanceCoefficients(ro);let i=ro.x.toFixed(4),t=ro.y.toFixed(4),e=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function b0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function gr(i){return i!==""}function Rh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(w0,T0)}var E0=new Map;function T0(i,t){let e=Ae[t];if(e===void 0){let n=E0.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}var A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(A0,R0)}function R0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function C0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function I0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case ks:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function L0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Zu:t="ENVMAP_BLENDING_MIX";break;case $u:t="ENVMAP_BLENDING_ADD";break}return t}function D0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=C0(e),c=I0(e),h=P0(e),u=L0(e),d=D0(e),f=M0(e),g=b0(r),v=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Ae.tonemapping_pars_fragment:"",e.toneMapping!==ci?_0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,v0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),o=Ol(o),o=Rh(o,e),o=Ch(o,e),a=Ol(a),a=Rh(a,e),a=Ch(a,e),o=Ih(o),a=Ih(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,_=M+p+a,I=Eh(s,s.VERTEX_SHADER,b),R=Eh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(D){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v).trim(),G=s.getShaderInfoLog(I).trim(),Y=s.getShaderInfoLog(R).trim(),tt=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,R);else{let at=Ah(s,I,"vertex"),W=Ah(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+at+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||Y==="")&&(Z=!1);Z&&(D.diagnostics={runnable:tt,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(I),s.deleteShader(R),L=new Os(s,v),w=S0(s,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,p0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=R,this}var N0=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zl(t),e.set(t,n)),n}},zl=class{constructor(t){this.id=N0++,this.code=t,this.usedTimes=0}};function F0(i,t,e,n,s,r,o){let a=new bo,l=new Bl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,D,V,G){let Y=V.fog,tt=G.geometry,Z=w.isMeshStandardMaterial?V.environment:null,at=(w.isMeshStandardMaterial?e:t).get(w.envMap||Z),W=at&&at.mapping===Go?at.image.height:null,st=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Rt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ot=Rt!==void 0?Rt.length:0,oe=0;tt.morphAttributes.position!==void 0&&(oe=1),tt.morphAttributes.normal!==void 0&&(oe=2),tt.morphAttributes.color!==void 0&&(oe=3);let Pt,K,bt,dt;if(st){let Be=ri[st];Pt=Be.vertexShader,K=Be.fragmentShader}else Pt=w.vertexShader,K=w.fragmentShader,l.update(w),bt=l.getVertexShaderID(w),dt=l.getFragmentShaderID(w);let ut=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),ae=G.isInstancedMesh===!0,qt=G.isBatchedMesh===!0,ge=!!w.map,it=!!w.matcap,xt=!!at,P=!!w.aoMap,Yt=!!w.lightMap,ft=!!w.bumpMap,Lt=!!w.normalMap,Mt=!!w.displacementMap,Wt=!!w.emissiveMap,Ct=!!w.metalnessMap,T=!!w.roughnessMap,S=w.anisotropy>0,q=w.clearcoat>0,rt=w.dispersion>0,pt=w.iridescence>0,ot=w.sheen>0,$t=w.transmission>0,Ut=S&&!!w.anisotropyMap,Xt=q&&!!w.clearcoatMap,Ie=q&&!!w.clearcoatNormalMap,St=q&&!!w.clearcoatRoughnessMap,Jt=pt&&!!w.iridescenceMap,ue=pt&&!!w.iridescenceThicknessMap,fe=ot&&!!w.sheenColorMap,Kt=ot&&!!w.sheenRoughnessMap,Pe=!!w.specularMap,_e=!!w.specularColorMap,Ge=!!w.specularIntensityMap,B=$t&&!!w.transmissionMap,Nt=$t&&!!w.thicknessMap,et=!!w.gradientMap,ht=!!w.alphaMap,Bt=w.alphaTest>0,zt=!!w.alphaHash,ye=!!w.extensions,Ke=ci;w.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let gn={shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:Pt,fragmentShader:K,defines:w.defines,customVertexShaderID:bt,customFragmentShaderID:dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:qt,batchingColor:qt&&G._colorsTexture!==null,instancing:ae,instancingColor:ae&&G.instanceColor!==null,instancingMorph:ae&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:js,alphaToCoverage:!!w.alphaToCoverage,map:ge,matcap:it,envMap:xt,envMapMode:xt&&at.mapping,envMapCubeUVHeight:W,aoMap:P,lightMap:Yt,bumpMap:ft,normalMap:Lt,displacementMap:d&&Mt,emissiveMap:Wt,normalMapObjectSpace:Lt&&w.normalMapType===td,normalMapTangentSpace:Lt&&w.normalMapType===iu,metalnessMap:Ct,roughnessMap:T,anisotropy:S,anisotropyMap:Ut,clearcoat:q,clearcoatMap:Xt,clearcoatNormalMap:Ie,clearcoatRoughnessMap:St,dispersion:rt,iridescence:pt,iridescenceMap:Jt,iridescenceThicknessMap:ue,sheen:ot,sheenColorMap:fe,sheenRoughnessMap:Kt,specularMap:Pe,specularColorMap:_e,specularIntensityMap:Ge,transmission:$t,transmissionMap:B,thicknessMap:Nt,gradientMap:et,opaque:w.transparent===!1&&w.blending===Ni&&w.alphaToCoverage===!1,alphaMap:ht,alphaTest:Bt,alphaHash:zt,combine:w.combine,mapUv:ge&&v(w.map.channel),aoMapUv:P&&v(w.aoMap.channel),lightMapUv:Yt&&v(w.lightMap.channel),bumpMapUv:ft&&v(w.bumpMap.channel),normalMapUv:Lt&&v(w.normalMap.channel),displacementMapUv:Mt&&v(w.displacementMap.channel),emissiveMapUv:Wt&&v(w.emissiveMap.channel),metalnessMapUv:Ct&&v(w.metalnessMap.channel),roughnessMapUv:T&&v(w.roughnessMap.channel),anisotropyMapUv:Ut&&v(w.anisotropyMap.channel),clearcoatMapUv:Xt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&v(w.sheenRoughnessMap.channel),specularMapUv:Pe&&v(w.specularMap.channel),specularColorMapUv:_e&&v(w.specularColorMap.channel),specularIntensityMapUv:Ge&&v(w.specularIntensityMap.channel),transmissionMapUv:B&&v(w.transmissionMap.channel),thicknessMapUv:Nt&&v(w.thicknessMap.channel),alphaMapUv:ht&&v(w.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Lt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!tt.attributes.uv&&(ge||ht),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ht,skinning:G.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:ge&&w.map.isVideoTexture===!0&&De.getTransfer(w.map.colorSpace)===ke,decodeVideoTextureEmissive:Wt&&w.emissiveMap.isVideoTexture===!0&&De.getTransfer(w.emissiveMap.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===In,flipSided:w.side===Sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ye&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&w.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return gn.vertexUv1s=c.has(1),gn.vertexUv2s=c.has(2),gn.vertexUv3s=c.has(3),c.clear(),gn}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)y.push(D),y.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(y,w),b(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let y=g[w.type],D;if(y){let V=ri[y];D=Hi.clone(V.uniforms)}else D=w.uniforms;return D}function I(w,y){let D;for(let V=0,G=h.length;V<G;V++){let Y=h[V];if(Y.cacheKey===y){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new U0(i,y,w,r),h.push(D)),D}function R(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:L}}function O0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function B0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||B0),n.length>1&&n.sort(d||Lh),s.length>1&&s.sort(d||Lh)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function z0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Dh,i.set(n,[o])):s>=r.length?(o=new Dh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function k0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ie};break;case"SpotLight":e={position:new F,direction:new F,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function H0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V0=0;function G0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W0(i){let t=new k0,e=H0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Ve,o=new Ve;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,b=0,_=0,I=0,R=0,C=0;c.sort(G0);for(let w=0,y=c.length;w<y;w++){let D=c[w],V=D.color,G=D.intensity,Y=D.distance,tt=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=V.r*G,u+=V.g*G,d+=V.b*G;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],G);C++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let at=D.shadow,W=e.get(D);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=tt,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=Z,f++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(V).multiplyScalar(G),Z.distance=Y,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[v]=Z;let at=D.shadow;if(D.map&&(n.spotLightMap[I]=D.map,I++,at.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[v]=at.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=tt,_++}v++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(V).multiplyScalar(G),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=Z,m++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let at=D.shadow,W=e.get(D);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,W.shadowCameraNear=at.camera.near,W.shadowCameraFar=at.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=Z,g++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(G),Z.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==I||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=I,L.numLightProbes=C,n.version=V0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Uh(i){let t=new W0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function X0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Uh(i),t.set(s,[a])):r>=o.length?(a=new Uh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var kl=class extends cs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends cs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y0=`uniform sampler2D shadow_pass;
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
}`;function Z0(i,t,e){let n=new Sr,s=new ct,r=new ct,o=new Ze,a=new kl({depthPacking:ju}),l=new Hl,c={},h=e.maxTextureSize,u={[Fi]:Sn,[Sn]:Fi,[In]:In},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:q0,fragmentShader:Y0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let p=this.type;this.render=function(R,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(li),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let G=p!==xi&&this.type===xi,Y=p===xi&&this.type!==xi;for(let tt=0,Z=R.length;tt<Z;tt++){let at=R[tt],W=at.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let st=W.getFrameExtents();if(s.multiply(st),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,W.mapSize.y=r.y)),W.map===null||G===!0||Y===!0){let Ot=this.type!==xi?{minFilter:Gn,magFilter:Gn}:{};W.map!==null&&W.map.dispose(),W.map=new fn(s.x,s.y,Ot),W.map.texture.name=at.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Rt=W.getViewportCount();for(let Ot=0;Ot<Rt;Ot++){let oe=W.getViewport(Ot);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),V.viewport(o),W.updateMatrices(at,Ot),n=W.getFrustum(),_(C,L,W.camera,at,this.type)}W.isPointLightShadow!==!0&&this.type===xi&&M(W,L),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,D)};function M(R,C){let L=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new fn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,L,f,v,null)}function b(R,C,L,w){let y=null,D=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)y=D;else if(y=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let V=y.uuid,G=C.uuid,Y=c[V];Y===void 0&&(Y={},c[V]=Y);let tt=Y[G];tt===void 0&&(tt=y.clone(),Y[G]=tt,C.addEventListener("dispose",I)),y=tt}if(y.visible=C.visible,y.wireframe=C.wireframe,w===xi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=i.properties.get(y);V.light=L}return y}function _(R,C,L,w,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===xi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);let G=t.update(R),Y=R.material;if(Array.isArray(Y)){let tt=G.groups;for(let Z=0,at=tt.length;Z<at;Z++){let W=tt[Z],st=Y[W.materialIndex];if(st&&st.visible){let Rt=b(R,st,w,y);R.onBeforeShadow(i,R,C,L,G,Rt,W),i.renderBufferDirect(L,null,G,Rt,R,W),R.onAfterShadow(i,R,C,L,G,Rt,W)}}}else if(Y.visible){let tt=b(R,Y,w,y);R.onBeforeShadow(i,R,C,L,G,tt,null),i.renderBufferDirect(L,null,G,tt,R,null),R.onAfterShadow(i,R,C,L,G,tt,null)}}let V=R.children;for(let G=0,Y=V.length;G<Y;G++)_(V[G],C,L,w,y)}function I(R){R.target.removeEventListener("dispose",I);for(let L in c){let w=c[L],y=R.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var $0={[Wa]:Xa,[qa]:$a,[Ya]:Ja,[Bs]:Za,[Xa]:Wa,[$a]:qa,[Ja]:Ya,[Za]:Bs};function J0(i,t){function e(){let B=!1,Nt=new Ze,et=null,ht=new Ze(0,0,0,0);return{setMask:function(Bt){et!==Bt&&!B&&(i.colorMask(Bt,Bt,Bt,Bt),et=Bt)},setLocked:function(Bt){B=Bt},setClear:function(Bt,zt,ye,Ke,gn){gn===!0&&(Bt*=Ke,zt*=Ke,ye*=Ke),Nt.set(Bt,zt,ye,Ke),ht.equals(Nt)===!1&&(i.clearColor(Bt,zt,ye,Ke),ht.copy(Nt))},reset:function(){B=!1,et=null,ht.set(-1,0,0,0)}}}function n(){let B=!1,Nt=!1,et=null,ht=null,Bt=null;return{setReversed:function(zt){if(Nt!==zt){let ye=t.get("EXT_clip_control");Nt?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT);let Ke=Bt;Bt=null,this.setClear(Ke)}Nt=zt},getReversed:function(){return Nt},setTest:function(zt){zt?ut(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(zt){et!==zt&&!B&&(i.depthMask(zt),et=zt)},setFunc:function(zt){if(Nt&&(zt=$0[zt]),ht!==zt){switch(zt){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=zt}},setLocked:function(zt){B=zt},setClear:function(zt){Bt!==zt&&(Nt&&(zt=1-zt),i.clearDepth(zt),Bt=zt)},reset:function(){B=!1,et=null,ht=null,Bt=null,Nt=!1}}}function s(){let B=!1,Nt=null,et=null,ht=null,Bt=null,zt=null,ye=null,Ke=null,gn=null;return{setTest:function(Be){B||(Be?ut(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Be){Nt!==Be&&!B&&(i.stencilMask(Be),Nt=Be)},setFunc:function(Be,Dn,Rn){(et!==Be||ht!==Dn||Bt!==Rn)&&(i.stencilFunc(Be,Dn,Rn),et=Be,ht=Dn,Bt=Rn)},setOp:function(Be,Dn,Rn){(zt!==Be||ye!==Dn||Ke!==Rn)&&(i.stencilOp(Be,Dn,Rn),zt=Be,ye=Dn,Ke=Rn)},setLocked:function(Be){B=Be},setClear:function(Be){gn!==Be&&(i.clearStencil(Be),gn=Be)},reset:function(){B=!1,Nt=null,et=null,ht=null,Bt=null,zt=null,ye=null,Ke=null,gn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,_=null,I=null,R=null,C=new ie(0,0,0),L=0,w=!1,y=null,D=null,V=null,G=null,Y=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,at=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=at>=1):W.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=at>=2);let st=null,Rt={},Ot=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Pt=new Ze().fromArray(Ot),K=new Ze().fromArray(oe);function bt(B,Nt,et,ht){let Bt=new Uint8Array(4),zt=i.createTexture();i.bindTexture(B,zt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<et;ye++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Nt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Nt+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return zt}let dt={};dt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(Bs),ft(!1),Lt(Oc),ut(i.CULL_FACE),P(li);function ut(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ht(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ae(B,Nt){return u[B]!==Nt?(i.bindFramebuffer(B,Nt),u[B]=Nt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Nt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Nt),!0):!1}function qt(B,Nt){let et=f,ht=!1;if(B){et=d.get(Nt),et===void 0&&(et=[],d.set(Nt,et));let Bt=B.textures;if(et.length!==Bt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,ye=Bt.length;zt<ye;zt++)et[zt]=i.COLOR_ATTACHMENT0+zt;et.length=Bt.length,ht=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ht=!0);ht&&i.drawBuffers(et)}function ge(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let it={[_i]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};it[Uu]=i.MIN,it[Nu]=i.MAX;let xt={[Fu]:i.ZERO,[mc]:i.ONE,[Ou]:i.SRC_COLOR,[Ga]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[Hu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Bu]:i.ONE_MINUS_SRC_COLOR,[Mr]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,Nt,et,ht,Bt,zt,ye,Ke,gn,Be){if(B===li){v===!0&&(Ht(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),B!==pc){if(B!==m||Be!==w){if((p!==_i||_!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,_=_i),Be)switch(B){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,b=null,I=null,R=null,C.set(0,0,0),L=0,m=B,w=Be}return}Bt=Bt||Nt,zt=zt||et,ye=ye||ht,(Nt!==p||Bt!==_)&&(i.blendEquationSeparate(it[Nt],it[Bt]),p=Nt,_=Bt),(et!==M||ht!==b||zt!==I||ye!==R)&&(i.blendFuncSeparate(xt[et],xt[ht],xt[zt],xt[ye]),M=et,b=ht,I=zt,R=ye),(Ke.equals(C)===!1||gn!==L)&&(i.blendColor(Ke.r,Ke.g,Ke.b,gn),C.copy(Ke),L=gn),m=B,w=!1}function Yt(B,Nt){B.side===In?Ht(i.CULL_FACE):ut(i.CULL_FACE);let et=B.side===Sn;Nt&&(et=!et),ft(et),B.blending===Ni&&B.transparent===!1?P(li):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ht=B.stencilWrite;a.setTest(ht),ht&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Wt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(B){y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),y=B)}function Lt(B){B!==Iu?(ut(i.CULL_FACE),B!==D&&(B===Oc?i.cullFace(i.BACK):B===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),D=B}function Mt(B){B!==V&&(Z&&i.lineWidth(B),V=B)}function Wt(B,Nt,et){B?(ut(i.POLYGON_OFFSET_FILL),(G!==Nt||Y!==et)&&(i.polygonOffset(Nt,et),G=Nt,Y=et)):Ht(i.POLYGON_OFFSET_FILL)}function Ct(B){B?ut(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function T(B){B===void 0&&(B=i.TEXTURE0+tt-1),st!==B&&(i.activeTexture(B),st=B)}function S(B,Nt,et){et===void 0&&(st===null?et=i.TEXTURE0+tt-1:et=st);let ht=Rt[et];ht===void 0&&(ht={type:void 0,texture:void 0},Rt[et]=ht),(ht.type!==B||ht.texture!==Nt)&&(st!==et&&(i.activeTexture(et),st=et),i.bindTexture(B,Nt||dt[B]),ht.type=B,ht.texture=Nt)}function q(){let B=Rt[st];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $t(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(B){Pt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Pt.copy(B))}function Kt(B){K.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),K.copy(B))}function Pe(B,Nt){let et=c.get(Nt);et===void 0&&(et=new WeakMap,c.set(Nt,et));let ht=et.get(B);ht===void 0&&(ht=i.getUniformBlockIndex(Nt,B.name),et.set(B,ht))}function _e(B,Nt){let ht=c.get(Nt).get(B);l.get(Nt)!==ht&&(i.uniformBlockBinding(Nt,ht,B.__bindingPointIndex),l.set(Nt,ht))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,Rt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,_=null,I=null,R=null,C=new ie(0,0,0),L=0,w=!1,y=null,D=null,V=null,G=null,Y=null,Pt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ht,bindFramebuffer:ae,drawBuffers:qt,useProgram:ge,setBlending:P,setMaterial:Yt,setFlipSided:ft,setCullFace:Lt,setLineWidth:Mt,setPolygonOffset:Wt,setScissorTest:Ct,activeTexture:T,bindTexture:S,unbindTexture:q,compressedTexImage2D:rt,compressedTexImage3D:pt,texImage2D:Jt,texImage3D:ue,updateUBOMapping:Pe,uniformBlockBinding:_e,texStorage2D:Ie,texStorage3D:St,texSubImage2D:ot,texSubImage3D:$t,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Xt,scissor:fe,viewport:Kt,reset:Ge}}function Nh(i,t,e,n){let s=K0(n);switch(e){case Kh:return i*t;case jh:return i*t;case tu:return i*t*2;case wc:return i*t/s.components*s.byteLength;case Ec:return i*t/s.components*s.byteLength;case eu:return i*t*2/s.components*s.byteLength;case Tc:return i*t*2/s.components*s.byteLength;case Qh:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Ac:return i*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nu:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case wi:case Zh:return{byteLength:1,components:1};case br:case $h:case Pn:return{byteLength:2,components:1};case bc:case Sc:return{byteLength:2,components:4};case as:case Mc:case ai:return{byteLength:4,components:1};case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Q0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return f?new OffscreenCanvas(T,S):_o("canvas")}function v(T,S,q){let rt=1,pt=Ct(T);if((pt.width>q||pt.height>q)&&(rt=q/Math.max(pt.width,pt.height)),rt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ot=Math.floor(rt*pt.width),$t=Math.floor(rt*pt.height);u===void 0&&(u=g(ot,$t));let Ut=S?g(ot,$t):u;return Ut.width=ot,Ut.height=$t,Ut.getContext("2d").drawImage(T,0,0,ot,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ot+"x"+$t+")."),Ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,S,q,rt,pt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ot=S;if(S===i.RED&&(q===i.FLOAT&&(ot=i.R32F),q===i.HALF_FLOAT&&(ot=i.R16F),q===i.UNSIGNED_BYTE&&(ot=i.R8)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.R8UI),q===i.UNSIGNED_SHORT&&(ot=i.R16UI),q===i.UNSIGNED_INT&&(ot=i.R32UI),q===i.BYTE&&(ot=i.R8I),q===i.SHORT&&(ot=i.R16I),q===i.INT&&(ot=i.R32I)),S===i.RG&&(q===i.FLOAT&&(ot=i.RG32F),q===i.HALF_FLOAT&&(ot=i.RG16F),q===i.UNSIGNED_BYTE&&(ot=i.RG8)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),q===i.UNSIGNED_INT&&(ot=i.RG32UI),q===i.BYTE&&(ot=i.RG8I),q===i.SHORT&&(ot=i.RG16I),q===i.INT&&(ot=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),q===i.UNSIGNED_INT&&(ot=i.RGB32UI),q===i.BYTE&&(ot=i.RGB8I),q===i.SHORT&&(ot=i.RGB16I),q===i.INT&&(ot=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),q===i.BYTE&&(ot=i.RGBA8I),q===i.SHORT&&(ot=i.RGBA16I),q===i.INT&&(ot=i.RGBA32I)),S===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),S===i.RGBA){let $t=pt?Wo:De.getTransfer(rt);q===i.FLOAT&&(ot=i.RGBA32F),q===i.HALF_FLOAT&&(ot=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ot=$t===ke?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(T,S){let q;return T?S===null||S===as||S===Vs?q=i.DEPTH24_STENCIL8:S===ai?q=i.DEPTH32F_STENCIL8:S===br&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===as||S===Vs?q=i.DEPTH_COMPONENT24:S===ai?q=i.DEPTH_COMPONENT32F:S===br&&(q=i.DEPTH_COMPONENT16),q}function I(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Gn&&T.minFilter!==oi?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function R(T){let S=T.target;S.removeEventListener("dispose",R),L(S),S.isVideoTexture&&h.delete(S)}function C(T){let S=T.target;S.removeEventListener("dispose",C),y(S)}function L(T){let S=n.get(T);if(S.__webglInit===void 0)return;let q=T.source,rt=d.get(q);if(rt){let pt=rt[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&w(T),Object.keys(rt).length===0&&d.delete(q)}n.remove(T)}function w(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let q=T.source,rt=d.get(q);delete rt[S.__cacheKey],o.memory.textures--}function y(T){let S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let pt=0;pt<S.__webglFramebuffer[rt].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[rt][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=T.textures;for(let rt=0,pt=q.length;rt<pt;rt++){let ot=n.get(q[rt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(q[rt])}n.remove(T)}let D=0;function V(){D=0}function G(){let T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function Y(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function tt(T,S){let q=n.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){let rt=T.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,T,S);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function Z(T,S){let q=n.get(T);if(T.version>0&&q.__version!==T.version){K(q,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function at(T,S){let q=n.get(T);if(T.version>0&&q.__version!==T.version){K(q,T,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function W(T,S){let q=n.get(T);if(T.version>0&&q.__version!==T.version){bt(q,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let st={[Hs]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Rt={[Gn]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Ot={[ed]:i.NEVER,[ad]:i.ALWAYS,[nd]:i.LESS,[su]:i.LEQUAL,[id]:i.EQUAL,[od]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function oe(T,S){if(S.type===ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===oi||S.magFilter===ca||S.magFilter===zr||S.magFilter===yi||S.minFilter===oi||S.minFilter===ca||S.minFilter===zr||S.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,st[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,st[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,st[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Rt[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Rt[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Gn||S.minFilter!==zr&&S.minFilter!==yi||S.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Pt(T,S){let q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",R));let rt=S.source,pt=d.get(rt);pt===void 0&&(pt={},d.set(rt,pt));let ot=Y(S);if(ot!==T.__cacheKey){pt[ot]===void 0&&(pt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),pt[ot].usedTimes++;let $t=pt[T.__cacheKey];$t!==void 0&&(pt[T.__cacheKey].usedTimes--,$t.usedTimes===0&&w(S)),T.__cacheKey=ot,T.__webglTexture=pt[ot].texture}return q}function K(T,S,q){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);let pt=Pt(T,S),ot=S.source;e.bindTexture(rt,T.__webglTexture,i.TEXTURE0+q);let $t=n.get(ot);if(ot.version!==$t.__version||pt===!0){e.activeTexture(i.TEXTURE0+q);let Ut=De.getPrimaries(De.workingColorSpace),Xt=S.colorSpace===Ui?null:De.getPrimaries(S.colorSpace),Ie=S.colorSpace===Ui||Ut===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let St=v(S.image,!1,s.maxTextureSize);St=Wt(S,St);let Jt=r.convert(S.format,S.colorSpace),ue=r.convert(S.type),fe=b(S.internalFormat,Jt,ue,S.colorSpace,S.isVideoTexture);oe(rt,S);let Kt,Pe=S.mipmaps,_e=S.isVideoTexture!==!0,Ge=$t.__version===void 0||pt===!0,B=ot.dataReady,Nt=I(S,St);if(S.isDepthTexture)fe=_(S.format===Gs,S.type),Ge&&(_e?e.texStorage2D(i.TEXTURE_2D,1,fe,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,fe,St.width,St.height,0,Jt,ue,null));else if(S.isDataTexture)if(Pe.length>0){_e&&Ge&&e.texStorage2D(i.TEXTURE_2D,Nt,fe,Pe[0].width,Pe[0].height);for(let et=0,ht=Pe.length;et<ht;et++)Kt=Pe[et],_e?B&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Kt.width,Kt.height,Jt,ue,Kt.data):e.texImage2D(i.TEXTURE_2D,et,fe,Kt.width,Kt.height,0,Jt,ue,Kt.data);S.generateMipmaps=!1}else _e?(Ge&&e.texStorage2D(i.TEXTURE_2D,Nt,fe,St.width,St.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Jt,ue,St.data)):e.texImage2D(i.TEXTURE_2D,0,fe,St.width,St.height,0,Jt,ue,St.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_e&&Ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,fe,Pe[0].width,Pe[0].height,St.depth);for(let et=0,ht=Pe.length;et<ht;et++)if(Kt=Pe[et],S.format!==ei)if(Jt!==null)if(_e){if(B)if(S.layerUpdates.size>0){let Bt=Nh(Kt.width,Kt.height,S.format,S.type);for(let zt of S.layerUpdates){let ye=Kt.data.subarray(zt*Bt/Kt.data.BYTES_PER_ELEMENT,(zt+1)*Bt/Kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,zt,Kt.width,Kt.height,1,Jt,ye)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Kt.width,Kt.height,St.depth,Jt,Kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,fe,Kt.width,Kt.height,St.depth,0,Kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Kt.width,Kt.height,St.depth,Jt,ue,Kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,fe,Kt.width,Kt.height,St.depth,0,Jt,ue,Kt.data)}else{_e&&Ge&&e.texStorage2D(i.TEXTURE_2D,Nt,fe,Pe[0].width,Pe[0].height);for(let et=0,ht=Pe.length;et<ht;et++)Kt=Pe[et],S.format!==ei?Jt!==null?_e?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Kt.width,Kt.height,Jt,Kt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,fe,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?B&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Kt.width,Kt.height,Jt,ue,Kt.data):e.texImage2D(i.TEXTURE_2D,et,fe,Kt.width,Kt.height,0,Jt,ue,Kt.data)}else if(S.isDataArrayTexture)if(_e){if(Ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,fe,St.width,St.height,St.depth),B)if(S.layerUpdates.size>0){let et=Nh(St.width,St.height,S.format,S.type);for(let ht of S.layerUpdates){let Bt=St.data.subarray(ht*et/St.data.BYTES_PER_ELEMENT,(ht+1)*et/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,St.width,St.height,1,Jt,ue,Bt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Jt,ue,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,St.width,St.height,St.depth,0,Jt,ue,St.data);else if(S.isData3DTexture)_e?(Ge&&e.texStorage3D(i.TEXTURE_3D,Nt,fe,St.width,St.height,St.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Jt,ue,St.data)):e.texImage3D(i.TEXTURE_3D,0,fe,St.width,St.height,St.depth,0,Jt,ue,St.data);else if(S.isFramebufferTexture){if(Ge)if(_e)e.texStorage2D(i.TEXTURE_2D,Nt,fe,St.width,St.height);else{let et=St.width,ht=St.height;for(let Bt=0;Bt<Nt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,fe,et,ht,0,Jt,ue,null),et>>=1,ht>>=1}}else if(Pe.length>0){if(_e&&Ge){let et=Ct(Pe[0]);e.texStorage2D(i.TEXTURE_2D,Nt,fe,et.width,et.height)}for(let et=0,ht=Pe.length;et<ht;et++)Kt=Pe[et],_e?B&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Jt,ue,Kt):e.texImage2D(i.TEXTURE_2D,et,fe,Jt,ue,Kt);S.generateMipmaps=!1}else if(_e){if(Ge){let et=Ct(St);e.texStorage2D(i.TEXTURE_2D,Nt,fe,et.width,et.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Jt,ue,St)}else e.texImage2D(i.TEXTURE_2D,0,fe,Jt,ue,St);m(S)&&p(rt),$t.__version=ot.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function bt(T,S,q){if(S.image.length!==6)return;let rt=Pt(T,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+q);let ot=n.get(pt);if(pt.version!==ot.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let $t=De.getPrimaries(De.workingColorSpace),Ut=S.colorSpace===Ui?null:De.getPrimaries(S.colorSpace),Xt=S.colorSpace===Ui||$t===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,St=S.image[0]&&S.image[0].isDataTexture,Jt=[];for(let ht=0;ht<6;ht++)!Ie&&!St?Jt[ht]=v(S.image[ht],!0,s.maxCubemapSize):Jt[ht]=St?S.image[ht].image:S.image[ht],Jt[ht]=Wt(S,Jt[ht]);let ue=Jt[0],fe=r.convert(S.format,S.colorSpace),Kt=r.convert(S.type),Pe=b(S.internalFormat,fe,Kt,S.colorSpace),_e=S.isVideoTexture!==!0,Ge=ot.__version===void 0||rt===!0,B=pt.dataReady,Nt=I(S,ue);oe(i.TEXTURE_CUBE_MAP,S);let et;if(Ie){_e&&Ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Pe,ue.width,ue.height);for(let ht=0;ht<6;ht++){et=Jt[ht].mipmaps;for(let Bt=0;Bt<et.length;Bt++){let zt=et[Bt];S.format!==ei?fe!==null?_e?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,0,0,zt.width,zt.height,fe,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,Pe,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,0,0,zt.width,zt.height,fe,Kt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,Pe,zt.width,zt.height,0,fe,Kt,zt.data)}}}else{if(et=S.mipmaps,_e&&Ge){et.length>0&&Nt++;let ht=Ct(Jt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Pe,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(St){_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Jt[ht].width,Jt[ht].height,fe,Kt,Jt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Pe,Jt[ht].width,Jt[ht].height,0,fe,Kt,Jt[ht].data);for(let Bt=0;Bt<et.length;Bt++){let ye=et[Bt].image[ht].image;_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,0,0,ye.width,ye.height,fe,Kt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,Pe,ye.width,ye.height,0,fe,Kt,ye.data)}}else{_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,fe,Kt,Jt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Pe,fe,Kt,Jt[ht]);for(let Bt=0;Bt<et.length;Bt++){let zt=et[Bt];_e?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,0,0,fe,Kt,zt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,Pe,fe,Kt,zt.image[ht])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),ot.__version=pt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function dt(T,S,q,rt,pt,ot){let $t=r.convert(q.format,q.colorSpace),Ut=r.convert(q.type),Xt=b(q.internalFormat,$t,Ut,q.colorSpace),Ie=n.get(S),St=n.get(q);if(St.__renderTarget=S,!Ie.__hasExternalTextures){let Jt=Math.max(1,S.width>>ot),ue=Math.max(1,S.height>>ot);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ot,Xt,Jt,ue,S.depth,0,$t,Ut,null):e.texImage2D(pt,ot,Xt,Jt,ue,0,$t,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,pt,St.__webglTexture,0,ft(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,pt,St.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(T,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let rt=S.depthTexture,pt=rt&&rt.isDepthTexture?rt.type:null,ot=_(S.stencilBuffer,pt),$t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=ft(S);Lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,ot,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ot,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ot,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,T)}else{let rt=S.textures;for(let pt=0;pt<rt.length;pt++){let ot=rt[pt],$t=r.convert(ot.format,ot.colorSpace),Ut=r.convert(ot.type),Xt=b(ot.internalFormat,$t,Ut,ot.colorSpace),Ie=ft(S);q&&Lt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Xt,S.width,S.height):Lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(S.depthTexture);rt.__renderTarget=S,(!rt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),tt(S.depthTexture,0);let pt=rt.__webglTexture,ot=ft(S);if(S.depthTexture.format===Ns)Lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(S.depthTexture.format===Gs)Lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function ae(T){let S=n.get(T),q=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let rt=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",pt)};rt.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=rt}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Ht(S.__webglFramebuffer,T)}else if(q){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),ut(S.__webglDepthbuffer[rt],T,!1);else{let pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ut(S.__webglDepthbuffer,T,!1);else{let rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(T,S,q){let rt=n.get(T);S!==void 0&&dt(rt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ae(T)}function ge(T){let S=T.texture,q=n.get(T),rt=n.get(S);T.addEventListener("dispose",C);let pt=T.textures,ot=T.isWebGLCubeRenderTarget===!0,$t=pt.length>1;if($t||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,o.memory.textures++),ot){q.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[Ut]=[];for(let Xt=0;Xt<S.mipmaps.length;Xt++)q.__webglFramebuffer[Ut][Xt]=i.createFramebuffer()}else q.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)q.__webglFramebuffer[Ut]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if($t)for(let Ut=0,Xt=pt.length;Ut<Xt;Ut++){let Ie=n.get(pt[Ut]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Lt(T)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ut=0;Ut<pt.length;Ut++){let Xt=pt[Ut];q.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Ut]);let Ie=r.convert(Xt.format,Xt.colorSpace),St=r.convert(Xt.type),Jt=b(Xt.internalFormat,Ie,St,Xt.colorSpace,T.isXRRenderTarget===!0),ue=ft(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Jt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,q.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(q.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),oe(i.TEXTURE_CUBE_MAP,S);for(let Ut=0;Ut<6;Ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let Xt=0;Xt<S.mipmaps.length;Xt++)dt(q.__webglFramebuffer[Ut][Xt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Xt);else dt(q.__webglFramebuffer[Ut],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let Ut=0,Xt=pt.length;Ut<Xt;Ut++){let Ie=pt[Ut],St=n.get(Ie);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),oe(i.TEXTURE_2D,Ie),dt(q.__webglFramebuffer,T,Ie,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,0),m(Ie)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ut=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,rt.__webglTexture),oe(Ut,S),S.mipmaps&&S.mipmaps.length>0)for(let Xt=0;Xt<S.mipmaps.length;Xt++)dt(q.__webglFramebuffer[Xt],T,S,i.COLOR_ATTACHMENT0,Ut,Xt);else dt(q.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,Ut,0);m(S)&&p(Ut),e.unbindTexture()}T.depthBuffer&&ae(T)}function it(T){let S=T.textures;for(let q=0,rt=S.length;q<rt;q++){let pt=S[q];if(m(pt)){let ot=M(T),$t=n.get(pt).__webglTexture;e.bindTexture(ot,$t),p(ot),e.unbindTexture()}}}let xt=[],P=[];function Yt(T){if(T.samples>0){if(Lt(T)===!1){let S=T.textures,q=T.width,rt=T.height,pt=i.COLOR_BUFFER_BIT,ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(T),Ut=S.length>1;if(Ut)for(let Xt=0;Xt<S.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Xt=0;Xt<S.length;Xt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Xt]);let Ie=n.get(S[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,pt,i.NEAREST),l===!0&&(xt.length=0,P.length=0,xt.push(i.COLOR_ATTACHMENT0+Xt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(xt.push(ot),P.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let Xt=0;Xt<S.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Xt]);let Ie=n.get(S[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,Ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ft(T){return Math.min(s.maxSamples,T.samples)}function Lt(T){let S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(T){let S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function Wt(T,S){let q=T.colorSpace,rt=T.format,pt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||q!==js&&q!==Ui&&(De.getTransfer(q)===ke?(rt!==ei||pt!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Ct(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=tt,this.setTexture2DArray=Z,this.setTexture3D=at,this.setTextureCube=W,this.rebindTextures=qt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Lt}function j0(i,t){function e(n,s=Ui){let r,o=De.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.BYTE;if(n===$h)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===ei)return i.RGBA;if(n===jh)return i.LUMINANCE;if(n===tu)return i.LUMINANCE_ALPHA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===eu)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===Ac)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nu||n===Sl||n===wl||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Vl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},On=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tg={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:eg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new Gl,m=e.getContextAttributes(),p=null,M=null,b=[],_=[],I=new ct,R=null,C=new An;C.viewport=new Ze;let L=new An;L.viewport=new Ze;let w=[C,L],y=new Vl,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let bt=b[K];return bt===void 0&&(bt=new xr,b[K]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(K){let bt=b[K];return bt===void 0&&(bt=new xr,b[K]=bt),bt.getGripSpace()},this.getHand=function(K){let bt=b[K];return bt===void 0&&(bt=new xr,b[K]=bt),bt.getHandSpace()};function G(K){let bt=_.indexOf(K.inputSource);if(bt===-1)return;let dt=b[bt];dt!==void 0&&(dt.update(K.inputSource,K.frame,c||o),dt.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",tt);for(let K=0;K<b.length;K++){let bt=_[K];bt!==null&&(_[K]=null,b[K].disconnect(bt))}D=null,V=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let bt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new fn(f.framebufferWidth,f.framebufferHeight,{format:ei,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let bt=null,dt=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=m.stencil?Gs:Ns,dt=m.stencil?Vs:as);let Ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new fn(d.textureWidth,d.textureHeight,{format:ei,type:wi,depthTexture:new Ao(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function tt(K){for(let bt=0;bt<K.removed.length;bt++){let dt=K.removed[bt],ut=_.indexOf(dt);ut>=0&&(_[ut]=null,b[ut].disconnect(dt))}for(let bt=0;bt<K.added.length;bt++){let dt=K.added[bt],ut=_.indexOf(dt);if(ut===-1){for(let ae=0;ae<b.length;ae++)if(ae>=_.length){_.push(dt),ut=ae;break}else if(_[ae]===null){_[ae]=dt,ut=ae;break}if(ut===-1)break}let Ht=b[ut];Ht&&Ht.connect(dt)}}let Z=new F,at=new F;function W(K,bt,dt){Z.setFromMatrixPosition(bt.matrixWorld),at.setFromMatrixPosition(dt.matrixWorld);let ut=Z.distanceTo(at),Ht=bt.projectionMatrix.elements,ae=dt.projectionMatrix.elements,qt=Ht[14]/(Ht[10]-1),ge=Ht[14]/(Ht[10]+1),it=(Ht[9]+1)/Ht[5],xt=(Ht[9]-1)/Ht[5],P=(Ht[8]-1)/Ht[0],Yt=(ae[8]+1)/ae[0],ft=qt*P,Lt=qt*Yt,Mt=ut/(-P+Yt),Wt=Mt*-P;if(bt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Wt),K.translateZ(Mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ht[10]===-1)K.projectionMatrix.copy(bt.projectionMatrix),K.projectionMatrixInverse.copy(bt.projectionMatrixInverse);else{let Ct=qt+Mt,T=ge+Mt,S=ft-Wt,q=Lt+(ut-Wt),rt=it*ge/T*Ct,pt=xt*ge/T*Ct;K.projectionMatrix.makePerspective(S,q,rt,pt,Ct,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function st(K,bt){bt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(bt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let bt=K.near,dt=K.far;v.texture!==null&&(v.depthNear>0&&(bt=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),y.near=L.near=C.near=bt,y.far=L.far=C.far=dt,(D!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,V=y.far),C.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,y.layers.mask=C.layers.mask|L.layers.mask;let ut=K.parent,Ht=y.cameras;st(y,ut);for(let ae=0;ae<Ht.length;ae++)st(Ht[ae],ut);Ht.length===2?W(y,C,L):y.projectionMatrix.copy(C.projectionMatrix),Rt(K,y,ut)};function Rt(K,bt,dt){dt===null?K.matrix.copy(bt.matrixWorld):(K.matrix.copy(dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(bt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(bt.projectionMatrix),K.projectionMatrixInverse.copy(bt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Al*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Ot=null;function oe(K,bt){if(h=bt.getViewerPose(c||o),g=bt,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ut=!1;dt.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let ae=0;ae<dt.length;ae++){let qt=dt[ae],ge=null;if(f!==null)ge=f.getViewport(qt);else{let xt=u.getViewSubImage(d,qt);ge=xt.viewport,ae===0&&(t.setRenderTargetTextures(M,xt.colorTexture,d.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(M))}let it=w[ae];it===void 0&&(it=new An,it.layers.enable(ae),it.viewport=new Ze,w[ae]=it),it.matrix.fromArray(qt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(qt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ge.x,ge.y,ge.width,ge.height),ae===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(it)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let ae=u.getDepthInformation(dt[0]);ae&&ae.isValid&&ae.texture&&v.init(t,ae,s.renderState)}}for(let dt=0;dt<b.length;dt++){let ut=_[dt],Ht=b[dt];ut!==null&&Ht!==void 0&&Ht.update(ut,bt,c||o)}Ot&&Ot(K,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),g=null}let Pt=new lu;Pt.setAnimationLoop(oe),this.setAnimationLoop=function(K){Ot=K},this.dispose=function(){}}},ns=new on,ig=new Ve;function sg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,au(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,ns.copy(_),ns.x*=-1,ns.y*=-1,ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(ns)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function c(M,b){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let I=b.program;n.updateUBOMapping(M,I);let R=t.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){let b=u();M.__bindingPointIndex=b;let _=i.createBuffer(),I=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],_=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,C=_.length;R<C;R++){let L=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,y=L.length;w<y;w++){let D=L[w];if(f(D,R,w,I)===!0){let V=D.__offset,G=Array.isArray(D.value)?D.value:[D.value],Y=0;for(let tt=0;tt<G.length;tt++){let Z=G[tt],at=v(Z);typeof Z=="number"||typeof Z=="boolean"?(D.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,V+Y,D.__data)):Z.isMatrix3?(D.__data[0]=Z.elements[0],D.__data[1]=Z.elements[1],D.__data[2]=Z.elements[2],D.__data[3]=0,D.__data[4]=Z.elements[3],D.__data[5]=Z.elements[4],D.__data[6]=Z.elements[5],D.__data[7]=0,D.__data[8]=Z.elements[6],D.__data[9]=Z.elements[7],D.__data[10]=Z.elements[8],D.__data[11]=0):(Z.toArray(D.__data,Y),Y+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,_,I){let R=M.value,C=b+"_"+_;if(I[C]===void 0)return typeof R=="number"||typeof R=="boolean"?I[C]=R:I[C]=R.clone(),!0;{let L=I[C];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return I[C]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(M){let b=M.uniforms,_=0,I=16;for(let C=0,L=b.length;C<L;C++){let w=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,D=w.length;y<D;y++){let V=w[y],G=Array.isArray(V.value)?V.value:[V.value];for(let Y=0,tt=G.length;Y<tt;Y++){let Z=G[Y],at=v(Z),W=_%I,st=W%at.boundary,Rt=W+st;_+=st,Rt!==0&&I-Rt<at.storage&&(_+=I-Rt),V.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=at.storage}}}let R=_%I;return R>0&&(_+=I-R),M.__size=_,M.__cache={},this}function v(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ro=class{constructor(t={}){let{canvas:e=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this.toneMapping=ci,this.toneMappingExposure=1;let _=this,I=!1,R=0,C=0,L=null,w=-1,y=null,D=new Ze,V=new Ze,G=null,Y=new ie(0),tt=0,Z=e.width,at=e.height,W=1,st=null,Rt=null,Ot=new Ze(0,0,Z,at),oe=new Ze(0,0,Z,at),Pt=!1,K=new Sr,bt=!1,dt=!1,ut=new Ve,Ht=new Ve,ae=new F,qt=new Ze,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function xt(){return L===null?W:1}let P=n;function Yt(E,H){return e.getContext(E,H)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),P===null){let H="webgl2";if(P=Yt(H,E),P===null)throw Yt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ft,Lt,Mt,Wt,Ct,T,S,q,rt,pt,ot,$t,Ut,Xt,Ie,St,Jt,ue,fe,Kt,Pe,_e,Ge,B;function Nt(){ft=new Mm(P),ft.init(),_e=new j0(P,ft),Lt=new mm(P,ft,t,_e),Mt=new J0(P,ft),Lt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Wt=new wm(P),Ct=new O0,T=new Q0(P,ft,Mt,Ct,Lt,_e,Wt),S=new xm(_),q=new ym(_),rt=new Id(P),Ge=new fm(P,rt),pt=new bm(P,rt,Wt,Ge),ot=new Tm(P,pt,rt,Wt),fe=new Em(P,Lt,T),St=new gm(Ct),$t=new F0(_,S,q,ft,Lt,Ge,St),Ut=new sg(_,Ct),Xt=new z0,Ie=new X0(ft),ue=new dm(_,S,q,Mt,ot,f,l),Jt=new Z0(_,ot,Lt),B=new rg(P,Wt,Lt,Mt),Kt=new pm(P,ft,Wt),Pe=new Sm(P,ft,Wt),Wt.programs=$t.programs,_.capabilities=Lt,_.extensions=ft,_.properties=Ct,_.renderLists=Xt,_.shadowMap=Jt,_.state=Mt,_.info=Wt}Nt();let et=new Wl(_,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=ft.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ft.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(Z,at,!1))},this.getSize=function(E){return E.set(Z,at)},this.setSize=function(E,H,Q=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,at=H,e.width=Math.floor(E*W),e.height=Math.floor(H*W),Q===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(Z*W,at*W).floor()},this.setDrawingBufferSize=function(E,H,Q){Z=E,at=H,W=Q,e.width=Math.floor(E*Q),e.height=Math.floor(H*Q),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(Ot)},this.setViewport=function(E,H,Q,$){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,H,Q,$),Mt.viewport(D.copy(Ot).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,H,Q,$){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,H,Q,$),Mt.scissor(V.copy(oe).multiplyScalar(W).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(E){Mt.setScissorTest(Pt=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){Rt=E},this.getClearColor=function(E){return E.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor.apply(ue,arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha.apply(ue,arguments)},this.clear=function(E=!0,H=!0,Q=!0){let $=0;if(E){let k=!1;if(L!==null){let wt=L.texture.format;k=wt===Ac||wt===Tc||wt===Ec}if(k){let wt=L.texture.type,Dt=wt===wi||wt===as||wt===br||wt===Vs||wt===bc||wt===Sc,Qt=ue.getClearColor(),kt=ue.getClearAlpha(),xe=Qt.r,de=Qt.g,te=Qt.b;Dt?(g[0]=xe,g[1]=de,g[2]=te,g[3]=kt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=xe,v[1]=de,v[2]=te,v[3]=kt,P.clearBufferiv(P.COLOR,0,v))}else $|=P.COLOR_BUFFER_BIT}H&&($|=P.DEPTH_BUFFER_BIT),Q&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Xt.dispose(),Ie.dispose(),Ct.dispose(),S.dispose(),q.dispose(),ot.dispose(),Ge.dispose(),B.dispose(),$t.dispose(),et.dispose(),et.removeEventListener("sessionstart",qi),et.removeEventListener("sessionend",Ai),Un.stop()};function ht(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=Wt.autoReset,H=Jt.enabled,Q=Jt.autoUpdate,$=Jt.needsUpdate,k=Jt.type;Nt(),Wt.autoReset=E,Jt.enabled=H,Jt.autoUpdate=Q,Jt.needsUpdate=$,Jt.type=k}function zt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ye(E){let H=E.target;H.removeEventListener("dispose",ye),Ke(H)}function Ke(E){gn(E),Ct.remove(E)}function gn(E){let H=Ct.get(E).programs;H!==void 0&&(H.forEach(function(Q){$t.releaseProgram(Q)}),E.isShaderMaterial&&$t.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Q,$,k,wt){H===null&&(H=ge);let Dt=k.isMesh&&k.matrixWorld.determinant()<0,Qt=ms(E,H,Q,$,k);Mt.setMaterial($,Dt);let kt=Q.index,xe=1;if($.wireframe===!0){if(kt=pt.getWireframeAttribute(Q),kt===void 0)return;xe=2}let de=Q.drawRange,te=Q.attributes.position,Le=de.start*xe,We=(de.start+de.count)*xe;wt!==null&&(Le=Math.max(Le,wt.start*xe),We=Math.min(We,(wt.start+wt.count)*xe)),kt!==null?(Le=Math.max(Le,0),We=Math.min(We,kt.count)):te!=null&&(Le=Math.max(Le,0),We=Math.min(We,te.count));let qe=We-Le;if(qe<0||qe===1/0)return;Ge.setup(k,$,Qt,Q,kt);let _n,Ne=Kt;if(kt!==null&&(_n=rt.get(kt),Ne=Pe,Ne.setIndex(_n)),k.isMesh)$.wireframe===!0?(Mt.setLineWidth($.wireframeLinewidth*xt()),Ne.setMode(P.LINES)):Ne.setMode(P.TRIANGLES);else if(k.isLine){let ne=$.linewidth;ne===void 0&&(ne=1),Mt.setLineWidth(ne*xt()),k.isLineSegments?Ne.setMode(P.LINES):k.isLineLoop?Ne.setMode(P.LINE_LOOP):Ne.setMode(P.LINE_STRIP)}else k.isPoints?Ne.setMode(P.POINTS):k.isSprite&&Ne.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ne.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Ne.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ne=k._multiDrawStarts,U=k._multiDrawCounts,A=k._multiDrawCount,N=kt?rt.get(kt).bytesPerElement:1,O=Ct.get($).currentProgram.getUniforms();for(let z=0;z<A;z++)O.setValue(P,"_gl_DrawID",z),Ne.render(ne[z]/N,U[z])}else if(k.isInstancedMesh)Ne.renderInstances(Le,qe,k.count);else if(Q.isInstancedBufferGeometry){let ne=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,U=Math.min(Q.instanceCount,ne);Ne.renderInstances(Le,qe,U)}else Ne.render(Le,qe)};function Be(E,H,Q){E.transparent===!0&&E.side===In&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,ee(E,H,Q),E.side=Fi,E.needsUpdate=!0,ee(E,H,Q),E.side=In):ee(E,H,Q)}this.compile=function(E,H,Q=null){Q===null&&(Q=E),p=Ie.get(Q),p.init(H),b.push(p),Q.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==Q&&E.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let $=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let wt=k.material;if(wt)if(Array.isArray(wt))for(let Dt=0;Dt<wt.length;Dt++){let Qt=wt[Dt];Be(Qt,Q,k),$.add(Qt)}else Be(wt,Q,k),$.add(wt)}),b.pop(),p=null,$},this.compileAsync=function(E,H,Q=null){let $=this.compile(E,H,Q);return new Promise(k=>{function wt(){if($.forEach(function(Dt){Ct.get(Dt).currentProgram.isReady()&&$.delete(Dt)}),$.size===0){k(E);return}setTimeout(wt,10)}ft.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Dn=null;function Rn(E){Dn&&Dn(E)}function qi(){Un.stop()}function Ai(){Un.start()}let Un=new lu;Un.setAnimationLoop(Rn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(E){Dn=E,et.setAnimationLoop(E),E===null?Un.stop():Un.start()},et.addEventListener("sessionstart",qi),et.addEventListener("sessionend",Ai),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(H),H=et.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,H,L),p=Ie.get(E,b.length),p.init(H),b.push(p),Ht.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K.setFromProjectionMatrix(Ht),dt=this.localClippingEnabled,bt=St.init(this.clippingPlanes,dt),m=Xt.get(E,M.length),m.init(),M.push(m),et.enabled===!0&&et.isPresenting===!0){let wt=_.xr.getDepthSensingMesh();wt!==null&&ui(wt,H,-1/0,_.sortObjects)}ui(E,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,Rt),it=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,it&&ue.addToRenderList(m,E),this.info.render.frame++,bt===!0&&St.beginShadows();let Q=p.state.shadowsArray;Jt.render(Q,E,H),bt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,k=m.transmissive;if(p.setupLights(),H.isArrayCamera){let wt=H.cameras;if(k.length>0)for(let Dt=0,Qt=wt.length;Dt<Qt;Dt++){let kt=wt[Dt];Yi($,k,E,kt)}it&&ue.render(E);for(let Dt=0,Qt=wt.length;Dt<Qt;Dt++){let kt=wt[Dt];or(m,E,kt,kt.viewport)}}else k.length>0&&Yi($,k,E,H),it&&ue.render(E),or(m,E,H);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(_,E,H),Ge.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],bt===!0&&St.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ui(E,H,Q,$){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){$&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ht);let Dt=ot.update(E),Qt=E.material;Qt.visible&&m.push(E,Dt,Qt,Q,qt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let Dt=ot.update(E),Qt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),qt.copy(Dt.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(Ht)),Array.isArray(Qt)){let kt=Dt.groups;for(let xe=0,de=kt.length;xe<de;xe++){let te=kt[xe],Le=Qt[te.materialIndex];Le&&Le.visible&&m.push(E,Dt,Le,Q,qt.z,te)}}else Qt.visible&&m.push(E,Dt,Qt,Q,qt.z,null)}}let wt=E.children;for(let Dt=0,Qt=wt.length;Dt<Qt;Dt++)ui(wt[Dt],H,Q,$)}function or(E,H,Q,$){let k=E.opaque,wt=E.transmissive,Dt=E.transparent;p.setupLightsView(Q),bt===!0&&St.setGlobalState(_.clippingPlanes,Q),$&&Mt.viewport(D.copy($)),k.length>0&&Zi(k,H,Q),wt.length>0&&Zi(wt,H,Q),Dt.length>0&&Zi(Dt,H,Q),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Yi(E,H,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new fn(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Pn:wi,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let wt=p.state.transmissionRenderTarget[$.id],Dt=$.viewport||D;wt.setSize(Dt.z,Dt.w);let Qt=_.getRenderTarget();_.setRenderTarget(wt),_.getClearColor(Y),tt=_.getClearAlpha(),tt<1&&_.setClearColor(16777215,.5),_.clear(),it&&ue.render(Q);let kt=_.toneMapping;_.toneMapping=ci;let xe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),bt===!0&&St.setGlobalState(_.clippingPlanes,$),Zi(E,Q,$),T.updateMultisampleRenderTarget(wt),T.updateRenderTargetMipmap(wt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let te=0,Le=H.length;te<Le;te++){let We=H[te],qe=We.object,_n=We.geometry,Ne=We.material,ne=We.group;if(Ne.side===In&&qe.layers.test($.layers)){let U=Ne.side;Ne.side=Sn,Ne.needsUpdate=!0,Or(qe,Q,$,_n,Ne,ne),Ne.side=U,Ne.needsUpdate=!0,de=!0}}de===!0&&(T.updateMultisampleRenderTarget(wt),T.updateRenderTargetMipmap(wt))}_.setRenderTarget(Qt),_.setClearColor(Y,tt),xe!==void 0&&($.viewport=xe),_.toneMapping=kt}function Zi(E,H,Q){let $=H.isScene===!0?H.overrideMaterial:null;for(let k=0,wt=E.length;k<wt;k++){let Dt=E[k],Qt=Dt.object,kt=Dt.geometry,xe=$===null?Dt.material:$,de=Dt.group;Qt.layers.test(Q.layers)&&Or(Qt,H,Q,kt,xe,de)}}function Or(E,H,Q,$,k,wt){E.onBeforeRender(_,H,Q,$,k,wt),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(_,H,Q,$,E,wt),k.transparent===!0&&k.side===In&&k.forceSinglePass===!1?(k.side=Sn,k.needsUpdate=!0,_.renderBufferDirect(Q,H,$,k,E,wt),k.side=Fi,k.needsUpdate=!0,_.renderBufferDirect(Q,H,$,k,E,wt),k.side=In):_.renderBufferDirect(Q,H,$,k,E,wt),E.onAfterRender(_,H,Q,$,k,wt)}function ee(E,H,Q){H.isScene!==!0&&(H=ge);let $=Ct.get(E),k=p.state.lights,wt=p.state.shadowsArray,Dt=k.state.version,Qt=$t.getParameters(E,k.state,wt,H,Q),kt=$t.getProgramCacheKey(Qt),xe=$.programs;$.environment=E.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(E.isMeshStandardMaterial?q:S).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,xe===void 0&&(E.addEventListener("dispose",ye),xe=new Map,$.programs=xe);let de=xe.get(kt);if(de!==void 0){if($.currentProgram===de&&$.lightsStateVersion===Dt)return ar(E,Qt),de}else Qt.uniforms=$t.getUniforms(E),E.onBeforeCompile(Qt,_),de=$t.acquireProgram(Qt,kt),xe.set(kt,de),$.uniforms=Qt.uniforms;let te=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(te.clippingPlanes=St.uniform),ar(E,Qt),$.needsLights=Br(E),$.lightsStateVersion=Dt,$.needsLights&&(te.ambientLightColor.value=k.state.ambient,te.lightProbe.value=k.state.probe,te.directionalLights.value=k.state.directional,te.directionalLightShadows.value=k.state.directionalShadow,te.spotLights.value=k.state.spot,te.spotLightShadows.value=k.state.spotShadow,te.rectAreaLights.value=k.state.rectArea,te.ltc_1.value=k.state.rectAreaLTC1,te.ltc_2.value=k.state.rectAreaLTC2,te.pointLights.value=k.state.point,te.pointLightShadows.value=k.state.pointShadow,te.hemisphereLights.value=k.state.hemi,te.directionalShadowMap.value=k.state.directionalShadowMap,te.directionalShadowMatrix.value=k.state.directionalShadowMatrix,te.spotShadowMap.value=k.state.spotShadowMap,te.spotLightMatrix.value=k.state.spotLightMatrix,te.spotLightMap.value=k.state.spotLightMap,te.pointShadowMap.value=k.state.pointShadowMap,te.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=de,$.uniformsList=null,de}function $i(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Os.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function ar(E,H){let Q=Ct.get(E);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function ms(E,H,Q,$,k){H.isScene!==!0&&(H=ge),T.resetTextureUnits();let wt=H.fog,Dt=$.isMeshStandardMaterial?H.environment:null,Qt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:js,kt=($.isMeshStandardMaterial?q:S).get($.envMap||Dt),xe=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,de=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),te=!!Q.morphAttributes.position,Le=!!Q.morphAttributes.normal,We=!!Q.morphAttributes.color,qe=ci;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(qe=_.toneMapping);let _n=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ne=_n!==void 0?_n.length:0,ne=Ct.get($),U=p.state.lights;if(bt===!0&&(dt===!0||E!==y)){let Et=E===y&&$.id===w;St.setState($,E,Et)}let A=!1;$.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==U.state.version||ne.outputColorSpace!==Qt||k.isBatchedMesh&&ne.batching===!1||!k.isBatchedMesh&&ne.batching===!0||k.isBatchedMesh&&ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ne.instancing===!1||!k.isInstancedMesh&&ne.instancing===!0||k.isSkinnedMesh&&ne.skinning===!1||!k.isSkinnedMesh&&ne.skinning===!0||k.isInstancedMesh&&ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ne.instancingMorph===!1&&k.morphTexture!==null||ne.envMap!==kt||$.fog===!0&&ne.fog!==wt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==St.numPlanes||ne.numIntersection!==St.numIntersection)||ne.vertexAlphas!==xe||ne.vertexTangents!==de||ne.morphTargets!==te||ne.morphNormals!==Le||ne.morphColors!==We||ne.toneMapping!==qe||ne.morphTargetsCount!==Ne)&&(A=!0):(A=!0,ne.__version=$.version);let N=ne.currentProgram;A===!0&&(N=ee($,H,k));let O=!1,z=!1,mt=!1,X=N.getUniforms(),j=ne.uniforms;if(Mt.useProgram(N.program)&&(O=!0,z=!0,mt=!0),$.id!==w&&(w=$.id,z=!0),O||y!==E){Mt.buffers.depth.getReversed()?(ut.copy(E.projectionMatrix),ud(ut),dd(ut),X.setValue(P,"projectionMatrix",ut)):X.setValue(P,"projectionMatrix",E.projectionMatrix),X.setValue(P,"viewMatrix",E.matrixWorldInverse);let Zt=X.map.cameraPosition;Zt!==void 0&&Zt.setValue(P,ae.setFromMatrixPosition(E.matrixWorld)),Lt.logarithmicDepthBuffer&&X.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&X.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,z=!0,mt=!0)}if(k.isSkinnedMesh){X.setOptional(P,k,"bindMatrix"),X.setOptional(P,k,"bindMatrixInverse");let Et=k.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),X.setValue(P,"boneTexture",Et.boneTexture,T))}k.isBatchedMesh&&(X.setOptional(P,k,"batchingTexture"),X.setValue(P,"batchingTexture",k._matricesTexture,T),X.setOptional(P,k,"batchingIdTexture"),X.setValue(P,"batchingIdTexture",k._indirectTexture,T),X.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&X.setValue(P,"batchingColorTexture",k._colorsTexture,T));let Vt=Q.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&fe.update(k,Q,N),(z||ne.receiveShadow!==k.receiveShadow)&&(ne.receiveShadow=k.receiveShadow,X.setValue(P,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(j.envMap.value=kt,j.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(j.envMapIntensity.value=H.environmentIntensity),z&&(X.setValue(P,"toneMappingExposure",_.toneMappingExposure),ne.needsLights&&ra(j,mt),wt&&$.fog===!0&&Ut.refreshFogUniforms(j,wt),Ut.refreshMaterialUniforms(j,$,W,at,p.state.transmissionRenderTarget[E.id]),Os.upload(P,$i(ne),j,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Os.upload(P,$i(ne),j,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&X.setValue(P,"center",k.center),X.setValue(P,"modelViewMatrix",k.modelViewMatrix),X.setValue(P,"normalMatrix",k.normalMatrix),X.setValue(P,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Et=$.uniformsGroups;for(let Zt=0,Tt=Et.length;Zt<Tt;Zt++){let re=Et[Zt];B.update(re,N),B.bind(re,N)}}return N}function ra(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Br(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,H,Q){Ct.get(E.texture).__webglTexture=H,Ct.get(E.depthTexture).__webglTexture=Q;let $=Ct.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Q===void 0,$.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){let Q=Ct.get(E);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,Q=0){L=E,R=H,C=Q;let $=!0,k=null,wt=!1,Dt=!1;if(E){let kt=Ct.get(E);if(kt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(kt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(kt.__hasExternalTextures)T.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let te=E.depthTexture;if(kt.__boundDepthTexture!==te){if(te!==null&&Ct.has(te)&&(E.width!==te.image.width||E.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}let xe=E.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(Dt=!0);let de=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(de[H])?k=de[H][Q]:k=de[H],wt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?k=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(de)?k=de[Q]:k=de,D.copy(E.viewport),V.copy(E.scissor),G=E.scissorTest}else D.copy(Ot).multiplyScalar(W).floor(),V.copy(oe).multiplyScalar(W).floor(),G=Pt;if(Mt.bindFramebuffer(P.FRAMEBUFFER,k)&&$&&Mt.drawBuffers(E,k),Mt.viewport(D),Mt.scissor(V),Mt.setScissorTest(G),wt){let kt=Ct.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,kt.__webglTexture,Q)}else if(Dt){let kt=Ct.get(E.texture),xe=H||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,kt.__webglTexture,Q||0,xe)}w=-1},this.readRenderTargetPixels=function(E,H,Q,$,k,wt,Dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Qt=Qt[Dt]),Qt){Mt.bindFramebuffer(P.FRAMEBUFFER,Qt);try{let kt=E.texture,xe=kt.format,de=kt.type;if(!Lt.textureFormatReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-$&&Q>=0&&Q<=E.height-k&&P.readPixels(H,Q,$,k,_e.convert(xe),_e.convert(de),wt)}finally{let kt=L!==null?Ct.get(L).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,H,Q,$,k,wt,Dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Qt=Qt[Dt]),Qt){let kt=E.texture,xe=kt.format,de=kt.type;if(!Lt.textureFormatReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-$&&Q>=0&&Q<=E.height-k){Mt.bindFramebuffer(P.FRAMEBUFFER,Qt);let te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,te),P.bufferData(P.PIXEL_PACK_BUFFER,wt.byteLength,P.STREAM_READ),P.readPixels(H,Q,$,k,_e.convert(xe),_e.convert(de),0);let Le=L!==null?Ct.get(L).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,Le);let We=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hd(P,We,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,wt),P.deleteBuffer(te),P.deleteSync(We),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,Q=0){E.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);let $=Math.pow(2,-Q),k=Math.floor(E.image.width*$),wt=Math.floor(E.image.height*$),Dt=H!==null?H.x:0,Qt=H!==null?H.y:0;T.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,Dt,Qt,k,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(E,H,Q=null,$=null,k=0){E.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],H=arguments[2],k=arguments[3]||0,Q=null);let wt,Dt,Qt,kt,xe,de,te,Le,We,qe=E.isCompressedTexture?E.mipmaps[k]:E.image;Q!==null?(wt=Q.max.x-Q.min.x,Dt=Q.max.y-Q.min.y,Qt=Q.isBox3?Q.max.z-Q.min.z:1,kt=Q.min.x,xe=Q.min.y,de=Q.isBox3?Q.min.z:0):(wt=qe.width,Dt=qe.height,Qt=qe.depth||1,kt=0,xe=0,de=0),$!==null?(te=$.x,Le=$.y,We=$.z):(te=0,Le=0,We=0);let _n=_e.convert(H.format),Ne=_e.convert(H.type),ne;H.isData3DTexture?(T.setTexture3D(H,0),ne=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(T.setTexture2DArray(H,0),ne=P.TEXTURE_2D_ARRAY):(T.setTexture2D(H,0),ne=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let U=P.getParameter(P.UNPACK_ROW_LENGTH),A=P.getParameter(P.UNPACK_IMAGE_HEIGHT),N=P.getParameter(P.UNPACK_SKIP_PIXELS),O=P.getParameter(P.UNPACK_SKIP_ROWS),z=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,qe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,xe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,de);let mt=E.isDataArrayTexture||E.isData3DTexture,X=H.isDataArrayTexture||H.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let j=Ct.get(E),Vt=Ct.get(H),Et=Ct.get(j.__renderTarget),Zt=Ct.get(Vt.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,Et.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Tt=0;Tt<Qt;Tt++)mt&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,k,de+Tt),E.isDepthTexture?(X&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.get(H).__webglTexture,k,We+Tt),P.blitFramebuffer(kt,xe,wt,Dt,te,Le,wt,Dt,P.DEPTH_BUFFER_BIT,P.NEAREST)):X?P.copyTexSubImage3D(ne,k,te,Le,We+Tt,kt,xe,wt,Dt):P.copyTexSubImage2D(ne,k,te,Le,We+Tt,kt,xe,wt,Dt);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else X?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(ne,k,te,Le,We,wt,Dt,Qt,_n,Ne,qe.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(ne,k,te,Le,We,wt,Dt,Qt,_n,qe.data):P.texSubImage3D(ne,k,te,Le,We,wt,Dt,Qt,_n,Ne,qe):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,te,Le,wt,Dt,_n,Ne,qe.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,te,Le,qe.width,qe.height,_n,qe.data):P.texSubImage2D(P.TEXTURE_2D,k,te,Le,wt,Dt,_n,Ne,qe);P.pixelStorei(P.UNPACK_ROW_LENGTH,U),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,A),P.pixelStorei(P.UNPACK_SKIP_PIXELS,N),P.pixelStorei(P.UNPACK_SKIP_ROWS,O),P.pixelStorei(P.UNPACK_SKIP_IMAGES,z),k===0&&H.generateMipmaps&&P.generateMipmap(ne),Mt.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Q=null,$=null,k=0){return E.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,$=arguments[1]||null,E=arguments[2],H=arguments[3],k=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,Q,$,k)},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){R=0,C=0,L=null,Mt.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Ys=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xl=class extends Bn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Gn,h=Gn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Ve,Fh=new Ve,oo=[],Oh=new ni,og=new Ve,fr=new He,pr=new ls,Zs=class extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,og)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Oh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),pr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Fh.multiplyMatrices(n,Ls),fr.matrixWorld=Fh,fr.raycast(t,oo);for(let o=0,a=oo.length;o<a;o++){let l=oo[o];l.instanceId=r,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xl(new Float32Array(s*this.count),s,this.count,wc,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Co=class extends Bn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],o=[],a=new F,l=new Ve;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(bn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(bn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ql=class extends wr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ao=new F,za=new Cc,ka=new Cc,Ha=new Cc,$s=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),c=ao);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),za.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),ka.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Ha.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ka.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ha.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(za.calc(l),ka.calc(l),Ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ag(i,t){let e=1-i;return e*e*t}function lg(i,t){return 2*(1-i)*i*t}function cg(i,t){return i*i*t}function vr(i,t,e,n){return ag(i,t)+lg(i,e)+cg(i,n)}function hg(i,t){let e=1-i;return e*e*e*t}function ug(i,t){let e=1-i;return 3*e*e*i*t}function dg(i,t){return 3*(1-i)*i*i*t}function fg(i,t){return i*i*i*t}function _r(i,t,e,n,s){return hg(i,t)+ug(i,e)+dg(i,n)+fg(i,s)}var Io=class extends $n{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends $n{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y),_r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends $n{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends $n{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends $n{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends $n{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y),vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bh(a,l.x,c.x,h.x,u.x),Bh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:$s,CubicBezierCurve:Io,CubicBezierCurve3:Yl,EllipseCurve:wr,LineCurve:Po,LineCurve3:Zl,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:$l,SplineCurve:Do}),Kl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jl[s.type]().fromJSON(s))}return this}},Uo=class extends Kl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Po(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Lo(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Io(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Do(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new wr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zi=class i extends $e{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=bn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new F,d=new ct,f=new F,g=new F,v=new F,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=e;M++){let b=n+M*h*s,_=Math.sin(b),I=Math.cos(b);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*_,u.y=t[R].y,u.z=t[R].x*I,o.push(u.x,u.y,u.z),d.x=M/e,d.y=R/(t.length-1),a.push(d.x,d.y);let C=l[3*R+0]*_,L=l[3*R+1],w=l[3*R+0]*I;c.push(C,L,w)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let _=b+M*t.length,I=_,R=_+t.length,C=_+t.length+1,L=_+1;r.push(I,R,L),r.push(C,L,R)}this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Js=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function M(){let _=new F,I=new F,R=0,C=(e-t)/n;for(let L=0;L<=r;L++){let w=[],y=L/r,D=y*(e-t)+t;for(let V=0;V<=s;V++){let G=V/s,Y=G*l+a,tt=Math.sin(Y),Z=Math.cos(Y);I.x=D*tt,I.y=-y*n+m,I.z=D*Z,u.push(I.x,I.y,I.z),_.set(tt,C,Z).normalize(),d.push(_.x,_.y,_.z),f.push(G,1-y),w.push(g++)}v.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){let y=v[w][L],D=v[w+1][L],V=v[w+1][L+1],G=v[w][L+1];(t>0||w!==0)&&(h.push(y,D,G),R+=3),(e>0||w!==r-1)&&(h.push(D,V,G),R+=3)}c.addGroup(p,R,0),p+=R}function b(_){let I=g,R=new ct,C=new F,L=0,w=_===!0?t:e,y=_===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let D=g;for(let V=0;V<=s;V++){let Y=V/s*l+a,tt=Math.cos(Y),Z=Math.sin(Y);C.x=w*Z,C.y=m*y,C.z=w*tt,u.push(C.x,C.y,C.z),d.push(0,y,0),R.x=tt*.5+.5,R.y=Z*.5*y+.5,f.push(R.x,R.y),g++}for(let V=0;V<s;V++){let G=I+V,Y=D+V;_===!0?h.push(Y,Y+1,G):h.push(Y+1,Y,G),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Er=class i extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new F,_=new F,I=new F;for(let R=0;R<e.length;R+=3)f(e[R+0],b),f(e[R+1],_),f(e[R+2],I),l(b,_,I,M)}function l(M,b,_,I){let R=I+1,C=[];for(let L=0;L<=R;L++){C[L]=[];let w=M.clone().lerp(_,L/R),y=b.clone().lerp(_,L/R),D=R-L;for(let V=0;V<=D;V++)V===0&&L===R?C[L][V]=w:C[L][V]=w.clone().lerp(y,V/D)}for(let L=0;L<R;L++)for(let w=0;w<2*(R-L)-1;w++){let y=Math.floor(w/2);w%2===0?(d(C[L][y+1]),d(C[L+1][y]),d(C[L][y])):(d(C[L][y+1]),d(C[L+1][y+1]),d(C[L+1][y]))}}function c(M){let b=new F;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let M=new F;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=m(M)/2/Math.PI+.5,I=p(M)/Math.PI+.5;o.push(_,1-I)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],_=o[M+2],I=o[M+4],R=Math.max(b,_,I),C=Math.min(b,_,I);R>.9&&C<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let _=M*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){let M=new F,b=new F,_=new F,I=new F,R=new ct,C=new ct,L=new ct;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),R.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),I.copy(M).add(b).add(_).divideScalar(3);let D=m(I);v(R,y+0,M,D),v(C,y+2,b,D),v(L,y+4,_,D)}}function v(M,b,_,I){I<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=I/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Tr=class extends Uo{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Uo().fromJSON(s))}return this}},pg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=fu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=_g(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ar(r,o,e,a,l,f,0),o}};function fu(i,t,e,n,s){let r,o;if(s===Ig(i,t,e,n)>0)for(r=t;r<e;r+=n)o=zh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=zh(r,i[r],i[r+1],o);return o&&qo(o,o.next)&&(Cr(o),o=o.next),o}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qo(e,e.next)||rn(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&wg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?gg(i,n,s,r):mg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xg(us(i),t,e),Ar(i,t,e,n,s,r,2)):o===2&&vg(i,t,e,n,s,r):Ar(us(i),t,e,n,s,r,1);break}}}function mg(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Us(s,a,r,l,o,c,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Ql(f,g,t,e,n),M=Ql(v,m,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=M;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Us(a,h,l,u,c,d,b.x,b.y)&&rn(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Us(a,h,l,u,c,d,_.x,_.y)&&rn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Us(a,h,l,u,c,d,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Us(a,h,l,u,c,d,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!qo(s,r)&&pu(s,n,n.next,r)&&Rr(s,r)&&Rr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return us(n)}function vg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ag(o,a)){let l=mu(o,a);o=us(o,o.next),l=us(l,l.next),Ar(o,t,e,n,s,r,0),Ar(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _g(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=fu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Tg(c));for(s.sort(yg),r=0;r<s.length;r++)e=Mg(s[r],e);return e}function yg(i,t){return i.x-t.x}function Mg(i,t){let e=bg(i,t);if(!e)return t;let n=mu(e,i);return us(n,n.next),us(e,e.next)}function bg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Us(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Rr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Sg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Sg(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function wg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ql(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Eg(s)}function Eg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ql(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Us(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ag(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rg(i,t)&&(Rr(i,t)&&Rr(t,i)&&Cg(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||qo(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qo(i,t){return i.x===t.x&&i.y===t.y}function pu(i,t,e,n){let s=co(rn(i,t,e)),r=co(rn(i,t,n)),o=co(rn(e,n,i)),a=co(rn(e,n,t));return!!(s!==r&&o!==a||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||o===0&&lo(e,i,n)||a===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function Rg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function Cg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mu(i,t){let e=new jl(i.i,i.x,i.y),n=new jl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zh(i,t,e,n){let s=new jl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ig(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kh(t),Hh(n,t);let o=t.length;e.forEach(kh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hh(n,e[l]);let a=pg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var No=class i extends $e{constructor(t=new Tr([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Pg,b,_=!1,I,R,C,L;p&&(b=p.getSpacedPoints(h),_=!0,d=!1,I=p.computeFrenetFrames(h,!1),R=new F,C=new F,L=new F),d||(m=0,f=0,g=0,v=0);let w=a.extractPoints(c),y=w.shape,D=w.holes;if(!yr.isClockWise(y)){y=y.reverse();for(let it=0,xt=D.length;it<xt;it++){let P=D[it];yr.isClockWise(P)&&(D[it]=P.reverse())}}let G=yr.triangulateShape(y,D),Y=y;for(let it=0,xt=D.length;it<xt;it++){let P=D[it];y=y.concat(P)}function tt(it,xt,P){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(xt,P)}let Z=y.length,at=G.length;function W(it,xt,P){let Yt,ft,Lt,Mt=it.x-xt.x,Wt=it.y-xt.y,Ct=P.x-it.x,T=P.y-it.y,S=Mt*Mt+Wt*Wt,q=Mt*T-Wt*Ct;if(Math.abs(q)>Number.EPSILON){let rt=Math.sqrt(S),pt=Math.sqrt(Ct*Ct+T*T),ot=xt.x-Wt/rt,$t=xt.y+Mt/rt,Ut=P.x-T/pt,Xt=P.y+Ct/pt,Ie=((Ut-ot)*T-(Xt-$t)*Ct)/(Mt*T-Wt*Ct);Yt=ot+Mt*Ie-it.x,ft=$t+Wt*Ie-it.y;let St=Yt*Yt+ft*ft;if(St<=2)return new ct(Yt,ft);Lt=Math.sqrt(St/2)}else{let rt=!1;Mt>Number.EPSILON?Ct>Number.EPSILON&&(rt=!0):Mt<-Number.EPSILON?Ct<-Number.EPSILON&&(rt=!0):Math.sign(Wt)===Math.sign(T)&&(rt=!0),rt?(Yt=-Wt,ft=Mt,Lt=Math.sqrt(S)):(Yt=Mt,ft=Wt,Lt=Math.sqrt(S/2))}return new ct(Yt/Lt,ft/Lt)}let st=[];for(let it=0,xt=Y.length,P=xt-1,Yt=it+1;it<xt;it++,P++,Yt++)P===xt&&(P=0),Yt===xt&&(Yt=0),st[it]=W(Y[it],Y[P],Y[Yt]);let Rt=[],Ot,oe=st.concat();for(let it=0,xt=D.length;it<xt;it++){let P=D[it];Ot=[];for(let Yt=0,ft=P.length,Lt=ft-1,Mt=Yt+1;Yt<ft;Yt++,Lt++,Mt++)Lt===ft&&(Lt=0),Mt===ft&&(Mt=0),Ot[Yt]=W(P[Yt],P[Lt],P[Mt]);Rt.push(Ot),oe=oe.concat(Ot)}for(let it=0;it<m;it++){let xt=it/m,P=f*Math.cos(xt*Math.PI/2),Yt=g*Math.sin(xt*Math.PI/2)+v;for(let ft=0,Lt=Y.length;ft<Lt;ft++){let Mt=tt(Y[ft],st[ft],Yt);ut(Mt.x,Mt.y,-P)}for(let ft=0,Lt=D.length;ft<Lt;ft++){let Mt=D[ft];Ot=Rt[ft];for(let Wt=0,Ct=Mt.length;Wt<Ct;Wt++){let T=tt(Mt[Wt],Ot[Wt],Yt);ut(T.x,T.y,-P)}}}let Pt=g+v;for(let it=0;it<Z;it++){let xt=d?tt(y[it],oe[it],Pt):y[it];_?(C.copy(I.normals[0]).multiplyScalar(xt.x),R.copy(I.binormals[0]).multiplyScalar(xt.y),L.copy(b[0]).add(C).add(R),ut(L.x,L.y,L.z)):ut(xt.x,xt.y,0)}for(let it=1;it<=h;it++)for(let xt=0;xt<Z;xt++){let P=d?tt(y[xt],oe[xt],Pt):y[xt];_?(C.copy(I.normals[it]).multiplyScalar(P.x),R.copy(I.binormals[it]).multiplyScalar(P.y),L.copy(b[it]).add(C).add(R),ut(L.x,L.y,L.z)):ut(P.x,P.y,u/h*it)}for(let it=m-1;it>=0;it--){let xt=it/m,P=f*Math.cos(xt*Math.PI/2),Yt=g*Math.sin(xt*Math.PI/2)+v;for(let ft=0,Lt=Y.length;ft<Lt;ft++){let Mt=tt(Y[ft],st[ft],Yt);ut(Mt.x,Mt.y,u+P)}for(let ft=0,Lt=D.length;ft<Lt;ft++){let Mt=D[ft];Ot=Rt[ft];for(let Wt=0,Ct=Mt.length;Wt<Ct;Wt++){let T=tt(Mt[Wt],Ot[Wt],Yt);_?ut(T.x,T.y+b[h-1].y,b[h-1].x+P):ut(T.x,T.y,u+P)}}}K(),bt();function K(){let it=s.length/3;if(d){let xt=0,P=Z*xt;for(let Yt=0;Yt<at;Yt++){let ft=G[Yt];Ht(ft[2]+P,ft[1]+P,ft[0]+P)}xt=h+m*2,P=Z*xt;for(let Yt=0;Yt<at;Yt++){let ft=G[Yt];Ht(ft[0]+P,ft[1]+P,ft[2]+P)}}else{for(let xt=0;xt<at;xt++){let P=G[xt];Ht(P[2],P[1],P[0])}for(let xt=0;xt<at;xt++){let P=G[xt];Ht(P[0]+Z*h,P[1]+Z*h,P[2]+Z*h)}}n.addGroup(it,s.length/3-it,0)}function bt(){let it=s.length/3,xt=0;dt(Y,xt),xt+=Y.length;for(let P=0,Yt=D.length;P<Yt;P++){let ft=D[P];dt(ft,xt),xt+=ft.length}n.addGroup(it,s.length/3-it,1)}function dt(it,xt){let P=it.length;for(;--P>=0;){let Yt=P,ft=P-1;ft<0&&(ft=it.length-1);for(let Lt=0,Mt=h+m*2;Lt<Mt;Lt++){let Wt=Z*Lt,Ct=Z*(Lt+1),T=xt+Yt+Wt,S=xt+ft+Wt,q=xt+ft+Ct,rt=xt+Yt+Ct;ae(T,S,q,rt)}}}function ut(it,xt,P){l.push(it),l.push(xt),l.push(P)}function Ht(it,xt,P){qt(it),qt(xt),qt(P);let Yt=s.length/3,ft=M.generateTopUV(n,s,Yt-3,Yt-2,Yt-1);ge(ft[0]),ge(ft[1]),ge(ft[2])}function ae(it,xt,P,Yt){qt(it),qt(xt),qt(Yt),qt(xt),qt(P),qt(Yt);let ft=s.length/3,Lt=M.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);ge(Lt[0]),ge(Lt[1]),ge(Lt[3]),ge(Lt[1]),ge(Lt[2]),ge(Lt[3])}function qt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ge(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jl[s.type]().fromJSON(s)),new i(n,t.options)}},Pg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-u),new ct(d,1-g),new ct(v,1-p)]:[new ct(a,1-l),new ct(h,1-u),new ct(f,1-g),new ct(m,1-p)]}};function Lg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ks=class i extends Er{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fo=class i extends Er{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ir=class i extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new F,g=new ct;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let M=p+m,b=M,_=M+n+1,I=M+n+2,R=M+1;a.push(b,_,R),a.push(_,I,R)}}this.setIndex(a),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ki=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let R=I/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+_,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=h[p][M+1],_=h[p][M],I=h[p+1][M],R=h[p+1][M+1];(p!==0||o>0)&&f.push(b,_,R),(p!==n-1||l<Math.PI)&&f.push(_,I,R)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Oo=class i extends Er{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Bo=class i extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var zo=class extends Ue{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Pr=class extends cs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ho(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,a=2*e-n;break;case Vc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=t,l=2*n-e;break;case Vc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+M*o[c+I]+b*o[l+I]+_*o[u+I];return r}},ec=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},nc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Tl;var ds=class extends ii{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=xo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends ii{};ic.prototype.ValueTypeName="color";var sc=class extends ii{};sc.prototype.ValueTypeName="number";var rc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Xe.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends ii{InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends ii{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=xo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends ii{};oc.prototype.ValueTypeName="vector";var ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ug=new ac,lc=class{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var cc=class extends zn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Va=new Ve,Vh=new F,Gh=new F,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var uc=class extends hc{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends cc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ho=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Vo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Wh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Wh(){return performance.now()}var Ic="\\[\\]\\.:\\/",Ng=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",Fg="[^"+Ic.replace("\\.","")+"]",Og=/((?:WC+[\/:])*)/.source.replace("WC",Pc),Bg=/(WCOD+)?/.source.replace("WCOD",Fg),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),Hg=new RegExp("^"+Og+Bg+zg+kg+"$"),Vg=["material","materials","bones","map"],dc=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(t){let e=Hg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=dc;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Lc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new $e,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=gu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let g=gu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function gu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new dn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function xu(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let M=0,b=a.length;M<b;M++){let _=a[M],I=i.attributes[_];l[_]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let R=i.morphAttributes[_];R&&(c[_]||(c[_]=[]),R.forEach((C,L)=>{let w=new C.array.constructor(C.count*C.itemSize);c[_][L]=new C.constructor(w,C.itemSize,C.normalized)}))}let f=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),m=f*v;for(let M=0;M<r;M++){let b=n?n.getX(M):M,_="";for(let I=0,R=a.length;I<R;I++){let C=a[I],L=i.getAttribute(C),w=L.itemSize;for(let y=0;y<w;y++)_+=`${~~(L[u[y]](b)*v+m)},`}if(_ in e)h.push(e[_]);else{for(let I=0,R=a.length;I<R;I++){let C=a[I],L=i.getAttribute(C),w=i.morphAttributes[C],y=L.itemSize,D=l[C],V=c[C];for(let G=0;G<y;G++){let Y=u[G],tt=d[G];if(D[tt](o,L[Y](b)),w)for(let Z=0,at=w.length;Z<at;Z++)V[Z][tt](o,w[Z][Y](b))}}e[_]=o,h.push(o),o++}}let p=i.clone();for(let M in i.attributes){let b=l[M];if(p.setAttribute(M,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),M in c)for(let _=0;_<c[M].length;_++){let I=c[M][_];p.morphAttributes[M][_]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return p.setIndex(h),p}var Yo=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,n=this.maxEdgeLength*this.maxEdgeLength,s=new F,r=new F,o=new F,a=new F,l=[s,r,o,a],c=new F,h=new F,u=new F,d=new F,f=[c,h,u,d],g=new ie,v=new ie,m=new ie,p=new ie,M=[g,v,m,p],b=new ct,_=new ct,I=new ct,R=new ct,C=[b,_,I,R],L=new ct,w=new ct,y=new ct,D=new ct,V=[L,w,y,D],G=t.attributes,Y=G.normal!==void 0,tt=G.color!==void 0,Z=G.uv!==void 0,at=G.uv1!==void 0,W=G.position.array,st=Y?G.normal.array:null,Rt=tt?G.color.array:null,Ot=Z?G.uv.array:null,oe=at?G.uv1.array:null,Pt=W,K=st,bt=Rt,dt=Ot,ut=oe,Ht=0,ae=!0;function qt(it,xt,P){let Yt=l[it],ft=l[xt],Lt=l[P];if(Pt.push(Yt.x,Yt.y,Yt.z),Pt.push(ft.x,ft.y,ft.z),Pt.push(Lt.x,Lt.y,Lt.z),Y){let Mt=f[it],Wt=f[xt],Ct=f[P];K.push(Mt.x,Mt.y,Mt.z),K.push(Wt.x,Wt.y,Wt.z),K.push(Ct.x,Ct.y,Ct.z)}if(tt){let Mt=M[it],Wt=M[xt],Ct=M[P];bt.push(Mt.r,Mt.g,Mt.b),bt.push(Wt.r,Wt.g,Wt.b),bt.push(Ct.r,Ct.g,Ct.b)}if(Z){let Mt=C[it],Wt=C[xt],Ct=C[P];dt.push(Mt.x,Mt.y),dt.push(Wt.x,Wt.y),dt.push(Ct.x,Ct.y)}if(at){let Mt=V[it],Wt=V[xt],Ct=V[P];ut.push(Mt.x,Mt.y),ut.push(Wt.x,Wt.y),ut.push(Ct.x,Ct.y)}}for(;ae&&Ht<e;){Ht++,ae=!1,W=Pt,Pt=[],Y&&(st=K,K=[]),tt&&(Rt=bt,bt=[]),Z&&(Ot=dt,dt=[]),at&&(oe=ut,ut=[]);for(let it=0,xt=0,P=W.length;it<P;it+=9,xt+=6){s.fromArray(W,it+0),r.fromArray(W,it+3),o.fromArray(W,it+6),Y&&(c.fromArray(st,it+0),h.fromArray(st,it+3),u.fromArray(st,it+6)),tt&&(g.fromArray(Rt,it+0),v.fromArray(Rt,it+3),m.fromArray(Rt,it+6)),Z&&(b.fromArray(Ot,xt+0),_.fromArray(Ot,xt+2),I.fromArray(Ot,xt+4)),at&&(L.fromArray(oe,xt+0),w.fromArray(oe,xt+2),y.fromArray(oe,xt+4));let Yt=s.distanceToSquared(r),ft=r.distanceToSquared(o),Lt=s.distanceToSquared(o);Yt>n||ft>n||Lt>n?(ae=!0,Yt>=ft&&Yt>=Lt?(a.lerpVectors(s,r,.5),Y&&d.lerpVectors(c,h,.5),tt&&p.lerpColors(g,v,.5),Z&&R.lerpVectors(b,_,.5),at&&D.lerpVectors(L,w,.5),qt(0,3,2),qt(3,1,2)):ft>=Yt&&ft>=Lt?(a.lerpVectors(r,o,.5),Y&&d.lerpVectors(h,u,.5),tt&&p.lerpColors(v,m,.5),Z&&R.lerpVectors(_,I,.5),at&&D.lerpVectors(w,y,.5),qt(0,1,3),qt(3,2,0)):(a.lerpVectors(s,o,.5),Y&&d.lerpVectors(c,u,.5),tt&&p.lerpColors(g,m,.5),Z&&R.lerpVectors(b,I,.5),at&&D.lerpVectors(L,y,.5),qt(0,1,3),qt(3,1,2))):qt(0,1,2)}}let ge=new $e;return ge.setAttribute("position",new Me(Pt,3)),Y&&ge.setAttribute("normal",new Me(K,3)),tt&&ge.setAttribute("color",new Me(bt,3)),Z&&ge.setAttribute("uv",new Me(dt,2)),at&&ge.setAttribute("uv1",new Me(ut,2)),ge}};var Zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Wg=new Bi(-1,1,1,-1,0,1),Dc=class extends $e{constructor(){super(),this.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Me([0,2,0,0,2,0],2))}},Xg=new Dc,Vi=class{constructor(t){this._mesh=new He(Xg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var $o=class extends Wn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hi.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Vi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Nr=class extends Wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jo=class extends Wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ko=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $o(Zo),this.copyPass.material.blending=li,this.clock=new Vo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nr!==void 0&&(o instanceof Nr?n=!0:o instanceof Jo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qo=class extends Wn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ie}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var vu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var nr=class i extends Wn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,o,{type:Pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new fn(r,o,{type:Pn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new fn(r,o,{type:Pn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=vu;this.highPassUniforms=Hi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ct(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Zo;this.copyUniforms=Hi.clone(h.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ie,this.oldClearAlpha=1,this.basic=new Ws,this.fsQuad=new Vi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};nr.BlurDirectionX=new ct(1,0);nr.BlurDirectionY=new ct(0,1);var _u={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var jo=class extends Wn{constructor(){super();let t=_u;this.uniforms=Hi.clone(t.uniforms),this.material=new zo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Vi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},De.getTransfer(this._outputColorSpace)===ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var pe=Math.PI*2,gt=Math.PI,yt=(i=0,t=0,e=0)=>new F(i,t,e),Yn=(i,t,e)=>i+(t-i)*e,wn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),an=(i,t,e)=>(e=wn((e-i)/(t-i)),e*e*(3-2*e)),ve=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Oe=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Jn=(i,t)=>(i%t+t)%t;function qg(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r;o=o*o*(3-2*o),a=a*a*(3-2*a);let l=Jn(s,e),c=Jn(s+1,e),h=Jn(r,e),u=Jn(r+1,e);return Yn(Yn(Oe(l,h,n),Oe(c,h,n),o),Yn(Oe(l,u,n),Oe(c,u,n),o),a)}function nn(i,t,e,n,s=4){let r=0,o=.5,a=0;for(let l=0;l<s;l++)r+=qg(i*e,t*e,e,n+l*13)*o,a+=o,o*=.5,e*=2;return r/a}function Yg(i,t,e,n=0){let s=Math.floor(i),r=Math.floor(t),o=Math.floor(e),a=i-s,l=t-r,c=e-o;a=a*a*(3-2*a),l=l*l*(3-2*l),c=c*c*(3-2*c);let h=(u,d,f)=>Oe(s+u,r+d,o+f+n*57);return Yn(Yn(Yn(h(0,0,0),h(1,0,0),a),Yn(h(0,1,0),h(1,1,0),a),l),Yn(Yn(h(0,0,1),h(1,0,1),a),Yn(h(0,1,1),h(1,1,1),a),l),c)}var bu=(i,t,e,n,s=4)=>{let r=0,o=.5,a=0;for(let l=0;l<s;l++)r+=Yg(i,t,e,n+l)*o,a+=o,o*=.5,i*=2.03,t*=2.03,e*=2.03;return r/a};function Ti(i,t,e,n){let s=i*e,r=t*e,o=Math.floor(s),a=Math.floor(r),l=9,c=9,h=0;for(let u=-1;u<2;u++)for(let d=-1;d<2;d++){let f=Jn(o+d,e),g=Jn(a+u,e),v=o+d+Oe(f,g,n)-s,m=a+u+Oe(f,g,n+9)-r,p=Math.hypot(v,m);p<l?(c=l,l=p,h=Oe(f,g,n+21)):p<c&&(c=p)}return[l,c,h]}var Te=self.__tn||(matchMedia("(pointer:coarse)").matches?256:512);function sr(i,t){let e=document.createElement("canvas");e.width=e.height=Te,e.getContext("2d").putImageData(new ImageData(i,Te,Te),0,0);let s=new Co(e);return s.wrapS=s.wrapT=Hs,s.anisotropy=8,t&&(s.colorSpace=Fn),s}function hi(i,t=3,e=!1){let n=Te*Te,s=new Float32Array(n),r=new Uint8ClampedArray(n*4),o=new Uint8ClampedArray(n*4),a=new Uint8ClampedArray(n*4),l=e?new Uint8ClampedArray(n*4):null,c={h:0,c:[1,1,1],ro:.5,me:0,e:[0,0,0]};for(let u=0,d=0;u<Te;u++)for(let f=0;f<Te;f++,d++){i(f/Te,u/Te,c,f,u),s[d]=c.h;let g=d*4;for(let v=0;v<3;v++)r[g+v]=c.c[v]*255,l&&(l[g+v]=c.e[v]*255);r[g+3]=255,l&&(l[g+3]=255),o[g]=255,o[g+1]=c.ro*255,o[g+2]=c.me*255,o[g+3]=255}for(let u=0,d=0;u<Te;u++)for(let f=0;f<Te;f++,d++){let g=s[u*Te+Jn(f-1,Te)],v=s[u*Te+Jn(f+1,Te)],m=s[Jn(u-1,Te)*Te+f],p=s[Jn(u+1,Te)*Te+f],M=(g-v)*t,b=(p-m)*t,_=1/Math.hypot(M,b,1),I=d*4;a[I]=(M*_*.5+.5)*255,a[I+1]=(b*_*.5+.5)*255,a[I+2]=(_*.5+.5)*255,a[I+3]=255}let h=sr(o);return{map:sr(r,!0),normalMap:sr(a),roughnessMap:h,metalnessMap:h,...l?{emissiveMap:sr(l,!0)}:{}}}function Xi({seed:i=1,min:t=26,base:e=[.72,.75,.79],vary:n=.12,seam:s=.35,me:r=.75,ro:o=.42,wear:a=.5,accent:l=null,accentP:c=.06}={}){let h=ve(i),u=new Uint16Array(Te*Te),d=new Uint8Array(Te*Te),f=[];return(function g(v,m,p,M,b){if(b>7||p<t*2.2&&M<t*2.2||b>2&&h()<.13){let _=f.length;f.push({t:h(),a:h(),rv:h()<.45,s:h()});for(let I=m;I<m+M;I++)for(let R=v;R<v+p;R++)u[I*Te+R]=_,d[I*Te+R]=Math.min(255,Math.min(R-v,v+p-1-R,I-m,m+M-1-I));return}if(p*(.6+h()*.8)>M){let _=Math.round(p*(.3+h()*.4));g(v,m,_,M,b+1),g(v+_,m,p-_,M,b+1)}else{let _=Math.round(M*(.3+h()*.4));g(v,m,p,_,b+1),g(v,m+_,p,M-_,b+1)}})(0,0,Te,Te,0),hi((g,v,m,p,M)=>{let b=M*Te+p,_=f[u[b]],I=d[b],R=nn(g,v,8,i+3,5),C=nn(g,v,48,i+8,2),L=nn(g,v*.25+.1,32,i+5,2),w=I<1?0:I<2?.45:1;w+=_.s*.25;let y=0;_.rv&&I>4&&I<8&&(p+M)%9<3&&(y=1,w+=.4);let D=1-n+_.t*n*2;D*=.86+R*.26;let V=a*an(.58,.72,R+(I<3?.12:0)+(C-.5)*.35),G=l&&_.a<c?l:e,Y=I<1?s:I<2?.88:1;for(let tt=0;tt<3;tt++)m.c[tt]=wn((G[tt]*D*(1-V*.4)+V*.08)*Y*(.93+L*.13));m.h=w-V*.18,m.ro=wn(o+(_.t-.5)*.22+(R-.5)*.35+V*.15+(I<2?.2:0),.06,1),m.me=wn(r-V*.1)},1.05)}function ea({seed:i=5,col:t=[1,.85,.6],lit:e=.5,base:n=.08,cw:s=16,ch:r=26}={}){return hi((o,a,l,c,h)=>{let u=Math.floor(c/s),d=Math.floor(h/r),f=c%s,g=h%r,v=Oe(u,d,i)<e&&f>4&&f<s-4&&g>8&&g<r-9,m=.5+Oe(u,d,i+3)*.5,p=.8+nn(o,a,16,i,3)*.4;for(let M=0;M<3;M++)l.c[M]=n*p,l.e[M]=v?t[M]*m:0;l.h=g<1||f<1?0:v?.4:1,l.ro=.45,l.me=.6},1.5,!0)}var yu={},cn=(i,t)=>yu[i]||(yu[i]=t());function ir(i,t,e){return cn("in"+i,()=>{let n=new Uint8ClampedArray(Te*Te*4);for(let s=0,r=0;s<Te;s++)for(let o=0;o<Te;o++,r+=4){let a=o/Te,l=s/Te,c=(nn(a,l,8,i+4,3)-.5)*.16,h=(nn(a,l,8,i+7,3)-.5)*.16,[u,d,f]=Ti(a+c,l+h,t,i),[g,v]=Ti(a+h,l+c,t*3,i+2),m=nn(a,l,6,i+1,4);n[r]=255*wn(Math.pow(1-an(0,e,d-u),2.2)*an(.3,.6,m+.12)+.55*Math.pow(1-an(0,e*.8,v-g),2.5)*an(.48,.7,m)),n[r+1]=255*m,n[r+2]=255*f,n[r+3]=255}return sr(n)})}function Zg(i,t){return cn("fc"+i,()=>{let e=new Uint8ClampedArray(Te*Te*4);for(let n=0,s=0;n<Te;n++)for(let r=0;r<Te;r++,s+=4){let o=Ti(r/Te,n/Te,t,i)[2]*9999|0;for(let a=0;a<3;a++)e[s+a]=Oe(o,a,5)*255;e[s+3]=255}return sr(e)})}var qn={t:{value:0}},$g=`attribute vec4 piece;uniform float uT,uBlow,uWob;uniform vec3 uWobK;varying vec3 vOb,vOn,vOd;
#ifdef USE_INSTANCING
attribute float iBlow;attribute float iSeed;
#endif
mat3 rotAA(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*s,a.z*a.x*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.z*a.y*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}
vec3 wob(vec3 p,float s){if(uWob==0.)return p;float t=uT*uWobK.x+s;if(uWob<1.5){float e=abs(p.z)*uWobK.z;p.y+=sin(p.x*uWobK.y-t)*.16*(1.+e*.6)+sin(t*1.3-abs(p.z)*1.1)*e*.35;p.z+=cos(p.x*uWobK.y*.8-t)*.13;}
 else if(uWob<2.5){float r=max(0.,length(p)-uWobK.y);p+=vec3(sin(t+p.y*.35+p.z*.2),sin(t*1.2+p.x*.4),cos(t*.9+p.x*.3))*r*uWobK.z;p*=1.+.012*sin(uT*2.2);}
 else{float e=max(0.,abs(p.z)-uWobK.y);p.y+=sin(t+p.x*.5)*e*e*uWobK.z;}return p;}`,Jg=`float bl=uBlow,sd=0.;
#ifdef USE_INSTANCING
bl=iBlow;sd=iSeed;
#endif
mat3 bR=mat3(1.);vec3 bO=vec3(0.);float bS=1.;if(bl>0.){float h=fract(piece.w*7.13+.1),h2=fract(piece.w*13.7),h3=fract(piece.w*29.3);vec3 ax=normalize(vec3(h-.5,h2-.5,h3-.5)+.01);bR=rotAA(ax,bl*(2.+h*7.));vec3 dr=normalize(piece.xyz*vec3(.7,1.,1.)+(vec3(h2,h3,h)-.5)*2.5);bO=dr*(1.-exp(-bl*2.2))*(1.2+h*5.);bS=1.-smoothstep(.55+h2*.3,1.,bl);}`;function Ce(i={}){let{wob:t=0,wobK:e=[1,1,1],inn:n=null,innCol:s=[1,.4,.1],innHot:r=[1,.9,.6],innScale:o=.2,innDepth:a=.35,innAmt:l=1,flow:c=0,rim:h=null,rimPow:u=3,frost:d=0,refr:f=0,facet:g=0,core:v=null,coreR:m=1,...p}=i,M=new Pr({side:In,...p}),b=M.userData.u={uBlow:{value:0},uWob:{value:t},uWobK:{value:yt(...e)},uT:qn.t,uIn:{value:n},uFc:{value:g?Zg(66,7):null},uIC:{value:yt(...s)},uIH:{value:yt(...r)},uIS:{value:yt(o,a,l)},uFl:{value:c},uRim:{value:yt(...h||[0,0,0])},uRP:{value:u},uCore:{value:yt(...v||[0,0,0])},uCR:{value:m}},_=`${n?`#define INN
`:""}${h?`#define RIM
`:""}${d?"#define FROST "+d.toFixed(2)+`
`:""}${f?"#define REFR "+f.toFixed(2)+`
`:""}${g?"#define FACET "+g.toFixed(2)+`
`:""}${v?`#define CORE
`:""}`;return M.onBeforeCompile=I=>{Object.assign(I.uniforms,b),I.vertexShader=_+$g+`
`+I.vertexShader.replace("#include <beginnormal_vertex>",Jg+`
vec3 objectNormal=bR*normal;vOn=normal;`).replace("#include <begin_vertex>",`vec3 transformed=bR*(position-piece.xyz)*bS+piece.xyz+bO;if(bl<=0.)transformed=wob(transformed,sd);vOb=position;
      mat3 mW=mat3(modelMatrix);vec3 wPos;
      #ifdef USE_INSTANCING
      mW=mW*mat3(instanceMatrix);wPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      #else
      wPos=(modelMatrix*vec4(transformed,1.)).xyz;
      #endif
      vOd=(wPos-cameraPosition)*mW;`),I.fragmentShader=_+`uniform float uT,uFl,uRP,uCR,uBlow;uniform sampler2D uIn,uFc;uniform vec3 uIC,uIH,uIS,uRim,uCore;varying vec3 vOb,vOn,vOd;
      vec2 pj(vec3 q,vec3 n){n=abs(n);return n.x>n.y&&n.x>n.z?q.zy:n.y>n.z?q.xz:q.xy;}
`+I.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),d&&(I.fragmentShader=I.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      {vec3 wN=inverseTransformDirection(normalize(vNormal),viewMatrix);if(!gl_FrontFacing)wN=-wN;float sn=0.;
      #ifdef INN
      sn=texture2D(uIn,pj(vOb,vOn)*.35).g-.5;
      #endif
      float f=smoothstep(.35,.75,wN.y+sn*1.3)*FROST;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.31,.39),f);roughnessFactor=mix(roughnessFactor,.9,f);}`))},M.customProgramCacheKey=()=>_,M}var Ln=(i,t=3)=>{let e=Ce({color:0,roughness:1});return e.emissive=new ie(i),e.emissiveIntensity=t,e};function Gi(i){return new Ue({transparent:!0,depthWrite:!1,blending:Si,side:In,uniforms:{uT:qn.t,uC:{value:new ie(i)},uBlow:{value:0},uThr:{value:1}},vertexShader:`varying vec2 vU;varying float vF,vB;uniform float uT,uBlow,uThr;attribute vec4 piece;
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
  }`})}var Kg=new on,Qg=new Xe,Mu=(i=[0,0,0],t=[0,0,0],e=1)=>new Ve().compose(yt(...i),t.isQuaternion?t:Qg.setFromEuler(Kg.set(...t)).clone(),Array.isArray(e)?yt(...e):yt(e,e,e)),It={cham:(i=.35)=>[[1,1-i],[1-i,1],[i-1,1],[-1,1-i],[-1,i-1],[i-1,-1],[1-i,-1],[1,i-1]],hex:()=>[...Array(6)].map((i,t)=>[Math.cos(t*pe/6),Math.sin(t*pe/6)]),ring:i=>[...Array(i)].map((t,e)=>[Math.cos(e*pe/i),Math.sin(e*pe/i)]),ship:()=>[[1,.1],[.82,.62],[.45,1],[-.45,1],[-.82,.62],[-1,.1],[-.72,-.6],[-.25,-1],[.25,-1],[.72,-.6]],keel:()=>[[1,.25],[.6,.9],[-.6,.9],[-1,.25],[-.55,-.45],[0,-1],[.55,-.45]]};function _t(i,t,{smooth:e=!1}={}){let n=t.length,s=[],r=[];for(let l of i)for(let c of t)s.push(l[0],c[1]*l[2]+(l[3]||0),c[0]*l[1]+(l[4]||0));for(let l=0;l<i.length-1;l++)for(let c=0;c<n;c++){let h=l*n+c,u=l*n+(c+1)%n,d=h+n,f=u+n;r.push(h,d,u,u,d,f)}let o=(l,c)=>{let h=i[l],u=s.length/3;s.push(h[0],h[3]||0,h[4]||0);for(let d=0;d<n;d++){let f=l*n+d,g=l*n+(d+1)%n;c?r.push(u,f,g):r.push(u,g,f)}};o(0,!0),o(i.length-1,!1);let a=new $e;return a.setAttribute("position",new Me(s,3)),a.setIndex(r),Uc(a,e)}function Su(i){let t=i.attributes.position.array,e=i.index?i.index.array:null,n=e?e.length:t.length/3,s=0;for(let r=0;r<n;r+=3){let[o,a,l]=[0,1,2].map(c=>(e?e[r+c]:r+c)*3);s+=t[o]*(t[a+1]*t[l+2]-t[a+2]*t[l+1])-t[o+1]*(t[a]*t[l+2]-t[a+2]*t[l])+t[o+2]*(t[a]*t[l+1]-t[a+1]*t[l])}return s}function jg(i){let t=i.index.array;for(let e=0;e<t.length;e+=3){let n=t[e];t[e]=t[e+1],t[e+1]=n}return i}function Uc(i,t){return Su(i)<0&&jg(i),t?(i.computeVertexNormals(),i.toNonIndexed()):(i=i.toNonIndexed(),i.computeVertexNormals(),i)}var he=(i,t,e,n=.12)=>_t([[-i/2,e/2-n*Math.min(e,t),t/2-n*Math.min(e,t)],[-i/2+n*Math.min(i,t),e/2,t/2],[i/2-n*Math.min(i,t),e/2,t/2],[i/2,e/2-n*Math.min(e,t),t/2-n*Math.min(e,t)]],It.cham(.18)),le=(i,t,e)=>new hs(i,t,e).toNonIndexed(),Se=(i,t,e,n=16,s=!1)=>new Js(t,i,e,n,1,s).rotateZ(-gt/2).toNonIndexed(),ce=(i,t,e,n=16,s=!1)=>{let r=new Js(i,t,e,n).toNonIndexed();return s&&r.computeVertexNormals(),r},At=(i,t=24,e=16)=>new ki(i,t,e).toNonIndexed(),se=(i,t,e=12,n=64,s=pe)=>new Bo(i,t,e,n,s).rotateX(gt/2).toNonIndexed();function me(i,t,e,n=6,s=.18){let r=[...Array(n)].map((l,c)=>{let h=c*pe/n+(e()-.5)*.35,u=.8+e()*.4;return[Math.cos(h)*u,Math.sin(h)*u]}),o=(e()-.5)*t*.5,a=(e()-.5)*t*.5;return _t([[-i*s,t*.45,t*.45],[0,t,t],[i*(.55+e()*.14),t*(.72+e()*.12),t*(.72+e()*.12)],[i,t*.03,t*.03,o,a]],r)}function be(i,t,e,n=9,s=26,r=null){let o=new $s(i.map(u=>yt(...u))),a=o.computeFrenetFrames(s,!1),l=[],c=[];for(let u=0;u<=s;u++){let d=u/s,f=o.getPointAt(d),g=r?r(d):Yn(t,e,d);for(let v=0;v<n;v++){let m=v*pe/n,p=a.normals[u].clone().multiplyScalar(Math.cos(m)*g).addScaledVector(a.binormals[u],Math.sin(m)*g).add(f);l.push(p.x,p.y,p.z)}}for(let u=0;u<s;u++)for(let d=0;d<n;d++){let f=u*n+d,g=u*n+(d+1)%n;c.push(f,f+n,g,g,f+n,g+n)}let h=new $e;return h.setAttribute("position",new Me(l,3)),h.setIndex(c),Uc(h,!0)}function hn(i,t=.12,e=.05,n=null,s=0){let r=new Tr(i.map(l=>new ct(l[0],l[1]))),o=new No(r,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:1,curveSegments:8,steps:1});o.translate(0,0,-t/2),o.rotateX(gt/2);let a=o.index?o.toNonIndexed():o;if(n){let l=a.attributes.position;for(let c=0;c<l.count;c++)l.setY(c,l.getY(c)+n(l.getX(c),l.getZ(c)))}return a.computeVertexNormals(),a}var Fr=(i,t,e,n,s=18,r=0,o=0)=>{let a=[],l=[];for(let c=0;c<=s;c++){let h=c/s,u=Yn(e,n,h),d=Math.sin(gt*Math.pow(h,.62))*t;a.push([r+Math.cos(u)*i,o+Math.sin(u)*i]),l.push([r+Math.cos(u)*(i-d-.03),o+Math.sin(u)*(i-d-.03)])}return a.concat(l.reverse())};function Je(i,t,e,n,s,{sq:r=[1,1,1],smooth:o=!1,fn:a=null}={}){let l=new Ks(i,t);l.deleteAttribute("uv"),l.deleteAttribute("normal"),l=xu(l,.001);let c=l.attributes.position,h=yt();for(let u=0;u<c.count;u++){h.fromBufferAttribute(c,u);let d=h.clone().normalize(),f=1+(bu(d.x*n+9,d.y*n+9,d.z*n+9,s,4)-.5)*2*e;h.multiplyScalar(f),h.set(h.x*r[0],h.y*r[1],h.z*r[2]),a&&a(h,d),c.setXYZ(u,h.x,h.y,h.z)}return Uc(l,o)}function ia(i,t,e,n,s=()=>!0){let r=i.attributes.position,o=r.count/3,a=new Float32Array(o),l=0,c=yt(),h=yt(),u=yt(),d=yt();for(let f=0;f<o;f++)c.fromBufferAttribute(r,f*3),h.fromBufferAttribute(r,f*3+1),u.fromBufferAttribute(r,f*3+2),l+=h.sub(c).cross(u.sub(c)).length(),a[f]=l;for(let f=0,g=0;f<t&&g<t*8;g++){let v=e()*l,m=0,p=o-1;for(;m<p;){let I=m+p>>1;a[I]<v?m=I+1:p=I}c.fromBufferAttribute(r,m*3),h.fromBufferAttribute(r,m*3+1),u.fromBufferAttribute(r,m*3+2),d.copy(h).sub(c).cross(u.clone().sub(c)).normalize();let M=e(),b=e();M+b>1&&(M=1-M,b=1-b);let _=c.clone().addScaledVector(h.clone().sub(c),M).addScaledVector(u.clone().sub(c),b);s(_,d)&&(n(_,d.clone()),f++)}}var sa=(i,t=yt(0,1,0))=>new Xe().setFromUnitVectors(t,i),Gt=class i{constructor(t=.18){this.P={},this.uv=t,this.n=0,this.guns=[],this.eng=[],this.arcs=[]}part(t,e=[0,0,0],n=null){return this.P[t]={m:{},pivot:e,anim:n},t}add(t,e,n={}){if(!(i.only==="flat"&&(n.hi||n.only==="full")))return n.chunk&&!n.only&&i.only!=="flat"?(this.add(t,new Yo(n.chunk*1.15,5).modify(e.index?e.toNonIndexed():e),{...n,only:"full"}),this.add(t,e,{...n,only:"flat"})):this.add1(t,e,n)}add1(t,e,{p:n,r:s,s:r,part:o="body",hi:a=!1,chunk:l=0,keepUV:c=!1,uv:h=this.uv,off:u=!0,only:d=""}={}){e=e.index?e.toNonIndexed():e.clone(),(n||s||r)&&e.applyMatrix4(Mu(n,s,r));let f=this.P[o]||(this.P[o]={m:{},pivot:[0,0,0]}),g=e.attributes.position,v=g.count,m=e.attributes.normal,p=new Float32Array(v*4),M=this.n++;e.computeBoundingBox();let b=e.boundingBox.getCenter(yt()),_=u?Oe(M,1,1)*7:0,I=u?Oe(M,2,1)*7:0,R={};if(!c){let C=new Float32Array(v*2);for(let L=0;L<v;L+=3){let w=0,y=0,D=0;for(let V=0;V<3;V++)w+=m.getX(L+V),y+=m.getY(L+V),D+=m.getZ(L+V);w=Math.abs(w),y=Math.abs(y),D=Math.abs(D);for(let V=L;V<L+3;V++){let G=g.getX(V)*h,Y=g.getY(V)*h,tt=g.getZ(V)*h,Z,at;w>y&&w>D?(Z=tt,at=Y):y>D?(Z=G,at=tt):(Z=G,at=Y),C[V*2]=Z+_,C[V*2+1]=at+I}}e.setAttribute("uv",new dn(C,2))}for(let C=0;C<v;C+=3){let L=b.x,w=b.y,y=b.z,D=Oe(M,7,3);if(l){let V=W=>[g.getX(W),g.getY(W),g.getZ(W)],G=V(C),Y=V(C+1),tt=V(C+2),Z=[0,1,2].map(W=>(G[W]+Y[W]+tt[W])/3),at=Z.map(W=>Math.floor(W/l));D=Oe(at[0]+M*31,at[1],at[2]),L=(at[0]+.5)*l,w=(at[1]+.5)*l,y=(at[2]+.5)*l}for(let V=C;V<C+3;V++)p.set([L,w,y,D],V*4)}e.setAttribute("piece",new dn(p,4));for(let C of Object.keys(e.attributes))["position","normal","uv","piece"].includes(C)||e.deleteAttribute(C);return e.morphAttributes={},(f.m[t]||(f.m[t]=[])).push({g:e,hi:a,only:d}),e}mir(t,e,n={}){this.add(t,e,n);let s=e.index?e.toNonIndexed():e.clone();(n.p||n.r||n.s)&&s.applyMatrix4(Mu(n.p,n.r,n.s)),s.scale(1,1,-1);for(let r of Object.values(s.attributes)){let o=r.itemSize,a=r.array;for(let l=0;l<a.length;l+=o*3)for(let c=0;c<o;c++){let h=a[l+c];a[l+c]=a[l+o+c],a[l+o+c]=h}}this.add(t,s,{...n,p:null,r:null,s:null})}plume(t,e,n,s,r){let o=new Js(s,s*.15,r,14,1,!0).rotateZ(-gt/2),a=o.attributes.uv,l=o.attributes.position;for(let d=0;d<l.count;d++)a.setXY(d,a.getX(d),(r/2-l.getX(d))/r);o.translate(t-r/2,e,n);let c=o.toNonIndexed();this.add("plume",c,{keepUV:!0});let h=this.P.body.m.plume,u=h[h.length-1].g.attributes.piece;for(let d=0;d<u.count;d++)u.setXYZW(d,t,e,n,0);this.eng.push([t,e,n,s])}build(t,e=!0){let n=new On;n.userData={parts:[],kit:this,mats:t};let s=0;for(let[r,o]of Object.entries(this.P)){let a=new On;a.position.set(...o.pivot);for(let[l,c]of Object.entries(o.m)){let h=c.filter(d=>d.only!=="flat"&&(e||!d.hi)).map(d=>d.g);if(!h.length)continue;let u=new He(Lc(h),t[l]);s+=u.geometry.attributes.position.count/3,t[l]||console.error("no material",l),u.castShadow=l!=="plume"&&!t[l].transparent,u.receiveShadow=u.castShadow,a.add(u)}n.add(a),n.userData.parts.push({g:a,anim:o.anim,name:r})}return n.userData.tri=s,n}flat(t=0){let e={};for(let n of Object.values(this.P))for(let[s,r]of Object.entries(n.m))for(let o of r)if(!o.hi&&o.only!=="full"){if(t&&s!=="plume"&&(o.g.computeBoundingBox(),o.g.boundingBox.getSize(yt()).length()<t))continue;let a=o.g.clone();a.translate(...n.pivot);let l=a.attributes.piece;for(let c=0;c<l.count;c++)l.setXYZ(c,l.getX(c)+n.pivot[0],l.getY(c)+n.pivot[1],l.getZ(c)+n.pivot[2]);(e[s]||(e[s]=[])).push(a)}return Object.fromEntries(Object.entries(e).map(([n,s])=>[n,Lc(s)]))}},t1=()=>cn("mech",()=>Xi({seed:77,min:14,base:[.2,.215,.24],vary:.25,seam:.3,me:.85,ro:.48,wear:.35})),ta=()=>Ce({...t1(),metalness:1,roughness:1,normalScale:new ct(1.2,1.2)}),rr=(i,t,e,n,s,r={})=>{let{mat:o="plate",dark:a="mech",n:l=2,part:c="body",yaw:h=0,up:u=1}=r,d=[u<0?gt:0,h,0],f=(g,v,m)=>{let p=yt(g*s,v*s,m*s).applyEuler(new on(...d));return[t+p.x,e+p.y,n+p.z]};i.add(a,ce(.42,.5,.2,14),{p:f(0,.05,0),r:d,s,part:c}),i.add(o,_t([[-.42,.32,.12,.26],[-.2,.42,.2,.28],[.25,.36,.17,.26],[.46,.24,.09,.22]],It.cham(.3)),{p:f(0,0,0),r:d,s,part:c});for(let g=0;g<l;g++){let v=(g-(l-1)/2)*.24;i.add(a,Se(.055,.045,.95,8),{p:f(.85,.26,v),r:d,s,part:c}),i.add(a,Se(.075,.075,.16,8),{p:f(1.28,.26,v),r:d,s,part:c,hi:!0})}i.guns.push({p:f(1.4,.26,0),d:[Math.cos(h),0,-Math.sin(h)]})},na=(i,t,e,n,s,r,o,a={})=>ia(t,e,n,(l,c)=>{let h=r*(.5+n()),u=r*(.4+n()*.9),d=r*(.18+n()*.35);i.add(s,le(h,d,u),{p:[l.x+c.x*d*.3,l.y+c.y*d*.3,l.z+c.z*d*.3],r:sa(c),hi:!0,...a})},o),Ee=(i,t,e,n,s,r,o={})=>{let{ring:a="mech",part:l="body"}=o;i.add(a,Se(s*1.12,s*.8,s*1.5,18,!0),{p:[t+s*.2,e,n],part:l}),i.add(a,se(s*1.1,s*.12,8,20),{p:[t-s*.5,e,n],r:[0,0,gt/2],part:l}),i.add("glow",Se(s*.86,s*.86,.05,18),{p:[t+s*.35,e,n],part:l}),i.plume(t-s*.4,e,n,s*.85,r)},ps={Terra:{col:"#8fd3ff",title:"Terran Armada",line:"Armoured battleships in polished plate. Hangar bays, gun turrets that track, running lights.",fire:"Cannon broadside",sky:[[.1,.2,.42],[.05,.3,.5],[.35,.16,.3]],sun:[1,.95,.88],planet:0,ends:"Magazine fire: the armour splits along its plates.",mats(){let i=cn("tP",()=>Xi({seed:11,min:15,base:[.5,.54,.59],accent:[.1,.16,.27],accentP:.05,vary:.16,seam:.45,me:.55,ro:.46,wear:.5}));return{plate:Ce({...i,metalness:1,roughness:1}),trim:Ce({...i,color:"#1d3c6e",metalness:.8,roughness:.8}),mech:ta(),red:Ce({...i,color:"#a83224",metalness:.5}),win:Ce({...cn("tW",()=>ea({seed:5,col:[1,.86,.6],lit:.55})),emissive:"#ffffff",emissiveIntensity:2.6,metalness:1,roughness:1}),glass:Ce({color:"#0a1c30",metalness:.9,roughness:.06,rim:[.1,.35,.6]}),glow:Ln("#6fd0ff",5),lamp:Ln("#ff1808",2.6),plume:Gi("#58b8ff"),core:Ln("#6cc4ff",1.8)}},cruiser(){let i=new Gt(.3),t=ve(4),e=_t([[-5,.95,.78],[-4.4,1.22,.98],[-1.2,1.3,1.05],[2.2,1.18,.95],[3.9,.82,.72,-.05],[5.2,.3,.36,-.12],[5.7,.06,.2,-.18]],It.ship());i.add("plate",e,{chunk:1.3}),i.add("trim",_t([[-4.2,.52,.2,-1],[-2,.62,.3,-1.08],[2,.5,.26,-1.02],[3.6,.2,.12,-.78]],It.cham(.4))),i.mir("win",le(6.6,.24,.08),{p:[-1.1,.12,1.31]}),i.mir("trim",he(7.6,.3,.2),{p:[-.9,.48,1.2]}),i.mir("mech",he(7.2,.36,.3),{p:[-1,-.26,1.2]}),i.add("mech",_t([[-4.3,.62,.16,1.08],[2.4,.5,.14,1.02],[3.4,.2,.05,.86]],It.cham(.3)));for(let[n,s,r,o,a]of[[-2.6,1.4,2.3,.62,.32],[-2.75,1.92,1.6,.46,.27],[-2.55,2.35,.85,.36,.2]])i.add("plate",_t([[-r/2,o*.86,a*.8],[r*.3,o,a],[r/2,o*.7,a*.7]],It.cham(.3)),{p:[n,s,0]});i.add("win",le(1.7,.1,.98),{p:[-2.7,1.93,0]}),i.add("glass",le(.3,.13,.62),{p:[-2.2,2.36,0]}),i.mir("win",le(1.9,.16,.06),{p:[-2.7,1.45,.6]}),i.add("mech",ce(.03,.05,1.5,6),{p:[-3,3.2,0]}),i.add("mech",ce(.02,.03,1,6),{p:[-2.6,2.9,.2],hi:!0}),i.add("mech",le(.05,.05,.9),{p:[-3,3.3,0],hi:!0}),i.add("lamp",At(.05,8,6),{p:[-3,3.97,0]}),i.part("radar",[-3.35,2.55,0],(n,s)=>n.rotation.y=s*1.6),i.add("mech",he(.1,.3,.85),{part:"radar",p:[0,.12,0]});for(let n=0;n<7;n++){let s=-3.7+n*1.02,r=1.28-(n>5?.16:0);i.mir("plate",he(.62,.42,.34,.2),{p:[s,0,r]});for(let o of[-.09,.1])i.mir("mech",Se(.07,.06,.72,8),{p:[s+0,o,r+.42],r:[0,-gt/2,0]});i.guns.push({p:[s,0,r+.85],d:[0,0,1]},{p:[s,0,-r-.85],d:[0,0,-1]})}for(let[n,s,r]of[[2.35,1.08,0],[.85,1.14,1],[-.55,1.16,2]]){let o="t"+r;i.part(o,[n,s,0],(a,l,c)=>a.rotation.y=(c.aim??-gt/2)*an(0,.5,c.alert)*(r==2?.96:1)+Math.sin(l*.5+r)*.12),rr(i,0,0,0,.92,{n:3,part:o})}for(let n of[-1,1])rr(i,.6*n+.4,-.98,0,.6,{up:-1,n:2,yaw:0});i.add("mech",_t([[-5.5,.78,.62],[-4.7,.9,.74]],It.cham(.35)));for(let[n,s]of[[.3,.42],[.3,-.42],[-.3,.42],[-.3,-.42]])Ee(i,-5.55,n,s,.28,2.5);return i.mir("lamp",At(.05,8,6),{p:[4.4,.1,.62]}),na(i,e,90,t,"mech",.2,(n,s)=>s.y>.6&&n.x<3.6&&n.x>-4.6),na(i,e,60,t,"plate",.24,(n,s)=>s.y<-.2&&n.x<3.4),i.mir("red",he(.7,.5,.06),{p:[3.2,.2,1],r:[0,.27,0]}),i},fighter(){let i=new Gt(.5),t=_t([[-2,.3,.26],[-1.3,.42,.36],[.1,.4,.36,.03],[1.2,.24,.24],[2.3,.07,.08,-.05],[2.6,.02,.02,-.06]],It.ship());i.add("plate",t,{chunk:.7}),i.add("glass",_t([[-.5,.08,.05,.34],[-.1,.17,.17,.36],[.5,.15,.13,.32],[1.05,.03,.02,.2]],It.ring(10),{smooth:!0})),i.mir("plate",hn([[.6,.3],[-.5,2.25],[-1.25,2.35],[-1.5,.3]],.1,.03,(e,n)=>-Math.abs(n)*.1)),i.mir("trim",hn([[-.1,1.55],[-.42,2.1],[-1.12,2.18],[-1.18,1.5]],.12,.02,(e,n)=>-Math.abs(n)*.1)),i.mir("plate",hn([[-1.2,.15],[-1.9,1],[-2.2,1],[-2,.15]],.07,.02),{r:[-1.05,0,0],p:[0,.12,.22]}),i.mir("mech",he(1.5,.34,.34,.2),{p:[-1.2,-.02,.52]}),i.mir("mech",Se(.045,.035,1.5,8),{p:[.35,-.2,1.05]}),i.guns.push({p:[1.1,-.2,1.05],d:[1,0,0]},{p:[1.1,-.2,-1.05],d:[1,0,0]}),i.mir("red",Se(.06,.02,.7,8),{p:[-.6,-.3,1.6]});for(let e of[-.52,.52])Ee(i,-2.05,-.02,e,.17,1.5);return i.mir("lamp",At(.05,6,5),{p:[-.9,-.22,2.36]}),i},mother(){let i=new Gt(.2),t=ve(9),e=(n,s,r,o,a={})=>i.add(o,ce(n,n*(a.t||1.06),s,6,!0),{p:[0,r,0],r:[0,gt/6,0],chunk:2.2,...a});e(5,1.2,0,"plate"),e(5.25,.3,-.75,"trim"),e(4.4,.8,-1.2,"mech",{t:.9}),e(3.2,1,-2,"plate",{t:.7}),e(4.1,.7,.95,"plate",{t:1.12}),e(3.1,.6,1.55,"mech"),e(3,.6,1.9,"plate",{t:1.15});for(let n=0;n<6;n++){let s=n*pe/6+gt/6,r=Math.cos(s),o=Math.sin(s),a=[0,-s,0];i.add("win",le(.1,.42,4.4),{p:[r*4.42,.05,o*4.42],r:a}),i.add("win",le(.1,.25,3.2),{p:[r*3.62,1,o*3.62],r:a,off:!0}),i.add("trim",he(.4,.24,4.9),{p:[r*4.5,.55,o*4.5],r:a});let l=n*pe/6,c=Math.cos(l),h=Math.sin(l);i.add("mech",he(3.4,.5,.5),{p:[c*6.4,0,h*6.4],r:[0,-l,0]}),i.add("plate",he(1.5,.95,1),{p:[c*5.5,0,h*5.5],r:[0,-l,0]}),i.add("plate",he(1.1,1.5,1.1,.2),{p:[c*4.75,.6,h*4.75],r:[0,-l,0]}),rr(i,c*4.75,1.36,h*4.75,.95,{yaw:-l,n:2}),i.add("lamp",At(.09,8,6),{p:[c*5.6,.62,h*5.6]})}i.add("mech",se(1.75,.22,10,40),{p:[0,2.25,0]}),i.add("core",At(1.5,32,20),{p:[0,2.05,0],s:[1,.7,1]}),i.add("glass",At(1.66,32,20),{p:[0,1.95,0],s:[1,.55,1]});for(let n=0;n<6;n++)i.add("plate",se(1.72,.07,6,20,gt),{p:[0,2.05,0],r:[gt/2,0,0].map((s,r)=>r==0?-gt/2:0)&&new Xe().setFromEuler(new on(-gt/2,n*gt/6,0,"YXZ")),s:[1,1,.72]});for(let[n,s,r]of[[-2.1,1.1,2.4],[-2.1,-1.1,1.8]])i.add("plate",he(.8,r,.8,.15),{p:[n,2+r/2,s]}),i.add("win",le(.6,r*.7,.84),{p:[n,2+r/2,s]}),i.add("win",le(.84,r*.7,.6),{p:[n,2+r/2,s]}),i.add("mech",ce(.02,.05,1.8,6),{p:[n,2.8+r,s]}),i.add("lamp",At(.07,8,6),{p:[n,3.7+r,s]});i.part("ring",[0,0,0],(n,s)=>n.rotation.y=s*.12);for(let n=0;n<6;n++){let s=_t([...Array(9)].map((c,h)=>[h,1,1]),[[.62,.4],[.4,.62],[-.4,.62],[-.62,.4],[-.62,-.4],[-.4,-.62],[.4,-.62],[.62,-.4]]),r=(c,h)=>{let u=c.attributes.position;for(let d=0;d<u.count;d++){let f=(u.getX(d)/8-.5)*h+n*pe/6,g=8.3+u.getZ(d),v=u.getY(d);u.setXYZ(d,Math.cos(f)*g,v,Math.sin(f)*g)}if(c.computeVertexNormals(),Su(c)<0){let d=u.array;for(let f=0;f<d.length;f+=9)for(let g=0;g<3;g++){let v=d[f+g];d[f+g]=d[f+3+g],d[f+3+g]=v}c.computeVertexNormals()}return c};i.add("plate",r(s,.78),{part:"ring",chunk:1.6});let o=_t([...Array(9)].map((c,h)=>[h,1,1]),[[.67,.17],[.66,.2],[-.66,.2],[-.67,.17],[-.67,-.17],[-.66,-.2],[.66,-.2],[.67,-.17]]);i.add("win",r(o,.62),{part:"ring"});let a=_t([...Array(9)].map((c,h)=>[h,1,1]),[[.3,.6],[.28,.7],[-.28,.7],[-.3,.6],[-.3,-.6],[-.28,-.7],[.28,-.7],[.3,-.6]]);i.add("trim",r(a,.7),{part:"ring"});for(let c=0;c<5;c++){let h=n*pe/6+(c-2)*.13;i.add("mech",he(.35+t()*.3,.3,.4),{p:[Math.cos(h)*8.3,.75,Math.sin(h)*8.3],r:[0,-h,0],part:"ring",hi:!0})}let l=n*pe/6+.5236;i.add("mech",se(8.3,.16,8,8,.36),{r:[0,-l+.18-.36+.18,0],part:"ring"})}Ee(i,-.01,0,0,.01,.01),i.eng.pop();for(let n=0;n<3;n++){let s=(n-1)*1.3;i.add("mech",he(1.6,.9,.9,.2),{p:[-4.7,-1.3,s]}),Ee(i,-5.6,-1.3,s,.42,3)}return ia(ce(4.9,5,1.2,6,!0),170,t,(n,s)=>{let r=.2+t()*.35;i.add(t()<.5?"mech":"plate",he(r,.16+t()*.2,r*(.6+t()),.2),{p:[n.x,n.y+s.y*.05,n.z],r:sa(s),hi:!0})},(n,s)=>s.y>.5&&Math.hypot(n.x,n.z)>3.4),i}},Arida:{col:"#7ff0c0",title:"Arid Dominion",line:"Weathered sandstone and bronze under gold sun-sails, inlaid with turquoise. Sails flex, captive suns burn.",fire:"Sun beam",sky:[[.42,.24,.1],[.5,.3,.14],[.1,.28,.28]],sun:[1,.86,.62],planet:1,ends:"The captive sun bursts and the stone comes apart in blocks.",mats(){let i=cn("aS",()=>hi((n,s,r,o,a)=>{let c=Math.floor(a/64),h=128,u=o+c%2*64+Math.floor(Oe(c,3,1)*30),d=Jn(u,h),f=a%64,g=Oe(Math.floor(Jn(u,Te)/h),c,7),v=Math.min(d,h-d,f,64-f),m=nn(n,s,8,21,5),p=nn(n*.5,s,24,22,3),M=nn(n,s,64,23,2),b=v+(m-.5)*5,_=an(.62,.8,M)*.35,I=c%4===1&&f>18&&f<46,R=Math.floor(u/16),C=u%16,L=f-18,w=I&&C>3&&C<13&&Oe(R,Math.floor(L/7),31)>.42;r.h=an(0,4,b)-_*.5-(w?.5:0)+m*.35;let y=(.74+g*.24+(m-.5)*.4+(p-.5)*.28)*(b<2?.5:1)*(w?.62:1);r.c=[.77*y,.6*y,.4*y],r.ro=.86-m*.15,r.me=0},2.2)),t=cn("aB",()=>Xi({seed:31,min:30,base:[.72,.47,.22],vary:.12,me:1,ro:.34,wear:.35})),e=cn("aL",()=>hi((n,s,r,o,a)=>{let l=o%64,c=a%64,h=l<3||c<3,u=nn(n,s,8,4,4),d=nn(n,s,40,6,2);r.h=h?1:.5+Math.sin(l/64*gt)*.15,r.c=h?[.5,.34,.16]:[.98*(.8+u*.3),.72*(.8+u*.3),.34*(.8+d*.3)],r.ro=h?.35:.22+u*.2,r.me=1},1.6));return{stone:Ce({...i,roughness:1,metalness:0}),bronze:Ce({...t,metalness:1,roughness:1}),sail:Ce({...e,metalness:1,roughness:1,wob:3,wobK:[1.5,1.2,.012]}),turq:Ce({color:"#16b89c",roughness:.18,metalness:.25,emissive:"#0fae92",emissiveIntensity:.55}),mech:ta(),glow:Ln("#ffc46a",4.5),core:Ln("#ffb84d",4.2),plume:Gi("#ffb050")}},cruiser(){let i=new Gt(.16),t=ve(5);i.add("stone",_t([[-5,.95,.6],[-4.6,1.15,.75],[3.2,.86,.62],[4.1,.7,.52]],It.cham(.14)),{chunk:1.2}),i.add("bronze",_t([[4.05,.78,.6],[4.4,.8,.62],[6.1,.03,.03]],It.cham(.06))),i.add("bronze",he(.35,1.42,2.2),{p:[2.6,0,0]}),i.add("bronze",he(.35,1.62,2.5),{p:[-4.2,0,0]});for(let n=0;n<4;n++)i.add("stone",_t([[-1.75+n*.42,.98-n*.2,.17],[1.65-n*.42,.98-n*.2,.17]],It.cham(.08)),{p:[-1.6,.86+n*.34,0],chunk:1});i.mir("turq",le(3.2,.07,.05),{p:[-1.6,1.03,.98]}),i.mir("turq",le(2.3,.07,.05),{p:[-1.6,1.37,.79]}),i.add("stone",_t([[-.5,.98,.05],[.8,.3,.05]],It.cham(.1)),{p:[.1,1,0],r:[0,0,-.42]}),i.mir("turq",le(6.4,.12,.07),{p:[-.8,.02,1.03],r:[0,.036,0]}),i.mir("bronze",le(6.4,.05,.1),{p:[-.8,.2,1.03],r:[0,.036,0]}),i.mir("bronze",le(6.4,.05,.1),{p:[-.8,-.17,1.03],r:[0,.036,0]}),i.add("core",At(.42,24,16),{p:[-1.6,2.95,0]}),i.part("halo",[-1.6,2.95,0],(n,s)=>n.rotation.set(Math.sin(s*.4)*.35,s*.9,0)),i.add("bronze",se(.78,.05,8,40),{part:"halo"}),i.add("bronze",se(.95,.035,8,44),{part:"halo",r:[1.1,0,0]});for(let n of[-1,1])i.add("bronze",be([[-1.6-.5*n,2.1,0],[-1.6-.85*n,2.6,0],[-1.6-.55*n,3.4,0],[-1.6-.1*n,3.7,0]],.09,.03,8,14));let e=(n,s)=>.55*Math.sin(wn((Math.abs(s)-1)/4)*gt*.5)+Math.cos(n*.9)*.05*Math.abs(s);i.mir("sail",hn([[2.3,.9],[1.4,2.2],[-.4,4.9],[-1,5],[-2,2.6],[-3.4,.9]],.05,.02,e),{uv:.32});for(let[n,s]of[[[2.3,.05,.9],[-.7,.62,5.05]],[[-3.4,.05,.9],[-.9,.62,5.05]],[[-.6,.05,.9],[-.8,.66,5]]])i.mir("bronze",be([n,[(n[0]+s[0])/2+.1,(n[1]+s[1])/2+.22,(n[2]+s[2])/2],s],.08,.04,7,14));i.mir("turq",me(.7,.13,t,4),{p:[-.8,.62,5],r:[0,-gt/2,0]});for(let n of[1.6,3.3])for(let s of[.55,-.55])i.add("stone",_t([[0,.2,.2],[1.2,.13,.13],[1.45,.01,.01]],It.cham(.05)),{p:[n,.55,s],r:[0,0,gt/2]}),i.add("bronze",he(.12,.48,.48),{p:[n,.78,s],r:[0,0,gt/2]});i.guns.push({p:[-1.6,2.95,0],d:[0,0,1]});for(let n of[-.6,0,.6])Ee(i,-5.15,0,n,.27,2.4,{ring:"bronze"});return i.add("bronze",he(.5,1.1,1.9),{p:[-5,0,0]}),i},fighter(){let i=new Gt(.35),t=ve(3);return i.add("stone",_t([[-1.8,.26,.2],[-.6,.36,.28],[.9,.24,.2]],It.cham(.12)),{chunk:.6}),i.add("bronze",_t([[.85,.28,.24],[1.05,.28,.24],[2.4,.015,.015]],It.cham(.06))),i.mir("sail",hn([[.7,.25],[-.9,2.3],[-1.35,2.4],[-1.7,.25]],.04,.015,(e,n)=>Math.pow(Math.abs(n),1.5)*.18),{uv:.6}),i.mir("bronze",be([[.7,.05,.25],[-.2,.2,1.3],[-1.1,.63,2.4]],.05,.03,6,12)),i.mir("bronze",be([[-1.7,.05,.25],[-1.5,.2,1.3],[-1.2,.63,2.4]],.04,.03,6,12)),i.add("turq",le(1.5,.06,.12),{p:[-.4,.29,0]}),i.add("core",At(.2,16,12),{p:[-.9,.48,0]}),i.add("bronze",se(.32,.035,8,28),{p:[-.9,.48,0],r:[.6,0,0]}),i.guns.push({p:[2.4,0,0],d:[1,0,0]}),Ee(i,-1.9,0,0,.2,1.6,{ring:"bronze"}),i},mother(){let i=new Gt(.1),t=ve(8),e=(n,s,r,o="stone",a=1.05,l={})=>i.add(o,ce(n*1.414,n*1.414*a,s,4,!0),{p:[0,r,0],r:[0,gt/4,0],chunk:o==="stone"?1.7:0,...l});e(5.4,.55,-.3,"bronze",1),[5.2,4.3,3.4,2.55,1.75].forEach((n,s)=>{e(n,.95,.45+s*.95),e(n*1+.03,.12,.8+s*.95,s%2?"bronze":"turq",1);for(let r=0;r<4;r++)for(let o of[-1,1]){let a=r*gt/2,l=yt(n-.1,.95+s*.95+0,o*(n-.1)).applyAxisAngle(yt(0,1,0),a);o>0&&i.add("stone",_t([[0,.24,.24],[.75,.15,.15],[.95,.01,.01]],It.cham(.06)),{p:[l.x,l.y,l.z],r:[0,0,gt/2]})}});for(let n=0;n<4;n++){let s=n*gt/2,r=[0,-s,0],o=(a,l,c)=>{let h=yt(a,l,c).applyEuler(new on(...r));return[h.x,h.y,h.z]};for(let a=0;a<22;a++)i.add("stone",le(.34,.26,1.3),{p:o(5.75-a*.185,.1+a*.215,0),r,hi:a%2>0});for(let a of[-1,1])i.add("bronze",he(6.2,.2,.18),{p:o(3.75,2.55,a*.78),r:new Xe().setFromEuler(new on(0,-s,-.86,"YXZ"))});i.add("bronze",_t([[0,.55,.55],[2.6,.3,.3],[3,.02,.02]],It.cham(.08)),{p:o(5.2,-.3,0),r}),i.add("turq",he(.12,.75,.75),{p:o(6.3,-.3,0),r})}[4.6,3.4,2.1].forEach((n,s)=>e(n,.9,-1-s*.95,s==1?"bronze":"stone",.84)),e(1.2,1.8,-4.1,"bronze",.05),i.add("bronze",ce(.9,1.3,.4,4,!0),{p:[0,5.35,0],r:[0,gt/4,0]});for(let n=0;n<4;n++)i.add("bronze",be([[.9,5.3,0],[1.75,6.1,0],[1.7,7.4,0],[1.05,8.3,0]],.16,.04,8,18),{r:[0,n*gt/2+gt/4,0]});i.add("core",At(1.05,32,20),{p:[0,6.9,0]}),i.part("halo",[0,6.9,0],(n,s)=>n.rotation.set(Math.sin(s*.35)*.4,s*.6,Math.cos(s*.3)*.25)),i.add("bronze",se(2.05,.1,10,64),{part:"halo"});for(let n=0;n<24;n++){let s=n*pe/24;i.add("bronze",_t([[0,.07,.07],[n%2?.35:.65,.01,.01]],It.cham(.2)),{p:[Math.cos(s)*2.1,0,Math.sin(s)*2.1],r:[0,-s,0],part:"halo"})}i.part("orb",[0,0,0],(n,s)=>n.rotation.y=-s*.1);for(let n=0;n<8;n++){let s=n*pe/8,r=Math.cos(s)*8.7,o=Math.sin(s)*8.7;i.add("stone",_t([[-1.5,.32,.32],[1.2,.24,.24]],It.cham(.05)),{p:[r,.6,o],r:[0,0,gt/2],part:"orb"}),i.add("bronze",_t([[1.2,.27,.27],[1.3,.27,.27],[1.95,.01,.01]],It.cham(.05)),{p:[r,.6,o],r:[0,0,gt/2],part:"orb"}),i.add("bronze",_t([[-2.1,.02,.02],[-1.5,.36,.36]],It.cham(.05)),{p:[r,.6,o],r:[0,0,gt/2],part:"orb"}),i.add("turq",le(.68,.14,.68),{p:[r,.3,o],part:"orb"}),i.add("turq",le(.6,.1,.6),{p:[r,1.3,o],part:"orb"})}return i.guns.push({p:[0,6.9,0],d:[1,0,0]}),i}},Acidus:{col:"#b6ff3b",title:"Acid Swarm",line:"Grown, not built. Wet chitin over glowing acid sacs. The hulls breathe, crawl and flap as they move.",fire:"Acid spit",sky:[[.12,.26,.06],[.3,.32,.06],[.05,.16,.12]],sun:[.95,1,.8],planet:2,ends:"The body ruptures and dissolves into acid.",mats(){let i=cn("cC",()=>hi((a,l,c)=>{let h=(nn(a,l,8,41,3)-.5)*.1,[u,d,f]=Ti(a+h,l+h,9,42),[g,v]=Ti(a,l,34,43),m=nn(a,l,8,44,4),p=an(0,.22,d-u);c.h=p*.9+(1-u)*.6+an(0,.3,v-g)*.22+m*.4;let M=(.5+f*.4+m*.5)*(.45+p*.55);c.c=[.13*M,.15*M,.06*M],f>.6&&(c.c=[.22*M,.13*M,.06*M]),c.ro=.27+m*.28+(1-p)*.2,c.me=.12},3)),t=ir(44,6,.16),e={wob:1,wobK:[2.6,.9,.02]},n=a=>({shell:Ce({...i,...a,metalness:1,roughness:1,inn:t,innCol:[.13,.5,.02],innHot:[.45,.8,.1],innScale:.12,innDepth:.2,innAmt:.3,flow:1,rim:[.03,.07,.01]}),flesh:Ce({color:"#2c1f14",roughness:.3,...a,normalMap:i.normalMap,rim:[.16,.09,.03]}),sac:Ce({color:"#3f7a08",roughness:.08,...a,emissive:"#4aa806",emissiveIntensity:.38,inn:t,innCol:[.3,.8,.05],innHot:[1,1,.4],innScale:.3,innDepth:.3,innAmt:.55,flow:1,rim:[.22,.42,.05],rimPow:2}),bone:Ce({color:"#8d8157",roughness:.42,...a,normalMap:i.normalMap}),eye:Object.assign(Ce({color:0,...a}),{emissive:new ie("#ff2008"),emissiveIntensity:2.4}),glow:Object.assign(Ce({color:0,...a}),{emissive:new ie("#a8ff30"),emissiveIntensity:3.4}),plume:Gi("#8cff28")}),s=n(e),r=n({wob:2,wobK:[1.1,4.2,.085]}),o=n({wob:1,wobK:[4.2,.5,.42]});for(let[a,l]of Object.entries(r))s["m_"+a]=l;for(let[a,l]of Object.entries(o))s["f_"+a]=l;return s},cruiser(){let i=new Gt(.24),t=ve(14),e=8;for(let n=0;n<e;n++){let s=n/(e-1),r=-4.4+n*1.12,o=.62+Math.sin((s*.86+.12)*gt)*.72;i.add("sac",At(o*.86,20,14),{p:[r-.55,-.08,0],s:[.7,.8,1]}),i.add("shell",Je(1,4,.12,2.2,n+3,{smooth:!0,fn:(l,c)=>{let h=Math.max(0,c.y);l.y*=1+.2*h,c.y<-.2&&(l.y*=.62),l.x-=Math.abs(l.z)*.25;let u=Math.sin(Math.atan2(c.z,Math.max(.01,c.y+.4))*5);l.multiplyScalar(1+u*.02)}}),{p:[r,.02,0],s:[.82,o*.88,o*1.12],chunk:.9});let a=1.1+Math.sin(s*gt)*1.1;i.mir("bone",be([[r-.05,.05,o*.9],[r-.1,.5,o*1.1+a*.45],[r-.65,.35,o*1.05+a]],.17,.012,8,14),{}),i.mir("flesh",be([[r,-.4,o*.6],[r+.15,-1,o*.95],[r-.25,-1.5,o*.7+.25]],.12,.015,7,12)),i.add("bone",be([[r,o*.8,0],[r-.25,o*1.05+.45,0],[r-.75,o*1.05+.75,0]],.15,.01,8,12)),i.mir("glow",At(.085,10,8),{p:[r+.18,.36,o*.98]}),i.guns.push({p:[r-.6,.35,o+a],d:[0,.1,1]},{p:[r-.6,.35,-o-a],d:[0,.1,-1]})}i.add("shell",Je(1,4,.16,2.6,33,{smooth:!0,fn:(n,s)=>{s.x>0&&(n.x*=1.5),s.y<0&&(n.y*=.6)}}),{p:[4.35,.02,0],s:[.85,.72,.95],chunk:.6});for(let n=0;n<4;n++)i.mir("eye",At(.13-n*.018,12,8),{p:[5.05-n*.2,.34+n*.09,.32+n*.17]});i.mir("bone",be([[5,-.15,.45],[5.8,-.12,.95],[6.7,-.1,.7],[7,-.08,.2]],.2,.02,9,18)),i.mir("bone",be([[5.2,-.35,.2],[5.7,-.55,.35],[6.1,-.6,.15]],.1,.01,7,12)),i.add("sac",At(.34,14,10),{p:[5.25,-.2,0]}),i.add("flesh",be([[-4.8,0,0],[-5.8,.2,0],[-6.9,.7,0]],.4,.03,10,16));for(let n of[-.3,.3])i.add("flesh",Se(.26,.2,.5,12,!0),{p:[-5.3,-.1,n]}),i.plume(-5.5,-.1,n,.22,2.2);return i},fighter(){let i=new Gt(.5);i.add("f_shell",Je(1,4,.14,2.4,5,{smooth:!0,fn:(t,e)=>{e.y<0&&(t.y*=.6),t.x*=1}}),{s:[1.5,.36,.46],chunk:.6}),i.mir("f_shell",hn([[1,.25],[.3,1.5],[-.8,2.5],[-1.9,2.7],[-1.25,1.7],[-1.5,.9],[-1.25,.2]],.08,.05,(t,e)=>.1-Math.abs(e)*.02));for(let[t,e]of[[[.6,.1,.3],[-1.7,.14,2.6]],[[.1,.1,.3],[-1.2,.14,1.7]],[[-.4,.1,.3],[-1.35,.14,.95]]])i.mir("f_bone",be([t,[(t[0]+e[0])/2+.3,.2,(t[2]+e[2])/2+.1],e],.06,.015,6,12));return i.mir("f_sac",At(.2,12,8),{p:[-.7,.17,.33],s:[1.6,.7,.8]}),i.mir("f_eye",At(.08,10,6),{p:[1.18,.16,.2]}),i.mir("f_bone",be([[1.3,0,.16],[1.9,0,.42],[2.4,0,.18]],.075,.01,7,12)),i.add("f_flesh",be([[-1.3,0,0],[-2,.08,0],[-2.8,.3,0]],.17,.01,7,12)),i.guns.push({p:[1.9,0,0],d:[1,0,0]}),i.plume(-1.4,0,0,.16,1.3),i},mother(){let i=new Gt(.13),t=ve(23);i.add("m_shell",Je(3.9,5,.2,2.1,7,{smooth:!0,sq:[1.08,.78,1.08],fn:(e,n)=>{let s=Math.atan2(n.z,n.x),r=Math.pow(.5+.5*Math.cos(s*7),.6),o=1-Math.abs(n.y);if(e.multiplyScalar(1+(r-.6)*.22*o),n.y>.72){let a=an(.72,.98,n.y);e.y-=a*1.8}}}),{chunk:1.6}),i.add("m_glow",At(1.35,24,16),{p:[0,1.5,0],s:[1,.55,1]});for(let e=0;e<9;e++){let n=e*pe/9;i.add("m_bone",be([[Math.cos(n)*1.9,2.35,Math.sin(n)*1.9],[Math.cos(n)*1.75,3.2,Math.sin(n)*1.75],[Math.cos(n)*.75,3.5,Math.sin(n)*.75]],.24,.015,8,14))}for(let e=0;e<7;e++){let n=(e+.5)*pe/7,s=Math.cos(n),r=Math.sin(n);i.add("m_sac",At(.95,24,16),{p:[s*3.95,-.1+e%2*.4,r*3.95],s:[.9,1.15,.9]}),i.add("m_sac",At(.5,16,12),{p:[s*3.2,1.75,r*3.2]}),i.add("m_eye",At(.2,12,8),{p:[s*4.25,1.2,r*4.25]})}ia(new Ks(3.9,3),46,t,(e,n)=>{let s=.7+t()*1.1;i.add("m_bone",be([[0,0,0],[s*.6,.05,0],[s,.25,.05]],.17,.01,7,8),{p:[e.x*.98,e.y*.74,e.z*.98],r:new Xe().setFromUnitVectors(yt(1,0,0),n)})},(e,n)=>n.y<.65);for(let e=0;e<14;e++){let n=e*pe/14+t()*.2,s=5.2+t()*2.2,r=(t()-.5)*1.6,o=Math.cos(n),a=Math.sin(n),l=(t()-.5)*2.4,c=(t()-.5)*4,h=[[o*3.4,r,a*3.4],[o*5.2-a*l*.4,r+c*.15,a*5.2+o*l*.4],[o*6.8-a*l,r+c*.6,a*6.8+o*l],[o*(3.6+s)-a*l*1.7,r+c,a*(3.6+s)+o*l*1.7]];i.add("m_flesh",be(h,.5,.03,11,34,d=>Yn(.52,.04,Math.pow(d,.8))*(1+.12*Math.sin(d*60))),{chunk:1.2});for(let d=1;d<4;d++){let f=new $s(h.map(g=>yt(...g))).getPointAt(.25+d*.2);i.add("m_sac",At(.2-.03*d,10,8),{p:[f.x,f.y+.24-.04*d,f.z]})}let u=h[3];i.add("m_glow",At(.12,8,6),{p:u}),i.guns.push({p:u,d:[o,0,a]})}return i}},Gemma:{col:"#ff5ad1",title:"Prism Concord",line:"Living gemstone with light trapped inside. Facets flash as they turn, shards float free around the core.",fire:"Prism beam",sky:[[.3,.08,.36],[.12,.12,.45],[.45,.12,.34]],sun:[1,.92,1],planet:3,ends:"The lattice shatters into spinning splinters.",mats(){let i=ir(61,5,.07),t=(e,n={})=>Ce({color:e,roughness:.03,metalness:0,envMapIntensity:2.6,inn:i,innCol:[.3,.06,.35],innHot:[.5,.35,.5],innScale:.22,innDepth:.9,innAmt:.16,refr:2.6,facet:1,rim:[.3,.08,.38],rimPow:3.4,...n});return{gem:t("#8a1a5e",{core:[.55,.07,.36],coreR:1.1}),gemM:t("#8c1468",{core:[1,.16,.7],coreR:2.2}),deep:t("#3d128a",{rim:[.14,.12,.55]}),ice:t("#8a6fb8",{innCol:[.1,.2,.35],rim:[.12,.3,.5]}),glow:Ln("#ff8be8",4),core:Ln("#ffd0ff",4),gold:Ce({color:"#e8c9a0",metalness:1,roughness:.2}),plume:Gi("#ff6fe0")}},cruiser(){let i=new Gt,t=ve(6);i.add("gem",_t([[-4.8,.3,.3],[-4,.95,.85],[-.4,1.18,1.05],[2.6,.95,.86],[5.8,.03,.04]],[[1,.12],[.55,.95],[-.45,1],[-1,.2],[-.6,-.85],[.5,-1]]),{chunk:1.1}),i.add("deep",me(4.6,.5,t),{p:[-3.4,.75,.35],r:[0,-.1,.16]}),i.add("deep",me(3.6,.42,t),{p:[-3,-.85,-.3],r:[0,.12,-.12]});for(let e=0;e<6;e++){let n=-3.6+e*1.18,s=2.1+Math.sin((e+1)/7*gt)*1.6;i.mir(e%2?"ice":"gem",me(s,.34+.08*(e%3),t),{p:[n,.1,.65],r:new Xe().setFromEuler(new on(0,-gt/2-.55+e*.1,.12+.1*(e%2),"YXZ"))}),i.guns.push({p:[n-.6,.4,s+.7],d:[0,0,1]},{p:[n-.6,.4,-s-.7],d:[0,0,-1]})}for(let e=0;e<5;e++)i.add(e%2?"deep":"gem",me(1.5+t()*1.2,.3,t),{p:[-3+e*1.05,.7,(t()-.5)*.5],r:[0,0,gt/2+.55-e*.12]});i.part("float",[0,0,0],(e,n)=>{e.rotation.x=n*.35});for(let e=0;e<8;e++){let n=e*pe/8;i.add(e%2?"ice":"deep",me(.85,.15,t),{p:[1.3+Math.sin(e*2.4)*.5,Math.cos(n)*2.1,Math.sin(n)*2.1],r:[n,0,.15],part:"float"})}i.add("gold",se(1.32,.07,8,6),{p:[2,0,0],r:[0,0,gt/2],s:[1,1,1]}),i.add("gold",se(1.3,.07,8,6),{p:[-3.1,0,0],r:[0,0,gt/2]});for(let e of[-.45,.45])i.add("glow",At(.2,10,8),{p:[-4.6,0,e]}),i.plume(-4.6,0,e,.26,2.3);return i},fighter(){let i=new Gt(.3),t=ve(2);return i.add("gem",_t([[-1.6,.12,.12],[-.7,.42,.32],[.5,.34,.26],[2.5,.01,.01]],[[1,.1],[.5,.9],[-.5,1],[-1,.1],[-.5,-.8],[.5,-.9]]),{chunk:.5}),i.mir("ice",me(2.3,.24,t),{p:[-.4,.05,.3],r:[0,-gt+.75,0]}),i.mir("deep",me(1.5,.17,t),{p:[-.2,.1,.25],r:[0,-gt+1.1,.25]}),i.add("glow",At(.13,10,8),{p:[-1.55,0,0]}),i.guns.push({p:[2.5,0,0],d:[1,0,0]}),i.plume(-1.6,0,0,.17,1.4),i},mother(){let i=new Gt(.1),t=ve(17);i.add("gemM",Je(2.9,1,.16,1.5,5),{chunk:1.4});let e=[];for(let n=0;n<22;n++){let s=1-(n+.5)/22*2,r=n*2.39996,o=Math.sqrt(1-s*s);e.push(yt(Math.cos(r)*o,s,Math.sin(r)*o))}e.forEach((n,s)=>{let r=3.2+t()*2.6+(Math.abs(n.y)<.35?1.1:0)+(n.y>.85?2.6:0);i.add(["gemM","gemM","deep","ice"][s%4],me(r,.62+t()*.42,t),{p:[n.x*1.6,n.y*1.6,n.z*1.6],r:new Xe().setFromUnitVectors(yt(1,0,0),n),chunk:1.6}),s%2&&i.add("gemM",me(r*.55,.35,t),{p:[n.x*2,n.y*2,n.z*2],r:new Xe().setFromUnitVectors(yt(1,0,0),n.clone().add(yt(t()-.5,t()-.5,t()-.5)).normalize())})});for(let[n,s,r,o,a]of[["orb1",8,.16,10,.12],["orb2",6.9,-.24,7,-.5]]){i.part(n,[0,0,0],(l,c)=>{l.rotation.set(a,c*r,0)});for(let l=0;l<o;l++){let c=l*pe/o;i.add(l%3?"gemM":"ice",me(1.25,.3,t,6,.7),{p:[Math.cos(c)*s,Math.sin(l*2.1)*.35,Math.sin(c)*s],r:[t(),-c+gt/2+.3,gt/2*(l%2)],part:n}),i.guns.push({p:[Math.cos(c)*s,0,Math.sin(c)*s],d:[Math.cos(c),0,Math.sin(c)]})}}return i.part("gold",[0,0,0],(n,s)=>n.rotation.set(.3+Math.sin(s*.2)*.1,-s*.15,0)),i.add("gold",se(5.9,.07,8,12),{part:"gold"}),i}},Electrum:{col:"#ffa040",title:"Coilworks",line:"Chrome and brass wound in copper. Coils spin up, arcs leap between the terminals before each shot.",fire:"Chain lightning",sky:[[.35,.2,.08],[.2,.16,.3],[.42,.26,.1]],sun:[1,.93,.8],planet:4,ends:"The coils overload and arc through the wreck.",mats(){let i=cn("eC",()=>Xi({seed:52,min:52,base:[.86,.84,.8],vary:.04,seam:.6,me:1,ro:.13,wear:.12})),t=cn("eB",()=>Xi({seed:53,min:26,base:[.83,.62,.3],vary:.1,me:1,ro:.28,wear:.3})),e=cn("eK",()=>hi((n,s,r,o,a)=>{let l=a%16/16,c=Math.sin(l*gt),h=nn(n,s,8,54,3);r.h=c*1.6,r.c=[.98*(.3+c*.7),.56*(.3+c*.7)*(.8+h*.4),.33*(.3+c*.7)],r.ro=.24+h*.15,r.me=1},4));return{chrome:Ce({...i,metalness:1,roughness:1}),brass:Ce({...t,metalness:1,roughness:1}),coil:Ce({...e,metalness:1,roughness:1}),mech:ta(),win:Ce({...cn("eW",()=>ea({seed:8,col:[1,.7,.3],lit:.45})),emissive:"#fff",emissiveIntensity:2.2,metalness:1,roughness:1}),ceram:Ce({color:"#e9e2d2",roughness:.25}),glow:Ln("#ffd9a0",5),arc:Ln("#cfe2ff",4.5),plume:Gi("#ffb868")}},cruiser(){let i=new Gt(.22),t=ve(7),e=It.ring(26);i.add("chrome",_t([[-4.7,.7,.7],[-4.3,.95,.95],[3.4,.95,.95],[4.2,.8,.8],[4.9,.42,.42],[5.1,.05,.05]],e,{smooth:!1}),{chunk:1.2});for(let n=0;n<6;n++){let s=-3.5+n*1.24;i.add("coil",Se(1.17,1.17,.56,30),{p:[s,0,0],uv:.5});for(let r of[-1,1])i.add("brass",Se(1.32,1.32,.09,30),{p:[s+r*.33,0,0]});for(let r of[-1,1]){i.add("ceram",ce(.13,.17,.55,12),{p:[s,r*1.5,0]});for(let o=0;o<3;o++)i.add("ceram",ce(.21,.21,.06,14),{p:[s,r*(1.34+o*.16),0],hi:!0});r>0&&(i.add("chrome",At(.24,16,12),{p:[s,1.95,0]}),i.arcs.push([s,1.95,0]))}i.guns.push({p:[s,.2,1.4],d:[0,0,1]},{p:[s,.2,-1.4],d:[0,0,-1]})}i.mir("brass",he(8,.3,.2),{p:[-.5,0,1.32]}),i.mir("win",le(6.6,.14,.04),{p:[-.5,0,1.43]}),i.mir("mech",be([[-4,.62,1],[-1,.78,1.15],[2,.7,1.1],[3.6,.4,.8]],.08,.06,8,20)),i.add("brass",_t([[-1.2,.28,.12],[1,.34,.16],[1.5,.2,.08]],It.cham(.3)),{p:[3,1.05,0]}),i.add("win",le(1,.12,.72),{p:[2.9,1.08,0]});for(let n of[-1,1])i.add("chrome",_t([[0,.18,.18],[2.3,.1,.1],[2.5,.02,.02]],It.ring(12)),{p:[4.1,0,n*.5]});i.add("arc",At(.14,12,8),{p:[6.5,0,0]}),i.add("brass",se(.3,.05,8,24),{p:[6.4,0,0],r:[0,0,gt/2]});for(let n of[-1,1])i.add("brass",Se(.04,.04,.7,6),{p:[6.4,0,n*.35],r:[0,n*.4,0]});i.part("gyro",[-4.95,0,0],(n,s,r)=>n.rotation.x=s*(1.4+r.alert*5)),i.add("brass",se(1.05,.12,10,36),{r:[0,0,gt/2],part:"gyro"});for(let n=0;n<8;n++){let s=n*pe/8;i.add("chrome",At(.17,12,8),{p:[0,Math.cos(s)*1.05,Math.sin(s)*1.05],part:"gyro"})}i.add("mech",Se(.7,.8,.5,20),{p:[-4.9,0,0]});for(let n=0;n<3;n++){let s=n*pe/3;Ee(i,-5.25,Math.cos(s)*.36,Math.sin(s)*.36,.25,2.4,{ring:"brass"})}return i},fighter(){let i=new Gt(.4);return i.add("chrome",_t([[-1.7,.18,.18],[-1.2,.34,.3],[.6,.3,.27],[1.7,.12,.12],[2.4,.01,.01]],It.ring(20)),{chunk:.6}),i.add("coil",Se(.42,.42,.35,20),{p:[-.5,0,0],uv:1}),i.add("brass",Se(.47,.47,.05,20),{p:[-.3,0,0]}),i.add("brass",Se(.47,.47,.05,20),{p:[-.7,0,0]}),i.mir("chrome",hn([[.8,.2],[-.1,1.5],[-1,2.1],[-1.6,2],[-1,1.2],[-1.35,.2]],.07,.03,(t,e)=>-.08*e*e*.5)),i.mir("chrome",At(.17,14,10),{p:[-1.3,-.15,2.1]}),i.arcs.push([-1.3,-.15,2.1],[-1.3,-.15,-2.1]),i.add("brass",se(1.05,.05,8,44),{p:[-.5,0,0],r:[0,0,gt/2]}),i.add("arc",At(.12,12,8),{p:[1.05,.24,0]}),i.guns.push({p:[2.4,0,0],d:[1,0,0]}),Ee(i,-1.75,0,0,.2,1.6,{ring:"brass"}),i},mother(){let i=new Gt(.12),t=ve(3),e=It.ring(48);i.add("chrome",new zi([[.01,-2.3],[1.6,-2.2],[2.2,-1.5],[4,-1.1],[4.9,-.35],[4.9,.35],[4,1],[2.7,1.25],[2.5,1.7],[1.7,1.9],[.01,2]].map(n=>new ct(...n)),64).toNonIndexed(),{chunk:1.8}),i.add("brass",se(4.95,.2,12,72)),i.add("brass",se(4.1,.09,8,64),{p:[0,1.02,0]}),i.add("win",ce(4.86,4.86,.3,64),{p:[0,0,0],s:1.005}),i.add("win",ce(2.62,2.7,.24,48),{p:[0,1.45,0]});for(let n=0;n<24;n++){let s=n*pe/24;i.add(n%2?"brass":"mech",he(1.5,.18,.2),{p:[Math.cos(s)*3.5,1.18,Math.sin(s)*3.5],r:[0,-s,-.12],hi:n%2>0}),i.add("mech",he(1.4,.16,.26),{p:[Math.cos(s)*3.4,-1.22,Math.sin(s)*3.4],r:[0,-s,.2],hi:!0})}i.add("ceram",ce(.75,1.1,1.6,24),{p:[0,2.6,0]});for(let n=0;n<4;n++)i.add("ceram",ce(1.25-n*.09,1.25-n*.09,.12,28),{p:[0,2.1+n*.36,0]});i.add("coil",ce(.62,.62,1.2,28),{p:[0,3.9,0],uv:.6}),i.add("brass",se(1.35,.4,16,44),{p:[0,4.9,0]}),i.add("chrome",At(.95,28,18),{p:[0,5.05,0]}),i.arcs.push([0,5.6,0]),i.part("coilr",[0,0,0],(n,s)=>n.rotation.y=s*.22);{let n=se(8,.52,18,140);i.add("coil",n,{part:"coilr",keepUV:!1,uv:.6,chunk:1.5});for(let s=0;s<12;s++){let r=s*pe/12;i.add("brass",se(.68,.12,8,24),{p:[Math.cos(r)*8,0,Math.sin(r)*8],r:[gt/2,0,-0].map((o,a)=>o)&&new Xe().setFromEuler(new on(gt/2,-r,0,"YXZ")),part:"coilr"})}for(let s=0;s<6;s++){let r=s*pe/6,o=Math.cos(r)*8,a=Math.sin(r)*8;i.add("ceram",ce(.26,.36,.9,16),{p:[o,.95,a],part:"coilr"});for(let l=0;l<3;l++)i.add("ceram",ce(.42,.42,.09,18),{p:[o,.72+l*.24,a],part:"coilr"});i.add("chrome",At(.55,22,16),{p:[o,1.75,a],part:"coilr"}),i.arcs.push({a:r,R:8,y:1.75,w:.22})}}i.part("gy",[0,0,0],(n,s)=>n.rotation.set(Math.sin(s*.3)*.25,-s*.5,0)),i.add("brass",se(6.3,.13,10,90),{part:"gy"});for(let n=0;n<3;n++){let s=n*pe/3;i.add("chrome",At(.3,16,12),{p:[Math.cos(s)*6.3,0,Math.sin(s)*6.3],part:"gy"})}for(let n=0;n<3;n++){let s=n*pe/3+.4;i.add("mech",Se(.14,.14,3,10),{p:[Math.cos(s)*6.3,0,Math.sin(s)*6.3],r:[0,-s,0]})}return i.guns.push({p:[0,5.4,0],d:[1,0,0]}),i}},Vulcania:{col:"#ff6b5e",title:"Forgeborn",line:"Basalt columns and forged iron with magma running in the cracks. Heat pulses through the hull and embers trail behind.",fire:"Flamethrower",sky:[[.4,.1,.04],[.3,.08,.08],[.12,.05,.1]],sun:[1,.8,.6],planet:5,ends:"The magma core blows and throws burning rock.",mats(){let i=cn("vB",()=>hi((e,n,s)=>{let r=(nn(e,n,8,71,3)-.5)*.14,[o,a,l]=Ti(e+r,n+r,7,72),c=nn(e,n,8,73,5),h=nn(e,n,64,74,2),u=an(.62,.74,h);s.h=an(0,.12,a-o)*.8+c*1.5-u*.35;let d=.55+c*.6+(l-.5)*.2;s.c=[.105*d,.092*d,.088*d],s.ro=.93-c*.25,s.me=0},3.2)),t=cn("iron",()=>Xi({seed:75,min:40,base:[.3,.27,.25],vary:.2,seam:.3,me:.9,ro:.5,wear:.7}));return{rock:Ce({...i,roughness:1,inn:ir(73,3,.055),innCol:[1.3,.2,.015],innHot:[1.5,.7,.12],innScale:.13,innDepth:.16,innAmt:.62,flow:1}),crust:Ce({...i,color:"#c9beb8",roughness:1}),iron:Ce({...t,metalness:1,roughness:1}),lava:Ce({color:"#160602",roughness:.7,inn:ir(79,5,.34),innCol:[2,.42,.03],innHot:[1.2,.7,.15],innScale:.2,innDepth:.1,innAmt:1,flow:1,emissive:"#ff3000",emissiveIntensity:.6}),glow:Ln("#ff8a30",5),plume:Gi("#ff7020")}},cruiser(){let i=new Gt(.2),t=ve(12),e=(s,r,o,a,l,c="rock")=>i.add(c,_t([[s,l*.86,l*.86],[s+.08,l,l],[r-.1,l,l],[r,l*.84,l*.84]],It.hex()),{p:[0,o,a],chunk:1.3}),n=.5;for(let s=-2;s<=2;s++)for(let r=-2;r<=2;r++){let o=s*n*1.5*1.02,a=(r+(s&1?.5:0))*n*1.732*1,l=Math.hypot(o*.85,a*1.1);if(l>1.75)continue;let c=4.9-l*1.35+t()*.9;e(-4.6+l*.4+t()*.5,c,a,o,n*1.02)}i.add("lava",_t([[-4.2,1.05,.95],[3.6,.95,.85]],It.ring(12)));for(let s of[-3.2,-.6,1.9]){i.add("iron",_t([[s-.24,1.95,1.72],[s+.24,1.95,1.72]],It.cham(.32)));for(let r=0;r<8;r++){let o=r*pe/8+.39;i.add("iron",Se(.09,.09,.62,6),{p:[s,Math.sin(o)*1.72,Math.cos(o)*1.92],hi:!0})}}i.add("iron",_t([[4.1,.95,.85],[4.7,1.12,1],[5.3,.8,.85],[6.5,.12,.95,-.1]],It.cham(.25))),i.add("glow",le(1.1,.1,1.5),{p:[4.75,.15,0],s:[.9,1,1.25]});for(let s=0;s<5;s++){let r=-2.5+s*1.25;i.mir("iron",Se(.34,.26,.95,12),{p:[r,.1,2],r:[0,-gt/2,0]}),i.mir("iron",se(.28,.07,8,18),{p:[r,.1,2.46],r:[gt/2,0,0]}),i.mir("glow",At(.2,10,8),{p:[r,.1,2.4],s:[1,1,.4]}),i.guns.push({p:[r,.1,2.6],d:[0,0,1]},{p:[r,.1,-2.6],d:[0,0,-1]})}for(let[s,r]of[[-2.3,1.2],[-1.5,1.6],[-3.9,.9]])i.add("iron",ce(.22,.36,r,12),{p:[s,1.6+r/2,0]}),i.add("glow",ce(.17,.17,.05,12),{p:[s,1.62+r,0]}),i.eng.push([s,1.7+r,0,.2,1]);for(let s=0;s<16;s++){let r=-4+t()*7,o=t()*pe;i.add("crust",Je(.3+t()*.3,1,.4,2,s),{p:[r,Math.sin(o)*1.45,Math.cos(o)*1.6],hi:s%2>0})}for(let[s,r]of[[.4,.55],[.4,-.55],[-.5,0]])Ee(i,-4.9,s,r,.38,2.6,{ring:"iron"});return i},fighter(){let i=new Gt(.4),t=ve(4);return i.add("rock",Je(1,3,.3,2.2,9,{sq:[1.9,.42,.55],fn:(e,n)=>{n.x>0&&(e.z*=1-.5*n.x)}}),{chunk:.7}),i.mir("rock",hn([[.7,.3],[-.2,1.2],[-1.2,2],[-1.8,1.75],[-1.35,1],[-1.4,.3]],.2,.06,(e,n)=>-.05*n)),i.mir("iron",he(.3,.34,1.2),{p:[-.55,0,.95],r:[0,.55,0]}),i.add("iron",_t([[1.1,.34,.26],[1.5,.4,.3],[2.4,.05,.2]],It.cham(.25))),i.mir("iron",Se(.09,.08,1.1,10),{p:[.65,-.1,.75]}),i.mir("glow",At(.07,8,6),{p:[1.2,-.1,.75]}),i.guns.push({p:[2.4,0,0],d:[1,0,0]}),Ee(i,-1.95,0,0,.27,1.7,{ring:"iron"}),i},mother(){let i=new Gt(.11),t=ve(31);i.add("rock",Je(1,6,0,1,13,{fn:(n,s)=>{let r=Math.sqrt(1-s.y*s.y),o=Math.atan2(s.z,s.x),a=bu(s.x*3+5,s.y*3,s.z*3+5,13,5)-.5,l=Math.pow(Math.abs(Math.sin(o*4.5+a*3)),.7),c=r*6.1,h;if(s.y>0){let u=wn((r-.34)/.66);h=r<.34?4.7-2.6*an(.33,.2,r):4.7*Math.pow(1-u,1.45),c*=1+(l-.5)*.2*an(.3,.7,r),h+=a*1.5*an(.2,.45,r)+(l-.5)*.9*u*(1-u)*2}else h=-4.4*Math.pow(1-r,.75)-Math.abs(a)*2.4,c*=1+a*.35;n.set(Math.cos(o)*c,h,Math.sin(o)*c)}}),{chunk:1.5}),i.add("lava",ce(1.95,1.95,.2,32),{p:[0,3.35,0]}),i.add("glow",ce(.9,.9,.1,24),{p:[0,3.42,0]});let e=.46;for(let n=0;n<120;n++){let s=t()*pe,r=4.9+t()*1.3,o=Math.cos(s)*r,a=Math.sin(s)*r,l=Math.round(o/(e*1.5)),c=Math.round(a/(e*1.732))+(l&1?.5:0),h=1.6+t()*2.6-(r-4.9)*.8;i.add("rock",ce(e*.98,e*.98,h,6,!0),{p:[l*e*1.5,h/2-1.7+t()*.7,c*e*1.732],r:[0,0,0]})}for(let n=0;n<5;n++){let s=n*pe/5+.3,r=Math.cos(s),o=Math.sin(s);i.add("lava",be([[r*1.7,3.5,o*1.7],[r*2.2,4.45,o*2.2],[r*3.1,2.75,o*3.1],[r*4.6,1,o*4.6],[r*6.1,.1,o*6.1],[r*6.2,-1.6,o*6.2]],.34,.18,9,34,l=>.27+.1*Math.sin(l*9)+l*.12)),i.add("iron",he(1.7,1.5,1.7,.2),{p:[Math.cos(s+.63)*5.6,-.2,Math.sin(s+.63)*5.6],r:[0,-s-.63,0]});let a=s+.63;i.add("iron",Se(.55,.42,1.6,16),{p:[Math.cos(a)*6.9,-.1,Math.sin(a)*6.9],r:[0,-a,0]}),i.add("glow",Se(.36,.36,.06,16),{p:[Math.cos(a)*7.62,-.1,Math.sin(a)*7.62],r:[0,-a,0]}),i.guns.push({p:[Math.cos(a)*7.7,-.1,Math.sin(a)*7.7],d:[Math.cos(a),0,Math.sin(a)]})}i.add("iron",se(5.75,.24,8,40),{p:[0,-1.05,0]}),i.part("orb",[0,0,0],(n,s)=>n.rotation.y=s*.13);for(let n=0;n<12;n++){let s=n*pe/12+t()*.2,r=8.3+t()*1;i.add("rock",Je(.45+t()*.45,2,.42,1.8,n+40),{p:[Math.cos(s)*r,(t()-.5)*1.4,Math.sin(s)*r],part:"orb"})}return i.eng.push([0,4,0,1.1,1]),i}},Procella:{col:"#ffe14d",title:"Stormwing",line:"Storm-slate blades around turbine hearts. Blades flex under way and the mothership wears its own hurricane.",fire:"Storm bolts",sky:[[.16,.2,.32],[.28,.3,.38],[.3,.26,.12]],sun:[.95,.97,1],planet:6,ends:"The turbine tears loose and the blades scatter.",mats(){let i=cn("pP",()=>Xi({seed:81,min:46,base:[.34,.39,.46],vary:.1,seam:.3,me:.75,ro:.32,wear:.3}));return{slate:Ce({...i,metalness:1,roughness:1}),blade:Ce({...i,color:"#ffffff",emissive:"#2a3a58",emissiveIntensity:.5,metalness:1,roughness:.8,wob:3,wobK:[2.2,1.2,.016]}),edge:Ce({color:"#f0c820",metalness:.5,roughness:.3,emissive:"#ffb800",emissiveIntensity:.5,wob:3,wobK:[2.2,1.2,.016]}),pale:Ce({...i,color:"#7f8da3",map:null,metalness:.9}),mech:ta(),chev:Ln("#ffd23a",2.6),glow:Ln("#d8ecff",4.5),plume:Gi("#a8d4ff"),win:Ce({...cn("pW",()=>ea({seed:12,col:[1,.9,.55],lit:.4})),emissive:"#fff",emissiveIntensity:2.2,metalness:1,roughness:1}),storm:e1()}},cruiser(){let i=new Gt(.2),t=ve(15),e=_t([[-4.9,.5,.45],[-4.2,.82,.74],[-1,.86,.8],[2.4,.62,.58],[5,.2,.2],[6.4,.02,.02]],It.ship());i.add("slate",e,{chunk:1.2});for(let[n,s,r]of[[1.1,.82,.1],[-1.6,1.08,.16],[-3.7,.75,.05]]){let o=(h,u)=>Math.pow(Math.max(0,Math.abs(u)-.6),1.5)*.17*(r>.12?1.4:1),a=Fr(3*s,.95*s,.15,2.15,20,n-1.6*s,.55-.44999999999999996*s);i.mir("blade",hn(a,.1,.05,o));let l=21,c=a.slice(0,l).map(h=>[h[0],o(h[0],h[1])+.02,h[1]]);i.mir("edge",be([c[1],c[5],c[10],c[15],c[19]],.055,.02,6,24))}for(let n=0;n<6;n++){let s=-2.3+n*.95,r=.4-n*.03;for(let o of[-1,1])i.add("chev",le(.5,.035,.11),{p:[s,.81-n*.045-(n>3?(n-3)*.05:0),o*r*.42],r:[0,o*.85,0]})}i.part("fan",[-3,.86,0],(n,s,r)=>n.rotation.y=s*(5+r.alert*9)),i.add("mech",ce(.52,.62,.28,26),{p:[-3,.84,0]});for(let n=0;n<9;n++)i.add("pale",he(.4,.03,.16),{p:[Math.cos(n*pe/9)*.27,.17,Math.sin(n*pe/9)*.27],r:[.5,-n*pe/9,0],part:"fan"});i.add("slate",_t([[-.9,.3,.18],[.5,.34,.26],[1.3,.08,.05]],It.cham(.3)),{p:[.6,.85,0]}),i.add("win",le(.9,.09,.7),{p:[.4,.92,0]});for(let n of[-1,1])i.add("slate",_t([[-1.6,.36,.36],[-.9,.46,.46],[.9,.4,.4],[1.3,.25,.25]],It.ring(18)),{p:[-3.9,-.1,n*1.05]}),i.add("mech",se(.4,.07,8,24),{p:[-2.75,-.1,n*1.05],r:[0,0,gt/2]}),Ee(i,-5.5,-.1,n*1.05,.33,3),i.guns.push({p:[1,0,n],d:[0,0,n]});for(let n of[-1,1])for(let s of[-.5,1.6,2.8])i.add("mech",Se(.07,.05,1.4,8),{p:[s+.7,-.45,n*.55]}),i.guns.push({p:[s+.6,-.3,n*.8],d:[0,0,n]});return na(i,e,50,t,"mech",.16,(n,s)=>Math.abs(s.y)>.5&&n.x<2.5),i},fighter(){let i=new Gt(.4);i.add("slate",_t([[-1.6,.2,.18],[-.8,.34,.28],[.6,.26,.22],[2.7,.01,.01]],It.ship()),{chunk:.6});let t=(n,s)=>Math.pow(Math.abs(s),1.7)*.09,e=Fr(2.1,.8,.1,2.05,18,-1.25,.1);i.mir("blade",hn(e,.07,.03,t)),i.mir("edge",be([1,5,10,14,17].map(n=>[e[n][0],t(0,e[n][1])+.01,e[n][1]]),.045,.015,6,18));for(let n=0;n<3;n++)for(let s of[-1,1])i.add("chev",le(.26,.03,.06),{p:[-.2+n*.38,.27-n*.025,s*.09],r:[0,s*.85,0]});return i.add("mech",se(.24,.05,8,20),{p:[-1.55,0,0],r:[0,0,gt/2]}),i.guns.push({p:[2.6,0,0],d:[1,0,0]}),Ee(i,-1.7,0,0,.2,2),i},mother(){let i=new Gt(.13),t=ve(19);i.add("slate",new zi([[.01,-2.6],[1,-2.3],[2.4,-1.2],[3.4,-.5],[3.7,0],[3.4,.6],[2.9,.95],[2.75,.7],[.01,.65]].map(e=>new ct(...e)),48).toNonIndexed(),{chunk:1.4}),i.add("edge",se(3.68,.1,8,72)),i.add("mech",se(2.8,.22,10,60),{p:[0,.95,0]}),i.add("win",ce(3.52,3.6,.2,64),{p:[0,.32,0]}),i.part("fan",[0,.95,0],(e,n,s)=>e.rotation.y=-n*(2.2+s.alert*3));for(let e=0;e<16;e++){let n=e*pe/16;i.add("pale",hn([[.5,-.1],[2.6,-.42],[2.65,.2],[.5,.12]],.05,.015),{r:new Xe().setFromEuler(new on(.5,-n,0,"YXZ")),part:"fan"})}i.add("slate",ce(.25,.75,1.1,20),{p:[0,.35,0],part:"fan"}),i.add("glow",At(.3,14,10),{p:[0,1,0],part:"fan"});for(let e=0;e<12;e++){let n=e*pe/12;for(let s of[-1,1])i.add("chev",le(.55,.04,.12),{p:[Math.cos(n+s*.045)*3.2,.86,Math.sin(n+s*.045)*3.2],r:[0,-n+s*.8,0]})}i.part("arms",[0,0,0],(e,n)=>e.rotation.y=-n*.28);for(let e=0;e<5;e++){let n=e*pe/5,s=[],r=[],o=24;for(let c=0;c<=o;c++){let h=c/o,u=h*1.55,d=3.5+h*5.6,f=.95*Math.sin(gt*Math.pow(h*.93+.07,.55))+.02;s.push([Math.cos(u)*(d+f*.5),Math.sin(u)*(d+f*.5)]),r.push([Math.cos(u)*(d-f*.5),Math.sin(u)*(d-f*.5)])}let a=(c,h)=>{let u=Math.hypot(c,h);return Math.pow(Math.max(0,u-3.4),1.4)*.09};i.add("slate",hn(s.concat(r.reverse()),.2,.07,a),{r:[0,-n,0],part:"arms",chunk:1.4}),i.add("chev",be([2,7,12,17,23].map(c=>[s[c][0],a(...s[c])+.03,s[c][1]]),.07,.03,6,30),{r:[0,-n,0],part:"arms"});let l=s[o];i.guns.push({p:[Math.cos(n+1.55)*9,.9,Math.sin(n+1.55)*9],d:[Math.cos(n),0,Math.sin(n)]})}i.part("storm",[0,-.4,0],(e,n)=>e.rotation.y=-n*.1);for(let e=0;e<6;e++){let n=new Ir(3.9+e*.25,11.5-e*.5,96,6).rotateX(-gt/2),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=Math.hypot(s.getX(r),s.getZ(r));s.setY(r,(e-2.5)*.42*an(3,6,o)*an(12.5,8,o)+Math.pow(o/11,3)*.5)}i.add("storm",n.toNonIndexed(),{part:"storm",keepUV:!0})}return i.arcs.push({storm:1}),i}},Gelida:{col:"#b9a0ff",title:"Gelid Throne",line:"Carved glacier with a violet frost core. Snow lies on the upper faces, deep cracks catch the light below.",fire:"Ice lances",sky:[[.1,.16,.4],[.22,.16,.45],[.1,.3,.42]],sun:[.9,.95,1],planet:7,ends:"The ice cracks through and falls away in slabs.",mats(){let i=cn("gF",()=>hi((e,n,s)=>{let[r,o,a]=Ti(e,n,8,91),l=nn(e,n,8,92,5),c=nn(e*.5,n,40,93,2);s.h=an(0,.25,o-r)*.25+l*1.1+c*.25;let h=.8+l*.3;s.c=[.42*h,.66*h,.9*h],s.ro=.1+l*.32,s.me=0},1.7)),t=(e={})=>Ce({...i,roughness:1,color:"#3b78b4",envMapIntensity:1.3,inn:ir(95,4,.06),innCol:[.1,.2,.34],innHot:[.3,.42,.55],innScale:.15,innDepth:.75,innAmt:.3,refr:1.1,facet:.55,frost:.8,rim:[.05,.13,.26],rimPow:3,...e});return{ice:t({core:[.22,.07,.6],coreR:1}),iceM:t({core:[.12,.04,.38],coreR:2.6}),blue:t({color:"#1c4488",frost:.5,innCol:[.05,.13,.36]}),clear:t({color:"#5c9ccc",frost:0,refr:1.3}),silver:Ce({color:"#c8d2e4",metalness:1,roughness:.26,normalMap:i.normalMap}),glow:Ln("#b48cff",4.5),plume:Gi("#9cc8ff"),core:Ln("#8a55ff",2.2)}},cruiser(){let i=new Gt(.2),t=ve(26);i.add("ice",_t([[-4.7,.55,.5],[-4,1.12,.85,.05],[-2,1.32,1.08,.1],[.6,1.2,.95,.02],[3,.85,.72,-.03],[5.9,.03,.05,-.15]],[[1,.28],[.62,.85],[.1,1],[-.55,.9],[-1,.3],[-.72,-.5],[-.15,-1],[.6,-.62]]),{chunk:1.1}),i.add("blue",_t([[-3.6,.5,.3,-.9],[-.6,.72,.55,-1.05],[2.6,.3,.25,-.75]],[[1,.4],[-1,.4],[-.5,-.6],[0,-1],[.5,-.7]]));for(let e=0;e<5;e++){let n=-3.4+e*1.35,s=2+Math.sin((e+1)/6*gt)*1.3;i.mir("ice",me(s,.36,t,5),{p:[n,0,.75],r:new Xe().setFromEuler(new on(0,-gt/2-.4,.1,"YXZ"))}),i.mir("blue",me(s*.6,.24,t,5),{p:[n+.6,-.15,.75],r:new Xe().setFromEuler(new on(0,-gt/2-.2,-.25,"YXZ"))}),i.guns.push({p:[n-.6,.2,s+.8],d:[0,0,1]},{p:[n-.6,.2,-s-.8],d:[0,0,-1]})}for(let e=0;e<9;e++)i.add("clear",me(.7+t()*.9,.13,t,5),{p:[-3.4+e*.75,-.75-t()*.2,(t()-.5)*1.1],r:[0,0,-gt/2-.1]});for(let[e,n,s]of[[-2.6,2.1,.42],[-1.9,2.9,.48],[-1.1,1.9,.38],[-3.3,1.4,.34],[-.3,1.2,.3]])i.add("ice",me(n,s,t,6),{p:[e,.75,(t()-.5)*.5],r:[0,0,gt/2+.12]});i.add("silver",se(.62,.06,8,6),{p:[-1.9,1.75,0]}),i.add("silver",_t([[2.7,.98,.85],[3,.98,.85]],It.hex())),i.add("silver",_t([[-3.3,1.3,1.1],[-3,1.36,1.15]],It.hex())),i.add("core",At(.3,14,10),{p:[-.6,1.02,0],s:[1.7,.7,1]});for(let e of[-.45,.45])Ee(i,-4.95,0,e,.3,2.4,{ring:"silver"});return i},fighter(){let i=new Gt(.35),t=ve(8);i.add("ice",_t([[-1.6,.18,.16],[-.8,.42,.32],[.6,.3,.24],[2.6,.01,.02]],[[1,.2],[.4,1],[-.5,.9],[-1,.2],[-.4,-.8],[.4,-.8]]),{chunk:.5});for(let[e,n,s]of[[.62,2.5,.22],[1,1.7,.17]])i.mir("ice",me(n,s,t,5),{p:[-.2,.02,.25],r:[0,-gt+e,.06]});return i.add("blue",me(1.1,.16,t,5),{p:[-.7,.2,0],r:[0,0,gt-.75]}),i.add("core",At(.12,10,8),{p:[.3,.27,0],s:[2,.6,1]}),i.guns.push({p:[2.6,0,0],d:[1,0,0]}),Ee(i,-1.7,0,0,.17,1.5,{ring:"silver"}),i},mother(){let i=new Gt(.11),t=ve(40);i.add("iceM",Je(4.3,3,.26,1.8,17,{sq:[1.12,.5,1.12],fn:(e,n)=>{n.y<0&&(e.y*=1+1.1*an(4.6,0,Math.hypot(e.x,e.z)))}}),{chunk:1.5}),i.add("iceM",me(6.4,1.15,t,6,.1),{p:[0,1,0],r:[0,0,gt/2],chunk:1.2});for(let e=0;e<6;e++){let n=e*pe/6+.2;i.add("iceM",me(4+t()*.8,.75,t,6,.1),{p:[Math.cos(n)*1.7,1,Math.sin(n)*1.7],r:new Xe().setFromUnitVectors(yt(1,0,0),yt(Math.cos(n)*.13,1,Math.sin(n)*.13).normalize()),chunk:1.2}),i.add("silver",se(.86,.06,8,6),{p:[Math.cos(n)*1.98,3.2,Math.sin(n)*1.98]})}for(let e=0;e<14;e++){let n=e*pe/14+t()*.2,s=3+t()*.7;i.add(e%3?"iceM":"blue",me(1.6+t()*1.5,.42+t()*.15,t,6,.15),{p:[Math.cos(n)*s,.8,Math.sin(n)*s],r:new Xe().setFromUnitVectors(yt(1,0,0),yt(Math.cos(n)*.35,1,Math.sin(n)*.35).normalize())})}for(let e=0;e<12;e++){let n=e*pe/12,s=e%2;i.add(s?"blue":"iceM",me(s?3.1:4.3,s?.5:.66,t,5,.2),{p:[Math.cos(n)*3.6,-.1,Math.sin(n)*3.6],r:new Xe().setFromUnitVectors(yt(1,0,0),yt(Math.cos(n),s?-.1:.22,Math.sin(n)).normalize()),chunk:1.3}),i.guns.push({p:[Math.cos(n)*8,.6,Math.sin(n)*8],d:[Math.cos(n),0,Math.sin(n)]})}for(let e=0;e<16;e++){let n=t()*pe,s=t()*3;i.add("clear",me(1.3+t()*1.8,.3,t,5),{p:[Math.cos(n)*s,-1.9+s*.3,Math.sin(n)*s],r:[0,0,-gt/2]})}i.add("silver",se(4.75,.14,8,12),{p:[0,.1,0]}),i.add("core",At(.62,20,14),{p:[0,4.1,0],s:[1.95,.24,1.95]}),i.add("silver",se(1.3,.1,8,6),{p:[0,4.1,0]}),i.part("orb",[0,0,0],(e,n)=>{e.rotation.y=-n*.11,e.position.y=Math.sin(n*.7)*.15});for(let e=0;e<14;e++){let n=e*pe/14,s=e%2;i.add(s?"clear":"iceM",me(s?1:1.7,s?.2:.32,t,5,.7),{p:[Math.cos(n)*(s?8.5:9),Math.sin(e*1.7)*.4,Math.sin(n)*(s?8.5:9)],r:[0,-n,0],part:"orb"})}return i}}};function e1(){return new Ue({transparent:!0,depthWrite:!1,side:In,uniforms:{uT:qn.t,uBlow:{value:0},uFlash:{value:0}},vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vP;uniform float uT,uBlow,uFlash;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){float a=.5,t=0.;for(int i=0;i<4;i++){t+=n(p)*a;p=p*2.1+3.;a*=.5;}return t;}
 void main(){float R=length(vP.xz),a=atan(vP.z,vP.x);float s=a+R*.42;vec2 q=vec2(cos(s),sin(s))*R*.55;float d=fb(q+vP.y*1.7+uT*.05)+.35*fb(q*2.7-uT*.1);d+=.18*cos(s*3.);float m=smoothstep(3.6,5.6,R)*(1.-smoothstep(8.2,11.,R));float al=smoothstep(.55,.95,d*m*1.35)*.34;vec3 c=mix(vec3(.16,.19,.25),vec3(.78,.84,.92),smoothstep(.6,1.05,d))*(.55+.25*vP.y);c+=vec3(.8,.85,1.)*uFlash*smoothstep(.5,0.,abs(fract(a/6.283+floor(uT*3.)*.37)-.5)-.1);gl_FragColor=vec4(c,al*(1.-min(1.,uBlow*2.)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}var Wi=(i,t,e)=>new Xe().setFromEuler(new on(i,t,e,"YXZ")),Xn=(i,t,e)=>new Xe().setFromUnitVectors(yt(1,0,0),yt(i,t,e).normalize()),en=(i,t,e=0)=>{for(let n=0;n<i;n++){let s=n*pe/i+e;t(Math.cos(s),Math.sin(s),s,n)}},n1={Terra:{flak(){let i=new Gt(.3);i.add("plate",_t([[-3.2,1.1,.6],[-2.6,1.7,.8],[.6,1.8,.8],[2.2,1.1,.6],[3.1,.4,.3]],It.ship()),{chunk:1.2}),i.add("trim",ce(1.35,1.5,.5,8,!0),{p:[-.7,.95,0]}),i.add("plate",ce(.95,1.15,.5,8,!0),{p:[-.7,1.35,0]}),i.add("mech",ce(.5,.7,.35,12),{p:[-.7,1.75,0]}),i.add("core",At(.42,14,10),{p:[-.7,1.95,0],s:[1,.6,1]}),en(6,(t,e,n)=>{i.add("plate",he(1,.7,.9),{p:[-.7+t*1.95,.35,e*1.95],r:[0,-n,0]}),rr(i,-.7+t*2.05,.72,e*2.05,.82,{yaw:-n,n:2})}),i.mir("win",le(3,.16,.06),{p:[-.6,.15,1.76]}),i.mir("red",he(1,.36,.08),{p:[1.7,.25,1.25],r:[0,.5,0]});for(let t of[-.75,.75])Ee(i,-3.4,0,t,.38,2.2);return i.mir("lamp",At(.07,6,5),{p:[2.4,.3,.75]}),i},bomber(){let i=new Gt(.3);for(let t of[-1,1])i.add("plate",_t([[-3.4,.55,.5],[-2.8,.75,.66],[1.4,.62,.55],[3,.3,.28]],It.ship()),{p:[0,0,t*1.45],chunk:1.1}),i.add("trim",he(3.4,.22,.9),{p:[-.8,.6,t*1.45]}),Ee(i,-3.6,0,t*1.45,.42,2.6);i.add("plate",he(3.4,.7,2.6),{p:[-1.5,.05,0]}),i.add("mech",Se(.46,.4,8.6,16),{p:[1.6,.25,0]});for(let t=0;t<5;t++)i.add(t%2?"trim":"plate",Se(.66,.66,.42,8),{p:[-.6+t*1.25,.25,0]});i.add("mech",Se(.6,.66,.8,12),{p:[5.9,.25,0]}),i.add("core",Se(.34,.34,.06,14),{p:[6.33,.25,0]});for(let t of[-1,1])i.add("core",le(4.6,.07,.07),{p:[2,.62,t*.32]});return i.add("plate",_t([[-1,.5,.3],[.3,.5,.34],[.9,.3,.12]],It.cham(.3)),{p:[-1.9,.7,0]}),i.add("glass",le(.6,.16,.7),{p:[-1.1,.86,0]}),i.mir("red",he(1.1,.4,.06),{p:[.7,.15,2.07]}),i},flag(){let i=new Gt(.26),t=ve(44),e=_t([[-9,1.7,1.2],[-8,2.3,1.6],[-2,2.5,1.75],[3,2.2,1.5],[7,1.4,1.1,-.1],[9.6,.5,.5,-.2],[10.4,.1,.25,-.25]],It.ship());i.add("plate",e,{chunk:2}),i.mir("trim",he(13,.5,.4),{p:[-1.4,.85,2.32]}),i.mir("win",le(12,.4,.1),{p:[-1.6,.2,2.5]}),i.mir("mech",he(12,.55,.5),{p:[-1.5,-.4,2.3]});for(let n of[-1,1])i.add("plate",_t([[-4.4,.7,.6],[-3.8,.95,.85],[3,.9,.8],[4.6,.4,.4]],It.cham(.35)),{p:[-3.2,-.2,n*3.4],chunk:1.6}),i.add("win",le(5,.4,.06),{p:[-3.4,-.1,n*4.34]}),i.add("mech",he(4,.4,1.2),{p:[-3.2,-.2,n*2.6]}),Ee(i,-7.9,-.2,n*3.4,.62,3.6);for(let[n,s,r,o,a]of[[-4.6,2.2,4.6,1.2,.55],[-4.9,3.1,3.2,.9,.45],[-4.6,3.85,1.8,.66,.36]])i.add("plate",_t([[-r/2,o*.86,a*.8],[r*.3,o,a],[r/2,o*.7,a*.7]],It.cham(.3)),{p:[n,s,0]});i.add("win",le(3.4,.18,1.9),{p:[-4.8,3.1,0]}),i.add("glass",le(.5,.22,1.1),{p:[-3.8,3.9,0]}),i.add("mech",ce(.05,.1,2.4,6),{p:[-5.4,5.2,0]}),i.add("lamp",At(.1,8,6),{p:[-5.4,6.4,0]}),i.add("core",ce(.7,.7,.3,16),{p:[-7.2,1.85,0]});for(let n of[5.6,3,.4])rr(i,n,1.62+(n<5?.14:-.32),0,1.7,{n:3});for(let n of[-7.2,-1.6])i.mir("mech",Se(.12,.1,1.3,8),{p:[n,.1,3],r:[0,-gt/2,0]});for(let n=0;n<8;n++)i.mir("plate",he(1,.7,.5,.2),{p:[-6.6+n*1.65,.05,2.45]});i.mir("red",he(1.6,.9,.08),{p:[6.2,.3,1.72],r:[0,.24,0]});for(let[n,s]of[[.5,.8],[.5,-.8],[-.55,.8],[-.55,-.8]])Ee(i,-9.3,n,s,.55,4.2);return na(i,e,60,t,"mech",.42,(n,s)=>s.y>.6&&n.x<6),i},bulwark(){let i=new Gt(.27),t=ve(45);i.add("plate",_t([[-5.4,1.9,.9],[-4.6,2.7,1.2],[1.6,2.8,1.2],[4,1.9,.9],[5.2,1,.5]],It.cham(.4)),{chunk:1.8}),i.add("trim",_t([[-4.4,2.1,.3],[1.6,2.2,.3],[3.4,1.4,.2]],It.cham(.4)),{p:[0,1.25,0]});for(let e of[-1,1])i.add("plate",_t([[-2.6,.5,1.6],[-1.9,.7,2.1],[1.9,.7,2.1],[2.9,.4,1.4]],It.cham(.3)),{p:[-.8,.1,e*3.7],chunk:1.5}),i.add("core",le(3.2,.22,.08),{p:[-.8,.7,e*4.42]}),i.add("core",le(3.2,.22,.08),{p:[-.8,-.5,e*4.42]}),i.add("mech",he(1.2,.6,1.4),{p:[-.8,0,e*2.8]});i.add("mech",ce(1.7,2,.5,24),{p:[-.8,1.6,0]}),i.add("plate",se(1.75,.2,8,32),{p:[-.8,1.9,0]}),i.add("core",At(1.35,24,14),{p:[-.8,1.8,0],s:[1,.75,1]}),en(4,(e,n,s)=>i.add("plate",se(1.62,.1,6,16,gt),{p:[-.8,1.8,0],r:Wi(-gt/2,s/2,0),s:[1,1,.8]})),en(4,(e,n,s)=>rr(i,-.8+e*2.9,1.4,n*1.9,1,{yaw:-s,n:2}),gt/4),i.mir("win",le(5,.22,.08),{p:[-2,-.2,2.72]}),i.mir("red",he(1.2,.7,.08),{p:[3,.2,2.3],r:[0,.35,0]});for(let e of[-1.4,0,1.4])Ee(i,-5.7,0,e,.5,3);return i}},Arida:{flak(){let i=new Gt(.18),t=ve(51);for(let e=0;e<4;e++)i.add(e%2?"bronze":"stone",ce((2.3-e*.5)*1.2,(2.3-e*.5)*1.3,.42,8,!0),{p:[0,-.2+e*.42,0],chunk:e%2?0:1});return i.add("core",At(.5,18,12),{p:[0,2.05,0]}),i.add("bronze",se(.85,.06,8,32),{p:[0,2.05,0],r:[.5,0,.3]}),en(8,(e,n,s)=>{i.add("stone",_t([[0,.24,.24],[1.7,.15,.15],[2.1,.01,.01]],It.cham(.06)),{p:[e*2.35,.1,n*2.35],r:Xn(e,.55,n)}),i.add("bronze",he(.14,.55,.55),{p:[e*2.6,.25,n*2.6],r:Xn(e,.55,n)}),i.add("turq",le(.08,.18,.8),{p:[e*2.86,-.12,n*2.86],r:[0,-s,0]})}),i.add("bronze",_t([[2.4,.5,.3],[4.2,.02,.02]],It.cham(.06))),Ee(i,-2.9,-.1,0,.42,2.2,{ring:"bronze"}),i},bomber(){let i=new Gt(.18),t=ve(52);i.add("stone",_t([[-3.6,.7,.55],[-2.8,.95,.72],[1,.7,.55]],It.cham(.12)),{chunk:1});for(let e of[-1,1])i.add("bronze",be([[-2.6,.1,e*.8],[-.4,.5,e*2.2],[2.6,.3,e*1.7],[4.6,.1,e*.85]],.28,.1,8,20)),i.add("turq",me(1,.2,t,4),{p:[4.4,.1,e*.9],r:[0,e*.4,0]});i.add("bronze",se(1.25,.16,10,40),{p:[3.4,.1,0],r:[0,0,gt/2]}),i.add("bronze",se(.95,.1,8,36),{p:[4.3,.1,0],r:[0,0,gt/2]}),i.add("core",At(.62,20,14),{p:[2.2,.1,0]}),i.add("bronze",_t([[.6,.5,.4],[1.6,.2,.2]],It.cham(.1))),i.mir("sail",hn([[-.6,.8],[-1.9,3.2],[-2.6,3.4],[-3.4,.8]],.05,.02,(e,n)=>Math.abs(n)*.14),{uv:.4}),i.add("turq",le(3,.1,.3),{p:[-1.6,.72,0]});for(let e of[-.45,.45])Ee(i,-3.8,0,e,.32,2.4,{ring:"bronze"});return i},flag(){let i=new Gt(.14),t=ve(53);i.add("stone",_t([[-8,1.9,1],[-7,2.4,1.25],[4,1.9,1.05],[6,1.4,.8]],It.cham(.12)),{chunk:2}),i.add("bronze",_t([[5.9,1.55,.95],[6.5,1.6,1],[10.5,.05,.05]],It.cham(.06)));for(let n of[-6.4,-2.2,3.2])i.add("bronze",he(.5,2.7,4.7-(n+7)*.08),{p:[n,0,0]});for(let n=0;n<5;n++)i.add("stone",_t([[-3+n*.55,2-n*.36,.28],[3-n*.55,2-n*.36,.28]],It.cham(.06)),{p:[-3,1.5+n*.56,0],chunk:1.3}),i.mir("turq",le(5.4-n*1.1,.1,.08),{p:[-3,1.78+n*.56,2.02-n*.36]});i.add("core",At(.95,24,16),{p:[-3,5.4,0]}),i.add("bronze",se(1.6,.1,8,48),{p:[-3,5.4,0],r:[.4,0,.2]}),i.add("bronze",se(1.95,.07,8,48),{p:[-3,5.4,0],r:[1.4,0,.2]});for(let n of[-1,1])i.add("bronze",be([[-3-1.1*n,4,0],[-3-1.9*n,5,0],[-3-1.2*n,6.7,0],[-3-.3*n,7.3,0]],.18,.05,8,16));let e=(n,s)=>1.1*Math.sin(wn((Math.abs(s)-2)/8)*gt*.5);i.mir("sail",hn([[4,1.8],[2.4,5],[-1.4,9.4],[-2.6,9.6],[-4,5],[-6.6,1.8]],.08,.03,e),{uv:.22});for(let[n,s]of[[[4,.1,1.8],[-2,1.1,9.6]],[[-6.6,.1,1.8],[-2.3,1.1,9.6]],[[-1.2,.1,1.8],[-2.1,1.15,9.5]]])i.mir("bronze",be([n,[(n[0]+s[0])/2,(n[1]+s[1])/2+.35,(n[2]+s[2])/2],s],.16,.07,7,14));i.mir("turq",le(9,.22,.12),{p:[-1.4,0,2.25],r:[0,.045,0]});for(let n of[1.2,3.6])for(let s of[1,-1])i.add("stone",_t([[0,.32,.32],[1.9,.2,.2],[2.4,.01,.01]],It.cham(.05)),{p:[n,1,s],r:[0,0,gt/2]});for(let n of[-1.2,0,1.2])Ee(i,-8.3,0,n,.55,3.8,{ring:"bronze"});return i},dronem(){let i=new Gt(.16),t=ve(54);i.add("stone",_t([[-4.8,1.2,.8],[-3.6,2.2,1.3],[1.6,2.3,1.35],[3.6,1.2,.8]],It.ring(10)),{chunk:1.5});for(let e=0;e<4;e++)i.add("bronze",Se(2.42-Math.abs(e-1.4)*.12,2.42-Math.abs(e-1.4)*.12,.28,20),{p:[-3+e*1.5,0,0],s:[1,.6,1]});i.add("bronze",_t([[3.4,1.3,.9],[4,1.3,.9],[5.6,.1,.1]],It.cham(.1)));for(let e of[-1,1])for(let n=0;n<4;n++){let s=-2.6+n*1.5;i.add("bronze",ce(.62,.7,.4,6,!0),{p:[s,1.25,e*1.05]}),i.add("core",ce(.42,.42,.1,6),{p:[s,1.46,e*1.05]}),i.add("bronze",be([[s,-.1,e*2.1],[s-.4,.5,e*3.4],[s-.9,-.3,e*4.5]],.2,.03,7,12))}i.add("turq",_t([[-4,.16,.2],[3,.16,.2]],It.cham(.2)),{p:[0,1.35,0]}),i.mir("sail",hn([[.8,2],[-1.4,5.2],[-3,5.6],[-3.8,1.8]],.06,.02,(e,n)=>.9+Math.abs(n)*.12),{uv:.3});for(let e of[-.8,.8])Ee(i,-5,0,e,.5,3,{ring:"bronze"});return i},drone(){let i=new Gt(.5);return i.add("bronze",_t([[-1.2,.2,.16],[-.3,.46,.34],[.7,.34,.26],[1.7,.03,.03]],It.hex())),i.mir("sail",hn([[.5,.3],[-.7,1.7],[-1.3,1.6],[-1,.3]],.05,.02,(t,e)=>Math.abs(e)*.3),{uv:.7}),i.add("core",At(.22,10,8),{p:[-.1,.34,0]}),i.add("turq",le(.7,.06,.16),{p:[.7,.24,0]}),i.plume(-1.2,0,0,.18,1.3),i}},Acidus:{flak(){let i=new Gt(.26),t=ve(61);return i.add("shell",Je(1.9,4,.2,2,61,{smooth:!0,sq:[1.15,.7,1.05]}),{chunk:1}),i.add("sac",At(1.1,18,12),{p:[-.1,.75,0],s:[1.1,.8,1]}),ia(new Ks(1.9,2),34,t,(e,n)=>{let s=1.1+t()*1.3;i.add("bone",be([[0,0,0],[s*.6,.08,0],[s,.3,.05]],.17,.01,6,7),{p:[e.x*1.05,e.y*.62,e.z],r:new Xe().setFromUnitVectors(yt(1,0,0),n)})},(e,n)=>n.y>-.45),en(7,(e,n)=>i.add("glow",At(.2,8,6),{p:[e*1.5,.75,n*1.4]})),i.mir("eye",At(.17,8,6),{p:[1.9,.35,.4]}),i.add("flesh",be([[-1.8,0,0],[-2.9,.1,.2],[-4,.5,0]],.4,.04,8,12)),i.plume(-2,-.2,0,.3,1.8),i},bomber(){let i=new Gt(.24),t=ve(62);i.add("sac",Je(1.55,4,.1,1.8,62,{smooth:!0,sq:[1.5,.95,1.15]}),{p:[-1.6,.15,0]});for(let e=0;e<5;e++)i.add("bone",se(1.62-Math.abs(e-1.8)*.22,.13,7,24),{p:[-3.2+e*.8,.15,0],r:[0,0,gt/2],s:[1,.86,1]});i.add("shell",Je(1.1,4,.14,2.4,63,{smooth:!0,sq:[1.2,.8,1]}),{p:[.8,.1,0],chunk:.8}),i.add("shell",_t([[.6,.8,.7],[2,.62,.56],[3.6,.46,.44],[5,.62,.58],[5.5,.4,.38]],It.ring(14),{smooth:!0}));for(let e=0;e<4;e++)i.add("flesh",se(.62-.03*e,.12,7,18),{p:[1.6+e*.85,0,0],r:[0,0,gt/2]});i.add("glow",Se(.36,.36,.08,12),{p:[5.5,0,0]}),en(5,(e,n)=>i.add("bone",be([[5,e*.5,n*.5],[5.8,e*.85,n*.85],[6.5,e*.4,n*.4]],.13,.01,6,10))),i.mir("eye",At(.14,8,6),{p:[1.5,.7,.5]}),i.mir("bone",be([[0,0,.9],[-.8,.6,2.3],[-2.2,.2,3.2]],.2,.02,7,14)),i.add("flesh",be([[-3.8,.1,0],[-5,.2,0],[-6,.8,0]],.4,.03,8,12));for(let e of[-.6,.6])i.plume(-3.8,-.2,e,.26,2);return i},flag(){let i=new Gt(.2),t=ve(64),e=9;for(let n=0;n<e;n++){let s=n/(e-1),r=-7.6+n*1.75,o=1+Math.sin((s*.84+.12)*gt)*1.55;i.add("sac",At(o*.9,18,12),{p:[r-.85,-.15,0],s:[.75,.8,1]}),i.add("shell",Je(1,4,.13,2.1,n+70,{smooth:!0,fn:(l,c)=>{l.y*=1+.25*Math.max(0,c.y),c.y<-.2&&(l.y*=.6),l.x-=Math.abs(l.z)*.3}}),{p:[r,0,0],s:[1.25,o*.85,o*1.15],chunk:1.4});let a=1.8+Math.sin(s*gt)*2.6;i.mir("bone",be([[r,.1,o*.95],[r-.3,1.1,o+a*.5],[r-1.4,.6,o+a]],.28,.02,7,14)),i.add("bone",be([[r,o*.8,0],[r-.4,o+.9,0],[r-1.3,o+1.5,0]],.26,.015,7,10)),i.mir("glow",At(.16,8,6),{p:[r+.3,.6,o*1.02]})}i.add("shell",Je(1.9,4,.18,2.3,81,{smooth:!0,sq:[1.35,.75,1.1]}),{p:[7.2,0,0],chunk:1});for(let n=0;n<5;n++)i.mir("eye",At(.24-n*.03,10,8),{p:[8.8-n*.4,.6+n*.16,.55+n*.3]});i.mir("bone",be([[8.6,-.2,1],[10.4,-.2,2.1],[12.2,-.1,1.5],[12.8,0,.3]],.4,.03,9,20)),i.mir("bone",be([[8.8,-.7,.4],[9.8,-1,.8],[10.7,-1.1,.3]],.2,.02,7,12));for(let n of[-1,0,1])i.add("flesh",be([[-8,0,n*.7],[-10,.3,n*1.4],[-12,1.2,n*2]],.6,.04,9,16));for(let n of[-1,1])i.plume(-8.6,-.3,n*.8,.5,3.4);return i.mir("m_sac",At(.9,16,12),{p:[-2,1.6,1.4]}),i},spore(){let i=new Gt(.2),t=ve(65);return i.add("m_shell",Je(2.9,4,.2,1.9,82,{smooth:!0,sq:[1.2,.62,1.2],fn:(e,n)=>{n.y>.6&&(e.y-=an(.6,.95,n.y)*.9)}}),{chunk:1.4}),en(7,(e,n,s,r)=>{i.add("m_sac",At(.95,16,12),{p:[e*2.3,1+r%2*.3,n*2.3],s:[1,1.2,1]}),i.add("m_flesh",ce(.3,.55,.8,9),{p:[e*2.3,2.1+r%2*.3,n*2.3]}),i.add("m_glow",At(.26,8,6),{p:[e*2.3,2.5+r%2*.3,n*2.3]})}),i.add("m_sac",At(1.4,20,14),{p:[0,1.2,0]}),i.add("m_glow",At(.5,12,8),{p:[0,2.5,0]}),en(10,(e,n,s)=>{let r=(t()-.5)*1.6,o=2.6+t()*1.6;i.add("m_flesh",be([[e*2.8,-.2,n*2.8],[e*4-n*.5,-.5+r*.3,n*4+e*.5],[e*(2.8+o)-n*.9,r,n*(2.8+o)+e*.9]],.36,.03,8,16))},.2),i.mir("m_eye",At(.22,8,6),{p:[3.1,.4,.7]}),i.plume(-3.4,-.2,0,.5,2.6),i}},Gemma:{flak(){let i=new Gt(.16),t=ve(71);i.add("gem",Je(1.35,1,.12,1.6,71),{}),en(9,(e,n,s,r)=>{i.add(r%3?"gem":"ice",me(2.1+t()*.8,.38,t),{p:[e*.7,.2,n*.7],r:Xn(e,.35+.35*(r%2),n)})});for(let e=0;e<4;e++)i.add("deep",me(1.5+t(),.32,t),{p:[t()-.5,.7,t()-.5],r:Xn(t()-.5,1.4,t()-.5)});return i.add("gold",se(1.75,.08,8,9),{p:[0,.1,0]}),i.add("gem",me(3.2,.42,t),{p:[.6,0,0]}),i.add("glow",At(.22,8,6),{p:[-1.8,0,0]}),i.plume(-1.9,0,0,.28,1.8),i},bomber(){let i=new Gt(.18),t=ve(72);i.add("gem",_t([[-3.6,.25,.25],[-2.6,.95,.8],[.4,.8,.7],[2.4,.4,.4],[3,.05,.05]],It.hex()),{chunk:1});for(let e of[-1,1])i.add("ice",_t([[-1.6,.2,.3],[-.8,.4,.5],[4.6,.22,.26],[6,.02,.02]],[[1,.1],[.4,1],[-.5,.9],[-1,-.1],[-.3,-.9],[.6,-.8]]),{p:[.6,.05,e*1.35]});i.add("deep",me(3.4,.4,t),{p:[-2,.6,0],r:[0,0,.3]}),en(6,(e,n)=>i.add("gold",me(.8,.09,t,4),{p:[3.4,e*.75,n*.75]})),i.add("gold",se(.8,.07,8,6),{p:[3.3,0,0],r:[0,0,gt/2]}),i.add("glow",At(.34,12,8),{p:[3.6,0,0]}),i.mir("gem",me(2.6,.36,t),{p:[-1.8,0,.6],r:Xn(-.6,.1,1)});for(let e of[-1,1])i.plume(-3.4,0,e*.4,.26,2.2);return i},flag(){let i=new Gt(.12),t=ve(73),e=[[1,.12],[.55,.95],[-.45,1],[-1,.2],[-.6,-.85],[.5,-1]];i.add("gemM",_t([[-8,.6,.5],[-6.4,1.9,1.6],[0,2.3,1.95],[5,1.6,1.4],[11,.05,.06]],e),{chunk:1.8}),i.add("deep",me(8,.95,t),{p:[-6,1.4,.5],r:[0,-.08,.2]}),i.add("deep",me(6.6,.8,t),{p:[-5.4,-1.4,-.4],r:[0,.1,-.14]});for(let n=0;n<8;n++){let s=-6+n*1.55,r=3.6+Math.sin((n+1)/9*gt)*3.6;i.mir(n%2?"ice":"gemM",me(r,.62+.12*(n%3),t),{p:[s,.1,1.2],r:Wi(0,-gt/2-.5+n*.08,.1+.12*(n%2))})}for(let n=0;n<8;n++)i.add(n%2?"deep":"gemM",me(2.4+t()*2.6*Math.sin((n+1)/9*gt),.55,t),{p:[-5.4+n*1.25,1.2,(t()-.5)*.9],r:[0,0,gt/2+.5-n*.08]});en(12,(n,s,r,o)=>i.add(o%2?"ice":"deep",me(1.5,.26,t),{p:[3+Math.sin(o*2.4)*.7,n*3.9,s*3.9],r:[r,0,.15]})),i.add("gold",se(2.35,.13,8,6),{p:[4,0,0],r:[0,0,gt/2]}),i.add("gold",se(2.5,.13,8,6),{p:[-5,0,0],r:[0,0,gt/2]}),i.add("core",At(.7,16,10),{p:[-1,2.2,0]});for(let n of[-.9,.9])i.add("glow",At(.4,10,8),{p:[-7.6,0,n]}),i.plume(-7.6,0,n,.5,3.8);return i},prism(){let i=new Gt(.12),t=ve(74);return i.add("gemM",new Fo(2.6,0).toNonIndexed(),{s:[1.1,1.25,1.1]}),i.add("gold",se(3.1,.12,8,8),{r:[0,gt/8,0]}),en(8,(e,n,s,r)=>i.add(r%2?"ice":"gem",me(2.7,.46,t),{p:[e*3.1,0,n*3.1],r:Xn(e,.05,n)})),en(6,(e,n,s,r)=>i.add("deep",me(1.4,.26,t),{p:[e*4.6,1+r%2*.6,n*4.6],r:Xn(-n,.4,e)}),.3),i.add("core",At(.5,12,8),{p:[0,3.5,0]}),i.add("gem",me(2.6,.5,t),{p:[4.4,0,0]}),i.plume(-4,0,0,.5,2.8),i}},Electrum:{flak(){let i=new Gt(.26);return i.add("chrome",new zi([[.01,-1],[1.3,-.8],[2.3,-.1],[2.3,.2],[1.5,.7],[.01,.9]].map(t=>new ct(...t)),36).toNonIndexed(),{chunk:1}),i.add("coil",ce(1.15,1.15,.6,28),{p:[0,1,0],uv:.6}),i.add("brass",se(2.35,.16,8,40),{p:[0,.05,0]}),i.add("chrome",At(.6,18,12),{p:[0,1.75,0]}),en(8,(t,e,n)=>{i.add("ceram",Se(.16,.2,.7,10),{p:[t*2.6,.15,e*2.6],r:Xn(t,.25,e)}),i.add("chrome",At(.26,12,8),{p:[t*3.15,.3,e*3.15]})}),i.add("brass",_t([[1.8,.5,.3],[3.6,.3,.2],[4.3,.05,.05]],It.cham(.3))),i.add("arc",At(.16,8,6),{p:[4.3,0,0]}),Ee(i,-2.7,0,0,.42,2.2,{ring:"brass"}),i},bomber(){let i=new Gt(.24),t=It.ring(22);i.add("chrome",_t([[-3.8,.7,.6],[-3,.95,.85],[-.4,.9,.8],[.4,.5,.5]],t),{chunk:1});for(let e of[-1,1])i.add("chrome",he(7.6,.32,.3),{p:[2.4,.1,e*.62]}),i.add("brass",he(7,.1,.42),{p:[2.3,.32,e*.62]});for(let e=0;e<6;e++)i.add("coil",se(.82,.17,8,24),{p:[.6+e*.95,.1,0],r:[0,0,gt/2],uv:.6});i.add("arc",le(6,.1,.12),{p:[2.6,.1,0]}),i.add("arc",At(.3,12,8),{p:[6.2,.1,0]}),i.mir("chrome",At(.55,16,12),{p:[-2.4,.2,1.75]}),i.mir("coil",Se(.34,.34,1.4,16),{p:[-2.4,.1,1.15],r:[0,gt/2,0],uv:.6}),i.add("win",le(1.4,.14,.9),{p:[-1.6,.85,0]});for(let e of[-.42,.42])Ee(i,-4,0,e,.34,2.4,{ring:"brass"});return i},flag(){let i=new Gt(.18),t=It.ring(28);i.add("chrome",_t([[-8,1.2,1.1],[-7,1.8,1.6],[4.6,1.8,1.6],[6.4,1.3,1.2],[8,.5,.5]],t),{chunk:2});for(let e=0;e<7;e++){let n=-6+e*1.7;i.add("coil",Se(2.15,2.15,.8,30),{p:[n,0,0],uv:.4,s:[1,.92,1]});for(let s of[-1,1])i.add("brass",Se(2.36,2.36,.13,30),{p:[n+s*.47,0,0],s:[1,.92,1]})}for(let e=0;e<4;e++){let n=-5+e*3;for(let s=0;s<3;s++)i.add("ceram",ce(.62-s*.08,.62-s*.08,.13,18),{p:[n,2.3+s*.34,0]});i.add("ceram",ce(.32,.42,1.3,12),{p:[n,2.5,0]}),i.add("chrome",At(.62,18,12),{p:[n,3.65,0]})}for(let e of[-1,1])i.add("brass",he(13,.5,.4),{p:[-1,0,e*2.4]}),i.add("win",le(11,.24,.06),{p:[-1,0,e*2.62]}),i.add("chrome",_t([[-4,.4,.4],[-3.2,.7,.7],[2,.6,.6],[3,.2,.2]],t),{p:[-4,-.2,e*3.9]}),i.add("coil",Se(.86,.86,1.6,20),{p:[-4.4,-.2,e*3.9],uv:.5}),i.add("mech",he(1.2,.4,1.4),{p:[-4,-.1,e*3]}),Ee(i,-8.2,-.2,e*3.9,.5,3.2,{ring:"brass"}),i.add("chrome",_t([[0,.32,.32],[4,.18,.18],[4.4,.03,.03]],It.ring(12)),{p:[6.6,0,e*.9]});return i.add("brass",se(.95,.13,8,30),{p:[10.2,0,0],r:[0,0,gt/2]}),i.add("arc",At(.45,14,10),{p:[10.4,0,0]}),i.add("brass",_t([[-1.8,.7,.35],[1.4,.8,.4],[2.2,.4,.15]],It.cham(.3)),{p:[4.6,1.8,0]}),i.add("win",le(1.8,.2,1.66),{p:[4.4,1.86,0]}),en(3,(e,n)=>Ee(i,-8.5,e*.7,n*.7,.5,4,{ring:"brass"})),i},dynamo(){let i=new Gt(.2);i.add("chrome",_t([[-4.6,.8,.7],[-3.8,1.2,1],[3,1.2,1],[4.4,.7,.6],[5.6,.1,.1]],It.ring(22)),{chunk:1.4}),i.add("coil",se(3.1,.55,14,60),{p:[-.3,.2,0],uv:.6}),en(10,(t,e,n)=>i.add("brass",se(.74,.12,8,20),{p:[-.3+t*3.1,.2,e*3.1],r:Wi(gt/2,-n,0)})),en(4,(t,e,n)=>{i.add("mech",he(2.4,.3,.4),{p:[-.3+t*1.8,.2,e*1.8],r:[0,-n,0]}),i.add("ceram",ce(.28,.4,.9,12),{p:[-.3+t*3.1,1.1,e*3.1]}),i.add("chrome",At(.5,16,10),{p:[-.3+t*3.1,1.85,e*3.1]})},gt/4);for(let t=0;t<4;t++)i.add("ceram",ce(1.05-t*.12,1.05-t*.12,.16,22),{p:[-.3,1.15+t*.36,0]});i.add("coil",ce(.55,.6,1.6,20),{p:[-.3,1.9,0],uv:.6}),i.add("chrome",At(.95,22,14),{p:[-.3,3.2,0]}),i.add("arc",se(1.25,.08,6,30),{p:[-.3,3.2,0]});for(let t of[-.6,.6])Ee(i,-4.9,0,t,.42,2.8,{ring:"brass"});return i}},Vulcania:{flak(){let i=new Gt(.24),t=ve(91);return i.add("rock",Je(2,3,.22,1.8,91,{sq:[1.25,.62,1.1]}),{chunk:1}),i.add("iron",se(2.05,.22,8,24),{p:[0,.1,0],s:[1.15,1,1.05]}),en(7,(e,n,s)=>{i.add("iron",ce(.32,.46,1.3,10),{p:[e*1.55,1.1,n*1.4],r:sa(yt(e*.55,1,n*.55).normalize())}),i.add("glow",ce(.24,.24,.08,10),{p:[e*1.9,1.72,n*1.75],r:sa(yt(e*.55,1,n*.55).normalize())})}),i.add("lava",At(.8,14,10),{p:[0,1.05,0],s:[1,.6,1]}),i.add("iron",_t([[1.9,.8,.5],[2.6,.9,.55],[3.6,.2,.4]],It.cham(.25))),Ee(i,-2.6,0,0,.5,2.2,{ring:"iron"}),i},bomber(){let i=new Gt(.22),t=ve(92);i.add("rock",Je(1.7,3,.2,1.9,92,{sq:[1.5,.75,1.05]}),{p:[-1.8,0,0],chunk:1});for(let e=0;e<4;e++)i.add("iron",Se(1.02-e*.08,1.02-e*.08,.4,14),{p:[.2+e*1.2,.15,0]});i.add("iron",Se(.86,.62,5.6,14),{p:[2.4,.15,0]}),i.add("iron",Se(.7,1,1,14),{p:[5.4,.15,0]}),i.add("glow",Se(.68,.68,.08,14),{p:[5.9,.15,0]});for(let e of[-1,1])i.add("lava",le(4,.16,.1),{p:[2.2,.35,e*.78]}),i.add("rock",Je(.8,2,.3,2,93+e,{sq:[1.6,.7,.8]}),{p:[-1.6,-.1,e*1.7]}),i.add("iron",he(1.4,.5,.9),{p:[-1.2,0,e*1.2]}),Ee(i,-4,0,e*.8,.42,2.4,{ring:"iron"});return i.add("iron",ce(.3,.45,1.2,10),{p:[-2.4,1.5,0]}),i.add("glow",ce(.24,.24,.06,10),{p:[-2.4,2.1,0]}),i},flag(){let i=new Gt(.17),t=ve(94),e=(s,r,o,a,l)=>i.add("rock",_t([[s,l*.86,l*.86],[s+.1,l,l],[r-.2,l,l],[r,l*.84,l*.84]],It.hex()),{p:[0,o,a],chunk:1.8}),n=.92;for(let s=-3;s<=3;s++)for(let r=-2;r<=2;r++){let o=s*n*1.53,a=(r+(s&1?.5:0))*n*1.732,l=Math.hypot(o*.72,a*1.15);l>3||e(-7.4+l*.5+t(),6.6-l*1.35+t()*1.2,a,o,n*1.02)}i.add("lava",_t([[-7,2.3,1.6],[5,2,1.5]],It.ring(12)));for(let s of[-5.4,-1.2,3])i.add("iron",_t([[s-.4,4-Math.max(0,s)*.25,2.9-Math.max(0,s)*.2],[s+.4,4-Math.max(0,s)*.25,2.9-Math.max(0,s)*.2]],It.cham(.32)));i.add("iron",_t([[5.8,1.9,1.5],[6.9,2.2,1.8],[8,1.6,1.4],[10.6,.2,1.7,-.1]],It.cham(.25))),i.add("glow",le(2,.2,3.4),{p:[7,.3,0]});for(let s=0;s<5;s++){let r=-3.6+s*1.7;i.mir("iron",Se(.6,.46,1.5,12),{p:[r,.1,4],r:[0,-gt/2,0]}),i.mir("glow",At(.36,8,6),{p:[r,.1,4.75],s:[1,1,.4]})}for(let[s,r]of[[-4.4,2.4],[-3,3],[-6.2,1.8]])i.add("iron",ce(.42,.7,r,12),{p:[s,2.7+r/2,0]}),i.add("glow",ce(.34,.34,.1,12),{p:[s,2.75+r,0]}),i.eng.push([s,2.9+r,0,.4,1]);for(let[s,r]of[[.7,1.3],[.7,-1.3],[-.9,0]])Ee(i,-8,s,r,.75,4.4,{ring:"iron"});return i},magma(){let i=new Gt(.18),t=ve(95);i.add("rock",Je(3,4,.2,1.7,95,{sq:[1.35,.62,1.1],fn:(e,n)=>{n.y>.75&&(e.y-=an(.75,.97,n.y)*1.1)}}),{chunk:1.4}),i.add("lava",ce(1.25,1.25,.14,20),{p:[0,1.15,0]}),i.add("glow",ce(.6,.6,.1,16),{p:[0,1.2,0]});for(let e of[-1,1])for(let n=0;n<4;n++){let s=-2.7+n*1.7;i.add("iron",be([[s,.2,e*2.4],[s+.3,1.1,e*3.9],[s+.4,-1.1,e*5]],.36,.16,7,12)),i.add("iron",At(.42,10,8),{p:[s+.3,1,e*3.8]}),i.add("lava",be([[s,.9,e*1.1],[s,.75,e*2],[s+.1,.2,e*2.7]],.14,.1,6,8))}return i.add("iron",_t([[3,1.5,.9],[4,1.7,1],[4.8,1.1,.8]],It.cham(.25))),i.add("iron",Se(.9,.75,2.2,14),{p:[5.4,.1,0]}),i.add("iron",se(.86,.16,8,20),{p:[6.4,.1,0],r:[0,0,gt/2]}),i.add("glow",Se(.62,.62,.08,14),{p:[6.4,.1,0]}),Ee(i,-4.3,0,.9,.5,2.6,{ring:"iron"}),Ee(i,-4.3,0,-.9,.5,2.6,{ring:"iron"}),i}},Procella:{flak(){let i=new Gt(.24);return i.add("slate",new zi([[.01,-.7],[1.2,-.6],[1.9,0],[1.5,.5],[.01,.6]].map(t=>new ct(...t)),30).toNonIndexed(),{chunk:1}),en(6,(t,e,n)=>{let s=Fr(3.2,.7,0,1.05,14);i.add("blade",hn(s,.1,.04,(r,o)=>Math.max(0,Math.hypot(r,o)-1.6)*.2),{r:[0,-n,0]}),i.add("edge",be([1,5,9,13].map(r=>[s[r][0],Math.max(0,3.2-1.6)*.2+.03,s[r][1]]),.05,.02,5,14),{r:[0,-n,0]})}),i.add("mech",ce(.9,1.05,.4,22),{p:[0,.65,0]}),en(9,(t,e,n)=>i.add("pale",he(.7,.04,.22),{p:[t*.5,.9,e*.5],r:Wi(.5,-n,0)})),i.add("glow",At(.24,10,8),{p:[0,1,0]}),i.add("slate",_t([[1.2,.6,.4],[3,.3,.2],[4.4,.02,.02]],It.ship())),i.add("chev",le(.7,.05,.14),{p:[2.2,.4,0]}),Ee(i,-2.1,0,0,.4,2.4),i},bomber(){let i=new Gt(.22);i.add("slate",_t([[-3.8,.5,.45],[-3,.85,.75],[.4,.8,.7],[2,.45,.42]],It.ship()),{chunk:1});for(let n of[-1,1])i.add("slate",_t([[-1,.16,.4],[4.6,.12,.24],[6.2,.02,.03]],It.cham(.3)),{p:[1.4,0,n*.55]}),i.add("chev",le(5,.05,.07),{p:[3.6,.32,n*.55]});i.add("glow",le(5.6,.12,.14),{p:[3.6,0,0]}),i.add("glow",At(.3,10,8),{p:[6.6,0,0]});let t=(n,s)=>Math.pow(Math.max(0,Math.abs(s)-.6),1.5)*.18,e=Fr(3.4,1.05,.15,1.9,18,-3,.1);i.mir("blade",hn(e,.12,.05,t)),i.mir("edge",be([1,5,10,14,17].map(n=>[e[n][0],t(0,e[n][1])+.02,e[n][1]]),.06,.02,6,18)),i.add("win",le(.9,.1,.6),{p:[-.4,.74,0]});for(let n of[-.45,.45])Ee(i,-4,0,n,.34,2.8);return i},flag(){let i=new Gt(.16),t=ve(103),e=_t([[-8.6,.9,.8],[-7.4,1.5,1.35],[-1.6,1.6,1.45],[4.4,1.1,1],[9,.35,.35],[11.6,.03,.03]],It.ship());i.add("slate",e,{chunk:2});for(let[n,s,r]of[[3,1.35,.1],[-1,1.9,.2],[-4.8,1.7,.16],[-7,1.1,.05]]){let o=(l,c)=>Math.pow(Math.max(0,Math.abs(c)-1),1.45)*.13,a=Fr(3*s,.95*s,.15,2.1,20,n-1.6*s,.9-.45*s);i.mir("blade",hn(a,.18,.07,o)),i.mir("edge",be([1,5,10,15,19].map(l=>[a[l][0],o(0,a[l][1])+.04,a[l][1]]),.1,.03,6,22))}for(let n=0;n<9;n++)for(let s of[-1,1])i.add("chev",le(.9,.06,.2),{p:[-4+n*1.1,1.48-Math.max(0,n-4)*.12,s*.3],r:[0,s*.85,0]});for(let n of[-5.6,-2.6])i.add("mech",ce(1,1.2,.4,26),{p:[n,1.5,0]}),en(10,(s,r,o)=>i.add("pale",he(.76,.05,.28),{p:[n+s*.52,1.8,r*.52],r:Wi(.5,-o,0)})),i.add("glow",At(.22,8,6),{p:[n,1.9,0]});i.add("slate",_t([[-1.6,.6,.35],[.9,.66,.5],[2.3,.15,.1]],It.cham(.3)),{p:[1.6,1.35,0]}),i.add("win",le(1.6,.18,1.36),{p:[1.2,1.5,0]});for(let n of[-1,1])i.add("slate",_t([[-2.8,.6,.6],[-1.6,.85,.85],[1.6,.7,.7],[2.4,.4,.4]],It.ring(18)),{p:[-6.6,-.2,n*2.3]}),Ee(i,-9.5,-.2,n*2.3,.6,4.6);return Ee(i,-8.9,0,0,.6,4.8),i},tempest(){let i=new Gt(.18);return i.add("slate",new zi([[.01,-1.4],[1.6,-1],[2.6,-.2],[2.6,.3],[2.1,.7],[.01,.5]].map(t=>new ct(...t)),40).toNonIndexed(),{chunk:1.4}),i.add("mech",se(2,.18,8,40),{p:[0,.7,0]}),en(12,(t,e,n)=>i.add("pale",hn([[.4,-.1],[1.85,-.32],[1.9,.16],[.4,.1]],.05,.015),{p:[0,.72,0],r:Wi(.5,-n,0)})),i.add("glow",At(.5,14,10),{p:[0,.95,0]}),en(5,(t,e,n)=>{let s=[],r=[];for(let l=0;l<=18;l++){let c=l/18,h=c*1.4,u=2.5+c*3.1,d=.75*Math.sin(gt*Math.pow(c*.93+.07,.55))+.02;s.push([Math.cos(h)*(u+d*.5),Math.sin(h)*(u+d*.5)]),r.push([Math.cos(h)*(u-d*.5),Math.sin(h)*(u-d*.5)])}let a=(l,c)=>Math.pow(Math.max(0,Math.hypot(l,c)-2.4),1.4)*.13;i.add("blade",hn(s.concat(r.reverse()),.14,.05,a),{r:[0,-n,0]}),i.add("chev",be([2,6,10,14,17].map(l=>[s[l][0],a(...s[l])+.03,s[l][1]]),.06,.02,6,20),{r:[0,-n,0]})}),i.add("slate",_t([[1.8,.8,.5],[4,.4,.3],[6.2,.02,.02]],It.ship())),i.plume(-2.6,-.2,.7,.4,3),i.plume(-2.6,-.2,-.7,.4,3),i}},Gelida:{flak(){let i=new Gt(.24),t=ve(111);return i.add("ice",Je(1.8,2,.22,1.7,111,{sq:[1.2,.6,1.05]}),{chunk:1}),en(9,(e,n,s,r)=>i.add(r%3?"ice":"blue",me(1.9+t()*.8,.34,t,5),{p:[e*1.1,.3,n*1],r:Xn(e,.75,n)})),i.add("silver",se(1.75,.1,8,8),{p:[0,.1,0],s:[1.15,1,1]}),i.add("core",At(.4,12,8),{p:[0,1.05,0]}),i.add("ice",me(3,.5,t,5),{p:[1.1,0,0]}),Ee(i,-2.4,0,0,.4,2,{ring:"silver"}),i},bomber(){let i=new Gt(.2),t=ve(112);i.add("ice",_t([[-3.8,.4,.4],[-3,1.05,.85],[.2,.9,.75],[1.6,.4,.4]],[[1,.28],[.62,.85],[.1,1],[-.55,.9],[-1,.3],[-.72,-.5],[-.15,-1],[.6,-.62]]),{chunk:1});for(let e of[-1,1])i.add("clear",_t([[-.6,.24,.34],[4,.2,.26],[5.6,.02,.02]],It.hex()),{p:[1,.05,e*.62]});for(let e=0;e<4;e++)i.add("silver",se(.95-.05*e,.08,8,6),{p:[.9+e*1.2,.05,0],r:[0,0,gt/2]});i.add("core",Se(.16,.16,5,10),{p:[3,.05,0]}),i.add("glow",At(.28,10,8),{p:[5.8,.05,0]}),i.mir("blue",me(2.4,.36,t,5),{p:[-1.8,0,.7],r:Xn(-.7,.15,1)});for(let e=0;e<3;e++)i.add("ice",me(1.3+e*.3,.28,t,5),{p:[-2.9+e*.8,.6,0],r:[0,0,gt/2+.3]});for(let e of[-.42,.42])Ee(i,-4,0,e,.32,2.4,{ring:"silver"});return i},flag(){let i=new Gt(.14),t=ve(113),e=[[1,.28],[.62,.85],[.1,1],[-.55,.9],[-1,.3],[-.72,-.5],[-.15,-1],[.6,-.62]];i.add("iceM",_t([[-8,1,.9],[-6.8,2.1,1.6,.1],[-3,2.5,2,.15],[2,2.1,1.7],[6,1.3,1.1,-.1],[11,.05,.08,-.3]],e),{chunk:1.8}),i.add("blue",_t([[-6,1,.6,-1.6],[-1,1.4,1.1,-1.9],[5,.6,.5,-1.3]],[[1,.4],[-1,.4],[-.5,-.6],[0,-1],[.5,-.7]]));for(let n=0;n<7;n++){let s=-6+n*1.75,r=3.4+Math.sin((n+1)/8*gt)*3;i.mir("iceM",me(r,.66,t,5),{p:[s,0,1.4],r:Wi(0,-gt/2-.4,.1)}),i.mir("blue",me(r*.6,.44,t,5),{p:[s+.9,-.3,1.3],r:Wi(0,-gt/2-.2,-.25)})}for(let[n,s,r]of[[-4.6,3.6,.8],[-3.2,5.4,.95],[-1.7,3.8,.75],[-6,2.5,.6],[-.2,2.4,.6],[1.2,1.6,.5]])i.add("iceM",me(s,r,t,6),{p:[n,1.3,(t()-.5)*.8],r:[0,0,gt/2+.1]});i.add("silver",se(1.15,.12,8,6),{p:[-3.2,3.2,0]}),i.add("silver",_t([[5,1.75,1.5],[5.6,1.75,1.5]],It.hex())),i.add("silver",_t([[-5.6,2.5,2],[-5,2.6,2.1]],It.hex())),i.add("core",At(.65,14,10),{p:[.4,1.75,0],s:[1.8,.7,1]});for(let n of[-1,0,1])Ee(i,-8.3,0,n,.55,4,{ring:"silver"});return i},glacier(){let i=new Gt(.16),t=ve(114);i.add("iceM",Je(2.9,2,.24,1.7,114,{sq:[1.35,.6,1.15]}),{chunk:1.4});for(let e of[-1,1])i.add("iceM",_t([[-2.6,.5,1.2],[-1,.8,1.9],[2.2,.7,1.7],[3.6,.2,.6]],It.cham(.3)),{p:[.6,.1,e*3.1],r:[0,e*.12,0],chunk:1.3}),i.add("silver",he(.4,3,.3),{p:[.8,.1,e*3.9]});for(let e=0;e<7;e++)i.add(e%2?"blue":"iceM",me(1.6+t()*2,.5,t,6),{p:[(t()-.5)*3.4-.6,.9,(t()-.5)*2.4],r:Xn((t()-.5)*.5,1,(t()-.5)*.5)});i.add("core",At(.7,14,10),{p:[.2,1.5,0],s:[1.3,.7,1]});for(let e=0;e<5;e++)i.add("blue",me(2.4,.5,t,5),{p:[3,e%2*.4-.2,(e-2)*.75],r:Xn(1,.05,(e-2)*.16)});for(let e of[-1,1])Ee(i,-4,0,e,.5,2.8,{ring:"silver"});return i}}};function i1(i,t={}){let e={t:0,calm:!1,scale:1,dpr:1,q:"",full:!1,shots:!0},n=new Ro({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Dr,n.toneMappingExposure=1.12,n.shadowMap.type=fc,n.info.autoReset=!1;let s=new Ys,r=new On,o=new Bi(-1,1,1,-1,1,1e3),a=new An;s.add(r);let l=new Lr("#fff",3.9),c=new Lr("#88aaff",1),h=yt(-.6,.62,.2).normalize(),u=yt(1,1,1),d=yt(.12,.12,.13);l.shadow.mapSize.set(2048,2048),l.shadow.bias=-6e-4,s.add(l,l.target,c),c.position.set(.7,-.25,-.9);let f=new ki(1,t.lite?64:96,t.lite?40:64),g=new ki(1.09,64,48),v=new Ir(1.35,2.3,160,1),m=new ki(1,64,32),p=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,t=0.;for(int i=0;i<6;i++){t+=n3(p)*a;p=p*2.03+1.7;a*=.5;}return t;}float rg(vec3 p){float a=.5,t=0.;for(int i=0;i<5;i++){t+=(1.-abs(n3(p)*2.-1.))*a;p=p*2.1+3.1;a*=.5;}return t;}
vec2 wo(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),o=vec3(h3(i+g),h3(i+g+31.),h3(i+g+57.));float d=length(g+o-f);if(d<a){b=a;a=d;}else b=min(b,d);}return vec2(a,b);}`,M=new Ue({side:Sn,depthWrite:!1,uniforms:{a:{value:yt()},b:{value:yt()},c:{value:yt()},sc:{value:yt()},sd:{value:yt()},env:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,c,sc,sd;uniform float env;${p}void main(){vec3 p=normalize(d);vec3 w=p+.35*vec3(fb(p*2.+4.),fb(p*2.+9.),fb(p*2.+14.));float n1=smoothstep(.42,.86,fb(w*2.1)),n2=smoothstep(.45,.85,fb(w*2.9+11.)),du=smoothstep(.44,.72,fb(w*4.2+23.));
 vec3 k=vec3(.004,.006,.012)+a*n1*.62+b*n2*n1*.8+c*pow(n2,2.)*.42;k*=1.-du*.78;float mu=max(0.,dot(p,sd));k+=sc*(pow(mu,mix(7000.,900.,env))*14.+pow(mu,60.)*.22+pow(mu,8.)*.05);
 if(env<.5){for(float s=0.;s<3.;s++){vec3 g=p*(90.+s*85.),i=floor(g);float r=h3(i+s*7.);if(r>.985-.004*s){vec3 o=vec3(h3(i+3.),h3(i+5.),h3(i+8.))*.6+.2;float q=length(fract(g)-o);float m=pow(h3(i+12.),6.)*4.+.25;k+=mix(vec3(.7,.82,1.),vec3(1.,.86,.7),h3(i+20.))*smoothstep(.1,0.,q)*m*(1.-du*.5);}}}
 else{k*=2.2;k+=sc*smoothstep(.86,.97,dot(p,sd))*5.;k+=vec3(.55,.68,.9)*smoothstep(.55,.9,p.y)*.55;k+=b*2.*smoothstep(.8,.97,dot(p,normalize(vec3(.8,.05,-.6))))*2.5;float gb=sin(p.x*8.+1.)*sin(p.y*7.+1.)*sin(p.z*8.+2.);k+=mix(sc,b*3.+.4,.5)*smoothstep(.55,.72,gb)*3.2;k+=vec3(.05,.06,.08);}
 gl_FragColor=vec4(k,1.);}`}),b=new Ys;b.add(new He(new ki(50,32,16),M));let _=new qs(n),I=null,R=new Ue({uniforms:{ty:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform int ty;${p}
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
 gl_FragColor=vec4(k,e);}`}),C=new Ys;C.add(new He(new Ei(2,2),R));let L={};function w(U){if(L[U])return L[U].texture;let A=L[U]=new fn(t.lite?1024:2048,t.lite?512:1024,{type:Pn,generateMipmaps:!0,minFilter:yi,wrapS:Hs,anisotropy:4});return R.uniforms.ty.value=U,n.setRenderTarget(A),n.render(C,a),n.setRenderTarget(null),A.texture}let y=["#ff9a50","#000","#8aff20","#ff70f0","#000","#ff5a10","#000","#000"],D=["#5aa8ff","#ff9a5a","#b0e040","#e070ff","#ffb060","#ff5020","#cfd8e8","#8fa8ff"],V=new Ue({uniforms:{m:{value:null},sd:{value:yt()},sc:{value:yt()},at:{value:new ie},gl:{value:new ie},uT:qn.t},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 n,w;uniform sampler2D m;uniform vec3 sd,sc,at,gl;uniform float uT;void main(){vec2 q=vec2(u.x+uT*.0008,u.y);vec4 k=texture2D(m,q);vec3 v=normalize(cameraPosition-w),N=normalize(n);float l0=dot(k.rgb,vec3(.33)),lx=dot(texture2D(m,q+vec2(.0007,0.)).rgb,vec3(.33)),ly=dot(texture2D(m,q+vec2(0.,.0014)).rgb,vec3(.33));vec3 t=normalize(cross(vec3(0,1,0),N)),b=cross(N,t);vec3 M=normalize(N+(t*(l0-lx)+b*(l0-ly))*1.6);
 float d=dot(M,sd),g=dot(N,sd);float li=smoothstep(-.08,.9,d)*smoothstep(-.2,.12,g);vec3 c=k.rgb*sc*li*1.05;c+=mix(vec3(0.),k.rgb,.012);c+=gl*k.a*k.a*1.3*(1.-.8*li);float f=pow(1.-max(0.,dot(v,N)),3.);c+=at*f*smoothstep(-.25,.6,g)*.55;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),G=new Ue({side:Sn,transparent:!0,depthWrite:!1,blending:Si,uniforms:{sd:V.uniforms.sd,at:V.uniforms.at},vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 n,w;uniform vec3 sd,at;void main(){float f=max(0.,-dot(normalize(cameraPosition-w),normalize(n)));f=pow(smoothstep(0.,.42,f),2.6);gl_FragColor=vec4(at*f*smoothstep(-.35,.6,dot(normalize(n),sd))*.6,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),Y=new Ue({side:In,transparent:!0,depthWrite:!1,uniforms:{sd:V.uniforms.sd,sc:V.uniforms.sc,pc:{value:yt()},pr:{value:1}},vertexShader:"varying vec3 o,w;void main(){o=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 o,w;uniform vec3 sd,sc,pc;uniform float pr;${p}void main(){float r=length(o.xy);float b=n3(vec3(r*26.,0.,0.))*.6+n3(vec3(r*90.,3.,0.))*.4;float a=smoothstep(1.35,1.42,r)*(1.-smoothstep(2.2,2.3,r))*smoothstep(.2,.6,b)*(1.-.9*smoothstep(.02,0.,abs(r-1.86)));vec3 q=pc-w;float s=dot(q,sd);float sh=s>0.?1.:smoothstep(pr*.96,pr*1.02,length(q-sd*s));if(s>0.)sh=smoothstep(pr*.96,pr*1.02,length(q-sd*s));sh=dot(w-pc,sd)>0.?1.:sh;gl_FragColor=vec4(mix(vec3(.2,.13,.07),vec3(.5,.4,.27),b)*sc*(.08+.92*sh),a*.8);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});class tt{constructor(A,N,O){this.n=A,this.c=0;let z=new Ho;z.setAttribute("position",new Me([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),z.setIndex([0,1,2,0,2,3]),this.at=Object.entries(O).map(([mt,X])=>{let j=new kn(new Float32Array(A*X),X);return j.setUsage(Ur),z.setAttribute(mt,j),j}),z.instanceCount=0,this.g=z,this.m=new He(z,N),this.m.frustumCulled=!1,this.m.renderOrder=6,s.add(this.m)}push(...A){if(this.c>=this.n)return;let N=this.c++;this.at.forEach((O,z)=>O.array.set(A[z],N*O.itemSize))}end(){this.g.instanceCount=this.c;for(let A of this.at)A.clearUpdateRanges(),A.addUpdateRange(0,this.c*A.itemSize),A.needsUpdate=!0;this.c=0}}let Z={transparent:!0,depthWrite:!1,blending:pc,blendSrc:mc,blendDst:Mr,blendEquation:_i},at=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>`,W=new tt(t.lite?1200:2400,new Ue({...Z,vertexShader:"attribute vec3 a,b;attribute vec4 c;attribute float w;varying vec4 vc;varying vec2 u;void main(){vc=c;u=vec2(position.x,position.y);vec3 p=mix(a,b,position.y*.5+.5),d=normalize(b-a+1e-5),s=normalize(cross(d,cameraPosition-p));p+=s*position.x*w+d*position.y*w*.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec4 vc;varying vec2 u;void main(){float x=min(1.,abs(u.x));float co=smoothstep(.32,.05,x),h=pow(1.-x,2.4);h*=smoothstep(1.,.85,abs(u.y));vec3 k=vc.rgb*vc.rgb*h*.75+mix(vc.rgb,vec3(1.),.55)*co*1.7;gl_FragColor=vec4(k*vc.a,0.);${at}}`}),{a:3,b:3,c:4,w:1}),st=new tt(t.lite?2200:4600,new Ue({...Z,vertexShader:"attribute vec3 p;attribute vec4 c,q;varying vec4 vc,vq;varying vec2 u;void main(){vc=c;vq=q;u=position.xy;float s=sin(q.y),o=cos(q.y);vec4 v=viewMatrix*vec4(p,1.);v.xy+=mat2(o,s,-s,o)*position.xy*q.x;gl_Position=projectionMatrix*v;}",fragmentShader:`varying vec4 vc,vq;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){float r=length(u);if(r>1.)discard;float a=vc.a;if(vq.z<.5){float g=pow(max(0.,1.-r),2.6);gl_FragColor=vec4(vc.rgb*g*a*1.5,0.);}
 else if(vq.z<2.5){vec2 q=u*1.7+vq.y*9.;float f=n(q)*.55+n(q*2.3+4.)*.3+n(q*5.1)*.15;float d=smoothstep(1.,.15,r+(f-.5)*1.1);if(vq.z<1.5){float t=clamp(d*1.5-vq.w*1.15,0.,1.);vec3 k=mix(vc.rgb*.18,vc.rgb*1.6,smoothstep(.05,.5,t));k=mix(k,vec3(.8,.7,.5)+vc.rgb*.8,smoothstep(.72,1.1,t));gl_FragColor=vec4(k*d*a*(.07+.33*t),d*min(1.,a)*(.35+.4*vq.w));}else{gl_FragColor=vec4(vc.rgb*(.6+f*.7)*d*a*.6,d*a*.6);}}
 else if(vq.z<3.5){float g=smoothstep(.1,0.,abs(r-.85))*a;gl_FragColor=vec4(vc.rgb*g*1.2,0.);}else{float g=exp(-abs(u.x)*22.)*pow(max(0.,1.-abs(u.y)),2.)+exp(-abs(u.y)*22.)*pow(max(0.,1.-abs(u.x)),2.)+pow(max(0.,1.-r),5.);gl_FragColor=vec4(vc.rgb*g*a*1.6,0.);}${at}}`}),{p:3,c:4,q:4}),Rt=[],Ot=[],oe=[],Pt=Math.random,K=(U=1)=>yt(Pt()-.5,Pt()-.5,Pt()-.5).multiplyScalar(U*2),bt=U=>{let A=new ie(U);return[A.r,A.g,A.b]},dt=(U,A,N,O,z,mt,X,j=1,Vt=1)=>{Rt.length<(t.lite?700:2200)&&Rt.push({p:U.clone(),v:A,k:N,s:O,g:z,l:mt,t:0,c:X,a:j,d:Vt,r:Pt()*6.3,w:(Pt()-.5)*1.2})},ut=(U,A)=>oe.push([e.t+U,A]),Ht=(U,A,N,O,z,mt={})=>Ot.push({a:U.clone(),b:A.clone(),c:N,w:O,l:z,t:0,...mt}),ae={Terra:[1,.62,.25],Arida:[1,.72,.28],Acidus:[.55,1,.12],Gemma:[1,.35,.95],Electrum:[.62,.75,1],Vulcania:[1,.36,.06],Procella:[1,.86,.35],Gelida:[.55,.72,1]};function qt(U,A,N,O,z,mt=.14,X=9){let j=U.clone(),Vt=A.clone().sub(U),Et=Vt.length();for(let Zt=1;Zt<=X;Zt++){let Tt=U.clone().addScaledVector(Vt,Zt/X);Zt<X&&Tt.add(K(Et*mt*.5)),Ht(j,Tt,N,O,z,{fl:1}),Pt()<.25&&Zt<X&&Ht(Tt,Tt.clone().add(K(Et*.12)),N,O*.55,z*.7,{fl:1}),j=Tt}}function ge(U,A,N,O=0){let z=Array.isArray(N)?N:ae[N],mt=O?t.lite?14:26:t.lite?4:8;dt(U,yt(),0,A*3.2,A*1.5,.28,z.map(X=>X*.7+.25),1),O&&dt(U,yt(),3,A*.8,A*4.2,.7,z,.4);for(let X=0;X<mt;X++)dt(U.clone().add(K(A*.5)),K(A*(O?1.9:1.2)),1,A*(.5+Pt()*.6),A*(1+Pt()),.5+Pt()*(O?1.3:.5),N==="Terra"||N==="Arida"?[1,.38,.07]:z.map(j=>j*j*1.1+.02),1,.97);if(O)for(let X=0;X<10;X++)dt(U.clone().add(K(A)),K(A*.7),2,A*.8,A*1.6,1.5+Pt()*1.5,N==="Gelida"?[.4,.48,.6]:[.07,.065,.07],.55,.98);for(let X=0;X<mt*1.4;X++){let j=K(1).normalize().multiplyScalar(A*(3+Pt()*6));dt(U,j,0,A*.13,0,.5+Pt()*.8,z,1.6,.985)}}function it(U,A,N,O){dt(U.clone().addScaledVector(A,N*.3),yt(),4,N*2.2,0,.09,[1,.85,.6],1.2),dt(U.clone().addScaledVector(A,N*.4),A.clone().multiplyScalar(N*2),1,N*.4,N*1.4,.28,O,1),dt(U.clone().addScaledVector(A,N*.5),A.clone().multiplyScalar(N*1.4),2,N*.4,N*1.5,.9,[.12,.12,.13],.4)}function xt(U,A,N,O,z,mt){let X=ae[U],j=O.clone().sub(A),Vt=j.length(),Et=j.clone().normalize(),Zt=Tt=>ut(Tt,()=>mt?mt(O):ge(O,z*.45,U));if(U==="Terra"){it(A,N,z*.7,X);let Tt=Vt/(75*Math.max(.5,z));Ht(A,A,X,.13*z,Tt,{sh:[A.clone(),O.clone()],len:2.8*z}),Zt(Tt)}else if(U==="Arida"){for(let Tt=0;Tt<8;Tt++){let re=K(z*1.6);dt(A.clone().add(re),re.multiplyScalar(-2.4),0,z*.16,0,.4,X,1.2)}ut(.32,()=>{Ht(A,O,X,.34*z,.5),Ht(A,O,[1,.95,.7],.12*z,.5),dt(A,yt(),0,z*2.4,0,.5,X,1),Zt(.05)})}else if(U==="Acidus"){let Tt=Vt/(34*Math.max(.5,z));for(let re=0;re<3;re++){let Qe=O.clone().add(K(z*.6));Rt.push({p:A.clone(),v:Qe.clone().sub(A).divideScalar(Tt),k:1,s:z*(.34-re*.07),g:0,l:Tt,t:-re*.05,c:X,a:1.5,d:1,r:0,w:4,tr:1,ts:z})}dt(A,N.clone().multiplyScalar(z*2),2,z*.3,z*1.3,.7,[.18,.32,.03],.6),Zt(Tt)}else if(U==="Gemma")dt(A,yt(),4,z*2.2,0,.35,X,1),ut(.12,()=>{let Tt=A.clone().lerp(O,.55);Ht(A,Tt,[1,.75,1],.16*z,.45),[[1,.3,.4],[1,.85,.3],[.3,1,.7],[.35,.6,1],[.85,.35,1]].forEach((re,Qe)=>Ht(Tt,O.clone().add(yt(0,(Qe-2)*.5*z,(Qe-2)*.35*z)),re,.13*z,.45)),dt(Tt,yt(),4,z*2,0,.4,X,1),Zt(.04)});else if(U==="Electrum")qt(A,O,X,.09*z,.32,.07,20),ut(.07,()=>qt(A,O,X,.06*z,.22,.08,20)),dt(A,yt(),0,z*1.6,0,.2,X,1),Zt(.03),ut(.1,()=>qt(O,O.clone().add(K(z*3)),X,.07*z,.2,.2,6));else if(U==="Vulcania"){for(let Tt=0;Tt<20;Tt++)ut(Tt*.03,()=>{let re=.34+Vt/(40*Math.max(.5,z));dt(A,Et.clone().multiplyScalar(Vt/re*.95).add(K(z*1.1)),1,z*.2,z*(1.5+Pt()),re,[1,.33,.05],.95),Tt%3==0&&dt(A,Et.clone().multiplyScalar(Vt/re).add(K(z*2)),0,z*.12,0,re*1.2,[1,.6,.2],1.6)});Zt(.5)}else if(U==="Procella"){let Tt=Vt/(110*Math.max(.5,z));for(let re=0;re<2;re++)ut(re*.08,()=>{Ht(A,A,X,.14*z,Tt,{sh:[A.clone(),O.clone()],len:3.6*z}),dt(A,yt(),4,z*1.2,0,.08,X,1)});Pt()<.35&&ut(Tt,()=>qt(O.clone().add(yt(0,5*z,0)),O,[.8,.88,1],.1*z,.22,.16,7)),Zt(Tt)}else{let Tt=Vt/(48*Math.max(.5,z));Ht(A,A,[.65,.82,1],.17*z,Tt,{sh:[A.clone(),O.clone()],len:1.5*z});for(let re=0;re<4;re++)dt(A,N.clone().multiplyScalar(z*(1+Pt()*2)).add(K(z*.5)),2,z*.25,z*1.1,.8,[.38,.46,.6],.45);for(let re=0;re<8;re++)ut(Tt*re/8,()=>dt(A.clone().lerp(O,re/8),K(z*.4),0,z*.09,0,.8,[.7,.85,1],1.2));ut(Tt,()=>{for(let re=0;re<5;re++)dt(O,K(z*1.2),2,z*.3,z*1.1,.9,[.45,.54,.7],.5)}),Zt(Tt)}}function P(U){let A=oe.filter(N=>N[0]<=e.t);oe=oe.filter(N=>N[0]>e.t);for(let N of A)N[1]();for(let N of Ot){N.t+=U;let O=N.t/N.l;if(!(O>=1))if(N.sh){let[z,mt]=N.sh,X=z.distanceTo(mt),j=O*X;W.push([...z.clone().lerp(mt,Math.max(0,j-N.len)/X)],[...z.clone().lerp(mt,j/X)],[...N.c,1.5],[N.w])}else{if(N.fl&&!e.calm&&Math.sin(N.t*170)>.82)continue;W.push([...N.a],[...N.b],[...N.c,(1-O)*1.5],[N.w*(N.fl?1:1-.4*O)])}}Ot=Ot.filter(N=>N.t<N.l);for(let N of Rt){if(N.t+=U,N.t<0)continue;let O=N.t/N.l;if(O>=1)continue;N.p.addScaledVector(N.v,U),N.d<1&&N.v.multiplyScalar(Math.pow(N.d,U*60)),N.r+=N.w*U,N.tr&&Pt()<.6&&dt(N.p,K(N.ts*.3),0,N.ts*.16,0,.45,N.c,.8);let z=N.k===2?Math.sin(Math.min(1,O*3)*gt/2)*(1-O):N.k===1?1-O*O:1-O;st.push([N.p.x,N.p.y,N.p.z],[...N.c,N.a*z],[N.s+N.g*O,N.r*(N.k===4?0:1),N.k,O])}Rt=Rt.filter(N=>N.t<N.l)}let ft=Object.fromEntries(Object.entries({Terra:"#58b8ff",Arida:"#ffb050",Acidus:"#8cff28",Gemma:"#ff6fe0",Electrum:"#ffb868",Vulcania:"#ff7020",Procella:"#a8d4ff",Gelida:"#9cc8ff"}).map(([U,A])=>[U,bt(A)])),Lt={},Mt=(U,A)=>((A==="cruiser"||A==="fighter"?ps[U][A]:(n1[U]||{})[A])||ps[U].fighter).call(ps[U]),Wt=U=>Lt[U]||(Lt[U]={mats:ps[U].mats(),geo:{},mother:null});function Ct(U,A){let N=Wt(U);if(N.geo[A])return N.geo[A];Gt.only="flat";let O=Mt(U,A);Gt.only="";let z=new ni;for(let Zt of Object.values(O.P))for(let[Tt,re]of Object.entries(Zt.m))if(Tt!=="plume")for(let Qe of re){Qe.g.computeBoundingBox();let sn=Qe.g.boundingBox.clone();sn.min.add(yt(...Zt.pivot)),sn.max.add(yt(...Zt.pivot)),z.union(sn)}let mt=z.getSize(yt()),X=Math.max(mt.x,mt.z*.82),j=O.flat(),Vt=O.flat(X*.13),Et=(z.max.x+z.min.x)/2;return N.geo[A]={mid:j,lo:Object.keys(Vt).length?Vt:j,k:1/X,cx:Et,eng:O.eng,h:z.max.y/X}}let T=new Set;class S{constructor(A,N){this.rc=A,this.ty=N,this.M=Wt(A),this.G=Ct(A,N),this.cap=0,this.n=0,this.lod="",this.im=[],this.grow(N==="fighter"||N==="drone"?48:16)}grow(A){this.cap=A;for(let mt of this.im)r.remove(mt),mt.dispose();this.im=[];let N=this.bl,O=this.sd;this.bl=new kn(new Float32Array(A),1),this.sd=new kn(new Float32Array(A),1),N&&(this.bl.array.set(N.array),this.sd.array.set(O.array)),this.bl.setUsage(Ur),this.sd.setUsage(Ur);let z=this.mx;this.mx=new kn(new Float32Array(A*16),16),z&&this.mx.array.set(z.array),this.mx.setUsage(Ur),this.w={};for(let mt of["mid","lo"])this.w[mt]=Object.fromEntries(Object.entries(this.G[mt]).map(([X,j])=>{let Vt=new $e;for(let Et in j.attributes)Vt.setAttribute(Et,j.attributes[Et]);return Vt.setAttribute("iBlow",this.bl),Vt.setAttribute("iSeed",this.sd),[X,Vt]}));for(let mt of Object.keys(this.G.mid)){let X=new Zs(this.w.mid[mt],this.M.mats[mt],1);X.instanceMatrix=this.mx,X.frustumCulled=!1,X.count=0,X.userData.mn=mt,mt==="plume"&&(X.renderOrder=4),X.castShadow=mt!=="plume",X.receiveShadow=mt!=="plume",r.add(X),this.im.push(X)}this.lod=""}push(A,N,O){this.n>=this.cap&&this.grow(this.cap*2),A.toArray(this.mx.array,this.n*16),this.bl.array[this.n]=N,this.sd.array[this.n]=O,this.n++}end(A){if(A!==this.lod){this.lod=A;for(let O of this.im){let z=this.w[A][O.userData.mn];O.userData.off=!z,z&&(O.geometry=z)}}let N=this.n;for(let O of this.im)O.count=O.userData.off?0:N,O.visible=O.count>0;if(N)for(let O of[this.mx,this.bl,this.sd])O.clearUpdateRanges(),O.addUpdateRange(0,N*O.itemSize),O.needsUpdate=!0;this.n=0}free(){for(let A of this.im)r.remove(A),A.dispose();for(let A of Object.values(this.w))for(let N of Object.values(A))N.dispose()}}function q(U){if(U.isShaderMaterial){let N=U.clone();return N.uniforms.uT=qn.t,N}let A=new Pr;return A.copy(U),A.userData={u:{...U.userData.u,uBlow:{value:0}}},A.onBeforeCompile=N=>{U.onBeforeCompile(N),Object.assign(N.uniforms,A.userData.u)},A.customProgramCacheKey=U.customProgramCacheKey,A}function rt(U){let A=Wt(U);if(!A.mother){let N=ps[U].mother();A.mother={kit:N,src:N.build(A.mats,!t.lite)}}return A.mother}let pt=11.4;function ot(U){let A=rt(U),N=new On,O=A.src.userData.parts.map(mt=>{let X=mt.g.clone();return X.position.copy(mt.g.position),N.add(X),{g:X,anim:mt.anim}}),z={};return N.traverse(mt=>{if(mt.isMesh){let X=mt.material;mt.material=z[X.uuid]||(z[X.uuid]=q(X)),X.isShaderMaterial&&(mt.renderOrder=4)}}),N.scale.setScalar(pt),r.add(N),{g:N,parts:O,rc:U,kit:A.kit,mats:Object.values(z),alert:0,aim:-gt/2,s:pt,ty:"mother",dead:0,ghost:0}}let $t=(U,A)=>U.g.localToWorld(yt(...A));function Ut(U,A){for(let N of U.mats){let O=N.isShaderMaterial?N.uniforms:N.userData.u;O.uBlow&&(O.uBlow.value=A)}}function Xt(U,A){if(U.ghost!==A){U.ghost=A;for(let N of U.mats)N.isShaderMaterial||(N.transparent=!!A,N.opacity=A?.24:1,N.depthWrite=!A,N.needsUpdate=!0);U.g.traverse(N=>{N.isMesh&&(N.castShadow=!A&&!N.material.isShaderMaterial)})}}let Ie={Terra:[[.6,.8,1],.05,10,0],Arida:[[1,.75,.4],.085,90,.4],Acidus:[[.6,1,.15],.13,44,-.5],Gemma:[[1,.6,1],.12,34,0],Electrum:[[1,.8,.5],.07,18,0],Vulcania:[[1,.42,.08],.12,80,1.4],Procella:[[.8,.87,1],.08,44,0],Gelida:[[.85,.92,1],.085,100,-.35]};function St(U,A){let[N,O,z,mt]=Ie[U.rc],X=U.s,j=U.g.position,Vt=t.lite?z*.4:z;for(let Et=0;Et<Vt;Et++){let Zt=Et*2.39996+A*(.12+Oe(Et,1,1)*.2),Tt=(A*.09*(1+Oe(Et,2,1))+Oe(Et,3,1))%1,re=(U.rc==="Vulcania"?2+Tt*8:5.5+Oe(Et,4,1)*6)*X,Qe=(U.rc==="Vulcania"?3+Tt*7:(Oe(Et,5,1)-.5)*5+mt*(Tt-.5)*6)*X,sn=Math.sin(Tt*gt)*(.5+.5*Math.sin(A*3+Et));st.push([j.x+Math.cos(Zt)*re,j.y+Qe,j.z+Math.sin(Zt)*re],[...N,sn*1.3],[O*X*(1.2+Oe(Et,6,1)),0,U.rc==="Gemma"&&Et%4===0?4:0,0])}}function Jt(U,A,N){if(e.calm)return;let O=U.kit.arcs,z=U.s;if(U.rc==="Electrum"&&O.length&&Pt()<N*9){let mt=Vt=>Array.isArray(Vt)?$t(U,Vt):(()=>{let Et=Vt.a-A*Vt.w;return $t(U,[Math.cos(Et)*Vt.R,Vt.y,Math.sin(Et)*Vt.R])})(),X=Pt()*O.length|0,j=X===0?1+(Pt()*(O.length-1)|0):0;qt(mt(O[X]),mt(O[j]),[.6,.74,1],.18*z,.2,.13,12)}if(U.rc==="Procella"){let mt=U.storm===void 0?U.storm=U.mats.find(X=>X.uniforms&&X.uniforms.uFlash)||null:U.storm;if(mt){let X=mt.uniforms.uFlash;if(X.value*=Math.exp(-N*7),Pt()<N*.8){X.value=1.6;let j=Pt()*pe;qt($t(U,[Math.cos(j)*5,.3,Math.sin(j)*5]),$t(U,[Math.cos(j+.9)*9,.2,Math.sin(j+.9)*9]),[.85,.9,1],.14*z,.24,.17,10)}}}}function ue(U){let A=new On,N=V.clone(),O=N.uniforms;O.uT=qn.t,O.m.value=w(U),O.at.value=new ie(D[U]),O.gl.value=new ie(y[U]),O.sd.value=h,O.sc.value=u;let z=G.clone();if(z.uniforms.sd.value=h,z.uniforms.at.value=O.at.value,A.add(new He(f,N),new He(g,z)),A.children[1].renderOrder=1,U===4){let mt=Y.clone();mt.uniforms.sd.value=h,mt.uniforms.sc.value=u;let X=new He(v,mt);X.rotation.set(-1.15,.3,0),X.renderOrder=2,A.add(X),A.userData.ring=mt}return A.userData.m=N,A}let fe=null,Kt={};function Pe(U){if(!fe){let mt=cn("moon",()=>hi((j,Vt,Et)=>{let Zt=nn(j,Vt,8,201,5),Tt=nn(j,Vt,48,202,2),re=0;for(let[sn,ln]of[[5,203],[11,207]]){let Ye=Ti(j,Vt,sn,ln)[0]*(sn>5?1.5:1.15);re+=Ye<.36?-(1-Math.pow(Ye/.36,2))*.9:Ye<.5?.35*(1-(Ye-.36)/.14):0}Et.h=Zt*1.4+re+Tt*.2;let Qe=.62+Zt*.5+re*.16;Et.c=[.36*Qe,.335*Qe,.31*Qe],Et.ro=.94,Et.me=0},2.6)),X=cn("gold",()=>hi((j,Vt,Et)=>{let Zt=nn(j,Vt,8,211,5),[Tt,re]=Ti(j+(Zt-.5)*.1,Vt,9,212),Qe=nn(j,Vt,40,213,2),sn=an(.55,.72,Zt+(Qe-.5)*.3);Et.h=Zt*1.5+sn*.5+(re-Tt)*.3;let ln=.6+Zt*.6;Et.c=sn>.4?[.95*ln,.66*ln,.22*ln]:[.33*ln,.25*ln,.17*ln],Et.ro=sn>.4?.3:.88,Et.me=sn>.4?1:.1},2.6));fe=[Ce({...mt,roughness:1,rim:[.05,.07,.1]}),Ce({...X,metalness:1,roughness:1,inn:ir(214,5,.07),innCol:[1,.55,.08],innHot:[1,.8,.4],innScale:.02,innDepth:3,innAmt:.32,rim:[.22,.13,.03]})]}let A=U.rich>1,N=new Gt(.02);N.add("m",Je(1,t.lite?4:6,A?.16:.13,A?2.2:1.7,Math.round(U.seed)%97,{smooth:!0}),{uv:.55});let O=new He(Object.values(N.flat())[0],fe[A?1:0]);O.castShadow=O.receiveShadow=!0;let z=new On;return z.add(O),z.userData.me=O,r.add(z),z}let _e=null;function Ge(U){if(!_e){Gt.only="flat";let O=new Gt(.35);O.add("steel",se(1.42,.07,8,60)),O.add("steel",se(1.42,.035,6,60),{p:[0,.16,0]});for(let z=0;z<6;z++){let mt=z*pe/6,X=Math.cos(mt),j=Math.sin(mt);z%2?(O.add("steel",he(.34,.2,.3),{p:[X*1.42,0,j*1.42],r:[0,-mt,0]}),O.add("steel",ce(.05,.08,.3,8),{p:[X*1.42,.22,j*1.42]}),O.add("lit",At(.05,8,6),{p:[X*1.42,.4,j*1.42]})):(O.add("steel",he(.52,.34,.5,.2),{p:[X*1.44,.02,j*1.44],r:[0,-mt,0]}),O.add("win",le(.54,.09,.36),{p:[X*1.44,.06,j*1.44],r:[0,-mt,0]}),O.add("steel",ce(.13,.17,.16,12),{p:[X*1.44,.26,j*1.44]}),O.add("lit",ce(.09,.09,.04,12),{p:[X*1.44,.36,j*1.44]}),O.add("steel",Se(.03,.03,.42,6),{p:[X*1.14,0,j*1.14],r:[0,-mt,0]}))}Gt.only="",_e=O.flat()}let A=new On,N=Ln(U,3.2);for(let[O,z]of Object.entries(_e)){let mt=new He(z,O==="lit"?N:O==="win"?ht():et());mt.castShadow=mt.receiveShadow=!0,A.add(mt)}return r.add(A),A}let B=null,Nt=null,et=()=>B||(B=Ce({...cn("mech2",()=>Xi({seed:78,min:18,base:[.46,.49,.53],vary:.2,seam:.35,me:.7,ro:.45,wear:.4})),metalness:1,roughness:1})),ht=()=>Nt||(Nt=Ce({...cn("tW",()=>ea({seed:5,col:[1,.86,.6],lit:.55})),emissive:"#fff",emissiveIntensity:2.4,metalness:1,roughness:1})),Bt=null,zt=null;function ye(){if(!Bt){Gt.only="flat";let A=new Gt(.25),N=ve(140);for(let O=0;O<3;O++)for(let z=0;z<7;z++)A.add("ice",me(1.4+N()*1.8,.34+N()*.2,N,6,.3),{p:[(N()-.5)*.9,-.2,(O-1)*1.8+(N()-.5)*1.5],r:Xn((N()-.5)*.6,1,(N()-.5)*.6)});Gt.only="",Bt=A.flat().ice,zt=Wt("Gelida").mats.iceM}let U=new He(Bt,zt);return U.castShadow=!0,r.add(U),U}let Ke=new Ue({transparent:!0,depthWrite:!1,uniforms:{uT:qn.t},side:In,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT;${p}
 void main(){float r=length(p),a=atan(p.y,p.x);if(r>1.)discard;float s=a*1.+5./(r+.18)-uT*(.9/(r+.25));float d=fb(vec3(cos(s)*r*5.,sin(s)*r*5.,r*3.));d*=smoothstep(1.,.55,r)*smoothstep(.27,.36,r);float dop=.65+.55*cos(a-.6);vec3 k=mix(vec3(.9,.28,.95),vec3(1.,.62,.22),smoothstep(.75,.4,r));k=mix(k,vec3(1.,.95,.85),smoothstep(.45,.3,r));vec3 c=k*pow(d,1.5)*5.*dop;c+=vec3(1.,.86,.7)*2.6*exp(-pow((r-.3)*46.,2.))*(.6+.4*dop);float hole=smoothstep(.305,.285,r);float al=max(hole,min(1.,d*1.5));gl_FragColor=vec4(c*(1.-hole),al*smoothstep(1.,.8,r));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),gn=new Ue({transparent:!0,depthWrite:!1,blending:Si,uniforms:{uT:qn.t,c:{value:new ie},k:{value:1}},vertexShader:"varying vec3 n,o;void main(){o=normalize(position);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 n,o;uniform vec3 c;uniform float k,uT;void main(){float f=pow(1.-abs(n.z),2.4);vec2 q=vec2(atan(o.z,o.x)*6.,asin(clamp(o.y,-1.,1.))*7.);q.x+=mod(floor(q.y),2.)*.5;vec2 g=abs(fract(q)-.5);float l=smoothstep(.42,.5,max(g.x,g.y));float w=.5+.5*sin(o.y*9.-uT*3.);gl_FragColor=vec4(c*(f*1.1+l*.16*w+.035)*k,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),Be=U=>new Ue({transparent:!0,depthWrite:!1,blending:U?Si:Ni,uniforms:{uT:qn.t},vertexShader:"attribute vec4 c;attribute vec2 k;varying vec4 vc;varying vec2 p,vk;void main(){vc=c;vk=k;p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vc;varying vec2 p,vk;uniform float uT;${p}void main(){float r=length(p);if(r>1.)discard;float a;vec3 c=vc.rgb;
 if(vk.x<.5){a=smoothstep(.93,.965,r)*smoothstep(1.,.975,r)*.8+.2*vk.y*smoothstep(1.,.1,r);}
 else if(vk.x<1.5){vec2 q=p*vk.y;float n=fb(vec3(q*2.2,uT*.12)),v=pow(1.-abs(n*2.-1.),5.);a=smoothstep(1.,.45,r+(n-.5)*.7);c=mix(vec3(.04,.01,.004),c*(1.+2.*v)+vec3(1.,.42,.08)*v*v*1.3,clamp(v*1.4+.25*n,0.,1.));}
 else if(vk.x<2.5){float n=fb(vec3(p*2.4+vec2(uT*.05,0.),uT*.09));a=smoothstep(1.,.3,r+(n-.5)*.9)*(.35+n);c*=.5+n;}
 else{float an=atan(p.y,p.x)+uT*vk.y+4.*r;float n=fb(vec3(cos(an)*r*3.4,sin(an)*r*3.4,uT*.1));a=smoothstep(1.,.5,r)*smoothstep(.0,.25,r)*smoothstep(.34,.75,n);c*=.45+n;}
 gl_FragColor=vec4(c,a*vc.a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});class Dn{constructor(A,N,O){let z=new Ei(2,2).rotateX(-gt/2);this.n=A,this.i=0,this.c=new kn(new Float32Array(A*4),4),this.k=new kn(new Float32Array(A*2),2),z.setAttribute("c",this.c),z.setAttribute("k",this.k),this.m=new Zs(z,Be(N),A),this.m.frustumCulled=!1,this.m.renderOrder=O,r.add(this.m)}push(A,N,O,z,mt,X,j=0,Vt=1){if(this.i>=this.n)return;let Et=this.i++,Zt=this.m.instanceMatrix.array,Tt=Et*16;Zt.fill(0,Tt,Tt+16),Zt[Tt]=z,Zt[Tt+5]=1,Zt[Tt+10]=z,Zt[Tt+15]=1,Zt[Tt+12]=A,Zt[Tt+13]=N,Zt[Tt+14]=O,this.c.array.set([mt[0],mt[1],mt[2],X],Et*4),this.k.array[Et*2]=j,this.k.array[Et*2+1]=Vt}end(){this.m.count=this.i,this.m.visible=this.i>0,this.m.instanceMatrix.needsUpdate=this.c.needsUpdate=this.k.needsUpdate=!0,this.i=0}}let Rn=new Dn(1200,!0,2),qi=new Dn(60,!1,1),Ai=new Oo(1,0).toNonIndexed();Ai.setAttribute("piece",new dn(new Float32Array(Ai.attributes.position.count*4),4));{let U=t.lite?120:400;Ai.setAttribute("iBlow",new kn(new Float32Array(U),1)),Ai.setAttribute("iSeed",new kn(new Float32Array(U),1))}let Un=new Zs(Ai,et(),t.lite?120:400);Un.frustumCulled=!1,r.add(Un);let ui=0,or=new fn(t.lite?1280:2560,t.lite?800:1600,{type:Pn}),Yi=new He(new Ei(2,2),new Ue({depthTest:!1,depthWrite:!1,uniforms:{m:{value:or.texture},o:{value:new Ze},p:{value:new Ze}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D m;uniform vec4 o,p;float h(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
 float st(vec2 q,float d,float w){vec2 i=floor(q),f=fract(q)-.5;float r=h(i);vec2 j=vec2(h(i+7.),h(i+19.))*.7-.35;return step(d,r)*smoothstep(w,.0,length(f-j))*(.3+pow(h(i+3.),3.)*1.8);}
 void main(){vec3 c=texture2D(m,vec2(.5)+(u-.5)*o.zw+o.xy).rgb;vec2 px=(u-.5)*p.zw;c+=vec3(.75,.85,1.)*st(px/64.+p.xy*.35,.8,.022)*.8;c+=vec3(1.,.92,.8)*st(px/110.+p.xy*.7+9.,.84,.016)*1.1;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));Yi.frustumCulled=!1,Yi.renderOrder=-10,s.add(Yi);let Zi="";function Or(U,A){if(Zi===U)return;Zi=U;let N=M.uniforms,O=A.neb.map(j=>j.map(Vt=>Math.pow(Vt/255,1.5)*.62)),z=A.sun.map(j=>Math.pow(j/255,1.6));N.a.value.set(...O[0]),N.b.value.set(...O[1]),N.c.value.set(...O[2]),N.sc.value.set(...z),N.sd.value.copy(h),N.env.value=1,I&&I.dispose(),I=_.fromScene(b,.015,.1,100),s.environment=I.texture,s.environmentIntensity=.72,N.env.value=0,N.sc.value.multiplyScalar(.075);let mt=new An(74,1.6,.1,100),X=n.toneMapping;mt.position.set(0,0,0),mt.lookAt(.35+A.sx*.5,-.25-A.sy*.2,-1),N.sd.value.copy(yt((A.sx-.5)*1.5,(.5-A.sy)*.95,-1).normalize().applyQuaternion(mt.quaternion)),n.toneMapping=ci,n.setRenderTarget(or),n.render(b,mt),n.setRenderTarget(null),n.toneMapping=X,l.color.setRGB(...z),u.set(...z),c.color.setRGB(...O[1].map(j=>j*1.4+.3))}let ee=null,$i={},ar={},ms=U=>ar[U]||(ar[U]=U.split(",").map(A=>Math.pow(A/255,2.2))),ra=(U,A)=>$i[U+A]||($i[U+A]=new S(U,A));function Br(){if(ee){for(let U of ee.ms)U&&(r.remove(U.g),U.mats.forEach(A=>A.dispose()));for(let U of ee.pl)r.remove(U);for(let U of ee.moon)r.remove(U);for(let U of ee.col.values())r.remove(U);for(let U of ee.wall.values())r.remove(U);for(let U of[...ee.hole,ee.rock,...ee.sh])U&&r.remove(U);Rt=[],Ot=[],oe=[],ee=null}}function E(U){Br(),ee={G:U,byCol:{},ms:[],pl:[],moon:[],col:new Map,wall:new Map,hole:[],sh:[],rock:null,known:new Map,wreck:[],team:[]};for(let A of U.worlds){let N=ue(ps[A.race].planet);N.userData.w=A,r.add(N),ee.pl.push(N),ee.ms.push(ot(A.race));let O=new ie(A.col);ee.team.push([O.r,O.g,O.b]),ee.byCol[H(A.col)]=A.race}for(let A of U.mines)ee.moon.push(Pe(A))}let H=U=>{let A=parseInt(U.slice(1),16);return`${A>>16},${A>>8&255},${A&255}`};function Q(U,A,N,O,z,mt,X){let j=X?6:3.2,Vt=6,Et=yt(A,Vt,N),Zt=yt(O,Vt,z),Tt=ae[U],re=Zt.clone().sub(Et),Qe=re.length()||1,sn=re.clone().divideScalar(Qe),ln=wn(Qe/1500,.1,.26);if(U==="Terra")Ht(Et,Et,Tt,.2*j,ln,{sh:[Et,Zt],len:4.5*j}),dt(Et,yt(),4,j*2.4,0,.09,[1,.85,.6],1.2),t.lite||dt(Et,sn.clone().multiplyScalar(j*4),2,j*.7,j*2,.7,[.12,.12,.13],.35);else if(U==="Arida")Ht(Et,Zt,Tt,.42*j,.34),Ht(Et,Zt,[1,.95,.7],.16*j,.34),dt(Et,yt(),0,j*2.6,0,.34,Tt,1);else if(U==="Acidus")for(let Ye=0;Ye<2;Ye++)Rt.push({p:Et.clone(),v:Zt.clone().add(K(j)).sub(Et).divideScalar(ln),k:1,s:j*(.62-Ye*.14),g:0,l:ln,t:-Ye*.04,c:Tt,a:1.6,d:1,r:0,w:4,tr:1,ts:j*1.2});else if(U==="Gemma"){let Ye=Et.clone().lerp(Zt,.55);Ht(Et,Ye,[1,.75,1],.24*j,.32),[[1,.3,.4],[1,.85,.3],[.35,.6,1]].forEach((Ji,gs)=>Ht(Ye,Zt.clone().add(yt(0,(gs-1)*j,(gs-1)*j*1.1)),Ji,.2*j,.32)),dt(Ye,yt(),4,j*2.2,0,.3,Tt,1)}else if(U==="Electrum")qt(Et,Zt,Tt,.13*j,.24,.07,9),dt(Et,yt(),0,j*1.8,0,.16,Tt,1);else if(U==="Vulcania")for(let Ye=0;Ye<(t.lite?3:6);Ye++)dt(Et,sn.clone().multiplyScalar(Qe/ln*.9).add(K(j*4)),1,j*.4,j*2.2,ln+Pt()*.12,[1,.33,.05],.95);else U==="Procella"?(Ht(Et,Et,Tt,.22*j,ln,{sh:[Et,Zt],len:5.5*j}),dt(Et,yt(),4,j*1.6,0,.08,Tt,1),Pt()<.12&&ut(ln,()=>qt(Zt.clone().add(yt(0,16*j,0)),Zt,[.8,.88,1],.14*j,.22,.16,7))):(Ht(Et,Et,[.65,.82,1],.27*j,ln,{sh:[Et,Zt],len:3*j}),ut(ln,()=>{for(let Ye=0;Ye<2;Ye++)dt(Zt,K(j*3),2,j*.6,j*2,.7,[.45,.54,.7],.45)}))}let $=new Ve,k=new Xe,wt=new on,Dt=yt(),Qt=yt(),kt=(U,A,N,O)=>A>U.x0-O&&A<U.x1+O&&N>U.y0-O&&N<U.y1+O;function xe(U,A,N,O){let z=U.view,mt=A.z,X=A.hooks,j=t.lite,Vt=1/Math.tan(A.el),Et=ee.team,Zt=0;ee.pl.forEach(x=>{let nt=x.userData.w,vt=nt.planet.r,J=vt*1.35+90;x.visible=kt(z,nt.planet.x,nt.planet.y,vt*2.4),x.position.set(nt.planet.x,-J,nt.planet.y-J*Vt),x.scale.setScalar(vt),x.rotation.set(-.8,2.2+O*.004,.22,"XZY"),x.userData.ring&&(x.userData.ring.uniforms.pc.value.copy(x.position),x.userData.ring.uniforms.pr.value=vt),x.userData.m.uniforms.sc.value=nt.alive?u:d}),U.mines.forEach((x,nt)=>{let vt=ee.moon[nt],J=x.r+34;if(vt.visible=kt(z,x.x,x.y,x.r*2),!vt.visible)return;if(vt.position.set(x.x,-J,x.y-J*Vt),vt.scale.setScalar(x.r*1.06),vt.userData.me.rotation.set(.3+nt,x.rot,.2),x.rich>1&&st.push([x.x,-J,x.y-J*Vt],[1,.62,.2,.16+.04*Math.sin(O*1.5)],[x.r*3,0,0,0]),x.owner!=null){let Re=Et[x.owner];st.push([x.x,-J,x.y-J*Vt],[...Re,.2+.06*Math.sin(O*3)],[x.r*2.1,0,0,0])}let lt=X.colOf(x),jt=ee.col.get(x);if(lt){(!jt||jt.userData.w!==lt.w)&&(jt&&r.remove(jt),jt=Ge(U.worlds[lt.w].col),jt.userData.w=lt.w,ee.col.set(x,jt));let Re=wn(lt.bt/X.colTime);jt.position.copy(vt.position),jt.scale.setScalar(x.r*(.4+.6*Re)),jt.rotation.set(.22,-O*.25,0)}else jt&&(r.remove(jt),ee.col.delete(x))});for(let x of U.worlds){if(!x.alive||!X.vis(x.ms)||X.cloaked(x.ms)&&!U.demo&&X.foe(x.i,0))continue;let nt=Et[x.i],vt=[x.planet];for(let J of U.mines)J.owner===x.i&&vt.push(J);for(let J of vt){let lt=x.ms,jt=Math.hypot(J.x-lt.x,J.y-lt.y);if(!kt(z,(J.x+lt.x)/2,(J.y+lt.y)/2,jt/2+50))continue;W.push([J.x,-30,J.y],[lt.x,-30,lt.y],[...nt,.1],[5/Math.sqrt(mt)]);let Re=Math.max(2,Math.floor(jt/200));for(let ze=0;ze<Re;ze++){let je=(O*.22+ze/Re)%1;st.push([J.x+(lt.x-J.x)*je,-28,J.y+(lt.y-J.y)*je],[...nt,.5],[7/Math.sqrt(mt),0,0,0])}}}ee.ms.forEach((x,nt)=>{let vt=U.worlds[nt],J=vt.ms,lt=vt.alive&&X.vis(J)&&kt(z,J.x,J.y,320);if(!vt.alive&&!x.dead)if(x.dead=.001,!x.g.visible||O<2)x.dead=9;else{let Fe=yt(J.x,20,J.y);for(let xn=0;xn<5;xn++)ut(xn*.12,()=>ge(Fe.clone().add(K(80)),34,x.rc));for(let xn=0;xn<16;xn++)ut(.3+xn*.05,()=>dt(Fe.clone().add(K(95)),K(40),1,42,60,.9+Pt()*.8,ae[x.rc],1,.97));ut(.45,()=>ge(Fe,86,x.rc,1))}if(x.dead){x.dead+=N;let Fe=wn((x.dead-.4)/3.4);lt=Fe<1,lt&&Ut(x,Math.max(.001,Fe))}if(x.g.visible=lt,!lt)return;let jt=O*.25+nt*1.7,Re=X.cloaked(J)&&!U.demo&&!x.dead;Xt(x,Re?1:0),x.g.position.set(J.x,Math.sin(jt*.9)*4,J.y),x.g.rotation.set(Math.sin(jt*.8)*.025,-J.f,Math.sin(jt*.53)*.03),J.hit>0&&(x.alert=1),x.alert=Math.max(0,x.alert-N*.5),x.g.updateMatrixWorld();for(let Fe of x.parts)Fe.anim&&Fe.anim(Fe.g,O,x);if(x.dead)return;if(!Re){Jt(x,O,N),mt>.22&&St(x,O);for(let[Fe,xn,oa,yn,Kn]of x.kit.eng){let si=$t(x,[Fe+(Kn?0:-yn*.6),xn,oa]);st.push([si.x,si.y,si.z],[...Kn?[1,.35,.06]:ft[x.rc],(Kn?.5:.6)*(J.moving||Kn?1.3:.6)],[yn*x.s*(Kn?2.6:3.4),0,0,0]),x.rc==="Vulcania"&&Pt()<N*4&&dt(si,yt((Pt()-.5)*20,26,(Pt()-.5)*20),2,9,20,1.6,[.1,.08,.08],.45)}}vt.tier>=4&&(st.push([J.x,-190,J.y-190*Vt],[1,.7,.3,.34+.08*Math.sin(O*1.6)],[250,0,0,0]),st.push([J.x,-190,J.y-190*Vt],[1,.8,.5,.4],[300,0,4,0]));let ze=J.shieldT>0,je=ee.sh[nt];if(ze){if(!je){let Fe=gn.clone();Fe.uniforms.uT=qn.t,Fe.uniforms.c.value=new ie(vt.col),je=ee.sh[nt]=new He(m,Fe),je.renderOrder=5,r.add(je)}je.position.set(J.x,0,J.y),je.scale.set(X.shR,X.shR*.7,X.shR),je.material.uniforms.k.value=wn(J.shieldT/2,.15,1)}je&&(je.visible=ze),J.heal&&W.push([J.x,30,J.y],[J.heal.x,5,J.heal.y],[.2,1,.5,.4+.2*Math.sin(O*10)],[4/Math.sqrt(mt)])});let Tt=ee.known,re=ee.stamp=(ee.stamp||0)+1,Qe=!j||mt>.5;for(let x of U.ships){let nt=Tt.get(x);nt||(nt={b:0,r:0,ph:x.id*2.39%pe,h:x.h},Tt.set(x,nt)),nt.m=re,nt.x=x.x,nt.y=x.y;let vt=kt(z,x.x,x.y,60)&&X.vis(x);nt.on=vt;let J=X.U[x.type],lt=J.len;{let Mn=x.h-nt.h;Mn=Math.atan2(Math.sin(Mn),Math.cos(Mn)),nt.h=x.h,nt.b+=((N>0?wn(-Mn/N*.45,-1,1):0)*(lt<20?1:.28)-nt.b)*Math.min(1,N*6)}if(!vt)continue;let jt=U.worlds[x.w].race,Re=ra(jt,x.type),ze=lt*mt,je=(J.uniq?1.16:lt<20?1.6:1.45)*Math.max(1,8.5/ze),Fe=Re.G.k*lt*je,xn=(x.moving?1:.32)*(U.worlds[x.w].sq[x.sq]&&U.worlds[x.w].sq[x.sq].burnT>0?1.6:1),oa=X.cloaked(x)&&!U.demo,yn=Math.sin(O*(lt<20?1.6:.7)+nt.ph)*lt*.05;wt.set(nt.b+Math.sin(O*.8+nt.ph)*.03,-x.h,0,"YXZ"),k.setFromEuler(wt);let Kn=Math.cos(x.h),si=Math.sin(x.h),aa=Re.G.cx*Fe;if(Dt.set(x.x-Kn*aa,yn,x.y-si*aa),Qt.setScalar(Fe),$.compose(Dt,k,Qt),nt.F=Re,nt.K=Fe,(nt.M||(nt.M=new Ve)).copy($),nt.L=lt,nt.rc=jt,oa){st.push([x.x,yn,x.y],[...Et[x.w],.35+.1*Math.sin(O*6+x.x*.01)],[lt*.6,0,0,0]),Rn.push(x.x,-lt*.3,x.y,lt*.7*je,Et[x.w],.5);continue}if(Re.push($,-wn(1-xn/1.6,0,.9),nt.ph),Rn.push(x.x,-1,x.y,lt*(.62+(ze<14?.1:0))*je,Et[x.w],ze<16?.6:ze>70?.1:ze>34?.16:.28),ze>11&&Qe)for(let Mn of Re.G.eng){if(Mn[4]&&ze<40)continue;let Nc=(Mn[0]-Mn[3]*.6)*Fe-aa,Fc=Mn[2]*Fe;st.push([x.x+Kn*Nc-si*Fc,yn+Mn[1]*Fe,x.y+si*Nc+Kn*Fc],[...Mn[4]?[1,.35,.06]:ft[jt],(Mn[4]?.45:.85)*Math.min(1.2,xn)],[Mn[3]*Fe*(Mn[4]?2.2:3.1),0,0,0])}if(x.hit>0&&st.push([x.x,yn+lt*.1,x.y],[1,.8,.55,x.hit*1.6],[lt*.55,0,0,0]),(x.shHit>0||x.shield>0)&&st.push([x.x,yn,x.y],[...Et[x.w],.6],[lt*.9,0,3,0]),x.aim>0){let Mn=1-x.aim/(x.aim0||.75);st.push([x.x+Kn*lt*.6,yn+2,x.y+si*lt*.6],[...ae[jt],.4+Mn],[lt*(.2+.7*Mn),0,0,0])}x.shockT>0&&!e.calm&&Pt()<N*14&&qt(yt(x.x-lt*.4,yn,x.y),yt(x.x+lt*.4,yn+4,x.y),[.6,.8,1],1.1,.1,.3,4),x.frozT>0&&st.push([x.x,yn,x.y],[.5,.75,1,.6],[lt*.9,0,0,0]),x.empT>0&&Pt()<.4&&st.push([x.x+(Pt()-.5)*lt,yn+4,x.y+(Pt()-.5)*lt],[.4,.8,1,.8],[lt*.3,0,4,0]),x.acid>0&&st.push([x.x,yn+2,x.y],[.4,1,.1,.32],[lt*.5,0,0,0]),(x.slowT>0||x.gasT>0)&&st.push([x.x,yn,x.y],[.4,.6,.9,.25],[lt*.55,0,0,0]),x.boostT>0&&st.push([x.x-Kn*lt*.7,yn,x.y-si*lt*.7],[1,.7,.25,.8],[lt*.6,0,0,0]),ze>16&&x.hp<J.hp*.45&&Pt()<N*3&&dt(yt(x.x,yn+3,x.y),yt((Pt()-.5)*10,10,(Pt()-.5)*10),Pt()<.4?1:2,lt*.14,lt*.4,1.1,Pt()<.4?[1,.4,.08]:[.06,.06,.065],.6)}for(let[x,nt]of Tt)nt.m!==re&&(Tt.delete(x),nt.on&&nt.F&&x.hp<=0&&ee.wreck.length<(j?40:140)&&ee.wreck.push({k:nt,t:0,l:nt.L>50?2.6:nt.L>25?1.9:1.1,ph:nt.ph,vx:Math.cos(x.h)*20,vy:Math.sin(x.h)*20,h:x.h}));ee.wreck=ee.wreck.filter(x=>{x.t+=N;let nt=x.t/x.l;return nt>=1?!1:(Dt.setFromMatrixPosition(x.k.M),Dt.x+=x.vx*x.t,Dt.z+=x.vy*x.t,k.setFromRotationMatrix($.extractRotation(x.k.M)),Qt.setScalar(x.k.K),$.compose(Dt,k,Qt),x.k.F.push($,.03+nt*.95,x.ph),!0)});let sn=e.dpr;for(let x of Object.values($i))x.end(X.U[x.ty].len*mt*sn*e.scale<(j?44:26)?"lo":"mid");ui=0;let ln=e.calm?.45:1;for(let x of U.pt){let nt=x.r||0;if(!kt(z,x.x,x.y,nt+(x.gr||0)+20))continue;let vt=x.t/x.life,J=typeof x.col=="string"?ms(x.col):null;x._h===void 0&&(x._h=(Math.random()-.4)*Math.min(160,Math.hypot(x.vx,x.vy)*.8));let lt=6+x._h*x.t;x.k==="m"?st.push([x.x,lt+x.t*8,x.y],[.055,.057,.065,(1-vt)*x.col*1.3],[nt+x.gr*vt,x._h,2,vt]):x.k==="fl"?st.push([x.x,lt,x.y],[...J,(1-vt)*ln*1.1],[nt*(1+vt*.5)*1.1,0,0,0]):x.k==="lf"?st.push([x.x,lt,x.y],[...J,(1-vt)*ln],[nt*3.4,0,4,0]):x.k==="f"?st.push([x.x,lt,x.y],[...J[0]>.5&&J[1]<.7?[1,.4,.08]:J,1-vt*vt],[(nt+(x.gr||0)*vt)*1.5,x._h,1,vt]):x.k==="s"?W.push([x.x,lt,x.y],[x.x-x.vx*.045,lt-x._h*.045,x.y-x.vy*.045],[...J,(1-vt)*1.4],[nt*.9/Math.sqrt(mt)+.4]):x.k==="rg"?Rn.push(x.x,2,x.y,nt+x.gr*Math.sqrt(vt),J,(1-vt)*(x.gr>120?.45:.8),0,0):x.k==="d"&&ui<Un.instanceMatrix.count&&(wt.set(x.rot,x.rot*.7,x._h),$.compose(Dt.set(x.x,lt,x.y),k.setFromEuler(wt),Qt.setScalar(nt*1.5*(1-vt*.4))),Un.setMatrixAt(ui++,$))}Un.count=ui,Un.instanceMatrix.needsUpdate=ui>0;let Ye=1/Math.sqrt(mt);for(let x of U.tr){let nt=!x._s;if(x._s=1,!kt(z,x.x1,x.y1,60)&&!kt(z,x.x2,x.y2,60)&&x.k!==4)continue;let vt=ee.byCol[x.col],J=x.t/x.life;if(x.k===1&&vt&&e.shots){nt&&Q(vt,x.x1,x.y1,x.x2,x.y2,x.w,x.w>2.6);continue}let lt=ms(x.col);if(x.k&&x.k!==4){let jt=Math.min(1,J/.55),Re=Math.max(0,(J-.25)/.75);W.push([x.x1+(x.x2-x.x1)*Re,6,x.y1+(x.y2-x.y1)*Re],[x.x1+(x.x2-x.x1)*jt,6,x.y1+(x.y2-x.y1)*jt],[...lt,1.6],[x.w*1.5*Ye]),x.k===3&&J<.6&&st.push([x.x1+(x.x2-x.x1)*jt,6,x.y1+(x.y2-x.y1)*jt],[...lt,1],[15,0,0,0])}else x.k===4?W.push([x.x1,7,x.y1],[x.x2,7,x.y2],[...lt,Math.pow(1-J,1.5)*1.8],[x.w*(1.9-J)*Math.max(.8,Ye*.8)]):W.push([x.x1,6,x.y1],[x.x2,6,x.y2],[...lt,(1-J)*1.5],[x.w*1.5*Ye])}for(let x of U.mis){if(!kt(z,x.x,x.y,80)||U.fog&&X.foe(x.w,0)&&!X.seen(x.x,x.y))continue;let nt=Et[x.w],vt=x.trail;for(let J=0;J+3<vt.length;J+=2)W.push([vt[J],10,vt[J+1]],[vt[J+2],10,vt[J+3]],[...nt,.25+.7*J/vt.length],[2.4*Ye]);st.push([x.x,10,x.y],[1,.85,.6,1.2],[11,0,0,0]),st.push([x.x,10,x.y],[...nt,.8],[22,0,0,0]),Pt()<.5&&dt(yt(x.x,10,x.y),K(6),2,4,9,.7,[.1,.1,.11],.35)}if(U.zones)for(let x of U.zones){if(!kt(z,x.x,x.y,x.r)||U.fog&&X.foe(x.w,0)&&!X.seen(x.x,x.y))continue;let nt=wn(Math.min(x.t*3,(x.life-x.t)*1.5)),vt=j?.5:1;if(x.k==="gasl"){for(let J=0;J<18*vt;J++){let lt=(J/(18*vt)+O*.03)%1,jt=Math.sin(O*.9+J*1.7)*x.wd*.55,Re=x.x0+(x.x1-x.x0)*lt-Math.sin(x.a)*jt,ze=x.y0+(x.y1-x.y0)*lt+Math.cos(x.a)*jt;st.push([Re,8+Math.sin(J)*14,ze],[.75,.05,.09,.5*nt],[x.wd*1.25,J+O*.2,2,0]),J%3===0&&st.push([Re,14,ze],[1,.12,.2,.3*nt],[x.wd*1.2,0,0,0])}continue}if(x.k==="lava"){qi.push(x.x,-6,x.y,x.r*1.25,[.62,.13,.012],nt*.85,1,x.r/110);for(let J=0;J<10*vt;J++){let lt=J*2.4,jt=(O*.4+Oe(J,1,1))%1,Re=x.r*Math.sqrt(Oe(J,2,1))*.9;st.push([x.x+Math.cos(lt)*Re,jt*70,x.y+Math.sin(lt)*Re],[1,.32,.05,(1-jt)*nt*.7],[26+jt*36,J,1,jt])}continue}if(x.k==="gas"){qi.push(x.x,-4,x.y,x.r*1.1,[.3,.75,.06],.55*nt,2);for(let J=0;J<22*vt;J++){let lt=O*.12*(1+Oe(J,1,1))+J*2.4,jt=x.r*Math.sqrt(Oe(J,2,1))*.92;st.push([x.x+Math.cos(lt)*jt,10+Oe(J,3,1)*46,x.y+Math.sin(lt)*jt],[.2,.42,.04,.34*nt],[x.r*.36,J+O*.1,2,0])}continue}qi.push(x.x,-4,x.y,x.r*1.1,[.24,.28,.36],.62*nt,3,1.3);for(let J=0;J<18*vt;J++){let lt=O*(1.2+Oe(J,1,1))+J*2.4,jt=x.r*(.25+Oe(J,2,1)*.7);st.push([x.x+Math.cos(lt)*jt,14+Oe(J,3,1)*70,x.y+Math.sin(lt)*jt],[.3,.34,.42,.34*nt],[x.r*.3,J+O,2,0])}if(!e.calm&&Pt()<N*5*nt){let J=Pt()*pe,lt=Pt()*x.r,jt=yt(x.x+Math.cos(J)*lt,0,x.y+Math.sin(J)*lt);qt(jt.clone().add(yt(20,190,0)),jt,[.85,.9,1],4,.2,.14,8),dt(jt,yt(),0,50,0,.2,[.8,.88,1],1)}}{let x=new Set;if(U.walls)for(let nt of U.walls){x.add(nt);let vt=ee.wall.get(nt);vt||(vt=ye(),ee.wall.set(nt,vt));let J=wn(Math.min(nt.t*2,(nt.life-nt.t)/2)),lt=Math.atan2(nt.c[2].y-nt.c[0].y,nt.c[2].x-nt.c[0].x);vt.position.set(nt.c[1].x,-16+(1-J)*-60,nt.c[1].y),vt.rotation.y=-lt+gt/2,vt.scale.set(44,44*J*(.6+.4*nt.hp/900),44)}for(let[nt,vt]of ee.wall)if(!x.has(nt)&&(r.remove(vt),ee.wall.delete(nt),kt(z,nt.c[1].x,nt.c[1].y,100)))for(let J of nt.c)ge(yt(J.x,10,J.y),14,"Gelida")}if(U.flames)for(let x of U.flames){let nt=Math.min(x.v*x.t,x.d),vt=x.hit?Math.max(0,1-(x.t-x.hit)/.35):1;if(vt<=0||!kt(z,x.x,x.y,x.d))continue;let J=Math.cos(x.a),lt=Math.sin(x.a),jt=wn(nt/20|0,8,j?16:34);for(let Re=0;Re<jt;Re++){let ze=Re/(jt-1),je=Math.sin(O*9+Re*1.3)*(3+ze*20)+Math.sin(O*17+Re*.7)*ze*9,Fe=nt*ze;st.push([x.x+J*Fe-lt*je,7+Math.sin(O*11+Re*2.1)*ze*14,x.y+lt*Fe+J*je],[1,.32,.045,vt*(.8-ze*.3)],[(10+ze*34)*(.8+.2*Math.sin(O*31+Re)),O*3+Re,1,ze*.75])}st.push([x.x,8,x.y],[1,.7,.3,vt],[30,0,0,0]),W.push([x.x,8,x.y],[x.x+J*Math.min(nt,95),8,x.y+lt*Math.min(nt,95)],[1,.75,.4,vt*1.4],[9])}if(U.zaps)for(let x of U.zaps){let nt=1-x.t/x.life;if(!(nt<=0)&&(!e.calm||!x._s)){x._s=1;for(let vt=1;vt<x.pts.length;vt++){let J=x.pts[vt-1],lt=x.pts[vt],jt=yt(J.x,8,J.y),Re=yt(lt.x,8,lt.y),ze=5,je=jt;for(let Fe=1;Fe<=ze;Fe++){let xn=jt.clone().lerp(Re,Fe/ze);Fe<ze&&xn.add(K(Math.min(20,jt.distanceTo(Re)*.12))),W.push([je.x,je.y,je.z],[xn.x,xn.y,xn.z],[.5,.75,1,1.4*nt],[3.4*Ye]),je=xn}st.push([lt.x,8,lt.y],[.5,.8,1,nt],[26,0,0,0])}}}let Ji=null;if(U.swq)for(let x of U.swq){let nt=x.t/x.life;if(x.k==="meteor"&&x.t<0)Ji=x;else if(x.k==="shell"&&x.t<0&&x.t>-.35){let vt=-x.t*2600;W.push([x.x+vt*.25,vt+90,x.y-vt*.1],[x.x+vt*.25-22,vt,x.y-vt*.1],[1,.7,.35,1.6],[9])}else{if(x.t<0)continue;if(x.k==="beam"){let vt=1-nt;for(let[J,lt,jt]of[[X.beamR*1.5,[.6,.15,1],.55],[X.beamR*.75,[1,.45,1],.9],[X.beamR*.24,[1,.95,1],1.6]])W.push([x.x0,12,x.y0],[x.x1,12,x.y1],[...lt,jt*vt],[J*(1-nt*.4)]);if(Pt()<.7){let J=yt(x.x0,12,x.y0).lerp(yt(x.x1,12,x.y1),Pt());dt(J,K(60),4,40,0,.4,[1,.6,1],1)}}else if(x.k==="ring"){let vt=ms(x.col);if(Rn.push(x.x,3,x.y,x.r*(.3+.7*Math.sqrt(nt)),vt,(1-nt)*2),st.push([x.x,20,x.y],[...vt,(1-nt)*.8*ln],[x.r*1.1,0,0,0]),!x._s){x._s=1;let J=j?12:30;for(let lt=0;lt<J;lt++){let jt=lt*pe/J;dt(yt(x.x,10,x.y),yt(Math.cos(jt)*x.r*1.2,20,Math.sin(jt)*x.r*1.2),2,30,70,1.2,[vt[0]*.3,vt[1]*.3,vt[2]*.35],.5,.96),vt[2]>.9&&vt[1]<.8&&lt%3===0&&!e.calm&&ut(Pt()*.5,()=>qt(yt(x.x,10,x.y),yt(x.x+Math.cos(jt)*x.r*.8,10,x.y+Math.sin(jt)*x.r*.8),[.6,.85,1],5,.25,.12,10))}}}}}if(Ji){if(!ee.rock){Gt.only="flat";let J=new Gt(.25);J.add("rock",Je(1,3,.3,1.8,77)),Gt.only="",ee.rock=new He(J.flat().rock,Wt("Vulcania").mats.rock),r.add(ee.rock)}let x=-Ji.t*1500,nt=Ji.x+x*.5,vt=Ji.y-x*.25;ee.rock.visible=!0,ee.rock.position.set(nt,x,vt),ee.rock.scale.setScalar(70),ee.rock.rotation.set(O*3,O*2,0);for(let J=0;J<10;J++)st.push([nt+J*34,x+J*60,vt-J*16],[1,.4,.07,1.2-J*.1],[95-J*3,J+O*4,1,J*.08]);st.push([nt,x,vt],[1,.5,.15,1],[190,0,0,0])}else ee.rock&&(ee.rock.visible=!1);let gs=U.ev,xs=0;if(gs){for(let x of gs.bh||[]){let nt=ee.hole[xs];nt||(nt=ee.hole[xs]=new He(new Ei(2,2),Ke),nt.renderOrder=3,r.add(nt)),xs++,nt.visible=kt(z,x.x,x.y,360),nt.position.set(x.x,-20,x.y),nt.scale.setScalar(330),nt.rotation.set(-gt/2+.42,.1,0)}for(let x of gs.comets||[])if(x.warn<=0){let nt=x.x0+(x.x1-x.x0)*x.p,vt=x.y0+(x.y1-x.y0)*x.p,J=Math.atan2(x.y1-x.y0,x.x1-x.x0);if(!kt(z,nt,vt,900))continue;for(let lt=0;lt<(j?14:26);lt++){let jt=lt*(j?44:30),Re=Math.sin(lt*1.1+O*9)*lt*.8;st.push([nt-Math.cos(J)*jt-Math.sin(J)*Re,20+Math.cos(lt*2+O*7)*lt,vt-Math.sin(J)*jt+Math.cos(J)*Re],lt<5?[1,.75,.45,1]:[.55,.28,1,.8*(1-lt/28)],[95-lt*2.2,lt+O*2,lt<9?1:0,lt*.09])}st.push([nt,20,vt],[.8,.9,1,1.3],[150,0,0,0]),st.push([nt,20,vt],[.8,.9,1,.55],[190,0,4,0])}}for(;xs<ee.hole.length;xs++)ee.hole[xs].visible=!1}let de=null,te=null,Le="";function We(U,A,N){let O=N==="High",z=Math.min(devicePixelRatio||1,O?2:N==="Medium"?1.5:1)*e.scale,mt=[U,A,N,z].join();if(mt===Le)return;let X=e.q;Le=mt,e.q=N,e.dpr=z/e.scale,n.setPixelRatio(z),n.setSize(U,A,!1),e.full=O&&!t.lite;let j=e.full;if(e.shots=N!=="Low",(n.shadowMap.enabled!==j||X!==N)&&(n.shadowMap.enabled=j,l.castShadow=j,s.traverse(Vt=>{Vt.isMesh&&Vt.material.isMeshStandardMaterial&&(Vt.material.needsUpdate=!0)})),e.full){if(!de){let Vt=new fn(4,4,{type:Pn,samples:4});de=new Ko(n,Vt),de.addPass(new Qo(s,o)),te=new nr(new ct(U/2,A/2),.4,.45,1.3),de.addPass(te),de.addPass(new jo)}de.setPixelRatio(z),de.setSize(U,A)}}function qe(U,A){if(!ee||ee.G!==U)return!1;e.t+=A.dt,e.calm=A.calm,qn.t.value=(qn.t.value+A.rdt)%3600,We(A.w,A.h,A.q);let N=A.z,O=A.w/2/N,z=A.h/2/N,mt=1400+z*2.2;o.left=-O,o.right=O,o.top=z,o.bottom=-z,o.near=10,o.far=mt*2+z*3+1500;let X=A.x-A.shx/N,j=A.y-A.shy/N/Math.sin(A.el);if(o.position.set(X,Math.sin(A.el)*mt,j+Math.cos(A.el)*mt),o.lookAt(X,0,j),o.updateProjectionMatrix(),o.updateMatrixWorld(),e.full){let Tt=Math.max(O,z/Math.sin(A.el))+140,re=l.shadow.camera,Qe=N>.26;if(l.castShadow=Qe,Qe){let sn=Tt*2/2048;l.target.position.set(Math.round(X/sn)*sn,0,Math.round(j/sn)*sn),l.target.updateMatrixWorld(),l.position.copy(l.target.position).addScaledVector(h,Tt*2+600),re.left=re.bottom=-Tt,re.right=re.top=Tt,re.near=10,re.far=Tt*4+1500,re.updateProjectionMatrix(),l.shadow.normalBias=Tt*.0016}}else l.position.copy(h).multiplyScalar(100);let Vt=Yi.material.uniforms,Et=U.B,Zt=A.w/A.h;return Vt.o.value.set(_n(X/Et)*.06,-_n(j/Et)*.06,Zt>1.6?.84:.84*Zt/1.6,Zt>1.6?.84*1.6/Zt:.84),Vt.p.value.set(X*N/900,-j*N/900,A.w,A.h),xe(U,A,A.dt,qn.t.value),P(A.dt),W.end(),st.end(),Rn.end(),qi.end(),n.info.reset(),e.full?de.render(A.rdt):n.render(s,o),!0}let _n=U=>Math.max(-1,Math.min(1,U));async function Ne(U,A,N,O){let z=[()=>Or(...N)];for(let j of U){z.push(()=>Wt(j),()=>w(ps[j].planet),()=>rt(j));for(let Vt of A(j))z.push(()=>Ct(j,Vt))}z.push(()=>ne(),()=>{et(),ht()});let mt=0,X=performance.now();for(let j of z)j(),mt++,performance.now()-X>40&&(O&&O(mt/z.length),await new Promise(Vt=>setTimeout(Vt,0)),X=performance.now());O&&O(1)}let ne=()=>{for(let U of[1,2]){let A=Pe({rich:U,seed:3,r:1});r.remove(A),A.userData.me.geometry.dispose()}};return{prep:Ne,begin:E,frame:qe,clear:Br,blast:(U,A,N,O,z)=>{ee&&ge(yt(U,8,A),N,typeof O=="string"?ee.byCol[O]||ms(O):O,z)},info:()=>({tri:n.info.render.triangles,calls:n.info.render.calls,P:Rt.length}),scale:U=>(U&&(e.scale=U),e.scale),ready:U=>!!(Lt[U]&&Lt[U].mother),R3:n,scene:s,cam:o,S:e,shipGeo:Ct,model:Wt,_:()=>({W:ee,fleets:$i})}}return Cu(s1);})();
