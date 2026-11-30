/* ===== v1.5 epic ship rendering: world-fixed rim light, engine ribbons, living details, race signatures ===== */
const SUN=-2.35; // light comes from the upper left of the battlefield
const RIM={};
/* 8 rim-light masks per sprite (half resolution), so the lit edge stays on the sun side as ships turn */
function rimSet(sp){const key=sp.img.__id||(sp.img.__id='r'+Math.random().toString(36).slice(2));if(RIM[key])return RIM[key];
  const S0=sp.img.width,S=Math.max(16,Math.round(S0*.5)),off=Math.max(1.2,S*.022),out=[];
  for(let d=0;d<8;d++){const a=d*Math.PI/4,t=cnv(S,S),x=t.getContext('2d');x.drawImage(sp.img,0,0,S,S);x.globalCompositeOperation='destination-out';x.drawImage(sp.img,-Math.cos(a)*off,-Math.sin(a)*off,S,S);
    x.globalCompositeOperation='source-in';const g=x.createLinearGradient(S/2-Math.cos(a)*S/2,S/2-Math.sin(a)*S/2,S/2+Math.cos(a)*S/2,S/2+Math.sin(a)*S/2);g.addColorStop(0,'rgba(255,236,200,.15)');g.addColorStop(1,'rgba(255,250,235,1)');x.fillStyle=g;x.fillRect(0,0,S,S);out.push(t)}
  return RIM[key]=out}
const RTRAIL={Terra:'170,215,255',Arida:'255,214,140',Acidus:'160,255,90',Gemma:'235,150,255',Electrum:'255,226,120',Vulcania:'255,140,60',Procella:'215,230,255',Gelida:'190,235,255'};
/* drawn in ship space (translated + rotated), after the hull sprite */
function shipFX(s,u,w,q,L,z,sp){if(!Q().glow||G.perfLow)return;const big=L*z>18,tier=w.tier,ep=s.type==='flag'||u.uniq;
  // world-fixed rim light: pick the two nearest of 8 directions and blend
  if(big&&s.type!=='drone'){const R8=rimSet(sp),la=((SUN-s.h)%TAU+TAU)%TAU/(Math.PI/4),i0=Math.floor(la)%8,i1=(i0+1)%8,f=la-Math.floor(la);
    c.globalCompositeOperation='lighter';c.globalAlpha=(ep?.75:.55)*(1-f);c.drawImage(R8[i0],-sp.w/2,-sp.w/2,sp.w,sp.w);c.globalAlpha=(ep?.75:.55)*f;c.drawImage(R8[i1],-sp.w/2,-sp.w/2,sp.w,sp.w)}
  c.globalCompositeOperation='lighter';
  // reactor core pulse
  const pc=.5+.5*Math.sin(time*(ep?2.4:3.2)+s.id*.7),ec=RTRAIL[w.race]||'200,220,255';
  if(L*z>12){c.globalAlpha=(ep?.5:.28)*(.6+.4*pc);c.drawImage(glow(ec),-L*.16,-L*.16,L*.32,L*.32)}
  // running lights: port red, starboard green, white tail strobe
  if(big){const bl=SET.calm||Math.sin(time*3+s.id)>.6,st=!SET.calm&&((time*1.3+s.id*.37)%1)<.08;c.globalAlpha=bl?.95:.35;
    c.drawImage(glow('255,80,70'),-L*.12-3,-L*.27-3,6,6);c.drawImage(glow('90,255,150'),-L*.12-3,L*.27-3,6,6);if(st){c.globalAlpha=1;c.drawImage(glow('255,255,255'),-L*.5-5,-5,10,10)}}
  // tier trim: a light along the keel (Tier 2+), a glowing prow (Tier 3+), a gold shimmer (Tier 4)
  if(big&&tier>=2&&s.type!=='drone'){c.globalAlpha=.35+(tier>=3?.15:0);c.strokeStyle=tier>=4?'rgba(255,220,150,.9)':`rgba(${ec},.8)`;c.lineWidth=Math.max(.8,L*.025);c.beginPath();c.moveTo(-L*.3,0);c.lineTo(L*.32,0);c.stroke();
    if(tier>=3){c.globalAlpha=.55+.25*pc;c.drawImage(glow(tier>=4?'255,226,160':ec),L*.36-L*.09,-L*.09,L*.18,L*.18)}}
  // veterans (rank 3+) carry a gold halo
  if(s.rank>=3&&L*z>10){c.globalAlpha=.18+.08*pc;c.drawImage(glow('255,214,140'),-L*.7,-L*.7,L*1.4,L*1.4)}
  c.globalAlpha=1;c.globalCompositeOperation='source-over'}
