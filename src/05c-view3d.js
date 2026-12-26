/* ================= 3D VIEW =================
   The match is drawn in 3D (src3d/, bundled as E3D) on a canvas under the game canvas.
   The game canvas then only carries the tactical layer: bars, names, rings, orders, fog, minimap.
   YK() is how much the tilted camera squashes the battle plane: 1 in the classic 2D view. */
let D3=false,D3wait=false,V3=null,V3fail=false,v3c=null,v3busy=null;
const V3EL=z=>{const k=cl((z-.2)/1.1,0,1);return(64-18*k*k*(3-2*k))*PI/180};
const YK=()=>D3?Math.sin(V3EL(G.cam.z)):1;
const V3HOOKS={vis:o=>vis(o),cloaked:o=>cloaked(o),foe:(a,b)=>foe(a,b),seen:(x,y)=>seen(x,y),colOf:m=>colOf(m),U,colTime:COL.time,shR:MS.shR,beamR:SW.Gemma.r};
function v3Boot(){if(V3||V3fail)return V3;try{v3c=document.createElement('canvas');v3c.setAttribute('aria-hidden','true');v3c.style.pointerEvents='none';v3c.addEventListener('webglcontextlost',e=>{e.preventDefault();v3Off('The 3D view stopped, so the match continues in the classic 2D view.')});V3=E3D.boot(v3c,{lite:TDEV})}catch(e){V3fail=true;V3=null;console.warn('3D view unavailable',e)}return V3}
function v3Off(msg){V3fail=true;D3=false;D3wait=false;V3=null;if(v3c)v3c.remove();if(msg&&G&&!G.demo)note(msg)}
/* load what this match needs; the classic view stays up until it is ready */
async function v3Prep(g,onP){if(SET.view!=='3D'||!v3Boot())return false;while(v3busy)await v3busy;if(G!==g)return false;let done;v3busy=new Promise(r=>done=r);
  try{await V3.prep(g.worlds.map(w=>w.race),rc=>[...UORD,RUNIQ[rc],...(rc==='Arida'?['drone']:[])],[g.sector,SECTORS[g.sector]],onP);if(G!==g||!V3)return false;V3.begin(g);const h=g.demo?hcv:cv;if(v3c.parentNode!==h.parentNode||v3c.nextSibling!==h)h.parentNode.insertBefore(v3c,h);D3=true;return true}
  catch(e){console.error(e);v3Off();return false}finally{v3busy=null;done()}}
let v3t=0,v3sl=0,v3ok=0;
function v3Frame(shx,shy){const z=G.cam.z,now=performance.now(),rdt=Math.min(.1,(now-v3t)/1000||.016);v3t=now;const gdt=G._t3===undefined?0:cl(G.t-G._t3,0,.1);G._t3=G.t;
  // keep it smooth: lower the 3D resolution when frames run long, raise it again when there is room
  if(!G.paused){const slow=SET.bat?.05:.03;if(rdt>slow)v3sl+=rdt;else v3sl=Math.max(0,v3sl-rdt*2);if(v3sl>1.5&&V3.scale()>.55){V3.scale(V3.scale()*.82);v3sl=0;v3ok=0}else if(rdt<slow*.6){v3ok+=rdt;if(v3ok>12&&V3.scale()<1){V3.scale(Math.min(1,V3.scale()*1.12));v3ok=0}}else v3ok=0}
  const q=SET.bat?'Low':G.perfLow&&SET.qual==='High'?'Medium':SET.qual;
  if(!V3.frame(G,{w:VW,h:VH,q,z,x:G.cam.x,y:G.cam.y,el:V3EL(z),shx,shy,dt:gdt,rdt:G.paused?0:rdt,calm:SET.calm||RM,hooks:V3HOOKS}))D3=false}
/* tactical layer pieces that replace the 2D art */
function v3Planet(w,z){const p=w.planet,r=p.r;if(w.alive&&!G.demo&&!foe(w.i,0)&&typeof HG!=='undefined'){c.globalAlpha=.2;c.strokeStyle=w.col;c.lineWidth=1.5/z;c.setLineDash([4/z,14/z]);c.beginPath();c.arc(p.x,p.y,HG.r,0,TAU);c.stroke();c.setLineDash([]);c.globalAlpha=1}
  if(z>.1)label(w.name.toUpperCase()+(G.demo?'':w.i===0?' · YOU':!foe(w.i,0)?' · ALLY':''),p.x,p.y+(r+26/z)/YK(),z,w.alive?w.col:'#6b7584',14,700)}
