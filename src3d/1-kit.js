/* ---------- maths, noise ---------- */
const TAU=Math.PI*2,PI=Math.PI,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sstep=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=(x,y,z)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,1440662683)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const mod=(a,n)=>((a%n)+n)%n;
function noise2(x,y,p,s){const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const x0=mod(X,p),x1=mod(X+1,p),y0=mod(Y,p),y1=mod(Y+1,p);
  return lerp(lerp(hash(x0,y0,s),hash(x1,y0,s),u),lerp(hash(x0,y1,s),hash(x1,y1,s),u),v)}
function fbm2(u,v,p,s,o=4){let t=0,a=.5,n=0;for(let i=0;i<o;i++){t+=noise2(u*p,v*p,p,s+i*13)*a;n+=a;a*=.5;p*=2}return t/n}
function noise3(x,y,z,s=0){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const h=(a,b,c)=>hash(X+a,Y+b,Z+c+s*57);
  return lerp(lerp(lerp(h(0,0,0),h(1,0,0),u),lerp(h(0,1,0),h(1,1,0),u),v),lerp(lerp(h(0,0,1),h(1,0,1),u),lerp(h(0,1,1),h(1,1,1),u),v),w)}
const fbm3=(x,y,z,s,o=4)=>{let t=0,a=.5,n=0;for(let i=0;i<o;i++){t+=noise3(x,y,z,s+i)*a;n+=a;a*=.5;x*=2.03;y*=2.03;z*=2.03}return t/n};
// tileable Worley noise: distance to the nearest and second-nearest cell, and the cell's id
function worley(u,v,p,s){const x=u*p,y=v*p,X=Math.floor(x),Y=Math.floor(y);let a=9,b=9,id=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const cx=mod(X+i,p),cy=mod(Y+j,p),dx=X+i+hash(cx,cy,s)-x,dy=Y+j+hash(cx,cy,s+9)-y,d=Math.hypot(dx,dy);if(d<a){b=a;a=d;id=hash(cx,cy,s+21)}else if(d<b)b=d}return[a,b,id]}

/* ---------- textures: every surface is computed here, nothing is downloaded ---------- */
const TN=self.__tn||(matchMedia('(pointer:coarse)').matches?256:512);
function canvasTex(data,srgb){const k=document.createElement('canvas');k.width=k.height=TN;const x=k.getContext('2d');x.putImageData(new ImageData(data,TN,TN),0,0);const t=new THREE.CanvasTexture(k);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t}
// fn(u,v,o,x,y) fills o: h height, c [r,g,b] 0-1, ro roughness, me metalness, e emissive [r,g,b]
function surface(fn,bump=3,emis=false){const n=TN*TN,H=new Float32Array(n),A=new Uint8ClampedArray(n*4),O=new Uint8ClampedArray(n*4),N=new Uint8ClampedArray(n*4),E=emis?new Uint8ClampedArray(n*4):null,o={h:0,c:[1,1,1],ro:.5,me:0,e:[0,0,0]};
  for(let y=0,i=0;y<TN;y++)for(let x=0;x<TN;x++,i++){fn(x/TN,y/TN,o,x,y);H[i]=o.h;const j=i*4;for(let k=0;k<3;k++){A[j+k]=o.c[k]*255;if(E)E[j+k]=o.e[k]*255}A[j+3]=255;if(E)E[j+3]=255;O[j]=255;O[j+1]=o.ro*255;O[j+2]=o.me*255;O[j+3]=255}
  for(let y=0,i=0;y<TN;y++)for(let x=0;x<TN;x++,i++){const l=H[y*TN+mod(x-1,TN)],r=H[y*TN+mod(x+1,TN)],u=H[mod(y-1,TN)*TN+x],d=H[mod(y+1,TN)*TN+x],nx=(l-r)*bump,ny=(d-u)*bump,q=1/Math.hypot(nx,ny,1),j=i*4;N[j]=(nx*q*.5+.5)*255;N[j+1]=(ny*q*.5+.5)*255;N[j+2]=(q*.5+.5)*255;N[j+3]=255}
  const orm=canvasTex(O);return{map:canvasTex(A,true),normalMap:canvasTex(N),roughnessMap:orm,metalnessMap:orm,...(E?{emissiveMap:canvasTex(E,true)}:{})}}
