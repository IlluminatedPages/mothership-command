/* ---------- boot: renderer, lights, camera ---------- */
export function boot(cvs,O={}){
const S={t:0,calm:false,scale:1,dpr:1,q:'',full:false,shots:true};
const R3=new THREE.WebGLRenderer({canvas:cvs,antialias:true,powerPreference:'high-performance'});R3.toneMapping=THREE.ACESFilmicToneMapping;R3.toneMappingExposure=1.12;R3.shadowMap.type=THREE.PCFSoftShadowMap;R3.info.autoReset=false;
const scene=new THREE.Scene(),root=new THREE.Group(),cam=new THREE.OrthographicCamera(-1,1,1,-1,1,1000),bakeCam=new THREE.PerspectiveCamera();scene.add(root);
const sun=new THREE.DirectionalLight('#fff',3.9),rim=new THREE.DirectionalLight('#88aaff',1),SD=V(-.6,.62,.2).normalize(),sunC=V(1,1,1),dimC=V(.12,.12,.13);sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;scene.add(sun,sun.target,rim);rim.position.set(.7,-.25,-.9);
const plG=new THREE.SphereGeometry(1,O.lite?64:96,O.lite?40:64),plG2=new THREE.SphereGeometry(1.09,64,48),ringG=new THREE.RingGeometry(1.35,2.3,160,1),shG=new THREE.SphereGeometry(1,64,32);
