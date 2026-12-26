/* ===== v1.5: research tree and Tier 4 (Ascended Mothership with race superweapons) ===== */
TIERS[4]={cost:1100,time:35};
for(const k in PERS){const T=PERS[k].tierAt;T[4]={Rusher:390,Raider:375,Turtle:315,Expander:285}[k]||340}

/* Research: one row at a time, in order. Rows with three options: pick one. */
const RESR=[{o:['atk','def','spd'],c:150,t:15},{o:['mshp'],c:200,t:20},{o:['cost'],c:250,t:20},{o:['atk','def','spd'],c:300,t:25},
  {o:['r1'],c:300,t:25},{o:['mshp'],c:350,t:30},{o:['r2'],c:400,t:30},{o:['atk','def','spd'],c:450,t:35},{o:['t3atk'],c:500,t:35}];
const RNAME={atk:'Attack +5%',def:'Defense +5%',spd:'Speed +5%',mshp:'Mothership hull +5%',cost:'Unit cost −10%',r1:'Tier 1 range +10%',r2:'Tier 2 range +10%',t3atk:'Tier 3 attack +10%'};
const RDESC={atk:'All your ships deal 5% more damage.',def:'All your ships take 5% less damage.',spd:'All your ships move 5% faster.',mshp:'Mothership maximum hull +5%.',cost:'Every unit costs 10% less alloy.',
  r1:'Fighters and cruisers get +10% range.',r2:'Flak frigates and cannon bombers get +10% range.',t3atk:'Flagships and your unique unit deal 10% more damage.'};
const rc=(w,k)=>w&&w.rb?w.rb[k]||0:0;
function resRow(w){return(w.rs||[]).length}
function startRes(w,key){const row=resRow(w),R0=RESR[row];if(!w.alive||w.lab||!R0||!R0.o.includes(key)||w.alloy<R0.c)return false;w.alloy-=R0.c;w.lab={row,key,t:0};return true}
function labUpd(w,dt){const L=w.lab;L.t+=dt;if(L.t<RESR[L.row].t)return;w.rs=w.rs||[];w.rb=w.rb||{};w.rs.push(L.key);w.rb[L.key]=(w.rb[L.key]||0)+1;w.lab=null;w.stc=null;if(L.key==='mshp')msRecalc(w);
  logE(`${w.name} researched ${RNAME[L.key]}.`,w.col,!foe(w.i,0));if(!w.ai){sfx('tier');note(`Research complete: ${RNAME[L.key]}.`)}}
function msRecalc(w){const m=w.ms,nm=Math.round(MS.hp*(1+.05*rc(w,'mshp'))*(w.tier>=4?1.5:1));if(m.hp>0)m.hp+=nm-m.max;m.max=nm}
function resAtk(aw,atype){const w=G.worlds[aw];if(!w||!w.rb)return 1;return(1+.05*rc(w,'atk'))*(rc(w,'t3atk')&&U[atype]&&U[atype].t===3?1.1:1)}
function resDef(wi){const w=G.worlds[wi];return w&&w.rb?1-.05*rc(w,'def'):1}
function aiResearch(w,P,saving){if(w.lab||saving||G.t<60)return;const row=resRow(w),R0=RESR[row];if(!R0||w.alloy<R0.c+60)return;if(supUsed(w)<supCap(w)*.4)return;let near=0;query(w.ms.x,w.ms.y,1400,e=>{if(foe(e.w,w.i))near++});if(near>4)return;
  const lean={Rusher:'atk',Raider:'spd',Turtle:'def'}[w.pers]||['atk','def','spd'][row%3];startRes(w,R0.o.includes(lean)?lean:R0.o[0])}

/* Tier 4: the mothership ascends: +50% hull and a race superweapon */
const SWR=2600,SWCD=90;
const SW={Terra:{n:'Orbital Bombardment',d:'Seven heavy shells rain on the target area after a short warning.',r:340},
  Arida:{n:'Drone Swarm',d:`A warp blast at the target, then ${UT.swDrones} attack drones that fight for 30 s.`,r:260},
  Acidus:{n:'Corrosion Cloud',d:'A huge acid cloud (radius 500) eats hulls for 18 s and slows enemies.',r:500},
  Gemma:{n:'Prism Beam',d:'A cross-map beam from the mothership hits everything in its path and hurls ships aside.',r:70},
  Electrum:{n:'EMP Pulse',d:`Enemy ships within 520 of the target cannot fire for ${UT.swEmp} s; motherships lose their main gun.`,r:520},
  Vulcania:{n:'Meteor Strike',d:'After a warning, a meteor devastates the target area and leaves a lava field.',r:300},
  Procella:{n:'Hurricane',d:'A storm of radius 600 shreds hulls (3% per second) for 14 s and weakens enemy fire.',r:600},
  Gelida:{n:'Freeze Field',d:'Enemy ships within 480 freeze for 6 s: no moving, no firing, and +25% damage taken.',r:480}};