// hull plating: a page of nested rectangles with seams, rivets, tone changes and wear
function plating({seed=1,min=26,base=[.72,.75,.79],vary=.12,seam=.35,me=.75,ro=.42,wear=.5,accent=null,accentP=.06}={}){const r=rngOf(seed),id=new Uint16Array(TN*TN),ed=new Uint8Array(TN*TN),R=[];
  (function cut(x,y,w,h,d){if(d>7||(w<min*2.2&&h<min*2.2)||(d>2&&r()<.13)){const k=R.length;R.push({t:r(),a:r(),rv:r()<.45,s:r()});for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){id[j*TN+i]=k;ed[j*TN+i]=Math.min(255,Math.min(i-x,x+w-1-i,j-y,y+h-1-j))}return}
    if(w*(.6+r()*.8)>h){const c=Math.round(w*(.3+r()*.4));cut(x,y,c,h,d+1);cut(x+c,y,w-c,h,d+1)}else{const c=Math.round(h*(.3+r()*.4));cut(x,y,w,c,d+1);cut(x,y+c,w,h-c,d+1)}})(0,0,TN,TN,0);
  return surface((u,v,o,x,y)=>{const i=y*TN+x,p=R[id[i]],e=ed[i],g=fbm2(u,v,8,seed+3,5),f=fbm2(u,v,48,seed+8,2),st=fbm2(u,v*.25+.1,32,seed+5,2);let h=e<1?0:e<2?.45:1;h+=p.s*.25;let riv=0;if(p.rv&&e>4&&e<8&&(x+y)%9<3){riv=1;h+=.4}
    let t=1-vary+p.t*vary*2;t*=.86+g*.26;const ch=wear*sstep(.58,.72,g+(e<3?.12:0)+(f-.5)*.35);const c=accent&&p.a<accentP?accent:base;const sm=e<1?seam:e<2?.88:1;
    for(let k=0;k<3;k++)o.c[k]=clamp((c[k]*t*(1-ch*.4)+ch*.08)*sm*(.93+st*.13));o.h=h-ch*.18;o.ro=clamp(ro+(p.t-.5)*.22+(g-.5)*.35+ch*.15+(e<2?.2:0),.06,1);o.me=clamp(me-ch*.1)},1.05)}
function windows({seed=5,col=[1,.85,.6],lit=.5,base=.08,cw=16,ch=26}={}){return surface((u,v,o,x,y)=>{const cx=Math.floor(x/cw),cy=Math.floor(y/ch),fx=x%cw,fy=y%ch,on=hash(cx,cy,seed)<lit&&fx>4&&fx<cw-4&&fy>8&&fy<ch-9,b=.5+hash(cx,cy,seed+3)*.5,g=.8+fbm2(u,v,16,seed,3)*.4;for(let k=0;k<3;k++){o.c[k]=base*g;o.e[k]=on?col[k]*b:0}o.h=fy<1||fx<1?0:on?.4:1;o.ro=.45;o.me=.6},1.5,true)}
const T={};// lazily built, shared by races
const texOf=(k,f)=>T[k]||(T[k]=f());
// "inside" texture read at a depth below the surface: R bright veins, G slow noise, B facet tone, A unused
function inner(seed,cells,sharp){return texOf('in'+seed,()=>{const D=new Uint8ClampedArray(TN*TN*4);for(let y=0,i=0;y<TN;y++)for(let x=0;x<TN;x++,i+=4){const u=x/TN,v=y/TN,w=(fbm2(u,v,8,seed+4,3)-.5)*.16,w2=(fbm2(u,v,8,seed+7,3)-.5)*.16,[a,b,id]=worley(u+w,v+w2,cells,seed),[a2,b2]=worley(u+w2,v+w,cells*3,seed+2),m=fbm2(u,v,6,seed+1,4);
  D[i]=255*clamp(Math.pow(1-sstep(0,sharp,b-a),2.2)*sstep(.3,.6,m+.12)+.55*Math.pow(1-sstep(0,sharp*.8,b2-a2),2.5)*sstep(.48,.7,m));D[i+1]=255*m;D[i+2]=255*id;D[i+3]=255}return canvasTex(D)})}