function v3MS(w,z){const m=w.ms,col=rgb(w.col);if(cloaked(m)&&!G.demo&&foe(w.i,0))return;
  if(w.i===0&&G.sel==='ms'&&!G.demo){c.strokeStyle='rgba(143,211,255,.85)';c.lineWidth=2/z;c.setLineDash([10/z,8/z]);c.beginPath();c.arc(m.x,m.y,132,time*.3,time*.3+TAU);c.stroke();c.strokeStyle='rgba(79,209,139,.45)';c.beginPath();c.arc(m.x,m.y,MS.rep,0,TAU);c.stroke();c.strokeStyle='rgba(255,140,100,.35)';c.beginPath();c.arc(m.x,m.y,MS.mr,0,TAU);c.stroke();c.setLineDash([]);
    if(m.moving){c.strokeStyle='rgba(143,211,255,.5)';c.beginPath();c.moveTo(m.x,m.y);c.lineTo(m.tx,m.ty);c.stroke()}}
  if(m.hit>0){c.globalAlpha=Math.min(1,m.hit*2);c.strokeStyle=`rgba(${col},.8)`;c.lineWidth=2.5/z;c.beginPath();c.arc(m.x,m.y,124,0,TAU);c.stroke();c.globalAlpha=1}
  if(!G.demo){const y=m.y-168;hpBar(m.x,y,160,m.hp/m.max,z);if(z>.12)label('MOTHERSHIP',m.x,y-7/z,z,w.col,12,700)}}
function v3Ship(s,z){const u=U[s.type],L=u.len,w=G.worlds[s.w],q=w.sq[s.sq];
  if(u.uniq&&z>.55&&!G.demo)label(u.n,s.x,s.y+(L*.75+16/z)/YK(),z,'rgba(255,226,170,.92)',11,600);
  if(!G.demo&&q.hold&&u.arc==='side'&&q.charge>0){c.strokeStyle=`rgba(255,236,190,${.2+q.charge*.45})`;c.lineWidth=1.5/z;c.beginPath();c.arc(s.x,s.y,L*.82,-PI/2,-PI/2+q.charge*TAU);c.stroke()}
  if(s.aim>0){const k=1-s.aim/(s.aim0||.75);c.globalAlpha=.25+.55*k;c.strokeStyle=`rgba(${rgb(w.col)},1)`;c.lineWidth=(1+k*2)/z;c.setLineDash([14/z,8/z]);c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x+Math.cos(s.aimA)*(u.range+60),s.y+Math.sin(s.aimA)*(u.range+60));c.stroke();c.setLineDash([]);c.globalAlpha=1}
  if(q.braceT>0){c.globalAlpha=.55;c.strokeStyle=`rgba(${rgb(w.col)},.8)`;c.lineWidth=2/z;c.beginPath();c.arc(s.x,s.y,L*.8,0,TAU);c.stroke();c.globalAlpha=1}
  if(!G.demo&&L*z>5&&(s.hp<u.hp||(s.w===0&&G.sel===s.sq)))hpBar(s.x,s.y-L*.75-8/z,Math.max(L,18),s.hp/u.hp,z)
  if(s.rank>0&&L*z>9){const x0=s.x-L*.5,y0=s.y+L*.62+8/z,sz=4/z,rc=w.race;c.strokeStyle=c.fillStyle=s.rank>=5?'#ffd27f':'#e6c07a';c.lineWidth=1.3/z;for(let i=0;i<s.rank;i++)rankGlyph(rc,x0+i*sz*1.6+sz*.6,y0-sz*.3,sz);if(s.rank>=3&&s.call&&z>.45){c.save();c.translate(x0+s.rank*sz*1.6+3/z,y0+1/z);c.scale(1,1/YK());c.font=`600 ${11/z}px Inter,system-ui,sans-serif`;c.fillStyle='rgba(255,226,160,.85)';c.textAlign='left';c.fillText(s.call,0,0);c.restore()}}}
function v3Ghost(s,x,y,h,col){const L=U[s.type].len*.62;c.fillStyle=`rgba(${rgb(col)},.38)`;c.strokeStyle=`rgba(${rgb(col)},.9)`;c.beginPath();for(const[i,a,r]of[[0,0,1.05],[1,2.5,.8],[2,PI,.35],[3,-2.5,.8]]){const X=x+Math.cos(h+a)*L*r,Y=y+Math.sin(h+a)*L*r;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fill();c.stroke()}