function ascend(w){msRecalc(w);w.ms.swCd=0;w.ms.ascT=0;if(inView(w.ms.x,w.ms.y,400)){fxFlash(w.ms.x,w.ms.y,520,'255,226,160',.7);explosion(w.ms.x,w.ms.y,60,'255,236,190')}if(!w.ai){sfx('ascend');callout('MOTHERSHIP ASCENDED');note(`Tier 4: your mothership has ascended (+50% hull). Superweapon ready: ${SW[w.race].n} (R).`)}}
function foeMS(wi){const out=[];for(const o of G.worlds)if(o.alive&&foe(o.i,wi))out.push(o.ms);for(const mn of G.mines){const c=colOf(mn);if(c&&foe(c.w,wi)&&c.hp>0)out.push(c)}return out}
function blast(wi,x,y,r,dmg,msd,fx){SHOOTER=null;query(x,y,r,e=>{if(e.hp<=0||!foe(e.w,wi))return;const d=hyp(e.x-x,e.y-y);if(d>r)return;hurt(e,dmg*(1-.45*d/r),wi,'bomber',null,false,x,y);e.by=wi;if(fx)fx(e)});
  if(msd)for(const o of foeMS(wi))if(hyp(o.x-x,o.y-y)<r+o.r)hurt(o,msd,wi,'bomber',null,false,x,y)}
function fireSW(w,x,y){const m=w.ms;if(!w.alive||w.tier<4||m.swCd>0)return false;let dx=x-m.x,dy=y-m.y,d=hyp(dx,dy);if(d>SWR){x=m.x+dx/d*SWR;y=m.y+dy/d*SWR;d=SWR}
  if(m.cloakT>0){m.cloakT=0;uncloakAll(w)}m.swCd=SWCD;w.swN=(w.swN||0)+1;const race=w.race,wi=w.i,col=rgb(w.col);G.swq=G.swq||[];
  if(race==='Terra'){G.swq.push({k:'warn',x,y,r:SW.Terra.r,t:0,life:.9,w:wi,col});for(let i=0;i<7;i++){const a=R()*TAU,rr=Math.sqrt(R())*SW.Terra.r;G.swq.push({k:'shell',x:x+Math.cos(a)*rr,y:y+Math.sin(a)*rr,t:-.8-i*.15,life:0,w:wi,col})}}
  else if(race==='Arida'){blast(wi,x,y,SW.Arida.r,UT.swWarp,120);for(let i=0;i<UT.swDrones;i++){const s=spawn(w,'drone',m.esc>=0?m.esc:0),a=R()*TAU,rr=R()*SW.Arida.r;s.x=x+Math.cos(a)*rr;s.y=y+Math.sin(a)*rr;s.h=a;s.life=30}fxFlash(x,y,320,col,.5);explosion(x,y,40,'255,230,170')}
  else if(race==='Acidus'){zone('gas',x,y,SW.Acidus.r,18,wi);blast(wi,x,y,SW.Acidus.r,UT.swAcid,80,e=>{e.acid=12;e.acidBy=wi});fxFlash(x,y,520,'150,255,90',.5)}
  else if(race==='Gemma'){const a=Math.atan2(dy,dx),c=Math.cos(a),sn=Math.sin(a),x0=m.x+c*(MS.r+10),y0=m.y+sn*(MS.r+10),x1=m.x+c*SWR,y1=m.y+sn*SWR;SHOOTER=null;
    query((x0+x1)/2,(y0+y1)/2,SWR/2+80,e=>{if(e.hp<=0||!foe(e.w,wi))return;if(segDist(e.x,e.y,x0,y0,x1,y1)>SW.Gemma.r+U[e.type].len*.4)return;hurt(e,UT.swBeam,wi,'bomber',null,false,m.x,m.y);e.by=wi;const side=Math.sign(-(e.x-x0)*sn+(e.y-y0)*c)||1;e.kb={vx:(c*.4-sn*side)*650,vy:(sn*.4+c*side)*650,t:.4}});
    for(const o of foeMS(wi))if(segDist(o.x,o.y,x0,y0,x1,y1)<SW.Gemma.r+o.r)hurt(o,400,wi,'bomber',null,false,m.x,m.y);G.swq.push({k:'beam',x0,y0,x1,y1,x:(x0+x1)/2,y:(y0+y1)/2,t:0,life:1.1,w:wi,col})}
  else if(race==='Electrum'){blast(wi,x,y,SW.Electrum.r,90,150,e=>{e.empT=UT.swEmp});for(const o of foeMS(wi))if(!o.isCol&&hyp(o.x-x,o.y-y)<SW.Electrum.r+o.r)o.empT=UT.swEmp;G.swq.push({k:'ring',x,y,r:SW.Electrum.r,t:0,life:.9,w:wi,col:'140,220,255'})}
  else if(race==='Vulcania'){G.swq.push({k:'warn',x,y,r:SW.Vulcania.r,t:0,life:1.2,w:wi,col});G.swq.push({k:'meteor',x,y,t:-1.2,life:0,w:wi,col})}
  else if(race==='Procella'){zone('storm',x,y,SW.Procella.r,14,wi);blast(wi,x,y,SW.Procella.r,UT.swStorm,80,e=>{e.slowT=8});G.swq.push({k:'ring',x,y,r:SW.Procella.r,t:0,life:.9,w:wi,col:'220,230,255'})}
  else if(race==='Gelida'){blast(wi,x,y,SW.Gelida.r,UT.swFreeze,150,e=>{e.frozT=6});G.swq.push({k:'ring',x,y,r:SW.Gelida.r,t:0,life:1.2,w:wi,col:'200,240,255'})}
  logE(`${w.name} fired ${SW[race].n}.`,w.col,!foe(wi,0));if(wi===0)callout(SW[race].n.toUpperCase());else if(inView(x,y,400)||hyp(x-G.worlds[0].ms.x,y-G.worlds[0].ms.y)<900)callout(`ENEMY ${SW[race].n.toUpperCase()}`);
  sfx('broad',m.x,m.y);S.swr=race;sfx('sw',x,y);if(inView(x,y,500))G.shake=Math.max(G.shake||0,14);return true}