// one random direction per cell, smooth at the borders: how each inner facet bends light
function facetTex(seed,cells){return texOf('fc'+seed,()=>{const D=new Uint8ClampedArray(TN*TN*4);for(let y=0,i=0;y<TN;y++)for(let x=0;x<TN;x++,i+=4){const id=worley(x/TN,y/TN,cells,seed)[2]*9999|0;for(let k=0;k<3;k++)D[i+k]=hash(id,k,5)*255;D[i+3]=255}return canvasTex(D)})}
/* ---------- materials: standard PBR plus break-up, wobble, depth veins, rim light, frost ---------- */
const U={t:{value:0}};
const GLSL_V=`attribute vec4 piece;uniform float uT,uBlow,uWob;uniform vec3 uWobK;varying vec3 vOb,vOn,vOd;
#ifdef USE_INSTANCING
attribute float iBlow;attribute float iSeed;
#endif
mat3 rotAA(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*s,a.z*a.x*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.z*a.y*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}
vec3 wob(vec3 p,float s){if(uWob==0.)return p;float t=uT*uWobK.x+s;if(uWob<1.5){float e=abs(p.z)*uWobK.z;p.y+=sin(p.x*uWobK.y-t)*.16*(1.+e*.6)+sin(t*1.3-abs(p.z)*1.1)*e*.35;p.z+=cos(p.x*uWobK.y*.8-t)*.13;}
 else if(uWob<2.5){float r=max(0.,length(p)-uWobK.y);p+=vec3(sin(t+p.y*.35+p.z*.2),sin(t*1.2+p.x*.4),cos(t*.9+p.x*.3))*r*uWobK.z;p*=1.+.012*sin(uT*2.2);}
 else{float e=max(0.,abs(p.z)-uWobK.y);p.y+=sin(t+p.x*.5)*e*e*uWobK.z;}return p;}`;