/* engine ribbons: a short tapered light trail per ship, sampled in world space */
function engineTrail(s,u,w,L,z,burn){if(!Q().glow||G.perfLow||L*z<9)return;const ec=RTRAIL[w.race]||'200,220,255',bx=s.x-Math.cos(s.h)*L*.5,by=s.y-Math.sin(s.h)*L*.5;
  const tr=s.tr||(s.tr=[]);if(s.moving){if(!tr.length||hyp(tr[0].x-bx,tr[0].y-by)>L*.18){tr.unshift({x:bx,y:by});if(tr.length>(u.uniq||s.type==='flag'?16:10))tr.pop()}}else if(tr.length)tr.pop();
  if(tr.length<2)return;c.globalCompositeOperation='lighter';c.lineCap='butt';c.lineJoin='round';const W=L*(u.uniq||s.type==='flag'?.12:.1)*burn,n=tr.length,NS=Math.min(6,n-1);
  // three tapered sections, each drawn as one continuous stroke so joints never double up
  for(let p=0;p<NS;p++){const i0=Math.floor(p*(n-1)/NS),i1=Math.floor((p+1)*(n-1)/NS);if(i1<=i0)continue;const k=p/NS;c.beginPath();c.moveTo(i0?tr[i0].x:bx,i0?tr[i0].y:by);for(let i=i0+1;i<=i1;i++)c.lineTo(tr[i].x,tr[i].y);
    c.strokeStyle=`rgba(${ec},1)`;c.globalAlpha=.22*(1-k);c.lineWidth=Math.max(.6/z,W*(1-k*.7));c.stroke();c.globalAlpha=.32*(1-k);c.lineWidth=Math.max(.4/z,W*.3*(1-k*.6));c.strokeStyle='rgba(255,250,240,1)';c.stroke()}
  c.globalAlpha=1;c.globalCompositeOperation='source-over'}
/* race signature particles (rate-limited, only close up) */
function raceFX(s,u,w,L,z){if(!Q().glow||L*z<14||!s.moving||R()>.12*(G.perfLow?.3:1))return;const r=w.race,a=s.h+PI+(R()-.5)*.8,bx=s.x-Math.cos(s.h)*L*.4,by=s.y-Math.sin(s.h)*L*.4,sp=40+R()*40;
  if(r==='Gelida')P({k:'s',x:bx+(R()-.5)*L*.4,y:by+(R()-.5)*L*.4,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:1.4,life:.7,t:0,col:'225,245,255'});
  else if(r==='Vulcania')P({k:'f',x:bx,y:by,vx:Math.cos(a)*sp*.6,vy:Math.sin(a)*sp*.6,r:L*.06,gr:L*.08,life:.6,t:0,col:'255,140,50'});
  else if(r==='Electrum'){const x0=s.x+(R()-.5)*L*.5,y0=s.y+(R()-.5)*L*.5;P({k:'s',x:x0,y:y0,vx:(R()-.5)*300,vy:(R()-.5)*300,r:1.2,life:.12,t:0,col:'190,230,255'})}
  else if(r==='Gemma')P({k:'fl',x:s.x+(R()-.5)*L*.6,y:s.y+(R()-.5)*L*.6,vx:0,vy:0,r:L*.08,life:.35,t:0,col:'245,200,255'});
  else if(r==='Procella')P({k:'s',x:s.x+(R()-.5)*L*.8,y:s.y+(R()-.5)*L*.8,vx:-Math.cos(s.h)*260,vy:-Math.sin(s.h)*260,r:.9,life:.25,t:0,col:'220,235,255'});
  else if(r==='Acidus')P({k:'f',x:bx,y:by,vx:Math.cos(a)*sp*.3,vy:Math.sin(a)*sp*.3,r:L*.04,gr:L*.03,life:.8,t:0,col:'150,255,70'});
  else if(r==='Arida')P({k:'f',x:bx+(R()-.5)*L*.5,y:by+(R()-.5)*L*.5,vx:Math.cos(a)*sp*.4,vy:Math.sin(a)*sp*.4,r:L*.07,gr:L*.12,life:.9,t:0,col:'200,160,100'});}
/* Terra: forward searchlights on capital ships */
function searchlight(s,u,L,z){if(!Q().glow||G.perfLow||L*z<16||(s.type!=='flag'&&s.type!=='cruiser'&&!u.uniq))return;c.globalCompositeOperation='lighter';const g=c.createLinearGradient(L*.4,0,L*2.2,0);g.addColorStop(0,'rgba(220,240,255,.16)');g.addColorStop(1,'rgba(220,240,255,0)');c.fillStyle=g;
  const sw=Math.sin(time*.6+s.id)*.12;c.beginPath();c.moveTo(L*.4,0);c.lineTo(L*2.2,L*(.35+sw));c.lineTo(L*2.2,-L*(.35-sw));c.closePath();c.fill();c.globalCompositeOperation='source-over'}
/* heavy hits throw sparks and armour flakes */
function hitSparks(t,d){if(!G||G.demo||d<25||t.isMS||!inView(t.x,t.y,60)||R()>.6)return;const n=Math.min(6,2+d/40|0);for(let i=0;i<n;i++){const a=R()*TAU,v=120+R()*220;P({k:'s',x:t.x,y:t.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1.3,life:.35+R()*.25,t:0,col:i%2?'255,220,150':'255,255,240'})}}