function swUpd(dt){G.swq=G.swq.filter(e=>{e.t+=dt;if(e.t<0)return true;
  if(e.k==='shell'&&!e.done){e.done=1;blast(e.w,e.x,e.y,130,UT.swShell,140);if(inView(e.x,e.y,160)){explosion(e.x,e.y,60,'255,220,150');fxFlash(e.x,e.y,180,'255,230,180',.35);G.shake=Math.max(G.shake||0,8)}sfx('boom',e.x,e.y);return false}
  if(e.k==='meteor'&&!e.done){e.done=1;blast(e.w,e.x,e.y,SW.Vulcania.r,UT.swMeteor,500);zone('lava',e.x,e.y,260,15,e.w);if(inView(e.x,e.y,400)){explosion(e.x,e.y,120,'255,170,80');fxFlash(e.x,e.y,520,'255,190,110',.6);G.shake=Math.max(G.shake||0,22)}sfx('boom',e.x,e.y);return false}
  return e.t<e.life})}
function aiSuperweapon(w){const m=w.ms;if(w.tier<4||m.swCd>0||!w.alive)return;let best=null,bs=0;const cand=[];
  query(m.x,m.y,SWR,e=>{if(foe(e.w,w.i)&&e.hp>0&&!cloaked(e)&&cand.length<60)cand.push(e)});
  for(const e of cand){let sc=0;for(const f of cand)if(hyp(f.x-e.x,f.y-e.y)<300)sc+=U[f.type].sup;if(sc>bs){bs=sc;best=e}}
  for(const o of foeMS(w.i))if(!o.isCol&&hyp(o.x-m.x,o.y-m.y)<SWR&&!cloaked(o)&&bs<12){bs=12;best=o}
  if(best&&bs>=10)fireSW(w,best.x,best.y)}

/* v1.5 ally commands: the player can direct one AI ally's main fleet (squads Alpha and Charlie; it keeps Bravo home) */
const AORD={defend:'Defend here',attack:'Attack here',follow:'Follow squad'};
function allyOf(i){const me=G.worlds[0],w=G.worlds[i];return w&&w.ai&&w.alive&&i!==0&&!foe(i,0)&&me.alive?w:null}
function allies(){return G.worlds.filter(w=>allyOf(w.i))}
function giveOrder(i,k,x,y,sq){const w=allyOf(i);if(!w)return false;w.order=k==='release'?null:{k,x,y,sq,t:G.t};
  logE(k==='release'?`${w.name}: acknowledged, resuming our own plan.`:k==='follow'?`${w.name}: acknowledged, our fleet will follow ${G.worlds[0].sq[sq].n}.`:`${w.name}: acknowledged, ${k==='defend'?'holding':'attacking'} at the marked position.`,w.col,true);sfx('uihi');return true}
function allyOrder(w,A,C,toF){const o=w.order;if(w.ms.hp<w.ms.max*.35){w.order=null;logE(`${w.name}: our mothership is badly damaged, pulling back to defend it.`,w.col,true);return false}
  let tx=o.x,ty=o.y,f=null;if(o.k==='follow'){const pq=G.worlds[0].sq[o.sq];if(!pq||pq.dead){w.order=null;return false}const sd=w.i%2?1:-1;tx=pq.x+Math.cos(pq.f+sd*PI/2)*340-Math.cos(pq.f)*80;ty=pq.y+Math.sin(pq.f+sd*PI/2)*340-Math.sin(pq.f)*80;f=pq.f}
  else{let bd=1e9;for(const e of G.ships)if(foe(e.w,w.i)&&e.hp>0){const d=hyp(e.x-tx,e.y-ty);if(d<bd){bd=d;f=Math.atan2(e.y-ty,e.x-tx)}}if(f==null)f=toF}
  setA(A,tx,ty);setA(C,tx+Math.cos(f+PI/2)*300,ty+Math.sin(f+PI/2)*300);
  if(o.k==='attack'){w.attacking=true}else if(o.k==='defend'){w.attacking=false;A.f=f;C.f=f}
  return true}