const GLSL_BLOW=`float bl=uBlow,sd=0.;
#ifdef USE_INSTANCING
bl=iBlow;sd=iSeed;
#endif
mat3 bR=mat3(1.);vec3 bO=vec3(0.);float bS=1.;if(bl>0.){float h=fract(piece.w*7.13+.1),h2=fract(piece.w*13.7),h3=fract(piece.w*29.3);vec3 ax=normalize(vec3(h-.5,h2-.5,h3-.5)+.01);bR=rotAA(ax,bl*(2.+h*7.));vec3 dr=normalize(piece.xyz*vec3(.7,1.,1.)+(vec3(h2,h3,h)-.5)*2.5);bO=dr*(1.-exp(-bl*2.2))*(1.2+h*5.);bS=1.-smoothstep(.55+h2*.3,1.,bl);}`;
function pbr(o={}){const{wob=0,wobK=[1,1,1],inn=null,innCol=[1,.4,.1],innHot=[1,.9,.6],innScale=.2,innDepth=.35,innAmt=1,flow=0,rim=null,rimPow=3,frost=0,refr=0,facet=0,core=null,coreR=1,...m}=o;
  const mat=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,...m});const u=mat.userData.u={uBlow:{value:0},uWob:{value:wob},uWobK:{value:V(...wobK)},uT:U.t,uIn:{value:inn},uFc:{value:facet?facetTex(66,7):null},uIC:{value:V(...innCol)},uIH:{value:V(...innHot)},uIS:{value:V(innScale,innDepth,innAmt)},uFl:{value:flow},uRim:{value:V(...(rim||[0,0,0]))},uRP:{value:rimPow},uCore:{value:V(...(core||[0,0,0]))},uCR:{value:coreR}};
  const D=`${inn?'#define INN\n':''}${rim?'#define RIM\n':''}${frost?'#define FROST '+frost.toFixed(2)+'\n':''}${refr?'#define REFR '+refr.toFixed(2)+'\n':''}${facet?'#define FACET '+facet.toFixed(2)+'\n':''}${core?'#define CORE\n':''}`;
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=D+GLSL_V+"\n"+s.vertexShader.replace('#include <beginnormal_vertex>',GLSL_BLOW+'\nvec3 objectNormal=bR*normal;vOn=normal;').replace('#include <begin_vertex>',`vec3 transformed=bR*(position-piece.xyz)*bS+piece.xyz+bO;if(bl<=0.)transformed=wob(transformed,sd);vOb=position;
      mat3 mW=mat3(modelMatrix);vec3 wPos;
      #ifdef USE_INSTANCING
      mW=mW*mat3(instanceMatrix);wPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      #else
      wPos=(modelMatrix*vec4(transformed,1.)).xyz;
      #endif
      vOd=(wPos-cameraPosition)*mW;`);
    s.fragmentShader=D+`uniform float uT,uFl,uRP,uCR,uBlow;uniform sampler2D uIn,uFc;uniform vec3 uIC,uIH,uIS,uRim,uCore;varying vec3 vOb,vOn,vOd;
      vec2 pj(vec3 q,vec3 n){n=abs(n);return n.x>n.y&&n.x>n.z?q.zy:n.y>n.z?q.xz:q.xy;}\n`+s.fragmentShader.replace('#include <opaque_fragment>',`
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
      #include <opaque_fragment>`);
    if(frost)s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      {vec3 wN=inverseTransformDirection(normalize(vNormal),viewMatrix);if(!gl_FrontFacing)wN=-wN;float sn=0.;
      #ifdef INN
      sn=texture2D(uIn,pj(vOb,vOn)*.35).g-.5;
      #endif
      float f=smoothstep(.35,.75,wN.y+sn*1.3)*FROST;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.31,.39),f);roughnessFactor=mix(roughnessFactor,.9,f);}`)};
  mat.customProgramCacheKey=()=>D;return mat}
const glowMat=(c,k=3)=>{const m=pbr({color:0,roughness:1});m.emissive=new THREE.Color(c);m.emissiveIntensity=k;return m};
// engine plume: additive cone, uv.y runs from nozzle (0) to tail (1)
function plumeMat(c){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{uT:U.t,uC:{value:new THREE.Color(c)},uBlow:{value:0},uThr:{value:1}},
  vertexShader:`varying vec2 vU;varying float vF,vB;uniform float uT,uBlow,uThr;attribute vec4 piece;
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
  vec4 w=M*vec4(p,1.);vec3 n=normalize(mat3(M)*normal);vF=abs(dot(n,normalize(cameraPosition-w.xyz)));gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`varying vec2 vU;varying float vF,vB;uniform vec3 uC;uniform float uT;void main(){float y=clamp(vU.y,0.,1.);float a=pow(1.-y,1.8)*pow(clamp(vF,0.,1.),1.6);a*=.85+.15*sin(vU.y*40.-uT*50.);vec3 c=mix(uC,vec3(1.),pow(1.-y,6.)*.8);gl_FragColor=vec4(c*a*2.2*step(vB,.02),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`})}

/* ---------- geometry ---------- */
const E3=new THREE.Euler(),Q4=new THREE.Quaternion();
const mx=(p=[0,0,0],r=[0,0,0],s=1)=>new THREE.Matrix4().compose(V(...p),r.isQuaternion?r:Q4.setFromEuler(E3.set(...r)).clone(),Array.isArray(s)?V(...s):V(s,s,s));
const prof={cham:(c=.35)=>[[1,1-c],[1-c,1],[c-1,1],[-1,1-c],[-1,c-1],[c-1,-1],[1-c,-1],[1,c-1]],hex:()=>[...Array(6)].map((_,i)=>[Math.cos(i*TAU/6),Math.sin(i*TAU/6)]),ring:n=>[...Array(n)].map((_,i)=>[Math.cos(i*TAU/n),Math.sin(i*TAU/n)]),
  ship:()=>[[1,.1],[.82,.62],[.45,1],[-.45,1],[-.82,.62],[-1,.1],[-.72,-.6],[-.25,-1],[.25,-1],[.72,-.6]],keel:()=>[[1,.25],[.6,.9],[-.6,.9],[-1,.25],[-.55,-.45],[0,-1],[.55,-.45]]};
// loft along x. sections: [x, halfWidth(z), halfHeight(y), yOffset, zOffset]
function loft(S,P,{smooth=false}={}){const n=P.length,pos=[],idx=[];for(const s of S)for(const p of P)pos.push(s[0],p[1]*s[2]+(s[3]||0),p[0]*s[1]+(s[4]||0));
  for(let i=0;i<S.length-1;i++)for(let k=0;k<n;k++){const a=i*n+k,b=i*n+(k+1)%n,c=a+n,d=b+n;idx.push(a,c,b,b,c,d)}
  const cap=(i,f)=>{const s=S[i],c=pos.length/3;pos.push(s[0],s[3]||0,s[4]||0);for(let k=0;k<n;k++){const a=i*n+k,b=i*n+(k+1)%n;f?idx.push(c,a,b):idx.push(c,b,a)}};cap(0,true);cap(S.length-1,false);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);return finish(g,smooth)}
