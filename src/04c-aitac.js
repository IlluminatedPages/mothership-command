/* ===== v1.6 AI battle doctrine: race counters, hazard avoidance, regrouping, healing zones, focus fire ===== */
/* the enemy race this world is mainly fighting: nearest living foe */
function mainFoe(w){let best=null,bd=1e9;for(const o of G.worlds)if(o.alive&&foe(o.i,w.i)){const d=hyp(o.ms.x-w.ms.x,o.ms.y-w.ms.y);if(d<bd){bd=d;best=o}}return best}
/* fleet mix counters (added on top of personality and the existing reactive mix) */
const CTRMIX={Gelida:{cruiser:.2,bomber:.1,fighter:-.6},Acidus:{bomber:.18,flak:.1},Vulcania:{bomber:.22,fighter:-.5},Electrum:{bomber:.18,cruiser:.12},
  Gemma:{fighter:.22,bomber:-.4},Terra:{bomber:.22},Arida:{flak:.14},Procella:{flak:.12,cruiser:.1}};
function ctrMix(w,mix){const f=mainFoe(w);if(!f)return;const c=CTRMIX[f.race];if(!c)return;for(const k in c){const v=c[k];if(v<0)mix[k]=(mix[k]||0)*(1+v);else mix[k]=(mix[k]||0)+v}}
/* formation counters: spread out against area and line weapons */
function ctrForm(w,q,want){let g=null;query(q.x,q.y,1200,e=>{if(!g&&foe(e.w,w.i))g=G.worlds[e.w].race});if(!g)return want;
  if((g==='Gemma'||g==='Acidus'||g==='Procella')&&(want==='line'||want==='testudo'))return 'pincer';   // beams, gas lines and storms punish tight lines
  if(g==='Vulcania'&&want==='spear')return 'line';                                                     // do not charge into lava and death bursts
  if(g==='Electrum'&&want==='line')return 'spear';                                                     // burst through capacitor shields before they recharge
  return want}
/* is a point inside something hostile to world wi? returns an escape point or null */
function hazardAt(wi,x,y){if(G.zones)for(const z of G.zones){if(!foe(z.w,wi))continue;
    if(z.k==='gasl'){const d=segDist(x,y,z.x0,z.y0,z.x1,z.y1);if(d<z.wd+120){const dx=z.x1-z.x0,dy=z.y1-z.y0,L=hyp(dx,dy)||1,nx=-dy/L,ny=dx/L,sd=Math.sign((x-z.x0)*nx+(y-z.y0)*ny)||1;return{x:x+nx*sd*(z.wd+260-d),y:y+ny*sd*(z.wd+260-d)}}}
    else if(z.k==='lava'||z.k==='gas'||z.k==='storm'){const d=hyp(x-z.x,y-z.y);if(d<z.r+100){const a=d>1?Math.atan2(y-z.y,x-z.x):R()*TAU;return{x:z.x+Math.cos(a)*(z.r+260),y:z.y+Math.sin(a)*(z.r+260)}}}}
  if(G.swq)for(const e of G.swq)if(e.k==='warn'&&foe(e.w,wi)){const d=hyp(x-e.x,y-e.y);if(d<e.r+120){const a=d>1?Math.atan2(y-e.y,x-e.x):R()*TAU;return{x:e.x+Math.cos(a)*(e.r+280),y:e.y+Math.sin(a)*(e.r+280)}}}
  return null}
/* a friendly healing zone (own Acidus acid or Vulcania lava) near a point */
function healZone(wi,x,y,rng){let best=null,bd=rng;if(G.zones)for(const z of G.zones){if(foe(z.w,wi)||!(z.k==='gas'||z.k==='gasl'||z.k==='lava'))continue;let px=z.x,py=z.y;
    if(z.k==='gasl'){const dx=z.x1-z.x0,dy=z.y1-z.y0,L2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-z.x0)*dx+(y-z.y0)*dy)/L2));px=z.x0+dx*t;py=z.y0+dy*t}
    const d=hyp(px-x,py-y);if(d<bd&&z.life-z.t>4){bd=d;best={x:px,y:py}}}return best}
/* local strength: hull x firepower proxy of each side around a point */
function localPower(wi,x,y,r){let me=0,en=0;query(x,y,r,e=>{if(e.hp<=0)return;const v=e.hp*(U[e.type].sup||1)/(U[e.type].hp||1)*(e.type==='drone'?.3:1);if(e.w===wi||!foe(e.w,wi))me+=v;else en+=v});return{me,en}}
/* per-squad manoeuvres, applied after the AI has set its plans (player ally orders still take precedence for direction, but hazards are always avoided) */
function aiManeuvers(w,qs,by){for(let k=0;k<qs.length;k++){const q=qs[k];if(!q||q.dead)continue;const ms=by(k);if(!ms.length)continue;
    for(const s of ms)s.aiF=1;
    const c0=centroid(ms);
    // 1. dodge: never park on enemy acid, lava, storms or a superweapon warning
    const hz=hazardAt(w.i,q.x,q.y)||(c0&&hazardAt(w.i,c0.x,c0.y));if(hz){q.hold={x:cl(hz.x,-G.B+150,G.B-150),y:cl(hz.y,-G.B+150,G.B-150),n:3}}
    if(q.hold&&q.hold.n>0){q.x=q.hold.x;q.y=q.hold.y;q.hold.n--;if(!hazardAt(w.i,q.x,q.y))continue;q.hold=null}
    // 2. regroup: a squad that is clearly outgunned falls back toward its mothership (ally orders excepted)
    if(c0&&!(w.order&&(k===0||k===2))){const p=localPower(w.i,c0.x,c0.y,900);if(p.en>6&&p.me<p.en*.5){const m=w.ms;q.hold={x:c0.x+(m.x-c0.x)*.6,y:c0.y+(m.y-c0.y)*.6,n:10};q.x=q.hold.x;q.y=q.hold.y;if(k===0)w.attacking=false;continue}}
    // 3. heal: a battered squad that is not fighting moves onto friendly acid or lava
    const hpF=ms.reduce((a,s)=>a+s.hp/U[s.type].hp,0)/ms.length;if(hpF<.6&&c0){const p=localPower(w.i,c0.x,c0.y,700);if(p.en<2){const hz2=healZone(w.i,c0.x,c0.y,900);if(hz2){q.x=hz2.x;q.y=hz2.y}}}}}
/* focus fire: AI ships prefer high-value units (uniques, flagships), wounded targets, and ships inside their own hazards */
function aiFocus(s,e,et){if(et==='ms')return 0;const u=U[et];let v=0;if(!u)return 0;if(u.uniq)v+=320;else if(et==='flag')v+=160;
  v+=(1-e.hp/u.hp)*260;if(e.acid>0||e.lavaT>0||e.frozT>0)v+=80;if(G.worlds[e.w].race==='Electrum'&&e.cap>0)v-=60;return v}