function volume(g){const p=g.attributes.position.array,ix=g.index?g.index.array:null,n=ix?ix.length:p.length/3;let v=0;for(let i=0;i<n;i+=3){const[a,b,c]=[0,1,2].map(k=>(ix?ix[i+k]:i+k)*3);v+=p[a]*(p[b+1]*p[c+2]-p[b+2]*p[c+1])-p[a+1]*(p[b]*p[c+2]-p[b+2]*p[c])+p[a+2]*(p[b]*p[c+1]-p[b+1]*p[c])}return v}
function flip(g){const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t}return g}
function finish(g,smooth){if(volume(g)<0)flip(g);if(smooth){g.computeVertexNormals();return g.toNonIndexed()}g=g.toNonIndexed();g.computeVertexNormals();return g}
const box=(w,h,d,c=.12)=>loft([[-w/2,d/2-c*Math.min(d,h),h/2-c*Math.min(d,h)],[-w/2+c*Math.min(w,h),d/2,h/2],[w/2-c*Math.min(w,h),d/2,h/2],[w/2,d/2-c*Math.min(d,h),h/2-c*Math.min(d,h)]],prof.cham(.18));
const bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d).toNonIndexed();
const cyl=(r1,r2,h,n=16,open=false)=>new THREE.CylinderGeometry(r2,r1,h,n,1,open).rotateZ(-PI/2).toNonIndexed(); // axis +x, r1 at back
const vcyl=(rt,rb,h,n=16,flat=false)=>{const g=new THREE.CylinderGeometry(rt,rb,h,n).toNonIndexed();if(flat)g.computeVertexNormals();return g};
const sph=(r,a=24,b=16)=>new THREE.SphereGeometry(r,a,b).toNonIndexed();
const tor=(R,r,a=12,b=64,arc=TAU)=>new THREE.TorusGeometry(R,r,a,b,arc).rotateX(PI/2).toNonIndexed(); // lies in xz plane
// crystal point along +x with irregular hexagonal faces
function shard(L,w,r,n=6,tail=.18){const P=[...Array(n)].map((_,i)=>{const a=i*TAU/n+(r()-.5)*.35,k=.8+r()*.4;return[Math.cos(a)*k,Math.sin(a)*k]});const o=(r()-.5)*w*.5,o2=(r()-.5)*w*.5;return loft([[-L*tail,w*.45,w*.45],[0,w,w],[L*(.55+r()*.14),w*(.72+r()*.12),w*(.72+r()*.12)],[L,w*.03,w*.03,o,o2]],P)}
function tube(pts,r0,r1,n=9,seg=26,rf=null){const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),F=c.computeFrenetFrames(seg,false),pos=[],idx=[];for(let i=0;i<=seg;i++){const t=i/seg,p=c.getPointAt(t),r=rf?rf(t):lerp(r0,r1,t);for(let k=0;k<n;k++){const a=k*TAU/n,q=F.normals[i].clone().multiplyScalar(Math.cos(a)*r).addScaledVector(F.binormals[i],Math.sin(a)*r).add(p);pos.push(q.x,q.y,q.z)}}
  for(let i=0;i<seg;i++)for(let k=0;k<n;k++){const a=i*n+k,b=i*n+(k+1)%n;idx.push(a,a+n,b,b,a+n,b+n)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);return finish(g,true)}
// flat plate from an outline in the xz plane, bevelled; curl lifts the tips
function plate(pts,th=.12,bev=.05,curl=null,sub=0){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));const g=new THREE.ExtrudeGeometry(s,{depth:th,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:1,curveSegments:8,steps:1});g.translate(0,0,-th/2);g.rotateX(PI/2);let q=g.index?g.toNonIndexed():g;if(curl){const p=q.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+curl(p.getX(i),p.getZ(i)))}q.computeVertexNormals();return q}
const crescent=(R,w,a0,a1,n=18,cx=0,cz=0)=>{const o=[],q=[];for(let i=0;i<=n;i++){const t=i/n,a=lerp(a0,a1,t),k=Math.sin(PI*Math.pow(t,.62))*w;o.push([cx+Math.cos(a)*R,cz+Math.sin(a)*R]);q.push([cx+Math.cos(a)*(R-k-.03),cz+Math.sin(a)*(R-k-.03)])}return o.concat(q.reverse())};
function rock(r,det,amt,fr,seed,{sq=[1,1,1],smooth=false,fn=null}={}){let g=new THREE.IcosahedronGeometry(r,det);g.deleteAttribute('uv');g.deleteAttribute('normal');g=mergeVertices(g,1e-3);const p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize(),k=1+(fbm3(n.x*fr+9,n.y*fr+9,n.z*fr+9,seed,4)-.5)*2*amt;v.multiplyScalar(k);v.set(v.x*sq[0],v.y*sq[1],v.z*sq[2]);if(fn)fn(v,n);p.setXYZ(i,v.x,v.y,v.z)}return finish(g,smooth)}
// sample points and normals over a geometry, for surface detail
function scatter(g,n,r,cb,ok=()=>true){const p=g.attributes.position,m=p.count/3,ar=new Float32Array(m);let s=0;const a=V(),b=V(),c=V(),nn=V();for(let i=0;i<m;i++){a.fromBufferAttribute(p,i*3);b.fromBufferAttribute(p,i*3+1);c.fromBufferAttribute(p,i*3+2);s+=b.sub(a).cross(c.sub(a)).length();ar[i]=s}
  for(let k=0,tr=0;k<n&&tr<n*8;tr++){const t=r()*s;let lo=0,hi=m-1;while(lo<hi){const q=lo+hi>>1;ar[q]<t?lo=q+1:hi=q}a.fromBufferAttribute(p,lo*3);b.fromBufferAttribute(p,lo*3+1);c.fromBufferAttribute(p,lo*3+2);nn.copy(b).sub(a).cross(c.clone().sub(a)).normalize();let u=r(),w=r();if(u+w>1){u=1-u;w=1-w}const q=a.clone().addScaledVector(b.clone().sub(a),u).addScaledVector(c.clone().sub(a),w);if(!ok(q,nn))continue;cb(q,nn.clone());k++}}
const quatTo=(n,up=V(0,1,0))=>new THREE.Quaternion().setFromUnitVectors(up,n);

/* ---------- Kit: collects pieces by moving part and material, then merges them ---------- */
class Kit{constructor(uv=.18){this.P={};this.uv=uv;this.n=0;this.guns=[];this.eng=[];this.arcs=[]}
  part(name,pivot=[0,0,0],anim=null){this.P[name]={m:{},pivot,anim};return name}
  // big pieces are stored twice: finely cut for close-ups (so they can break up), whole for the battle view
  add(mat,g,o={}){if(Kit.only==='flat'&&(o.hi||o.only==='full'))return;if(o.chunk&&!o.only&&Kit.only!=='flat'){this.add(mat,new TessellateModifier(o.chunk*1.15,5).modify(g.index?g.toNonIndexed():g),{...o,only:'full'});return this.add(mat,g,{...o,only:'flat'})}return this.add1(mat,g,o)}
  add1(mat,g,{p,r,s,part='body',hi=false,chunk=0,keepUV=false,uv=this.uv,off=true,only=''}={}){g=g.index?g.toNonIndexed():g.clone();if(p||r||s)g.applyMatrix4(mx(p,r,s));const P=this.P[part]||(this.P[part]={m:{},pivot:[0,0,0]});
    const q=g.attributes.position,n=q.count,nr=g.attributes.normal,pc=new Float32Array(n*4),k=this.n++;g.computeBoundingBox();const c=g.boundingBox.getCenter(V()),ox=off?hash(k,1,1)*7:0,oy=off?hash(k,2,1)*7:0,cel={};
    if(!keepUV){const w=new Float32Array(n*2);for(let i=0;i<n;i+=3){let a=0,b=0,d=0;for(let j=0;j<3;j++){a+=nr.getX(i+j);b+=nr.getY(i+j);d+=nr.getZ(i+j)}a=Math.abs(a);b=Math.abs(b);d=Math.abs(d);for(let j=i;j<i+3;j++){const X=q.getX(j)*uv,Y=q.getY(j)*uv,Z=q.getZ(j)*uv;let x,y;if(a>b&&a>d){x=Z;y=Y}else if(b>d){x=X;y=Z}else{x=X;y=Y}w[j*2]=x+ox;w[j*2+1]=y+oy}}g.setAttribute('uv',new THREE.BufferAttribute(w,2))}
    for(let i=0;i<n;i+=3){let x=c.x,y=c.y,z=c.z,sd=hash(k,7,3);if(chunk){const f=j=>[q.getX(j),q.getY(j),q.getZ(j)],a=f(i),b=f(i+1),d=f(i+2),m=[0,1,2].map(e=>(a[e]+b[e]+d[e])/3),h=m.map(e=>Math.floor(e/chunk));sd=hash(h[0]+k*31,h[1],h[2]);x=(h[0]+.5)*chunk;y=(h[1]+.5)*chunk;z=(h[2]+.5)*chunk}for(let j=i;j<i+3;j++)pc.set([x,y,z,sd],j*4)}
    g.setAttribute('piece',new THREE.BufferAttribute(pc,4));for(const a of Object.keys(g.attributes))if(!['position','normal','uv','piece'].includes(a))g.deleteAttribute(a);g.morphAttributes={};(P.m[mat]||(P.m[mat]=[])).push({g,hi,only});return g}
  mir(mat,g,o={}){this.add(mat,g,o);const m=g.index?g.toNonIndexed():g.clone();if(o.p||o.r||o.s)m.applyMatrix4(mx(o.p,o.r,o.s));m.scale(1,1,-1);for(const a of Object.values(m.attributes)){const z=a.itemSize,A=a.array;for(let i=0;i<A.length;i+=z*3)for(let k=0;k<z;k++){const t=A[i+k];A[i+k]=A[i+z+k];A[i+z+k]=t}}this.add(mat,m,{...o,p:null,r:null,s:null})}
  plume(x,y,z,r,L){const g=new THREE.CylinderGeometry(r,r*.15,L,14,1,true).rotateZ(-PI/2);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,u.getX(i),(L/2-p.getX(i))/L);g.translate(x-L/2,y,z);const h=g.toNonIndexed();this.add('plume',h,{keepUV:true});const P=this.P.body.m.plume,q=P[P.length-1].g.attributes.piece;for(let i=0;i<q.count;i++)q.setXYZW(i,x,y,z,0);this.eng.push([x,y,z,r])}
  // full model: one mesh per part and material
  build(M,hi=true){const root=new THREE.Group();root.userData={parts:[],kit:this,mats:M};let tri=0;for(const[k,P]of Object.entries(this.P)){const g=new THREE.Group();g.position.set(...P.pivot);for(const[mn,L]of Object.entries(P.m)){const l=L.filter(e=>e.only!=='flat'&&(hi||!e.hi)).map(e=>e.g);if(!l.length)continue;const me=new THREE.Mesh(mergeGeometries(l),M[mn]);tri+=me.geometry.attributes.position.count/3;if(!M[mn])console.error('no material',mn);me.castShadow=mn!=='plume'&&!M[mn].transparent;me.receiveShadow=me.castShadow;g.add(me)}root.add(g);root.userData.parts.push({g,anim:P.anim,name:k})}root.userData.tri=tri;return root}
  // battle model: everything merged, small detail left out
  flat(min=0){const by={};for(const P of Object.values(this.P))for(const[mn,L]of Object.entries(P.m))for(const e of L)if(!e.hi&&e.only!=='full'){if(min&&mn!=='plume'){e.g.computeBoundingBox();if(e.g.boundingBox.getSize(V()).length()<min)continue}const g=e.g.clone();g.translate(...P.pivot);const q=g.attributes.piece;for(let i=0;i<q.count;i++)q.setXYZ(i,q.getX(i)+P.pivot[0],q.getY(i)+P.pivot[1],q.getZ(i)+P.pivot[2]);(by[mn]||(by[mn]=[])).push(g)}return Object.fromEntries(Object.entries(by).map(([k,l])=>[k,mergeGeometries(l)]))}}
